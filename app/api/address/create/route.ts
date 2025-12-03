import { NextRequest, NextResponse } from "next/server";
import { writeClient } from "@/sanity/lib/writeClient"; // Changed from client

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, address, city, state, zip, default: isDefault } = body;

    // Validate required fields
    if (!name || !email || !address || !city || !state || !zip) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate state (2 letters)
    if (state.length !== 2) {
      return NextResponse.json(
        { error: "State must be 2 letters" },
        { status: 400 }
      );
    }

    // Validate ZIP code
    if (!/^\d{5}(-\d{4})?$/.test(zip)) {
      return NextResponse.json(
        { error: "Invalid ZIP code format" },
        { status: 400 }
      );
    }

    // If this is being set as default, unset all other default addresses for this user
    if (isDefault) {
      const existingAddresses = await writeClient.fetch(
        `*[_type == "address" && email == $email && default == true]`,
        { email }
      );

      // Update all existing default addresses to false
      for (const addr of existingAddresses) {
        await writeClient.patch(addr._id).set({ default: false }).commit();
      }
    }

    // Create the new address document
    const newAddress = await writeClient.create({
      _type: "address",
      name,
      email,
      address,
      city,
      state: state.toUpperCase(),
      zip,
      default: isDefault || false,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        message: "Address created successfully",
        address: newAddress,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating address:", error);
    return NextResponse.json(
      { error: "Failed to create address" },
      { status: 500 }
    );
  }
}
