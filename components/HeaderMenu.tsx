"use client";
import { headerData } from "@/constants/data";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HeaderMenu() {
  const pathName = usePathname();
  return (
    <div className="hidden md:flex w-1/3 items-center gap-7 text-sm capitalize font-semibold text-lightColor">
      {headerData?.map(({ title, href }) => {
        const isActive = pathName === href;
        const activeClass = isActive
          ? "text-shop_light_green scale-x-100"
          : "group-hover:text-shop_light_green scale-x-0 group-hover:scale-x-100";
        return (
          <Link key={title} href={href} className="relative inline-block group">
            <span className={`transition-colors duration-200 ${activeClass}`}>
              {title}
            </span>
            <span
              className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-shop_light_green transform origin-center transition-transform duration-300 ${activeClass}`}
            />
          </Link>
        );
      })}
    </div>
  );
}
