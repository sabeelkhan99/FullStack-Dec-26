import { ProductType } from "@/types/product"
import Image from "next/image"

interface ProductProps{
    product: ProductType
}

function Product({ product }: ProductProps) {
  return (
      <figure className="border border-gray-200 w-3xs p-2">
          <Image className="h-40 w-30" src={product.images[0]} alt={ product.title } height={150} width={100}/>
          <figcaption>
              <h3>{product.title}</h3>
              <h3>{product.price}</h3>
              <p>{ product.description }</p>
        </figcaption>
      </figure>
  )
}

export default Product