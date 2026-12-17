// Shows recent Bluesky posts on the Musings page.
// Posts are fetched live from Bluesky's public API whenever the page is opened,
// so new posts appear without rebuilding the site.
(function () {
  const HANDLE = "aabhasgulati.bsky.social";
  const LIMIT = 15;            // how many posts to show
  const SHOW_REPOSTS = false;  // set to true to also show posts you reposted

  const box = document.getElementById("bsky-feed");
  if (!box) return;

  const profileUrl = "https://bsky.app/profile/" + HANDLE;
  const api = "https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed" +
    "?actor=" + encodeURIComponent(HANDLE) +
    "&filter=posts_no_replies&limit=" + (SHOW_REPOSTS ? LIMIT : 50);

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

  function render(item) {
    const post = item.post;
    const url = postUrl(post);
    const art = el("article", "bsky-post");
    if (item.reason && item.reason.$type === "app.bsky.feed.defs#reasonRepost") {
      art.append(el("div", "bsky-repost", "Reposted from " + (post.author.displayName || post.author.handle)));
    }
    art.append(richText(post.record.text, post.record.facets));
    const m = media(post.embed, url);
    if (m) art.append(m);
    const meta = el("div", "bsky-meta");
    meta.append(link(url, formatDate(post.record.createdAt)));
    art.append(meta);
    return art;
  }

  fetch(api)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      let feed = data.feed || [];
      if (!SHOW_REPOSTS) feed = feed.filter(it => !it.reason);
      feed = feed.slice(0, LIMIT);
      box.textContent = "";
      if (!feed.length) {
        box.append(el("p", null, "No posts yet."));
        return;
      }
      for (const item of feed) box.append(render(item));
      const more = el("p", "bsky-more");
      more.append(link(profileUrl, "More on Bluesky →"));
      box.append(more);
    })
    .catch(() => {
      box.textContent = "";
      const p = el("p", null, "Could not load posts right now. ");
      p.append(link(profileUrl, "Read them on Bluesky."));
      box.append(p);
    });
})();
