import { useNavigate, useParams } from "react-router"
import DataProducts from '../data/products.json'

export default function ProductDetail(){

    const {productId} = useParams()
    const navigate = useNavigate()

    console.log("ID de la URL (params):", productId, typeof productId);
    console.log("IDs disponibles al JSON:", DataProducts.products.map(p => ({ id: p.id, type: typeof p.id })));

    const product = DataProducts.products.find(p => p.id === productId)

    if(!product){
        return <p>No se han encontrado resultados</p>
    }

    return (
            <section>
                <div>
                    <img src={product.image} alt="" />
                </div>
                <div>
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <span>{product.price}</span>
                    <button onClick={() => navigate('/')}>Volver</button>
                </div>
            </section>
    )
}