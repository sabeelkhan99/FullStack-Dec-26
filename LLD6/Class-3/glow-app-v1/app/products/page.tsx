import Product from "@/components/Product";
import { fetchAllProductCategories, fetchProducts, fetchProductsByCategory } from "@/lib/product";
import { ProductResponseType } from "@/types/product";
import Link from "next/link";

interface ProductsPageProps{
    searchParams: Promise<{
        category?: string
    }>
}

async function ProductsPage({ searchParams }: ProductsPageProps) {
    const { category } = await searchParams;
    const categories = await fetchAllProductCategories();

    const data: ProductResponseType = category ?
        await fetchProductsByCategory(category) : await fetchProducts()

    return (
        <div>
            <ul className="flex flex-wrap">
                {
                    categories.map((category) => {
                        return <Link key={ category.name } href={`/products?category=${encodeURIComponent(category.slug)}`}>
                            <li className="border m-2 p-1">{category.name}</li>
                        </Link> 
                    })
                }
            </ul>
            <div className="flex flex-wrap gap-2">


                {
                    data.products.map((product) => {
                        return <Link key={product.id} href={`/products/${product.id}`}>
                            <Product product={product} />
                        </Link>
                    })
                }
            </div>
        </div>

    )
}

export default ProductsPage