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
