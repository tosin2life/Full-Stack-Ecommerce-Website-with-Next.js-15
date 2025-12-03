"use client";

import Container from "@/components/Container";
import EmptyCart from "@/components/EmptyCart";
import NoAccess from "@/components/NoAccess";
import Title from "@/components/Title";
import { Product } from "@/sanity.types";
import useStore from "@/store";
import { useAuth } from "@clerk/nextjs";
import { ShoppingBag, Trash, Truck, Store } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import AddToWishlistButton from "@/components/AddToWishlistButton";
import PriceFormatter from "@/components/PriceFormatter";
import QuantityButtons from "@/components/QuantityButtons";
import ConfirmationDialog from "@/components/ConfirmationDialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const CartPage = () => {
  const { deleteCartProduct, getSubTotalPrice, resetCart, getGroupedItems } =
    useStore();
  const groupedItems = getGroupedItems();
  const { isSignedIn, isLoaded } = useAuth();

  // Add this state for delivery option
  const [deliveryOption, setDeliveryOption] = useState<
    "lagos" | "outside-lagos" | "pickup"
  >("lagos");

  // Delete confirmation modal states
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  // Reset cart confirmation modal state
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  // Define delivery options with prices
  const deliveryOptions = {
    lagos: {
      label: "Standard Shipping Within Lagos",
      price: 6,
      duration: "2 - 3 business days",
    },
    "outside-lagos": {
      label: "Standard Shipping Outside Lagos",
      price: 10,
      duration: "4 - 5 business days",
    },
    pickup: { label: "Store Pickup", price: 0, duration: "No cost" },
  };

  // Calculate discount from all products
  const calculateTotalDiscount = () => {
    return Object.values(groupedItems).reduce(
      (totalDiscount, { product, quantity }) => {
        const productDiscount = product?.discount || 0;
        const productPrice = product?.price || 0;
        // Calculate discount amount: (price * discount% / 100) * quantity
        const discountAmount =
          ((productPrice * productDiscount) / 100) * quantity;
        return totalDiscount + discountAmount;
      },
      0
    );
  };

  // Calculate subtotal (original prices without discount)
  const subtotal = getSubTotalPrice();
  const discount = calculateTotalDiscount();
  const shippingCost = deliveryOptions[deliveryOption].price;
  const total = subtotal - discount + shippingCost; // Add shipping cost to total

  // Show loading state while auth is being checked
  if (!isLoaded) {
    return <Container>Loading...</Container>;
  }

  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (productToDelete) {
      deleteCartProduct(productToDelete._id);
      toast.success("Product deleted successfully");
      setDeleteDialogOpen(false);
      setProductToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setProductToDelete(null);
  };

  const handleResetCartClick = () => {
    setResetDialogOpen(true);
  };

  const handleConfirmReset = () => {
    resetCart();
    toast.success("Cart reset successfully");
    setResetDialogOpen(false);
  };

  const handleCancelReset = () => {
    setResetDialogOpen(false);
  };

  return (
    <div className="bg-gray-50 pb-10 md:pb-10">
      {isSignedIn ? (
        <Container>
          {Object.keys(groupedItems).length ? (
            <>
              <div className="flex items-center gap-2 py-5">
                <ShoppingBag className="text-darkColor" />
                <Title>Shopping Cart</Title>
              </div>
              <div className="grid lg:grid-cols-3 gap-4 md:gap-8">
                {/* Cart Items Section */}
                <div className="lg:col-span-2 rounded-lg">
                  <div className="border bg-white rounded-md">
                    {Object.values(groupedItems).map(
                      ({
                        product,
                        quantity,
                      }: {
                        product: Product;
                        quantity: number;
                      }) => (
                        <div
                          key={product._id}
                          className="flex items-center gap-2 md:gap-5 justify-between border-b p-2 md:p-2.5 last:border-b-0"
                        >
                          <div className="p-1.5 md:p-2.5 flex flex-1 items-start h-auto md:h-44">
                            {product?.images && (
                              <Link
                                className="border p-0.5 md:p-1 mr-1.5 md:mr-2 rounded-md overflow-hidden group flex-shrink-0"
                                href={`/product/${product?.slug?.current}`}
                              >
                                <Image
                                  src={urlFor(product.images[0]).url()}
                                  alt={product.name ?? ""}
                                  width={100}
                                  height={100}
                                  className="w-20 h-20 sm:w-28 sm:h-28 md:w-40 md:h-40 object-cover group-hover:scale-110 hoverEffect rounded-md"
                                />
                              </Link>
                            )}
                            <div className="h-full flex flex-col flex-1 justify-between py-1 min-w-0">
                              <div className="flex flex-col gap-0.5 md:gap-1.5">
                                <h2 className="text-sm md:text-base font-semibold line-clamp-2 md:line-clamp-1">
                                  {product?.name}
                                </h2>
                                <p className="text-xs md:text-sm capitalize">
                                  Variant: {""}{" "}
                                  <span className="font-semibold">
                                    {product?.variant}
                                  </span>
                                </p>
                                <p className="text-xs md:text-sm capitalize">
                                  Status: {""}
                                  <span className="font-semibold">
                                    {product?.status}
                                  </span>
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5 md:gap-2 mt-2">
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <AddToWishlistButton
                                        product={product}
                                        className="relative top-0 right-0"
                                      />
                                    </TooltipTrigger>
                                    <TooltipContent className="font-bold">
                                      Add To Favorite
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <button
                                        onClick={() =>
                                          handleDeleteClick(product)
                                        }
                                        className="p-0 bg-transparent border-0"
                                      >
                                        <Trash className="w-4 h-4 md:w-5 md:h-5 mr-1 text-gray-500 hover:text-red-600 HoverEffect" />
                                      </button>
                                    </TooltipTrigger>
                                    <TooltipContent className="font-bold">
                                      Delete Product
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start justify-between h-36 md:h-44 p-0.5 md:p-1">
                            <PriceFormatter
                              amount={(product?.price as number) * quantity}
                              className="font-bold text-lg"
                            />
                            <QuantityButtons product={product} />
                          </div>
                        </div>
                      )
                    )}
                    <Button
                      onClick={handleResetCartClick}
                      className="m-5 font-semibold"
                      variant="destructive"
                    >
                      Reset Cart
                    </Button>
                  </div>
                </div>

                {/* Order Summary Section Only */}
                <div className="lg:sticky lg:top-4 lg:self-start lg:h-fit">
                  <div className="bg-white border rounded-lg p-5">
                    <h2 className="text-lg font-semibold mb-4">
                      Order Summary
                    </h2>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <PriceFormatter
                          amount={subtotal}
                          className="font-medium"
                        />
                      </div>

                      {/* Shipping Cost Display */}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Shipping</span>
                        <PriceFormatter
                          amount={shippingCost}
                          className="font-medium"
                        />
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Discount</span>
                        <PriceFormatter
                          amount={-discount}
                          className={`font-medium ${
                            discount > 0 ? "text-green-600" : ""
                          }`}
                        />
                      </div>

                      {/* Delivery Options Section - without prices */}
                      <div className="border-t pt-3 pb-3">
                        <h3 className="text-sm font-semibold mb-3">
                          Delivery Options
                        </h3>
                        <RadioGroup
                          value={deliveryOption}
                          onValueChange={(
                            value: "lagos" | "outside-lagos" | "pickup"
                          ) => setDeliveryOption(value)}
                          className="space-y-3"
                        >
                          {/* Lagos Shipping */}
                          <div className="flex items-start space-x-3">
                            <RadioGroupItem
                              value="lagos"
                              id="lagos"
                              className="mt-1"
                            />
                            <Label
                              htmlFor="lagos"
                              className="flex-1 cursor-pointer"
                            >
                              <div className="flex items-start gap-3">
                                <Truck className="w-4 h-4 text-gray-600 mt-0.5" />
                                <div className="flex-1">
                                  <p className="text-sm font-medium">
                                    {deliveryOptions.lagos.label}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    {deliveryOptions.lagos.duration}
                                  </p>
                                </div>
                              </div>
                            </Label>
                          </div>

                          {/* Outside Lagos Shipping */}
                          <div className="flex items-start space-x-3">
                            <RadioGroupItem
                              value="outside-lagos"
                              id="outside-lagos"
                              className="mt-1"
                            />
                            <Label
                              htmlFor="outside-lagos"
                              className="flex-1 cursor-pointer"
                            >
                              <div className="flex items-start gap-3">
                                <Truck className="w-4 h-4 text-gray-600 mt-0.5" />
                                <div className="flex-1">
                                  <p className="text-sm font-medium">
                                    {deliveryOptions["outside-lagos"].label}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    {deliveryOptions["outside-lagos"].duration}
                                  </p>
                                </div>
                              </div>
                            </Label>
                          </div>

                          {/* Store Pickup */}
                          <div className="flex items-start space-x-3">
                            <RadioGroupItem
                              value="pickup"
                              id="pickup"
                              className="mt-1"
                            />
                            <Label
                              htmlFor="pickup"
                              className="flex-1 cursor-pointer"
                            >
                              <div className="flex items-start gap-3">
                                <Store className="w-4 h-4 text-gray-600 mt-0.5" />
                                <div className="flex-1">
                                  <p className="text-sm font-medium">
                                    {deliveryOptions.pickup.label}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    {deliveryOptions.pickup.duration}
                                  </p>
                                </div>
                              </div>
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="border-t pt-3">
                        <div className="flex justify-between text-base font-semibold">
                          <span>Total</span>
                          <PriceFormatter amount={total} className="text-lg" />
                        </div>
                      </div>
                    </div>
                    <Link href="/checkout">
                      <Button className="w-full mt-5 font-semibold" size="lg">
                        Proceed to Checkout
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Delete Product Confirmation Dialog */}
              <ConfirmationDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                title="Delete Product"
                description={
                  <>
                    Are you sure you want to remove{" "}
                    <span className="font-semibold text-foreground">
                      {productToDelete?.name}
                    </span>{" "}
                    from your cart? This action cannot be undone.
                  </>
                }
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                confirmText="Delete"
                confirmIcon={<Trash className="w-4 h-4" />}
                variant="destructive"
              />

              {/* Reset Cart Confirmation Dialog */}
              <ConfirmationDialog
                open={resetDialogOpen}
                onOpenChange={setResetDialogOpen}
                title="Reset Cart"
                description="Are you sure you want to remove all items from your cart? This action cannot be undone."
                onConfirm={handleConfirmReset}
                onCancel={handleCancelReset}
                confirmText="Reset Cart"
                confirmIcon={<Trash className="w-4 h-4" />}
                variant="destructive"
              />
            </>
          ) : (
            <EmptyCart />
          )}
        </Container>
      ) : (
        <NoAccess />
      )}
    </div>
  );
};

export default CartPage;
