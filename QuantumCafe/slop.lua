-- Adds a note under the title of each page in slop/ naming the AI model
-- that wrote it, the date and, if given, whether the proof has been checked
-- and the main idea of the prompt.

local function field(meta, key)
  local v = meta[key]
  if v == nil then return nil end
  local s = pandoc.utils.stringify(v)
  if s == "" then return nil end
  return s
end

function Pandoc(doc)
  local model = field(doc.meta, "model")
  local status = field(doc.meta, "status")
  local date = field(doc.meta, "date")

  local note = pandoc.List()
  if date then
    note:extend({ pandoc.Str(date), pandoc.Str(" · ") })
  end
  note:insert(pandoc.Str("AI source: "))
  if model then
    note:insert(pandoc.Strong({ pandoc.Str(model) }))
  else
    note:insert(pandoc.Str("an AI model"))
  end
  note:insert(pandoc.Str(". Edited for exposition and proof structure."))
  if status then
    note:extend({ pandoc.Space(), pandoc.Str("Status: "), pandoc.Emph({ pandoc.Str(status) }), pandoc.Str(".") })
  end

  local blocks = pandoc.List({ pandoc.Para(note) })

  local revised = field(doc.meta, "revised")
  if revised then
    blocks:insert(pandoc.Para({ pandoc.Str("Revised: " .. revised .. ".") }))
  end

  local input = quarto.doc.input_file
  if revised and input then
    local stem = input:match("([^/]+)%.[^.]+$")
    if stem then
      blocks:insert(pandoc.Para({
        pandoc.Link({ pandoc.Str("Download manuscript PDF") }, stem .. ".pdf", "", pandoc.Attr("", { "pill" })),
        pandoc.Space(),
        pandoc.Link({ pandoc.Str("LaTeX source") }, "tex/" .. stem .. ".tex"),
        pandoc.Str(" · "),
        pandoc.Link({ pandoc.Str("Original PDF") }, "originals/" .. stem .. ".pdf")
      }))
    end
  end

  -- The main idea of the prompt, kept as written so math still renders.
  local prompt = doc.meta.prompt
  if prompt ~= nil and pandoc.utils.stringify(prompt) ~= "" then
    local label = pandoc.Strong({ pandoc.Str("Prompt:") })
    if pandoc.utils.type(prompt) == "Blocks" then
      blocks:insert(pandoc.Para({ label }))
      blocks:extend(prompt)
    else
      local inl = pandoc.List({ label, pandoc.Space() })
      inl:extend(pandoc.utils.type(prompt) == "Inlines" and prompt or { pandoc.Str(pandoc.utils.stringify(prompt)) })
      blocks:insert(pandoc.Para(inl))
    end
  end

  doc.blocks:insert(1, pandoc.Div(blocks, pandoc.Attr("", { "slop-note" })))
  return doc
end
