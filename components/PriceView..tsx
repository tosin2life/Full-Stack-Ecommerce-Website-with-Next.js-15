import React from "react";
import PriceFormatter from "./PriceFormatter";
interface PriceViewProps {
  price?: number;
  discount?: number;
  className?: string;
}
export default function PriceView({
  price,
  discount,
  className,
}: PriceViewProps) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <PriceFormatter amount={price} className={"text-shop_dark_green"} />
      {price && discount && (
        <PriceFormatter
          amount={price + (discount * price) / 100}
          className="line-through font-normal text-shop_light_text"
        />
      )}
    </div>
  );
}
