import React from "react";
import Image from "next/image";
import Calendary from "../public/assets/calendary.png";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Sidebar = ({ modalOpen, setModalOpen }) => {
  const router = useRouter();

  return (
    <div>
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-30 z-50">
          <div className="bg-white w-70 h-screen">
            <div className="flex justify-between items-center py-10 px-2">
              <div
                className="flex gap-3 hover:cursor-pointer"
                onClick={() => router.push("/")}
              >
                <Image src={Calendary} className="w-10 lg:w-12" alt="image" />
                <p className="text-[24px] items-center flex text-[#3843fe] font-bold">
                  Calendria
                </p>
              </div>

              <div
                className="font-bold hover:cursor-pointer px-2 py-1 rounded-full hover:bg-gray-100"
                onClick={() => setModalOpen(false)}
              >
                X
              </div>
            </div>

            <div className="px-5">
              <div className="hover:bg-gray-100">
                <Link
                  href="/download"
                  className="cursor-pointer transition-all duration-300  hover:text-black h-fit w-fit rounded-full px-3 py-2"
                >
                  Download
                </Link>
              </div>
              <div className="mt-3 hover:bg-gray-100">
                <Link
                  href="/pricing"
                  className="cursor-pointer transition-all duration-300 font-medium hover:text-black h-fit rounded-full shrink-0 px-3 py-2 "
                >
                  Pricing
                </Link>
              </div>
              {/* <div className="mt-3 hover:bg-gray-100">
                <Link
                  href="/policy"
                  className="cursor-pointer transition-all duration-300 font-medium  hover:text-black h-fit w-fit rounded-full px-3 py-2"
                >
                  Policy
                </Link>
              </div> */}

              <button className="text-white hover:bg-blue-700 transition-all duration-300 text-lg bg-blue-600 w-35 hover:cursor-pointer py-3 rounded-full mt-3">
                <Link href="/contact">Contact Us</Link>
              </button>
            </div>

            <div className="text-center absolute bottom-10 py-7 text-xs px-3">
              <p className="text-blue-600">
                @ 2025 Calendria. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
