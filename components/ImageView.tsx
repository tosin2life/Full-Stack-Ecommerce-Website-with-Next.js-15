// components/ImageView.tsx
"use client";
import type { Product } from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import React, { useState } from "react";

type SanityImage = NonNullable<Product["images"]>[number];

interface ImageViewProps {
  images: SanityImage[]; // array of image objects
  stock: number; // number of items in stock
}

export default function ImageView({ images, stock }: ImageViewProps) {
  const [activeImage, setActiveImage] = useState<SanityImage | null>(
    images[0] ?? null
  );

  return (
    <div className="w-full md:w-1/2 space-y-2 md:space-y-4">
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-h-[550px] min-h-[450px] border border-darkColor/10 rounded-md group overflow-hidden"
        >
          {activeImage && (
            <Image
              src={urlFor(activeImage).url()}
              alt="productImage"
              width={700}
              height={700}
              priority
              className={`w-full h-96 max-h-[550px] min-h-[500px] object-contain group-hover:scale-110 hoverEffect rounded-md ${
                stock === 0 ? "opacity-50" : ""
              }`}
            />
          )}
        </motion.div>
      </AnimatePresence>
      {
        <div className="grid grid-cols-6 gap-2 h-20 md:h-24">
          {images.map((image) => (
            <button
              key={image._key}
              className={`cursor-pointer border rounded-md overflow-hidden ${activeImage?._key === image._key ? "border-darkColor opacity-100" : " opacity-80"}`}
              onClick={() => setActiveImage(image)}
            >
              <Image
                src={urlFor(image).url()}
                alt="productImage"
                width={100}
                height={100}
                className="w-full h-auto object-contain"
              />
            </button>
          ))}
        </div>
      }
    </div>
  );
}
