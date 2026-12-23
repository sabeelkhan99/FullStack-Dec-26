"use client"

import { fetchProductById } from "@/lib/product";
import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
    "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
    "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
    "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
    "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
    "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp"
]

function SlideShow() {
    
    const [currIdx, setCurrIdx] = useState<number>(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrIdx((prevIdx) => {
                return prevIdx < images.length-1 ? prevIdx+1 : 0
            })
        }, 3000);

        return ()=> clearInterval(intervalId)
    }, []);

    return (
        <div className="border">
            <Image src={ images[currIdx] } alt="this is a slide show for products" height={400} width={500}/>
        </div>
    )
}

export default SlideShow