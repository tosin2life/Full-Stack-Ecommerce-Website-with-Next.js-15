import { groq } from "next-sanity";

export const CATEGORIES_ALL = groq`*[_type == "category"] | order(title asc){
 ...,
  "productCount": count(*[_type == "product" && references(^._id)])
}`;

export const BRANDS_ALL = groq`*[_type == "brand"] | order(title asc){
  _id,
  _type,
  _createdAt,
  _updatedAt,
  _rev,
  title,
  slug,
  description,
  image
}`;

export const LATEST_BLOG = groq`*[_type == "blog"] | order(publishedAt desc)[0...5]{
  ...,
   "categories": blogcategories[]->{
    title,
    slug
  },

}`;

export const DEAL_PRODUCTS = groq`*[_type == "product" && status == "hot"] | order(name asc){
 ..., "categories": categories[]->title
}`;

export const ALL_CATEGORIES = groq`*[_type == "category"] | order(title asc){
  _id,
  _type,
  _createdAt,
  _updatedAt,
  _rev,
  title,
  slug,
  description,
  range,
  featured,
  image
}`;

// sanity/queries/query.ts
export const PRODUCT_BY_SLUG = groq`*[_type == "product" && slug.current == $slug][0]{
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

export const BRAND_BY_SLUG = groq`*[_type == "brand" && slug.current == $slug][0]{
  _id,
  _type,
  _createdAt,
  _updatedAt,
  _rev,
  title,
  slug,
  description,
  image
}`;

export const BRAND_BY_ID = groq`*[_type == "brand" && _id == $id][0]{
  _id,
  _type,
  _createdAt,
  _updatedAt,
  _rev,
  title,
  slug,
  description,
  image
}`;

// NEW: Fetch addresses by user email
export const ADDRESSES_BY_EMAIL = groq`*[_type == "address" && email == $email] | order(default desc, createdAt desc){
  _id,
  _type,
  name,
  email,
  address,
  city,
  state,
  zip,
  default,
  createdAt
}`;

export const GET_ALL_BLOGS = groq`*[_type == "blog"] | order(publishedAt desc){
  ...,
  "categories": blogcategories[]->{
    title,
    slug
  },

}`;

export const GET_BLOG_BY_SLUG = groq`*[_type == "blog" && slug.current == $slug][0]{
  ...,
  "categories": blogcategories[]->{
    title,
    slug
  },
  "author": author->{
    _id,
    name,
    image
  }
}`;

export const GET_LATEST_BLOGS = groq`*[_type == "blog"] | order(publishedAt desc)[0...5]{
  ...,
  "categories": blogcategories[]->{
    title,
    slug
  },

}`;

// Get all blog categories
export const BLOG_CATEGORIES_ALL = groq`*[_type == "blogcategory"] | order(title asc){
  _id,
  _type,
  _createdAt,
  _updatedAt,
  _rev,
  title,
  slug,
  description
}`;

// Get other blogs (excluding current blog by slug)
export const GET_OTHER_BLOGS = groq`*[_type == "blog" && slug.current != $currentSlug] | order(publishedAt desc)[0...$limit]{
  _id,
  _type,
  title,
  slug,
  mainImage,
  publishedAt,
  "categories": blogcategories[]->{
    title,
    slug
  }
}`;
