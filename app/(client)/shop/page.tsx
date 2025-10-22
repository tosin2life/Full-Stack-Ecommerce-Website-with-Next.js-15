import { getBrands, getCategories } from "@/sanity/queries";
import React from "react";
import Shop from "@/components/Shop";

export default async function ShopPage() {
  const categories = await getCategories();
  const brands = await getBrands();

  return (
    <div>
      <Shop categories={categories} brands={brands} />
    </div>
  );
}
