import ProductCard from "./ProductCard";
import DataProducts from '../data/products.json'
import { Product } from "../types/product.types";
import { useState, useEffect } from "react";

export default function ProductList(){

    const productsList = DataProducts.products.map(product => 
        <li key={product.id} className="list-none">
            <ProductCard productId={product.id} imageProduct={product.image}/>
        </li>
    )

    const [products, setProducts] = useState<Product[]>(() => {
    const stored = localStorage.getItem("products")
    return stored ? JSON.parse(stored) : []
    });

    useEffect(() => {localStorage.setItem("products", JSON.stringify(products))}, [products]);

    return (
        <section className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Product Catalog</h1>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {productsList}
            </ul>
        </section>
    )
}