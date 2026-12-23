
export interface ProductResponseType {
    products: ProductType[];
    total: number;
    skip: number;
    limit: number;
}

export interface ProductType {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    brand?: string;
    thumbnail: string;
    images: string[];
}

export interface CategoryType{
    slug: string,
    name: string,
    url: string
}