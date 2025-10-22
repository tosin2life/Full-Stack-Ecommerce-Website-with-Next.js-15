"use client";
import React, { useEffect, useState, useCallback } from "react";
import { Category, Brand, Product } from "@/sanity.types";
import Container from "./Container";
import Title from "./Title";
import { useSearchParams } from "next/navigation";
import CategoryList from "./shop/CategoryList";
import BrandList from "./shop/BrandList";
import PriceList from "./shop/PriceList";
import { client } from "@/sanity/lib/client";
import { Loader2 } from "lucide-react";
import ProductCard from "./ProductCard";
import NoProductAvailable from "./NoProductAvailable";

interface ShopProps {
  categories: (Category & { productCount: number })[];
  brands: Brand[];
  products?: Product[];
}

const Shop = ({ categories, brands, products }: ShopProps) => {
  const searchParams = useSearchParams();
  const categoryParams = searchParams.get("category");
  const brandParams = searchParams.get("brand");
  const [loading, setLoading] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(
    products || []
  );
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    categoryParams || null
  );
  const [selectedBrand, setSelectedBrand] = useState<string | null>(
    brandParams || null
  );
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      let minPrice = 0;
      let maxPrice = 10000;

      if (selectedPrice) {
        const [min, max] = selectedPrice.split("-");
        minPrice = parseInt(min);
        maxPrice = parseInt(max);
      }

      // GROQ query for filtered products
      const query = `*[_type == "product" 
        ${selectedCategory ? '&& references(*[_type == "category" && slug.current == $category]._id)' : ""}
        ${selectedBrand ? '&& references(*[_type == "brand" && slug.current == $brand]._id)' : ""}
        ${selectedPrice ? "&& price >= $minPrice && price <= $maxPrice" : ""}
      ] | order(name asc) {
        ...,
        "categories": categories[]->{
          _id,
          title,
          slug
        },
        "brand": brand->{
          _id,
          title,
          slug,
          description,
          image
        },
        images[]{
          ...,
          "url": asset->url
        }
      }`;

      const data = await client.fetch(query, {
        category: selectedCategory,
        brand: selectedBrand,
        minPrice: minPrice,
        maxPrice: maxPrice,
      });

      setFilteredProducts(data);
      console.log("Fetched products:", data);
      console.log("First product categories:", data?.[0]?.categories);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, selectedBrand, selectedPrice]);

  // Fetch products when filters change
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts, selectedCategory, selectedBrand, selectedPrice]);

  return (
    <div>
      <Container className="mt-5">
        <div className="sticky top-0 z-10 mb-5">
          <div className="flex items-center justify-between">
            <Title className="text-lg uppercase tracking-wide">
              Get the products as your needs
            </Title>
            {(selectedCategory !== null ||
              selectedBrand !== null ||
              selectedPrice !== null) && (
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedBrand(null);
                  setSelectedPrice(null);
                }}
                className="text-shop_dark_green underline text-sm mt-2 font-medium hover:text-darkRed hoverEffect"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-5 border-t border-shop_dark_green/50 pt-5">
          <div className="md:sticky md:top-20 md:self-start md:h-[calc(100vh-160px)] md:overflow-y-auto md:min-w-64 pb-5 md:border-r border-r-shop_btn_dark_green/50 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <CategoryList
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
            <BrandList
              brands={brands}
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
            />
            <PriceList
              selectedPrice={selectedPrice}
              setSelectedPrice={setSelectedPrice}
            />
          </div>
          <div className="flex-1 pt-5">
            <div className="h-[calc(100vh-160px)] overflow-y-auto pr-2 scrollbar-hide">
              {loading ? (
                <div className="p-20 flex flex-col gap-2 items-center justify-center bg-white">
                  <Loader2 className="w-10 h-10 text-shop_dark_green animate-spin" />
                  <p className="font-semibold tracking-wide text-base">
                    Product is loading . . .
                  </p>
                </div>
              ) : filteredProducts?.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
                  {filteredProducts?.map((product) => (
                    <ProductCard key={product?._id} product={product} />
                  ))}
                </div>
              ) : (
                <NoProductAvailable className="bg-white mt-0" />
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Shop;
