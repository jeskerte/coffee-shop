const drinkCodeMap: Record<string, string> = {
  燕麦拿铁: 'CF-BEV-001',
  美式: 'CF-BEV-002',
  抹茶拿铁: 'CF-BEV-003',
  冷萃: 'CF-BEV-004',
  澳白: 'CF-BEV-005',
  摩卡: 'CF-BEV-006',
  卡布奇诺: 'CF-BEV-007',
  浓缩: 'CF-BEV-008',
  脏脏咖啡: 'CF-BEV-009',
  焦糖玛奇朵: 'CF-BEV-010',
  冰拿铁: 'CF-BEV-011',
  橙C美式: 'CF-BEV-012',
  生椰拿铁: 'CF-BEV-013',
  抹茶椰云: 'CF-BEV-014',
}

const supportedProductCodes = new Set(Object.values(drinkCodeMap))

export function buildDrinkImageUrl(productCode?: string, drinkName?: string): string {
  const resolvedCode = productCode && supportedProductCodes.has(productCode)
    ? productCode
    : drinkCodeMap[drinkName || '']

  return resolvedCode ? `/drinks/${resolvedCode}.png` : ''
}
