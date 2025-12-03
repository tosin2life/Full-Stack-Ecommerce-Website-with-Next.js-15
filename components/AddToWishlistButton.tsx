"use client";
import { Product } from "@/sanity.types";
import { Heart } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";
import useStore from "@/store";
import toast from "react-hot-toast";

export default function AddToWishlistButton({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const { favouriteProducts, addToFavourite } = useStore();
  const isFavourite = favouriteProducts.some((p) => p._id === product._id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToFavourite(product);

    if (isFavourite) {
      toast.success(`${product.name?.substring(0, 15)} removed from favorites`);
    } else {
      toast.success(`${product.name?.substring(0, 15)} added to favorites`);
    }
  };

  return (
    <div className={cn("absolute top-2 right-2 z-10", className)}>
      <button
        onClick={handleClick}
        // className="p-2.5 rounded-full bg-shop_lighter_bg hover:bg-shop_dark_green hover:text-white hoverEffect"
        className={cn(
          "p-2.5 rounded-full bg-shop_lighter_bg hover:bg-shop_dark_green hover:text-white hoverEffect",
          isFavourite && "bg-red-50 text-red-500"
        )}
      >
        <Heart size={15} fill={isFavourite ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
