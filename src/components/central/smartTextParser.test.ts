import { describe, expect, it } from "vitest"
import { parseRawKeywordsSection, parseRawTitlesSection } from "./smartTextParser"

describe("parseRawTitlesSection", () => {
  it("remove numeração, marcadores e aspas dos títulos", () => {
    const text = `Título 1: Tinta Acrílica 18L Branca
2) "Tinta Fosca Premium 18 Litros"
- Tinta Parede Interna e Externa`
    expect(parseRawTitlesSection(text)).toEqual([
      "Tinta Acrílica 18L Branca",
      "Tinta Fosca Premium 18 Litros",
      "Tinta Parede Interna e Externa",
    ])
  })

  it("devolve lista vazia para texto vazio", () => {
    expect(parseRawTitlesSection("   ")).toEqual([])
  })
})

describe("parseRawKeywordsSection", () => {
  it("separa por vírgula, ponto e vírgula e linhas, sem repetir", () => {
    const text = `cola bloco, argamassa; impermeabilizante
1. argamassa
- selante`
    expect(parseRawKeywordsSection(text)).toEqual([
      "cola bloco",
      "argamassa",
      "impermeabilizante",
      "selante",
    ])
  })
})
