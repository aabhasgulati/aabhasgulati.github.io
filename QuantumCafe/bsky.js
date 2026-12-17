// Shows Bluesky threads (several posts replying to each other) on the Musings page,
// placed by date among the blog posts from musings/.
// Threads are fetched live from Bluesky's public API whenever the page is opened,
// so new threads appear without rebuilding the site.
(function () {
  const HANDLE = "aabhasgulati.bsky.social";
  const MIN_POSTS = 3;   // only show threads with at least this many posts
  const LIMIT = 10;      // how many threads to show
  const PAGES = 3;       // how far back to look, in pages of 100 posts

  const stream = document.getElementById("musings-stream");  // blog posts, newest first
  const status = document.getElementById("bsky-status");
  if (!stream || !status) return;

  const profileUrl = "https://bsky.app/profile/" + HANDLE;
  const API = "https://public.api.bsky.app/xrpc/";

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function link(href, text, cls) {
    const a = el("a", cls, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function postUrl(post) {
    const rkey = post.uri.split("/").pop();
    return "https://bsky.app/profile/" + post.author.handle + "/post/" + rkey;
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  // Post text with links, mentions and hashtags. Facet offsets count UTF-8 bytes.
  function richText(text, facets) {
    const out = el("div", "bsky-text");
    const bytes = new TextEncoder().encode(text || "");
    const dec = new TextDecoder();
    let pos = 0;
    const sorted = (facets || []).slice().sort((a, b) => a.index.byteStart - b.index.byteStart);
    for (const f of sorted) {
      const { byteStart, byteEnd } = f.index;
      if (byteStart < pos || byteEnd > bytes.length) continue;
      out.append(dec.decode(bytes.slice(pos, byteStart)));
      const label = dec.decode(bytes.slice(byteStart, byteEnd));
      const feat = (f.features || [])[0] || {};
      let href = null;
      if (feat.$type === "app.bsky.richtext.facet#link") href = feat.uri;
      else if (feat.$type === "app.bsky.richtext.facet#mention") href = "https://bsky.app/profile/" + feat.did;
      else if (feat.$type === "app.bsky.richtext.facet#tag") href = "https://bsky.app/hashtag/" + encodeURIComponent(feat.tag);
      out.append(href && /^https?:/.test(href) ? link(href, label) : label);
      pos = byteEnd;
    }
    out.append(dec.decode(bytes.slice(pos)));
    return out;
  }

  function images(view, url) {
    const wrap = el("div", "bsky-images");
    for (const img of view.images || []) {
      const a = link(img.fullsize || url, "");
      const i = el("img");
      i.src = img.thumb;
      i.alt = img.alt || "";
      i.loading = "lazy";
      a.append(i);
      wrap.append(a);
    }
    return wrap;
  }

  function external(view) {
    const ext = view.external || {};
    if (!/^https?:/.test(ext.uri || "")) return null;
    const a = link(ext.uri, "", "bsky-card");
    a.append(el("span", "bsky-card-title", ext.title || ext.uri));
    try { a.append(el("span", "bsky-card-domain", new URL(ext.uri).hostname.replace(/^www\./, ""))); } catch (e) {}
    return a;
  }

  function quote(rec) {
    if (!rec || rec.$type !== "app.bsky.embed.record#viewRecord") return null;
    const q = link(postUrl(rec), "", "bsky-quote");
    q.append(el("span", "bsky-quote-author", rec.author.displayName || rec.author.handle));
    q.append(el("span", "bsky-quote-text", (rec.value && rec.value.text) || ""));
    return q;
  }

  function media(view, url) {
    if (!view) return null;
    switch (view.$type) {
      case "app.bsky.embed.images#view": return images(view, url);
      case "app.bsky.embed.external#view": return external(view);
      case "app.bsky.embed.video#view": return link(url, "▶ Video (watch on Bluesky)", "bsky-card");
      case "app.bsky.embed.record#view": return quote(view.record);
      case "app.bsky.embed.recordWithMedia#view": {
        const frag = document.createDocumentFragment();
        const m = media(view.media, url);
        const q = quote(view.record && view.record.record);
        if (m) frag.append(m);
        if (q) frag.append(q);
        return frag;
      }
    }
    return null;
  }

  function getJSON(method, params) {
    const qs = new URLSearchParams(params).toString();
    return fetch(API + method + "?" + qs).then(r => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  // Root posts of your threads, with how many of your posts each thread has.
  async function findThreads() {
    const roots = new Map();   // uri -> { post, count }
    const replies = [];
    let cursor;
    for (let i = 0; i < PAGES; i++) {
      const params = { actor: HANDLE, filter: "posts_and_author_threads", limit: 100 };
      if (cursor) params.cursor = cursor;
      const data = await getJSON("app.bsky.feed.getAuthorFeed", params);
      for (const item of data.feed || []) {
        if (item.reason || item.post.author.handle !== HANDLE) continue;
        const reply = item.post.record.reply;
        if (reply) replies.push(reply.root.uri);
        else roots.set(item.post.uri, { post: item.post, count: 1 });
      }
      cursor = data.cursor;
      if (!cursor) break;
    }
    for (const uri of replies) if (roots.has(uri)) roots.get(uri).count++;
    return [...roots.values()]
      .filter(t => t.count >= MIN_POSTS)
      .sort((a, b) => b.post.record.createdAt.localeCompare(a.post.record.createdAt))
      .slice(0, LIMIT);
  }

  // The thread's posts in order: follow your own replies down from the root.
  async function threadPosts(root) {
    const data = await getJSON("app.bsky.feed.getPostThread", { uri: root.uri, depth: 50, parentHeight: 0 });
    const posts = [];
    let node = data.thread;
    while (node && node.post) {
      posts.push(node.post);
      node = (node.replies || [])
        .filter(r => r.post && r.post.author.did === root.author.did)
        .sort((a, b) => a.post.record.createdAt.localeCompare(b.post.record.createdAt))[0];
    }
    return posts;
  }

  function render(posts) {
    const root = posts[0];
    const url = postUrl(root);
    const art = el("article", "bsky-post");
    art.dataset.time = Date.parse(root.record.createdAt);
    for (const post of posts) {
      const part = el("div", "bsky-part");
      part.append(richText(post.record.text, post.record.facets));
      const m = media(post.embed, postUrl(post));
      if (m) part.append(m);
      art.append(part);
    }
    const meta = el("div", "bsky-meta");
    meta.append(link(url, formatDate(root.record.createdAt) + " · " + posts.length + " posts · read on Bluesky"));
    art.append(meta);
    return art;
  }

  // Put a thread before the first item in the stream that is older than it.
  function insertByDate(art) {
    const time = Number(art.dataset.time);
    for (const item of stream.children) {
      const t = Number(item.dataset.time || item.dataset.listingDateSort);
      if (t < time) { stream.insertBefore(art, item); return; }
    }
    stream.append(art);
  }

  function showError() {
    status.textContent = "";
    const p = el("p", null, "Could not load threads from Bluesky right now. ");
    p.append(link(profileUrl, "Read them on Bluesky."));
    status.append(p);
  }

  findThreads()
    .then(threads => Promise.all(threads.map(t => threadPosts(t.post).catch(() => [t.post]))))
    .then(threads => {
      status.textContent = "";
      for (const posts of threads) insertByDate(render(posts));
      if (!stream.children.length) {
        status.append(el("p", null, "Nothing here yet."));
        return;
      }
      const more = el("p", "bsky-more");
      more.append(link(profileUrl, "More on Bluesky →"));
      status.append(more);
    })
    .catch(showError);
})();
