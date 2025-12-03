import { client } from "../lib/client";
import {
  BRANDS_ALL,
  CATEGORIES_ALL,
  DEAL_PRODUCTS,
  LATEST_BLOG,
  ALL_CATEGORIES,
  PRODUCT_BY_SLUG,
  BRAND_BY_SLUG,
  ADDRESSES_BY_EMAIL,
  GET_ALL_BLOGS,
  GET_BLOG_BY_SLUG,
  BLOG_CATEGORIES_ALL,
  GET_OTHER_BLOGS,
} from "./query";
import {
  Address,
  Blog,
  Brand,
  Category,
  Product,
  Blogcategory,
} from "@/sanity.types";

export async function getCategories(): Promise<
  (Category & { productCount: number })[]
> {
  try {
    return client.fetch(CATEGORIES_ALL);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function getAllCategories(): Promise<Category[]> {
  try {
    return client.fetch(ALL_CATEGORIES);
  } catch (error) {
    console.error("Error fetching all categories:", error);
    throw error;
  }
}

export async function getBrands(): Promise<Brand[]> {
  try {
    return client.fetch(BRANDS_ALL);
  } catch (error) {
    console.error("Error fetching brands:", error);
    return [];
  }
}

export async function getLatestBlog(): Promise<Blog[]> {
  try {
    return client.fetch(LATEST_BLOG);
  } catch (error) {
    console.error("Error fetching latest blog:", error);
    return [];
  }
}

export async function getDealProducts(): Promise<Product[]> {
  try {
    return client.fetch(DEAL_PRODUCTS);
  } catch (error) {
    console.error("Error fetching deal products:", error);
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    return await client.fetch(PRODUCT_BY_SLUG, { slug });
  } catch (err) {
    console.error("Error fetching product by slug:", err);
    return null;
  }
}

export async function getBrandBySlug(slug: string): Promise<Brand | null> {
  try {
    return client.fetch(BRAND_BY_SLUG, { slug });
  } catch (error) {
    console.error("Error fetching brand by slug:", error);
    return null;
  }
}

// NEW: Fetch addresses by user email
export async function getAddressesByEmail(email: string): Promise<Address[]> {
  try {
    return await client.fetch(ADDRESSES_BY_EMAIL, { email });
  } catch (error) {
    console.error("Error fetching addresses:", error);
    return [];
  }
}

export async function getAllBlogs(): Promise<Blog[]> {
  try {
    return client.fetch(GET_ALL_BLOGS);
  } catch (error) {
    console.error("Error fetching all blogs:", error);
    return [];
  }
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  try {
    return await client.fetch(GET_BLOG_BY_SLUG, { slug });
  } catch (error) {
    console.error("Error fetching blog by slug:", error);
    return null;
  }
}

// Get all blog categories
export async function getBlogCategories(): Promise<Blogcategory[]> {
  try {
    return await client.fetch(BLOG_CATEGORIES_ALL);
  } catch (error) {
    console.error("Error fetching blog categories:", error);
    return [];
  }
}

// Get other blogs (excluding current blog)
export async function getOtherBlogs(
  currentSlug: string,
  limit: number = 3
): Promise<Blog[]> {
  try {
    return await client.fetch(GET_OTHER_BLOGS, { currentSlug, limit });
  } catch (error) {
    console.error("Error fetching other blogs:", error);
    return [];
  }
}
