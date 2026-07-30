import type { ProductCardProps } from '../types/product.types'
import { Link } from 'react-router'

export default function ProductCard({productId, imageProduct}: ProductCardProps){

    return (
        <Link to={`/${productId}`}>
                <img src={imageProduct} alt="" className="object-contain h-fit w-fit hover:scale-105 transition-transform duration-200" />  
        </Link>        
    )
}