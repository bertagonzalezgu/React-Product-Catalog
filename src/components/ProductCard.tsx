import type { Product } from '../types/product.types'

interface ProductCardProps{
    product: Product
}

export default function ProductCard({product}: ProductCardProps){

    return (
        <section>
            <div>
                <img src={product.image} alt="" />
            </div>
            <div>
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                <span>{product.price}</span>
            </div>
        </section>
    )
}