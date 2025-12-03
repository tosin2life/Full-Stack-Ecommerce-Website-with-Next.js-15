"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";

interface AddressFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userEmail: string;
  onAddressAdded: () => void;
}

interface AddressFormData {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  default: boolean;
}

const AddressForm = ({
  open,
  onOpenChange,
  userEmail,
  onAddressAdded,
}: AddressFormProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<AddressFormData>({
    name: "Home", // Changed from "" to "Home"
    address: "",
    city: "",
    state: "",
    zip: "",
    default: false,
  });

  const [errors, setErrors] = useState<Partial<AddressFormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<AddressFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Address name is required";
    }
    if (!formData.address.trim() || formData.address.length < 5) {
      newErrors.address = "Valid street address is required (min 5 characters)";
    }
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }
    if (!formData.state.trim() || formData.state.length !== 2) {
      newErrors.state = "State code must be 2 letters (e.g., NY, CA)";
    }
    if (!formData.zip.trim() || !/^\d{5}(-\d{4})?$/.test(formData.zip)) {
      newErrors.zip = "Valid ZIP code is required (e.g., 12345 or 12345-6789)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the form errors");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/address/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          email: userEmail,
          state: formData.state.toUpperCase(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create address");
      }

      toast.success("Address added successfully!");

      // Reset form
      setFormData({
        name: "Home", // Changed from "" to "Home"
        address: "",
        city: "",
        state: "",
        zip: "",
        default: false,
      });
      setErrors({});

      // Close dialog and refresh addresses
      onOpenChange(false);
      onAddressAdded();
    } catch (error) {
      console.error("Error creating address:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to add address"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    field: keyof AddressFormData,
    value: string | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Address</DialogTitle>
          <DialogDescription>
            Enter your delivery address details below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Address Type - CHANGED TO SELECT DROPDOWN */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Address Type <span className="text-red-500">*</span>
            </Label>
            <select
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className={`flex h-9 w-full rounded-md border ${
                errors.name ? "border-red-500" : "border-input"
              } bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50`}
            >
              <option value="Home">Home</option>
              <option value="Office">Office</option>
              <option value="Others">Others</option>
            </select>
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Street Address */}
          <div className="space-y-2">
            <Label htmlFor="address">
              Street Address <span className="text-red-500">*</span>
            </Label>
            <Input
              id="address"
              placeholder="123 Main St, Apt 4B"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              maxLength={100}
              className={errors.address ? "border-red-500" : ""}
            />
            {errors.address && (
              <p className="text-sm text-red-500">{errors.address}</p>
            )}
          </div>

          {/* City */}
          <div className="space-y-2">
            <Label htmlFor="city">
              City <span className="text-red-500">*</span>
            </Label>
            <Input
              id="city"
              placeholder="New York"
              value={formData.city}
              onChange={(e) => handleInputChange("city", e.target.value)}
              className={errors.city ? "border-red-500" : ""}
            />
            {errors.city && (
              <p className="text-sm text-red-500">{errors.city}</p>
            )}
          </div>

          {/* State and ZIP in one row */}
          <div className="grid grid-cols-2 gap-4">
            {/* State */}
            <div className="space-y-2">
              <Label htmlFor="state">
                State <span className="text-red-500">*</span>
              </Label>
              <Input
                id="state"
                placeholder="NY"
                value={formData.state}
                onChange={(e) =>
                  handleInputChange("state", e.target.value.toUpperCase())
                }
                maxLength={2}
                className={errors.state ? "border-red-500" : ""}
              />
              {errors.state && (
                <p className="text-sm text-red-500">{errors.state}</p>
              )}
            </div>

            {/* ZIP Code */}
            <div className="space-y-2">
              <Label htmlFor="zip">
                ZIP Code <span className="text-red-500">*</span>
              </Label>
              <Input
                id="zip"
                placeholder="12345"
                value={formData.zip}
                onChange={(e) => handleInputChange("zip", e.target.value)}
                maxLength={10}
                className={errors.zip ? "border-red-500" : ""}
              />
              {errors.zip && (
                <p className="text-sm text-red-500">{errors.zip}</p>
              )}
            </div>
          </div>

          {/* Default Address Checkbox */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="default"
              checked={formData.default}
              onCheckedChange={(checked) =>
                handleInputChange("default", checked === true)
              }
            />
            <Label
              htmlFor="default"
              className="text-sm font-normal cursor-pointer"
            >
              Set as default address
            </Label>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add Address
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddressForm;
