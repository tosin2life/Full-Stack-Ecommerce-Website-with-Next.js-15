import { Product } from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";
import { Flame, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import AddToWishlistButton from "./AddToWishlistButton";
import Title from "./Title";
import PriceView from "./PriceView.";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  const renderStatusBadge = () => {
    switch (product?.status) {
      case "sale":
        return (
          <p className="absolute top-2 left-2 z-10 text-xs border border-darkColor/50 px-2 rounded-full group-hover:border-shop_light_green group-hover:text-shop_light_green hoverEffect">
            Sale
          </p>
        );
      case "new":
        return (
          <p className="absolute top-2 left-2 z-10 text-xs border border-darkColor/50 px-2 rounded-full group-hover:border-shop_light_green group-hover:text-shop_light_green hoverEffect">
            New Arrivals!
          </p>
        );
      case "hot":
        return (
          <Link
            href={"/deal"}
            className="absolute top-2 left-2 z-10 text-xs border border-shop_orange/50 p-1 rounded-full group-hover:border-shop_orange hover:text-shop_dark_green hoverEffect"
          >
            <Flame
              size={18}
              fill="#fb6c08"
              className="text-shadow-shop_orange/50 group-hover:text-shop_orange hoverEffect"
            />
          </Link>
        );
      default:
        return null;
    }
  };

  return (
    <div className="text-sm border-[1px] border-dark_blue/20 rounded-md bg-white group">
      <div className="relative group overflow-hidden bg-shop_light_bg">
        {product.images && (
          <Link href={`/product/${product.slug?.current}`}>
            <Image
              src={urlFor(product?.images[0]).url()}
              alt="ProductImage"
              loading="lazy"
              width={700}
              height={700}
              className={`w-full h-64 object-contain overflow-hidden transition-transform bg-shop_light_bg duration-500 
              ${product?.stock !== 0 ? "group-hover:scale-105" : "opacity-50"}`}
            />
          </Link>
        )}
        {renderStatusBadge()}
        <AddToWishlistButton product={product} className="text-red" />
      </div>
      <div className="p-3 flex flex-col gap-2">
        {product?.categories && product.categories.length > 0 && (
          <p className="uppercase text-xs text-shop_light_text line-clamp-1">
            {product.categories
              .map((category) => {
                // Handle when categories are strings (from ProductGrid query)
                if (typeof category === "string") {
                  return category;
                }
                // Handle populated categories with title property
                if (
                  category &&
                  typeof category === "object" &&
                  "title" in category
                ) {
                  return category.title;
                }
                // Handle reference categories (fallback)
                return null;
              })
              .filter((title) => title !== null) // Remove fallback entries
              .join(", ")}
          </p>
        )}
        <Title className="text-sm line-clamp-1">{product.name}</Title>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                size={13}
                className={
                  i < 4 ? "text-shop_lighter_green" : "text-shop_lighter_text"
                }
                fill={i < 4 ? "#93d991" : "#ababab"}
              />
            ))}
          </div>
          <p className="text-shop_light_text text-sm tracking-wide">
            4 reviews
          </p>
        </div>
        <div className="flex items-center gap-2">
          <p className="font-medium">In Stock</p>
          <p
            className={`${product.stock === 0 ? "text-red-500" : "text-shop_light_green font-semibold"}`}
          >
            {(product.stock as number) > 0 ? product.stock : "Out of Stock"}
          </p>
        </div>
        <PriceView price={product.price} discount={product.discount} />
        <AddToCartButton product={product} className="w-36 rounded-full" />
      </div>
    </div>
  );
}
