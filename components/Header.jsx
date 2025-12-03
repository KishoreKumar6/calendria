"use client";
import { useState } from "react";
import satoshi from "@/public/fonts/Satoshi";
import Image from "next/image";
import Sidebar from "../components/Sidebar";
import { Menu } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Calendary from "../public/assets/calendary.png";

const Header = ({ buttonClassnames, textColor, textColorHome }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { name: "Download", path: "/download" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact Us", path: "/contact", isButton: true },
  ];

  function getPathClassName(pathname) {
    if (pathname === "/") {
      return `${textColorHome} hover:text-black font-medium`;
    } else if (pathname.startsWith("/") && pathname.includes("contact")) {
      return "text-black hover:bg-gray-100 font-medium";
    } else if (pathname.startsWith("/") && pathname.includes("download")) {
      return "text-black font-medium hover:bg-gray-100";
    } else if (pathname.startsWith("/") && pathname.includes("policy")) {
      return "text-black font-medium hover:bg-gray-100";
    } else if (pathname.startsWith("/") && pathname.includes("pricing")) {
      return `hover:text-black font-medium hover:bg-gray-100 ${textColorHome}`;
    }
  }

  return (
    <div className=" border-gray-300 px-3 lg:px-0">
      <section className="w-full max-w-7xl mx-auto">
        <div className="flex justify-between">
          <div
            className="flex gap-4 py-4 hover:cursor-pointer"
            onClick={() => router.push("/")}
          >
            <Image src={Calendary} className="w-10 lg:w-12" alt="image" />
            <p className="text-[24px] items-center flex text-[#3843fe] font-bold">
              Calendria
            </p>
          </div>

          <div
            className={`shrink-0 max-w-[700] mr-7 hidden top-10 text-white font-bold sm:flex items-center gap-5 lg:text-lg `}
          >
            {navItems.map((item) =>
              item.isButton ? (
                <Link
                  key={item.path}
                  href={pathname === item.path ? "/getStarted" : item.path}
                  className={`${
                    satoshi.className
                  }  transition-all duration-300 text-lg bg-[#3843FF] hover:bg-blue-800 py-2 rounded-full px-7 ${
                    pathname === item.path
                      ? "bg-[#3843FF]  text-white hover:bg-blue-800"
                      : buttonClassnames
                  }`}
                >
                  {pathname === item.path ? "Get Started" : item.name}
                </Link>
              ) : (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`cursor-pointer transition-all duration-300 h-fit w-fit rounded-full px-3 py-2 ${
                    pathname === item.path
                      ? textColor || "text-blue-500 hover:bg-gray-100"
                      : getPathClassName(pathname)
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>

          <div
            className="absolute top-5 z-50 px-2 py-2 hover:bg-gray-100/20 rounded-full hover:cursor-pointer right-5 md:hidden"
            onClick={() => setModalOpen(true)}
          >
            <Menu />
          </div>
          {/* {Sidebar} */}
          <div className="md:hidden block">
            <Sidebar modalOpen={modalOpen} setModalOpen={setModalOpen} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Header;
