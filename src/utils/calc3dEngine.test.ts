import { describe, expect, it } from "vitest"
import { INITIAL_CALC3D_STATE, calculateSimpleCosts, formatCurrencyBRL } from "./calc3dEngine"

describe("calculateSimpleCosts", () => {
  it("calcula filamento, energia e total", () => {
    const result = calculateSimpleCosts({
      ...INITIAL_CALC3D_STATE,
      spoolPrice: 100, // R$ 100 o rolo de 1 kg
      usedGrams: 50,
      printerPowerPreset: "200",
      printHours: 2,
      printMinutes: 30,
      kwhRate: 1,
      packagingCost: 2,
    })
    expect(result.filamentCost).toBeCloseTo(5) // 100/1000 * 50
    expect(result.totalHours).toBeCloseTo(2.5)
    expect(result.totalKWh).toBeCloseTo(0.5) // 0,2 kW * 2,5 h
    expect(result.energyCost).toBeCloseTo(0.5)
    expect(result.totalPrice).toBeCloseTo(7.5)
    expect(result.costPerGram).toBeCloseTo(0.15)
  })

  it("usa a potência personalizada quando escolhida", () => {
    const result = calculateSimpleCosts({
      ...INITIAL_CALC3D_STATE,
      printerPowerPreset: "custom",
      customWatts: 1000,
      printHours: 1,
      kwhRate: 2,
    })
    expect(result.energyCost).toBeCloseTo(2)
  })

  it("trata valores negativos ou inválidos como zero", () => {
    const result = calculateSimpleCosts({
      ...INITIAL_CALC3D_STATE,
      spoolPrice: -50,
      usedGrams: Number.NaN,
    })
    expect(result.filamentCost).toBe(0)
    expect(result.costPerGram).toBe(0)
  })
})

describe("formatCurrencyBRL", () => {
  it("formata em reais e nunca mostra valor negativo ou inválido", () => {
    expect(formatCurrencyBRL(1234.5)).toMatch(/R\$\s?1\.234,50/)
    expect(formatCurrencyBRL(-10)).toMatch(/R\$\s?0,00/)
    expect(formatCurrencyBRL(Number.NaN)).toMatch(/R\$\s?0,00/)
  })
})
