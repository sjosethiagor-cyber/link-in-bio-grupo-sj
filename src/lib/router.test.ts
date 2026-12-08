import { describe, expect, it } from "vitest"
import { ROUTE_META, resolveRoute } from "./router"
import { isOwnerEmail } from "../config/site"

describe("resolveRoute", () => {
  it("identifica o painel pelos dois endereços", () => {
    expect(resolveRoute("/dashboard")).toBe("dashboard")
    expect(resolveRoute("/admin")).toBe("dashboard")
  })

  it("identifica a calculadora pelos três endereços, com ou sem barra final", () => {
    expect(resolveRoute("/calculadora-3d")).toBe("calc3d")
    expect(resolveRoute("/calc3d")).toBe("calc3d")
    expect(resolveRoute("/calculadora/")).toBe("calc3d")
  })

  it("manda caminhos desconhecidos para a home", () => {
    expect(resolveRoute("/")).toBe("home")
    expect(resolveRoute("/qualquer-coisa")).toBe("home")
  })

  it("não deixa o painel ser indexado", () => {
    expect(ROUTE_META.dashboard.indexable).toBe(false)
    expect(ROUTE_META.home.indexable).toBe(true)
  })
})

describe("isOwnerEmail", () => {
  it("ignora maiúsculas e espaços", () => {
    expect(isOwnerEmail("  SJosethiago.R@gmail.com ")).toBe(true)
  })

  it("recusa outros e-mails e valores vazios", () => {
    expect(isOwnerEmail("outra.pessoa@gmail.com")).toBe(false)
    expect(isOwnerEmail(undefined)).toBe(false)
    expect(isOwnerEmail(null)).toBe(false)
  })
})
