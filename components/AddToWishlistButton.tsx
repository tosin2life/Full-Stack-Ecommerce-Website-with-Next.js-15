import { Product } from "@/sanity.types";
import { Heart } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";

export default function AddToWishlistButton({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  return (
    <div className={cn("absolute top-2 right-2 z-10", className)}>
      <button className="p-2.5 rounded-full bg-shop_lighter_bg hover:bg-shop_dark_green hover:text-white hoverEffect">
        <Heart size={15} />
      </button>
    </div>
  );
}
