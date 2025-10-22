"use client";
import { Category, Product } from "@/sanity.types";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { client } from "@/sanity/lib/client";
import ProductCard from "./ProductCard";
import { Loader2 } from "lucide-react";
import NoProductAvailable from "./NoProductAvailable";

interface CategoryProductsProps {
  categories: Category[];
  slug: string;
}

export default function CategoryProducts({
  categories,
  slug,
}: CategoryProductsProps) {
  const [currentSlug, setCurrentSlug] = useState(slug);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCategoryChange = (newSlug: string) => {
    if (newSlug === currentSlug) return; // Prevent unnecessary updates
    setCurrentSlug(newSlug);
    router.push(`/category/${newSlug}`, { scroll: false }); // Update URL without
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      // Find the category by slug first, then get its _id
      const categoryQuery = `*[_type == "category" && slug.current == $slug][0]`;
      const category = await client.fetch(categoryQuery, { slug: currentSlug });

      if (!category) {
        setProducts([]);
        return;
      }

      // Now fetch products that reference this category
      const query = `*[_type == "product" && references($categoryId)] | order(name asc){
        ...,"categories": categories[]->title
      }`;
      const params = { categoryId: category._id };
      const response = await client.fetch(query, params);
      console.log(response);
      setProducts(response);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, [currentSlug]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="py-5 flex fles-col md:flex-row items-start gap-5">
      <div className="flex flex-col md:min-w-40 border">
        {categories.map((category) => (
          <Button
            key={category._id}
            onClick={() =>
              handleCategoryChange(category?.slug?.current as string)
            }
            className={`bg-transparent border-0 p-0  rounded-none text-darkColor shadow-none hover:bg-shop_orange hover:text-white font-semibold hoverEffect border-b last:border-b-0 transition-colors capitalize ${category?.slug?.current === currentSlug && "bg-shop_orange text-white border-shop_orange"}`}
          >
            <p className="w-full text-left px-2">{category?.title}</p>
          </Button>
        ))}
      </div>

      <div className="flex-1">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="flex items-center gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-shop_light_green" />
              <p className="text-lg text-shop_light_text">
                Products are loading...
              </p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <NoProductAvailable />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product) => (
              <ProductCard key={product?._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
