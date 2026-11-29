import { Minus, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { demoProducts } from '../../entities/catalog/demo-data'
import { lineTotalKopecks, validateQuantity } from '../../entities/catalog/pricing'
import { EmptyState } from '../../shared/ui/EmptyState'
import { useDemoStore } from '../../app/demo-store-context'

const money = (value: number) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' }).format(value / 100)

export function ProductPage() {
  const { id } = useParams()
  const product = demoProducts.find((item) => item.id === id)
  const [quantity, setQuantity] = useState(product?.minimumQuantity ?? 0)
  const { addToCart } = useDemoStore()
  const validation = useMemo(() => product ? validateQuantity(product, quantity) : { valid: false }, [product, quantity])
  if (!product) return <main className="page"><EmptyState title="Товар не найден"><Link className="ui-button" to="/catalog">Вернуться в каталог</Link></EmptyState></main>
  const total = validation.valid ? lineTotalKopecks(product, quantity) : null
  return <main className="product-page"><Link className="text-link" to="/catalog">← Вернуться в каталог</Link><div className="product-detail"><section className="product-drawing"><div className="product-drawing__shape"><b>{product.category === 'fibc' ? 'МКР' : 'ПП'}</b><span>собственная<br />схема</span></div><small>Иллюстрация: собственная техническая схема, не фотография товара</small></section><section><p className="eyebrow">Демонстрационная позиция · {product.category}</p><h1>{product.name}</h1><p className="product-description">Параметры и условия партии показаны для демонстрации интерфейса. Фактическую спецификацию и срок поставки согласует менеджер.</p><dl className="spec-list"><div><dt>Минимальная партия</dt><dd>{product.minimumQuantity.toLocaleString('ru-RU')} {product.unit}</dd></div><div><dt>Кратность</dt><dd>{product.quantityStep.toLocaleString('ru-RU')} {product.unit}</dd></div><div><dt>Источник данных</dt><dd>Синтетические демоданные</dd></div></dl><div className="purchase-box"><label>Количество, {product.unit}<div className="quantity-control"><button onClick={() => setQuantity(Math.max(0, quantity - product.quantityStep))} aria-label="Уменьшить количество"><Minus size={16} /></button><input value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} inputMode="numeric" aria-invalid={!validation.valid} /><button onClick={() => setQuantity(quantity + product.quantityStep)} aria-label="Увеличить количество"><Plus size={16} /></button></div></label>{!validation.valid && <p className="field-error">{quantity < product.minimumQuantity ? `Минимум — ${product.minimumQuantity.toLocaleString('ru-RU')} ${product.unit}` : `Количество должно быть кратно ${product.quantityStep.toLocaleString('ru-RU')}`}</p>}<div className="purchase-total"><span>Стоимость партии</span><strong>{total === null ? 'По запросу' : money(total)}</strong></div><button className="ui-button" disabled={!validation.valid} onClick={() => addToCart(product.id, quantity)}>{total === null ? 'Запросить расчёт' : 'Добавить в демокорзину'}</button></div></section></div></main>
}
