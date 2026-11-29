import type { Product, ProductCategory } from './model'

type Seed = readonly [ProductCategory, string, Product['unit'], number, number, number | null]

const seeds: readonly Seed[] = [
  ['fibc', 'МКР Стандарт 75×75×110', 'шт.', 50, 50, 24500], ['fibc', 'МКР Стандарт 75×75×125', 'шт.', 50, 50, 26200], ['fibc', 'МКР 2-стропный 75×75×140', 'шт.', 50, 50, 28900], ['fibc', 'МКР 4-стропный 95×95×140', 'шт.', 25, 25, null], ['fibc', 'МКР с загрузочным клапаном', 'шт.', 25, 25, null], ['fibc', 'МКР с разгрузочным люком', 'шт.', 25, 25, null], ['fibc', 'МКР с юбкой', 'шт.', 25, 25, null], ['fibc', 'МКР демонстрационный б/у', 'шт.', 10, 10, 14500],
  ['liner', 'ПВД-вкладыш 75×75×125', 'шт.', 100, 100, null], ['liner', 'ПВД-вкладыш 95×95×140', 'шт.', 100, 100, null], ['liner', 'Вкладыш антистатический', 'шт.', 100, 100, null], ['liner', 'Вкладыш усиленный', 'шт.', 100, 100, null],
  ['pp-bag', 'ПП-мешок строительный 55×95', 'шт.', 1000, 1000, 820], ['pp-bag', 'ПП-мешок 45×75 белый', 'шт.', 1000, 1000, 1190], ['pp-bag', 'ПП-мешок 50×90 серый', 'шт.', 1000, 1000, 1420], ['pp-bag', 'ПП-мешок 55×105 белый', 'шт.', 1000, 1000, 1680], ['pp-bag', 'ПП-мешок 75×115 зелёный', 'шт.', 100, 100, 1590], ['pp-bag', 'ПП-мешок 90×130 зелёный', 'шт.', 100, 100, null], ['pp-bag', 'ПП-мешок с ПНД-вкладышем', 'шт.', 500, 500, null], ['pp-bag', 'ПП-мешок пищевой', 'шт.', 500, 500, null],
  ['laminated-bag', 'Мешок ламинированный открытый', 'шт.', 500, 500, null], ['laminated-bag', 'Мешок ламинированный с клапаном', 'шт.', 500, 500, null], ['laminated-bag', 'Мешок клапанно-коробчатый', 'шт.', 500, 500, null], ['laminated-bag', 'Мешок ламинированный усиленный', 'шт.', 500, 500, null],
  ['supply', 'Перчатки рабочие с ПВХ-точкой', 'пара', 400, 400, 1850], ['supply', 'Перчатки рабочие без ПВХ', 'пара', 400, 400, 1650], ['supply', 'Стретч-плёнка ручная', 'рулон', 6, 6, null], ['supply', 'Стретч-плёнка машинная', 'рулон', 6, 6, null], ['supply', 'Скотч упаковочный прозрачный', 'рулон', 36, 36, null], ['supply', 'Скотч упаковочный цветной', 'рулон', 36, 36, null],
]

export const demoProducts: readonly Product[] = seeds.map(([category, name, unit, minimumQuantity, quantityStep, price], index) => ({
  id: `demo-${String(index + 1).padStart(2, '0')}`,
  category,
  name,
  unit,
  minimumQuantity,
  quantityStep,
  priceTiers: price === null ? [] : [{ fromQuantity: minimumQuantity, unitPriceKopecks: price }],
  specifications: { source: 'Синтетические демоданные' },
  isArchived: false,
}))
