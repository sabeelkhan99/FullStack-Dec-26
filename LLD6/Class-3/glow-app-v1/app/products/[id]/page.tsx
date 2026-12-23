import { fetchProductById } from "@/lib/product";
import Image from "next/image";

interface ShowProductPageProps {
    params: Promise<{
        id: number
    }>
}

export const generateStaticParams = () => {
    return [{'id': '1'},{'id': '2'},{'id': '3'},{'id': '4'},{'id': '5'}]
}

async function ShowProductPage({ params }: ShowProductPageProps) {
    
    const { id } = await params;
   
    const product = await fetchProductById(id);
    return (
        <figure className="border border-gray-200 w-3xs p-2">
            <Image className="h-40 w-30" src={product.images[0]} alt={product.title} height={150} width={100} />
            <figcaption>
                <h3>{product.title}</h3>
                <h3>{product.price}</h3>
                <p>{product.description}</p>
            </figcaption>
        </figure>
    )
}

export default ShowProductPage