export interface Product{
    id: string;
    title: string;
    price: number;
    description: string;
    image: string;
    category: string
}

export interface ProductCardProps{
    productId: string;
    imageProduct: string
}