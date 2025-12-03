"use client";

import React, { useState, useEffect } from "react";
import useStore from "@/store";
import { Product } from "@/sanity.types";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { X, ShoppingCart, Heart } from "lucide-react";
import PriceFormatter from "./PriceFormatter";
import { Button } from "./ui/button";
import Container from "./Container";
import Title from "./Title";
import toast from "react-hot-toast";
import ConfirmationDialog from "./ConfirmationDialog";

const WishListProducts = () => {
  const { getFavouriteItems, removeFromFavourite, addToCart, resetFavourite } =
    useStore();
  const favouriteItems = getFavouriteItems?.() || [];
  const [isMounted, setIsMounted] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const [visibleCount, setVisibleCount] = useState(5);
  const visibleItems = favouriteItems.slice(0, visibleCount);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleRemoveClick = (product: Product) => {
    setProductToDelete(product);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (productToDelete) {
      removeFromFavourite(productToDelete);
      toast.success("Product removed from wishlist");
      setDeleteDialogOpen(false);
      setProductToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setProductToDelete(null);
  };

  const handleResetWishlistClick = () => {
    setResetDialogOpen(true);
  };

  const handleConfirmReset = () => {
    resetFavourite();
    toast.success("Wishlist cleared successfully");
    setResetDialogOpen(false);
  };

  const handleCancelReset = () => {
    setResetDialogOpen(false);
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  if (!isMounted) {
    return (
      <Container>
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-darkColor"></div>
        </div>
      </Container>
    );
  }

  if (favouriteItems.length === 0) {
    return (
      <Container>
        <div className="flex flex-col items-center justify-center py-20">
          <Heart className="w-20 h-20 text-gray-300 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">
            Your wishlist is empty
          </h2>
          <p className="text-gray-500 mb-6">
            Save your favorite items to buy them later
          </p>
          <Link href="/shop">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <div className="bg-gray-50 pb-10 md:pb-10">
      <Container>
        <div className="flex items-center justify-between py-5">
          <div className="flex items-center gap-2">
            <Heart className="text-darkColor" />
            <Title>My Wishlist ({favouriteItems.length})</Title>
          </div>
          {favouriteItems.length > 0 && (
            <Button
              onClick={handleResetWishlistClick}
              variant="destructive"
              size="sm"
            >
              Clear Wishlist
            </Button>
          )}
        </div>

        <div className="md:hidden space-y-4">
          {visibleItems.map((product) => (
            <div
              key={product._id}
              className="bg-white border rounded-lg p-4 relative"
            >
              <button
                onClick={() => handleRemoveClick(product)}
                className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded-full"
                aria-label="Remove from wishlist"
              >
                <X className="w-5 h-5 text-gray-500 hover:text-red-600" />
              </button>

              <div className="flex gap-4 mb-4">
                {product?.images && (
                  <Link
                    href={`/product/${product?.slug?.current}`}
                    className="flex-shrink-0"
                  >
                    <Image
                      src={urlFor(product.images[0]).url()}
                      alt={product.name ?? ""}
                      width={80}
                      height={80}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                  </Link>
                )}
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${product?.slug?.current}`}>
                    <h3 className="font-semibold text-sm line-clamp-2 hover:text-darkColor">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-gray-500 capitalize mt-1">
                    {product?.categories && product.categories.length > 0
                      ? product.categories
                          .map((category) => {
                            if (typeof category === "string") {
                              return category;
                            }
                            if (
                              category &&
                              typeof category === "object" &&
                              "title" in category
                            ) {
                              return category.title;
                            }
                            return null;
                          })
                          .filter(Boolean)
                          .join(", ")
                      : "Uncategorized"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                <div>
                  <span className="text-gray-500">Type: </span>
                  <span className="font-medium capitalize">
                    {product.variant || "N/A"}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Status: </span>
                  <span
                    className={`font-medium ${
                      (product?.stock ?? 0) > 0
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {(product?.stock ?? 0) > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <PriceFormatter
                  amount={product.price ?? 0}
                  className="font-bold text-lg"
                />
                <Button
                  onClick={() => handleAddToCart(product)}
                  size="sm"
                  className="gap-1"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block bg-white border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">
                    Image
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">
                    Product
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">
                    Category
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">
                    Type
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">
                    Price
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-gray-700">
                    Action
                  </th>
                  <th className="text-center px-4 py-3 text-sm font-semibold text-gray-700">
                    Remove
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleItems.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b last:border-b-0 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-4">
                      {product?.images && (
                        <Link
                          href={`/product/${product?.slug?.current}`}
                          className="block"
                        >
                          <Image
                            src={urlFor(product.images[0]).url()}
                            alt={product.name ?? ""}
                            width={60}
                            height={60}
                            className="w-16 h-16 object-cover rounded-md border"
                          />
                        </Link>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <Link href={`/product/${product?.slug?.current}`}>
                        <h3 className="font-semibold text-sm line-clamp-2 hover:text-darkColor max-w-xs">
                          {product.name}
                        </h3>
                      </Link>
                    </td>

                    <td className="px-4 py-4">
                      <span className="text-sm text-gray-600 capitalize">
                        {product?.categories && product.categories.length > 0
                          ? product.categories
                              .map((category) => {
                                if (typeof category === "string") {
                                  return category;
                                }
                                if (
                                  category &&
                                  typeof category === "object" &&
                                  "title" in category
                                ) {
                                  return category.title;
                                }
                                return null;
                              })
                              .filter(Boolean)
                              .join(", ")
                          : "Uncategorized"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span className="text-sm text-gray-600 capitalize">
                        {product.variant || "N/A"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`text-sm font-medium px-2 py-1 rounded-full ${
                          (product?.stock ?? 0) > 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {(product?.stock ?? 0) > 0
                          ? "In Stock"
                          : "Out of Stock"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <PriceFormatter
                        amount={product.price ?? 0}
                        className="font-bold text-base"
                      />
                    </td>

                    <td className="px-4 py-4">
                      <Button
                        onClick={() => handleAddToCart(product)}
                        size="sm"
                        className="gap-1 whitespace-nowrap"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </Button>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <button
                        onClick={() => handleRemoveClick(product)}
                        className="p-2 hover:bg-red-50 rounded-full transition-colors inline-flex items-center justify-center"
                        aria-label="Remove from wishlist"
                      >
                        <X className="w-5 h-5 text-gray-500 hover:text-red-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center justify-center mt-3 gap-2">
          {visibleCount < favouriteItems.length && (
            <Button
              variant="default"
              onClick={() =>
                setVisibleCount((c) => Math.min(c + 5, favouriteItems.length))
              }
            >
              Load More
            </Button>
          )}
          {visibleCount > 5 && (
            <Button
              variant="secondary"
              onClick={() => setVisibleCount((c) => Math.max(c - 5, 5))}
            >
              Show less
            </Button>
          )}
        </div>

        <ConfirmationDialog
          open={deleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          title="Remove from Wishlist"
          description={
            <>
              Are you sure you want to remove{" "}
              <span className="font-semibold text-foreground">
                {productToDelete?.name}
              </span>{" "}
              from your wishlist?
            </>
          }
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          confirmText="Remove"
          confirmIcon={<X className="w-4 h-4" />}
          variant="destructive"
        />

        <ConfirmationDialog
          open={resetDialogOpen}
          onOpenChange={setResetDialogOpen}
          title="Clear Wishlist"
          description="Are you sure you want to remove all items from your wishlist? This action cannot be undone."
          onConfirm={handleConfirmReset}
          onCancel={handleCancelReset}
          confirmText="Clear Wishlist"
          confirmIcon={<Heart className="w-4 h-4" />}
          variant="destructive"
        />
      </Container>
    </div>
  );
};

export default WishListProducts;
