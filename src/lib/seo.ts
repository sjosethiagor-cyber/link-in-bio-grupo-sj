import { useEffect } from "react"
import type { RouteMeta } from "./router"

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", value)
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", rel)
    document.head.appendChild(el)
  }
  el.setAttribute("href", href)
}

/** Aplica título, descrição, Open Graph, canonical e robots da tela atual. */
export function useRouteMeta(meta: RouteMeta) {
  useEffect(() => {
    document.title = meta.title

    if (meta.description) {
      setMeta("name", "description", meta.description)
      setMeta("property", "og:title", meta.title)
      setMeta("property", "og:description", meta.description)
      setMeta("name", "twitter:title", meta.title)
      setMeta("name", "twitter:description", meta.description)
    }
    if (meta.canonical) {
      setMeta("property", "og:url", meta.canonical)
      setLink("canonical", meta.canonical)
    }

    // Telas administrativas não devem aparecer no Google
    setMeta("name", "robots", meta.indexable ? "index, follow" : "noindex, nofollow")
  }, [meta])
}
