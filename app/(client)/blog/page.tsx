import Container from "@/components/Container";
import Title from "@/components/Title";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";
import { getAllBlogs } from "@/sanity/queries";
import { urlFor } from "@/sanity/lib/image";
import { Calendar } from "lucide-react";
import { Blog } from "@/sanity.types";

type BlogWithCategories = Blog & {
  categories?: Array<{ title?: string; slug?: { current?: string } }>;
};

async function BlogPage() {
  const blogs = (await getAllBlogs()) as BlogWithCategories[];
  return (
    <div>
      <Container>
        <Title className="text-base font-black">Latest Blog </Title>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5 md:mt-10 mb-5 md:mb-10">
          {blogs.map((blog) => (
            <div key={blog._id} className="rounded-md overflow-hidden">
              {blog?.mainImage && (
                <Link href={`/blog/${blog?.slug?.current}`}>
                  <Image
                    src={urlFor(blog?.mainImage).url()}
                    alt={blog?.title || "blogImage"}
                    width={500}
                    height={500}
                    className="w-full max-h-80 object-cover"
                  />
                </Link>
              )}
              <div className="bg-shop_light_bg p-5">
                <div className="text-xs flex items-center gap-5">
                  <div className="flex items-center relative group cursor-pointer">
                    {Array.isArray(blog.categories) &&
                      blog.categories.map((cat, i) => (
                        <span
                          key={i}
                          className="text-shop_dark_green font-semibold"
                        >
                          {cat?.title}
                        </span>
                      ))}
                    <span className="absolute left-0 -bottom-1.5 bg-lightColor/30 inline-block w-full h-[2px] group-hover:bg-shop_dark_green hover:cursor-pointer hoverEffect" />
                  </div>
                  <p className="flex items-center gap-1 text-lightColor relative group hover:cursor-pointer hover:text-shop_dark_green hoverEffect">
                    <Calendar size={15} />{" "}
                    {dayjs(blog.publishedAt).format("MMMM D, YYYY")}
                    <span className="absolute left-0 -bottom-1.5 bg-lightColor/30 inline-block w-full h-[2px] group-hover:bg-shop_dark_green hoverEffect" />
                  </p>
                </div>
                <Link
                  href={`/blog/${blog?.slug?.current}`}
                  className="text-base font-semibold tracking-wide mt-5 line-clamp-2 hover:text-shop_dark_green hoverEffect"
                >
                  {blog?.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default BlogPage;
