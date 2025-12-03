"use client";
import useStore from "@/store";
import { Heart } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Product } from "@/sanity.types";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

interface FavouriteButtonProps {
  showProductCount?: boolean;
  productCount?: number;
  product?: Product;
}
export default function FavoriteButton({
  showProductCount,
  product,
}: FavouriteButtonProps) {
  const favouriteProducts = useStore((state) => state.favouriteProducts);
  const { addToFavourite } = useStore();
  const handleAddToFavourite = () => {
    if (product) {
      const isFavourite = favouriteProducts.some((p) => p._id === product._id);
      addToFavourite(product);

      if (isFavourite) {
        toast.success(
          `${product.name?.substring(0, 15)} removed from favorites`
        );
      } else {
        toast.success(`${product.name?.substring(0, 15)} added to favorites`);
      }
    }
  };

  const isFavourite = product
    ? favouriteProducts.some((p) => p._id === product._id)
    : false;

  return (
    <>
      {!showProductCount ? (
        <Link href={"/wishlist"} className="group relative">
          <Heart className="w-5 h-5 hover:text-shop_light_green hoverEffect" />
          <span className="absolute -top-1 -right-1 bg-shop_dark_green text-white h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center">
            {favouriteProducts.length}
          </span>
        </Link>
      ) : (
        <button
          onClick={handleAddToFavourite}
          className="group relative hover:text-shop_light_green hoverEffect border border-shop_light_green/80 hover:border-shop_light_green p-1.5 rounded-sm"
        >
          <Heart
            className={cn(
              "hoverEffect mt-.5 w-5 h-5",
              isFavourite
                ? "text-red-500 fill-red-500"
                : "text-shop_light_green/80 group-hover:text-shop_light_green"
            )}
          />
        </button>
      )}
    </>
  );
}
