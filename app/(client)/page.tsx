import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import HomeCategories from "@/components/HomeCategories";
import ShopByBrands from "@/components/ShopByBrands";
import ProductGrid from "@/components/ProductGrid";
import { getCategories } from "@/sanity/queries";
import LatestBlog from "@/components/LatestBlog";
import React from "react";

export default async function Home() {
  const categories = await getCategories();
  // console.log(categories);
  return (
    <Container>
      <div className="">
        <HomeBanner />
        <ProductGrid />
        <HomeCategories categories={categories} />
        <ShopByBrands />
        <LatestBlog />
      </div>
    </Container>
  );
}
