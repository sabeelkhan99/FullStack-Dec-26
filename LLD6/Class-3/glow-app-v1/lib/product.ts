import "server-only";

import { CategoryType, ProductResponseType, ProductType } from "@/types/product";

const API_BASE_URL = "https://dummyjson.com"

export async function fetchProducts(): Promise<ProductResponseType> {
    const res = await fetch(`${API_BASE_URL}/products`);
    const data: ProductResponseType = await res.json();
    return data;
}

export async function fetchProductById(id: number): Promise<ProductType> {
     console.log("calling show product for id " + id);
    const res = await fetch(`${API_BASE_URL}/products/${id}`);
    const product: ProductType = await res.json();
    return product;
}

export async function fetchAllProductCategories(): Promise<CategoryType[]> {
    const res = await fetch(`${API_BASE_URL}/products/categories`);
    const data: CategoryType[] = await res.json();
    return data;
}

export async function fetchProductsByCategory(category: string): Promise<ProductResponseType> {
    const res = await fetch(`${API_BASE_URL}/products/category/${category}`);
    const data: ProductResponseType = await res.json();
    return data;
}