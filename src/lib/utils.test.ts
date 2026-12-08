import { describe, expect, it } from "vitest"
import { stripUndefined } from "./utils"

describe("stripUndefined", () => {
  it("remove campos undefined (o Firestore recusa esses valores)", () => {
    const lead = { name: "Ana", product: undefined, bairro: undefined, tags: [] }
    expect(stripUndefined(lead)).toEqual({ name: "Ana", tags: [] })
    expect("product" in stripUndefined(lead)).toBe(false)
  })

  it("mantém valores falsos que não são undefined", () => {
    expect(stripUndefined({ a: 0, b: "", c: null, d: false })).toEqual({
      a: 0,
      b: "",
      c: null,
      d: false,
    })
  })
})
