import fibcBlueSeams from '../../assets/products/fibc-blue-seams.png'
import industrialRange from '../../assets/products/industrial-range.png'
import wovenBagOpen from '../../assets/products/woven-bag-open.png'
import wovenBagTies from '../../assets/products/woven-bag-ties.png'
import wovenBagValve from '../../assets/products/woven-bag-valve.png'
import wovenPolypropyleneRoll from '../../assets/products/woven-polypropylene-roll.png'
import filmTape from '../../assets/products/film-tape.png'
import workGloves from '../../assets/products/work-gloves.png'
import type { Product } from './model'

export type ProductImage = { readonly src: string; readonly alt: string }

export function productImage(product: Product): ProductImage {
  if (product.category === 'fibc') return product.name.includes('4-стропный') || product.name.includes('разгрузочным') ? { src: fibcBlueSeams, alt: 'Белый биг-бэг с синими швами' } : { src: industrialRange, alt: 'Промышленные мешки и биг-бэги' }
  if (product.category === 'liner') return { src: wovenPolypropyleneRoll, alt: 'Рулон белого тканого полипропилена' }
  if (product.category === 'laminated-bag') return { src: wovenBagValve, alt: 'Белый тканый мешок с клапаном' }
  if (product.category === 'pp-bag') return product.name.includes('вкладышем') ? { src: wovenBagTies, alt: 'Белый плетёный мешок с завязками' } : { src: wovenBagOpen, alt: 'Белый плетёный мешок' }
  return product.name.includes('Перчатки') ? { src: workGloves, alt: 'Рабочие перчатки' } : { src: filmTape, alt: 'Стретч-плёнка и упаковочный скотч' }
}
