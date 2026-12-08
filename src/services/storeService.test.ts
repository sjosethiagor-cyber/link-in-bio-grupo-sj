import { describe, expect, it } from "vitest"
import { detectLeadUnit, sanitizeText, sanitizeUrl } from "./storeService"

describe("sanitizeText", () => {
  it("neutraliza a barra de fechamento de tags HTML", () => {
    expect(sanitizeText("<script>alert(1)</script>")).not.toContain("</script>")
  })

  it("remove pseudo-protocolos perigosos", () => {
    expect(sanitizeText("javascript:alert(1)")).not.toContain("javascript:")
    expect(sanitizeText("VBScript:x")).not.toMatch(/vbscript:/i)
    expect(sanitizeText("data:text/html,x")).not.toContain("data:")
  })

  it("respeita o tamanho máximo", () => {
    expect(sanitizeText("a".repeat(500), 50)).toHaveLength(50)
  })

  it("devolve string vazia para entrada vazia", () => {
    expect(sanitizeText("")).toBe("")
  })
})

describe("sanitizeUrl", () => {
  it("troca javascript: e data: por um link seguro", () => {
    expect(sanitizeUrl("javascript:evil()")).not.toMatch(/^javascript:/)
    expect(sanitizeUrl("data:text/html,<script>alert(1)</script>")).not.toMatch(/^data:/)
  })

  it("mantém links https válidos", () => {
    const url = "https://www.mercadolivre.com.br/loja-oficial"
    expect(sanitizeUrl(url)).toMatch(/^https:\/\/www\.mercadolivre\.com\.br/)
  })
})

describe("detectLeadUnit", () => {
  it("respeita a unidade informada", () => {
    expect(detectLeadUnit({ unit: "SJ Distribuidora" })).toBe("SJ Distribuidora")
  })

  it("usa as tags quando não há unidade", () => {
    expect(detectLeadUnit({ tags: ["SJ Distribuidora"] })).toBe("SJ Distribuidora")
  })

  it("reconhece produtos de impressão 3D como Loja SJ", () => {
    expect(detectLeadUnit({ product: "Filamento PETG 1kg" })).toBe("Loja SJ")
  })

  it("reconhece produtos de construção como SJ Distribuidora", () => {
    expect(detectLeadUnit({ message: "Preciso de impermeabilizante para laje" })).toBe(
      "SJ Distribuidora",
    )
  })

  it("usa Loja SJ quando não há pistas", () => {
    expect(detectLeadUnit({})).toBe("Loja SJ")
  })
})
