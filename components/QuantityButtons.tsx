import { Product } from "@/sanity.types";
import useStore from "@/store";
import React from "react";
import { Button } from "./ui/button";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface Props {
  product: Product;
  className?: string;
}

const QuantityButtons = ({ product, className }: Props) => {
  const { addToCart, decreaseQuantity, getItemCount } = useStore();
  const itemCount = getItemCount(product._id);
  const isOutOfStock = (product?.stock ?? 0) <= 0;

  const handleRemoveFromCart = () => {
    if (itemCount > 0) {
      decreaseQuantity(product);
      if (itemCount > 1) {
        toast.success("Quantity Decreased Successfully");
      } else {
        toast.success(
          `${product?.name?.substring(0, 12)}... removed from cart`
        );
      }
    }
  };
  const handleAddToCart = () => {
    if ((product?.stock ?? 0) > itemCount) {
      addToCart(product);
      toast.success("Quantity Increased successfully!");
    } else {
      toast.error("Can not add more than available stock");
    }
  };

  return (
    <div className={cn("flex items-center gap-1 pb-1 text-base", className)}>
      <Button
        variant="outline"
        size="icon"
        onClick={handleRemoveFromCart}
        disabled={itemCount === 0 || isOutOfStock}
        className="w-6 h-6 border-[1px] border-shop_dark_green/20 hoverEffect"
      >
        <Minus />
      </Button>
      <span className="text-shop_dark_green text-sm font-semibold w-6 text-center">
        {itemCount}
      </span>
      <Button
        variant="outline"
        size="icon"
        onClick={handleAddToCart}
        disabled={isOutOfStock || itemCount >= (product?.stock ?? 0)}
        className="w-6 h-6 border-[1px] border-shop_dark_green/20 hoverEffect"
      >
        <Plus />
      </Button>
    </div>
  );
};

export default QuantityButtons;
