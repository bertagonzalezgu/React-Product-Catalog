import { Routes, Route } from 'react-router'
import ProductList from '../components/ProductList'
import ProductDetail from '../components/ProductDetail'

export default function App(){
    return (
        <Routes>
            <Route path='/' element={<ProductList/>}/>
            <Route path='/:productId' element={<ProductDetail/>}/>
        </Routes>
    )
}