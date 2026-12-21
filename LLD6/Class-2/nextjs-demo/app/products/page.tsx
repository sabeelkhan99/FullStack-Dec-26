import Product from "@/components/Product";
import { ProductType } from "@/types/product";

async function ProductPage() {
    const res = await fetch("https://fakestoreapi.com/products");
    const products: ProductType[] = await res.json();

    return (
        <>
            {
                products.map((product) => {
                    return <Product key={product.id } product={product}/>
                })
            }
        </>
    )
}

export default ProductPage