import { useNavigate, useParams } from "react-router"
import DataProducts from '../data/products.json'

export default function ProductDetail(){

    const {productId} = useParams()
    const navigate = useNavigate()

    const product = DataProducts.products.find(p => p.id === productId)

    if(!product){
        return (
            <div className="text-center py-20">
                <p className="text-gray-500 text-lg mb-4">No se han encontrado resultados</p>
                <button 
                    onClick={() => navigate('/')}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Volver al inicio
                </button>
            </div>
        )
    }

    return (
        <section className="max-w-4xl mx-auto px-4 py-12">
            <div className="p-6 flex flex-row gap-8 items-center">
                <div className="w-full flex justify-center p-4">
                    <img src={product.image} alt={product.title} className="object-contain h-150 w-full" />
                </div>
                <div className="w-full flex flex-col justify-between space-y-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h2>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">{product.description}</p>
                        <span className="text-2xl font-extrabold text-black block">${product.price}</span>
                    </div>
                    <button 
                        onClick={() => navigate('/')}
                        className="self-start px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center gap-2">← Volver
                    </button>
                </div>
            </div>
        </section>
    )
}