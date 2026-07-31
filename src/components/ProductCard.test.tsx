import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ProductCard from './ProductCard'
import { MemoryRouter } from 'react-router'
import { ProductCardProps } from '../types/product.types'

function renderProductCard({productId, imageProduct}: ProductCardProps){
    return render(
    <MemoryRouter>
        <ProductCard productId={productId} imageProduct={imageProduct}/>
    </MemoryRouter>
    );    
}

describe('ProductCard.tsx', () => {
    it('contiene el enlace de la ruta al detalle', () => {
        renderProductCard({
            productId: "1",
            imageProduct: "/src/assets/img/img_pants-negros.jpg"
        });

        const link = screen.getByRole('link')
        expect(link).not.toBeNull()
        expect(link.getAttribute('href')).toBe('/1')
    })
})