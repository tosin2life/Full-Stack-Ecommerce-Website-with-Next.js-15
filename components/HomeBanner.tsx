import * as React from "react";
import { Title } from "./ui/text";
import Link from "next/link";
import Image from "next/image";
import { banner_1 } from "@/images";

export default function HomeBanner() {
  return (
    <div className="flex items-center justify-between py-16 md:py-0 px-10 lg:px-24 bg-shop-light-pink">
      <div className="space-y-5">
        <Title>
          Grab Up to 50% off on <br />
          Selected headphone
        </Title>
        <Link
          href={"/shop"}
          className="bg-shop_dark_green/90 text-white/90 px-5 py-2 rounded-md text-sm font-semibold inline-block hover:bg-shop_dark_green hover:text-white hoverEffect"
        >
          Buy Now
        </Link>
      </div>
      <div>
        <Image
          src={banner_1}
          alt="banner_1"
          className="hidden md:inline-flex w-96"
        />
      </div>
    </div>
  );
}
