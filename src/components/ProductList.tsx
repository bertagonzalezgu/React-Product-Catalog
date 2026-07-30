import ProductCard from "./ProductCard";
import DataProducts from '../data/products.json'

export default function ProductList(){

    const productsList = DataProducts.products.map(product => 
        <li key={product.id}><ProductCard productId={product.id} imageProduct={product.image}/></li>
    )

    console.log(productsList)

    return (
        <section>
            <h1>Product Catalog</h1>
            <ul>
                {productsList}
            </ul>
        </section>
    )
}