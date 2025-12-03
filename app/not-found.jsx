"use client";
import Link from "next/link";
import Image from "next/image";
import notFound from "../public/asset2/404Page.png";
import side1 from "../public/assets/side1.png";
import side2 from "../public/assets/side2.png";
import Header from "../components/Header";
import Calendary from "../public/assets/calendary.png";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    // <div>
    //   <div className="sticky top-0 z-50">
    //     <div className=" bg-white border-b border-gray-300 px-3">
    //       <section className="lg:max-w-[1400px] 2xl:max-w-[1700px] mx-auto bg-white">
    //         <div className="flex justify-between bg-white">
    //           <div
    //             className="flex gap-4 py-4 hover:cursor-pointer"
    //             onClick={() => router.push("/")}
    //           >
    //             <Image src={Calendary} className="w-10 lg:w-12" />
    //             <p className="text-[24px] items-center flex text-[#3843fe] font-bold">
    //               Calendria
    //             </p>
    //           </div>

    //           <div
    //             className={`shrink-0 max-w-[700] mr-7 hidden top-10 text-white sm:flex items-center gap-5 lg:text-lg `}
    //           >
    //             <button className="text-white hover:bg-blue-800 transition-all duration-300 text-lg bg-[#3843FF] w-40 hover:cursor-pointer py-2 rounded-full">
    //               <Link href="/contact">Contact Us</Link>
    //             </button>
    //           </div>
    //         </div>
    //       </section>
    //     </div>
    //   </div>
    //   <div className="flex flex-col items-center mt-5 2xl:mt-70">
    //     <div className="hidden lg:block">
    //       <Image
    //         src={side2}
    //         className="absolute -z-10 w-100 lg:w-100 lg:h-100 2xl:w-120 2xl:h-180 bottom-20 right-0"
    //       />
    //     </div>
    //     <div className="">
    //       <Image
    //         src={side1}
    //         className="absolute -z-10 w-100 lg:w-100 lg:h-100 bottom-20 left-0 2xl:w-120 2xl:h-180"
    //       />
    //     </div>
    //     <div>
    //       <Image src={notFound} className="w-60" />
    //     </div>
    //     <p className="text-[40px] font-bold">
    //       <span className="bg-orange-100">Oops!</span> Page Not Found
    //     </p>
    //     <p className="text-[20px] mt-3 text-center">
    //       The page you’re looking for doesn’t exist or has been moved.<br></br>{" "}
    //       Let’s get you back on track.
    //     </p>

    //     <Link href="/" className="mt-10">
    //       <button className="bg-blue-600 px-7 py-3 rounded-4xl font-bold hover:cursor-pointer hover:bg-blue-700 text-white">
    //         Back To HomePage
    //       </button>
    //     </Link>
    //     <div className="absolute bottom-0 max-w-7xl mx-auto w-full">
    //       <div className="border-t  py-10 border-gray-300  ">
    //         <p className="text-center">
    //           © 2025 Calendria. All rights reserved.
    //         </p>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="px-3 lg:px-0">
      <div className="sticky top-0 z-50">
        <div className=" bg-white border-b border-gray-300 px-3">
          <section className="lg:max-w-[1400px] 2xl:max-w-[1700px] mx-auto bg-white">
            <div className="flex justify-between bg-white">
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
                className={`shrink-0 max-w-[700] mr-7 hidden top-10 text-white sm:flex items-center gap-5 lg:text-lg `}
              >
                <button className="text-white hover:bg-blue-800 transition-all duration-300 text-lg bg-[#3843FF] w-40 hover:cursor-pointer py-2 rounded-full">
                  <Link href="/contact">Contact Us</Link>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col items-center mt-5 ">
        <div className="hidden lg:block">
          <Image
            src={side2}
            className="absolute -z-10 w-100 lg:w-100 lg:h-100 bottom-20 right-0"
            alt="image"
          />
        </div>
        <div className="mt-20 lg:mt-0">
          <Image
            src={side1}
            className="absolute -z-10 w-100 lg:w-100 lg:h-100 bottom-20 left-0 "
            alt="image"
          />
        </div>
        <div>
          <Image src={notFound} className="w-60" alt="image" />
        </div>
        <p className="text-3xl mt-10 lg:mt-0 lg:text-[40px] font-bold">
          <span className="bg-orange-100">Oops!</span> Page Not Found
        </p>
        <p className="text-lg lg:text-[20px] mt-3 text-center">
          The page you’re looking for doesn’t exist or has been moved.<br></br>{" "}
          Let’s get you back on track.
        </p>

        <Link href="/" className="mt-10">
          <button className="bg-blue-600 px-7 py-3 rounded-4xl font-bold hover:cursor-pointer hover:bg-blue-700 text-white">
            Back To HomePage
          </button>
        </Link>
        <div className="absolute bottom-0 max-w-7xl mx-auto w-full">
          <div className="border-t  py-10 border-gray-300  ">
            <p className="text-center">
              © 2025 Calendria. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
