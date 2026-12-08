import { useCallback, useEffect, useState } from "react"
import { SITE_URL } from "../config/site"

/** Telas da aplicação. */
export type RouteName = "home" | "dashboard" | "calc3d"

/** Caminhos aceitos por tela (o primeiro é o oficial). */
export const ROUTE_PATHS: Record<RouteName, string[]> = {
  home: ["/"],
  dashboard: ["/dashboard", "/admin"],
  calc3d: ["/calculadora-3d", "/calc3d", "/calculadora"],
}

/** Descobre a tela a partir do caminho; caminhos desconhecidos vão para a home. */
export function resolveRoute(pathname: string): RouteName {
  const clean = pathname.replace(/\/+$/, "") || "/"
  for (const [name, paths] of Object.entries(ROUTE_PATHS)) {
    if (paths.includes(clean)) return name as RouteName
  }
  return "home"
}

export interface RouteMeta {
  title: string
  description?: string
  /** Endereço canônico; ausente em telas que não devem ser indexadas. */
  canonical?: string
  indexable: boolean
}

const HOME_META: RouteMeta = {
  title: "Grupo SJ | Lojas Oficiais & Contato",
  description:
    "Grupo SJ - Lojas oficiais no Mercado Livre e Shopee. Distribuição de tintas, impermeabilizantes, colas especiais, ferramentas e utilidades com envio rápido.",
  canonical: `${SITE_URL}/`,
  indexable: true,
}

/** Título, descrição e indexação de cada tela (SEO). */
export const ROUTE_META: Record<RouteName, RouteMeta> = {
  home: HOME_META,
  calc3d: {
    title: "Calculadora de Custos de Impressão 3D | Grupo SJ",
    description:
      "Calcule o custo exato de filamento, energia elétrica, embalagem e preço de venda para peças 3D com a calculadora oficial do Grupo SJ.",
    canonical: `${SITE_URL}/calculadora-3d`,
    indexable: true,
  },
  dashboard: {
    title: "Painel Administrativo & Métricas | Grupo SJ",
    indexable: false,
  },
}

/** Caminho atual do navegador, atualizado com voltar/avançar e `navigate`. */
export function usePathname(): [string, (path: string) => void] {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  const navigate = useCallback((path: string) => {
    window.history.pushState({}, "", path)
    setPathname(path)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  return [pathname, navigate]
}
