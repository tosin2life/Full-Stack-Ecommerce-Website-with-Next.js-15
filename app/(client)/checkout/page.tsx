// app/(client)/checkout/page.tsx
"use client";

import Container from "@/components/Container";
import Title from "@/components/Title";
import useStore from "@/store";
import { useAuth, useUser } from "@clerk/nextjs";
import Link from "next/link";
import PriceFormatter from "@/components/PriceFormatter";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Truck, Store, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import ConfirmationDialog from "@/components/ConfirmationDialog";
import EmptyCart from "@/components/EmptyCart";
import AddressForm from "@/components/AddressForm";
import { useEffect, useState } from "react";
import type { Address } from "@/sanity.types";
import { getAddressesByEmail } from "@/sanity/queries";

export default function CheckoutPage() {
  const { user } = useUser();
  const userEmail = user?.primaryEmailAddress?.emailAddress ?? "";
  const { isSignedIn, isLoaded } = useAuth();
  const { getGroupedItems, getSubTotalPrice } = useStore();
  const [addressOpen, setAddressOpen] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [addrLoading, setAddrLoading] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (!userEmail) return;
    (async () => {
      setAddrLoading(true);
      try {
        const data = await getAddressesByEmail(userEmail);
        setAddresses(data);
        setSelectedAddressId(
          (prev) =>
            prev ?? data.find((a) => a.default)?._id ?? data[0]?._id ?? null
        );
      } finally {
        setAddrLoading(false);
      }
    })();
  }, [userEmail]);

  const groupedItems = getGroupedItems();
  const subtotal = getSubTotalPrice();

  // Discount consistent with cart (set to 0 or compute same way if needed)
  const discount = 0;

  const [deliveryOption, setDeliveryOption] = useState<
    "lagos" | "outside-lagos" | "pickup"
  >("lagos");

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
  } as const;

  const shippingCost = deliveryOptions[deliveryOption].price;
  const total = subtotal - discount + shippingCost;

  if (!isLoaded) return <Container>Loading...</Container>;
  if (!isSignedIn)
    return (
      <Container>
        <EmptyCart />
      </Container>
    );
  if (!Object.keys(groupedItems).length)
    return (
      <Container>
        <EmptyCart />
      </Container>
    );

  return (
    <div className="bg-gray-50 pb-10 md:pb-10">
      <Container>
        <div className="flex items-center gap-2 py-5">
          <ShoppingBag className="text-darkColor" />
          <Title>Checkout</Title>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 md:gap-8">
          {/* Left: Customer/Shipping/Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact / Address */}
            {/* <section className="bg-white border rounded-lg p-5">
              <h2 className="text-lg font-semibold mb-4">
                Contact & Shipping Address
              </h2>

              <div className="flex items-center gap-3">
                <Button onClick={() => setAddressOpen(true)}>
                  Add Address
                </Button>
                <p className="text-sm text-gray-600">
                  Add a new delivery address
                </p>
              </div>

              <AddressForm
                open={addressOpen}
                onOpenChange={setAddressOpen}
                userEmail={userEmail}
                onAddressAdded={() => {
                  // refresh list or show toast if you render saved addresses here
                }}
              />
            </section> */}

            <section className="bg-white border rounded-lg p-5">
              <h2 className="text-lg font-semibold mb-4">
                Contact & Shipping Address
              </h2>

              {/* Saved addresses */}
              {addrLoading ? (
                <p className="text-sm text-gray-600">Loading addresses...</p>
              ) : addresses.length > 0 ? (
                <div className="space-y-3">
                  {addresses.map((a) => (
                    <label
                      key={a._id}
                      className="flex items-start gap-3 p-3 border rounded-md cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="address"
                        className="mt-1"
                        checked={selectedAddressId === a._id}
                        onChange={() => setSelectedAddressId(a._id)}
                      />
                      <div className="text-sm">
                        <p className="font-semibold">
                          {a.name}{" "}
                          {a.default ? (
                            <span className="ml-2 text-xs text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                              Default
                            </span>
                          ) : null}
                        </p>
                        <p className="text-gray-700">{a.address}</p>
                        <p className="text-gray-600">
                          {a.city}, {a.state} {a.zip}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-600">No saved addresses yet.</p>
              )}

              {/* Add address trigger */}
              <div className="mt-4 flex items-center gap-3">
                <Button onClick={() => setAddressOpen(true)}>
                  Add Address
                </Button>
                <p className="text-sm text-gray-600">
                  Add a new delivery address
                </p>
              </div>

              {/* Address form – refetch on success */}
              <AddressForm
                open={addressOpen}
                onOpenChange={setAddressOpen}
                userEmail={userEmail}
                onAddressAdded={async () => {
                  if (!userEmail) return;
                  setAddrLoading(true);
                  try {
                    const data = await getAddressesByEmail(userEmail);
                    setAddresses(data);
                    // Prefer default if available, else keep current selection, else first
                    setSelectedAddressId(
                      data.find((a) => a.default)?._id ??
                        (data.some((a) => a._id === selectedAddressId)
                          ? selectedAddressId
                          : (data[0]?._id ?? null))
                    );
                  } finally {
                    setAddrLoading(false);
                  }
                }}
              />
            </section>

            {/* Delivery Method */}
            <section className="bg-white border rounded-lg p-5">
              <h2 className="text-lg font-semibold mb-4">Delivery Method</h2>
              <RadioGroup
                value={deliveryOption}
                onValueChange={(value: "lagos" | "outside-lagos" | "pickup") =>
                  setDeliveryOption(value)
                }
                className="space-y-3"
              >
                {/* Lagos */}
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="lagos" id="lagos" className="mt-1" />
                  <Label htmlFor="lagos" className="flex-1 cursor-pointer">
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

                {/* Outside Lagos */}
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

                {/* Pickup */}
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="pickup" id="pickup" className="mt-1" />
                  <Label htmlFor="pickup" className="flex-1 cursor-pointer">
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
            </section>

            {/* Payment Method (placeholder) */}
            <section className="bg-white border rounded-lg p-5">
              <h2 className="text-lg font-semibold mb-4">Payment</h2>
              <p className="text-sm text-gray-600">
                Select your payment method at the next step.
              </p>
            </section>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:sticky lg:top-4 lg:self-start lg:h-fit">
            <div className="bg-white border rounded-lg p-5">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <PriceFormatter amount={subtotal} className="font-medium" />
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Discount</span>
                  <PriceFormatter amount={-discount} className="font-medium" />
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <PriceFormatter
                    amount={shippingCost}
                    className="font-medium"
                  />
                </div>

                <div className="border-t pt-3">
                  <div className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <PriceFormatter amount={total} className="text-lg" />
                  </div>
                </div>
              </div>

              <Button className="w-full mt-5 font-semibold" size="lg">
                Place Order
              </Button>

              <div className="text-center mt-3">
                <Link
                  href="/cart"
                  className="text-sm text-gray-600 hover:underline"
                >
                  Back to cart
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Optional confirmation modals can go here if needed */}
        <ConfirmationDialog
          open={false}
          onOpenChange={() => {}}
          title=""
          description=""
          onConfirm={() => {}}
          onCancel={() => {}}
          confirmText=""
        />
      </Container>
    </div>
  );
}
