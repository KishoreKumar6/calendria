import React, { useState } from "react";
import world from "../public/assets/world.png";
import world2 from "../public/asset2/world2.png";
import side1 from "../public/assets/side1.png";
import side2 from "../public/assets/side2.png";
import phone from "../public/assets/phone.png";
import satoshi from "@/public/fonts/Satoshi";
import Image from "next/image";
import Link from "next/link";
import whiteApple from "../public/pricingAssets/whiteApple.png";

const Section4 = () => {
  const [activeImage, setActiveImage] = useState("1");

  return (
    <div>
      <section className="relative mt-20 lg:mt-36">
        <h2 className="font-bold text-3xl text-center lg:text-6xl px-5 lg:px-0 mb-15">
          What Our <span className="bg-orange-100">Cient</span> Think About Us?
        </h2>

        {/* {big screen cards} */}
        <div className="hidden lg:block">
          <div className="flex justify-center">
            <Image src={world} className="" alt="image" />
          </div>

          <div className={`flex px-5 justify-center w-full `}>
            {activeImage === "1" && (
              <div className="bg-white w-125 h-45 border border-gray-300 rounded-2xl px-5 py-4 text-center  absolute top-130">
                <div>
                  <p className={`text-gray-700 ${satoshi.className}`}>
                    Build your financial literacy within a transparent
                    community. Follow other investors, share insights with
                    people from different professional backgrounds, and never be
                    alone.
                  </p>
                  <p className="font-bold text-lg mt-4"> Jony Scotty</p>
                  <p className="text-xs">UI Designer</p>
                </div>
              </div>
            )}
            {activeImage === "2" && (
              <div className="bg-white w-125 h-45 border border-gray-300 rounded-2xl px-3 py-4 text-center absolute top-130">
                <div>
                  <p className={`text-gray-700 ${satoshi.className}`}>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et
                    nesciunt minima voluptatum eaque iure qui? Obcaecati quas
                    repudiandae veniam totam deleniti sunt explicabo
                  </p>
                  <p className="font-bold text-lg mt-4">Mark Zuckerberg</p>
                  <p className="text-xs">Frontend Developer</p>
                </div>
              </div>
            )}
            {activeImage === "3" && (
              <div className="bg-white w-125 h-45 border border-gray-300 rounded-2xl px-3 py-4 text-center absolute top-130">
                <div>
                  <p className={`text-gray-700 ${satoshi.className}`}>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Hic aperiam iusto pariatur! Delectus similique, ex quia
                    sequi nostrum quisquam, consequuntur cum repellat fugit
                    libero nemo.
                  </p>
                  <p className="font-bold text-lg mt-4">Henry</p>
                  <p className="text-xs">Backend Developer</p>
                </div>
              </div>
            )}
            {activeImage === "4" && (
              <div className="bg-white w-125 h-45 border border-gray-300 rounded-2xl px-3 py-4 text-center absolute top-130">
                <div>
                  <p className={`text-gray-700 ${satoshi.className}`}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Velit reiciendis veniam possimus nam corporis ipsam omnis
                    aliquam quod fuga, nisi aut nemo molestias voluptatum ?
                  </p>
                  <p className="font-bold text-lg mt-4">William</p>
                  <p className="text-xs">Devops Engineer</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-center lg:mt-4 mt-30">
            {["1", "2", "3", "4"].map((num, i) => (
              <div
                key={i}
                className="hover:bg-gray-100 rounded-full px-2 py-2 hover:cursor-pointer"
                onClick={() => setActiveImage(num)}
              >
                <div
                  className={`w-2 hover:cursor-pointer h-2 text-7xl rounded-full ${
                    activeImage === num ? "bg-blue-500" : "bg-gray-300"
                  }`}
                ></div>
              </div>
            ))}
          </div>
        </div>

        {/* {responsive cards} */}
        <div className="lg:hidden">
          <div className="flex justify-center">
            <Image src={world2} alt="image" />
          </div>

          <div>
            {activeImage === "1" && (
              <div className="bg-white w-85 h-55 md:w-100 mx-auto border border-gray-300 rounded-2xl px-3 py-4 text-center">
                <div>
                  <p className="text-gray-500">
                    Build your financial literacy within a transparent
                    community. Follow other investors, share insights with
                    people from different professional backgrounds, and never be
                    alone.
                  </p>
                  <p className="font-bold text-lg mt-4"> Jony Scotty</p>
                  <p>UI Designer</p>
                </div>
              </div>
            )}

            {activeImage === "2" && (
              <div className="bg-white w-90 h-55 mx-auto border border-gray-300 rounded-2xl px-3 py-4 text-center">
                <div>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Et
                    nesciunt minima voluptatum eaque iure qui? Obcaecati quas
                    repudiandae veniam totam deleniti sunt explicabo
                  </p>
                  <p className="font-bold text-lg mt-4">Mark Zuckerberg</p>
                  <p>Frontend Developer</p>
                </div>
              </div>
            )}

            {activeImage === "3" && (
              <div className="bg-white w-90 h-55 mx-auto border border-gray-300 rounded-2xl px-3 py-4 text-center">
                <div>
                  <p className="text-gray-500">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Hic aperiam iusto pariatur! Delectus similique, ex quia
                    sequi nostrum quisquam, consequuntur cum repellat fugit
                    libero nemo.
                  </p>
                  <p className="font-bold text-lg mt-4">Henry</p>
                  <p>Backend Developer</p>
                </div>
              </div>
            )}

            {activeImage === "4" && (
              <div className="bg-white w-90 h-55 mx-auto border border-gray-300 rounded-2xl px-3 py-4 text-center">
                <div>
                  <p className="text-gray-500">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Velit reiciendis veniam possimus nam corporis ipsam omnis
                    aliquam quod fuga, nisi aut nemo molestias voluptatum ?
                  </p>
                  <p className="font-bold text-lg mt-4">William</p>
                  <p>Devops Engineer</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2 justify-center mt-10">
            {["1", "2", "3", "4"].map((num, i) => (
              <div
                key={i}
                onClick={() => setActiveImage(num)}
                className="px-2 py-2 rounded-full hover:cursor-pointer hover:bg-gray-100"
              >
                <div
                  className={`w-2 hover:cursor-pointer h-2 text-7xl rounded-full ${
                    activeImage === num ? "bg-blue-500" : "bg-gray-300"
                  }`}
                ></div>
              </div>
            ))}
          </div>
        </div>

        {/* {download phone content} */}
        <div className="bg-gray-50 ">
          <div className="relative z-20 text-center mt-10  px-3  pt-20">
            <div className="hidden lg:block">
              <Image
                src={side2}
                className="absolute -z-10 w-100 lg:w-120 lg:h-180 bottom-0 right-0"
                alt="image"
              />
            </div>
            <div className="">
              <Image
                src={side1}
                className="absolute -z-10 w-100 lg:w-120 lg:h-180 bottom-0 left-0"
                alt="image"
              />
            </div>
            <div className="max-w-7xl mx-auto">
              <h2 className="font-bold text-3xl lg:text-6xl">
                Download <span className="bg-orange-100">Calendria</span> For
                Free
              </h2>
              <p
                className={`lg:text-xl mt-7  text-gray-600 leading-snug ${satoshi.className}`}
              >
                Embrace the future of productivity by downloading Calendria now!
                Experience <br></br> A seamless way to manage your time and
                tasks effectively. Start using <br></br> Calendria today and
                transform how you work!
              </p>
              <div className="flex gap-4 justify-center mt-5 ">
                <Link
                  href="https://www.apple.com/app-store/"
                  className="flex justify-center lg:justify-start"
                >
                  <div className="flex items-center lg:w-47 gap-3 bg-black h-15 rounded-lg px-4 py-2 text-white">
                    {/* <img
                      src="https://icons8.com/icon/30840/apple-inc"
                      className="w-7 h-7"
                    /> */}
                    <Image src={whiteApple} className="w-8 h-8" alt="image" />
                    <div>
                      <p className="text-[10px] text-left">Get it on</p>
                      <p className="font-semibold lg:text-xl">App Store</p>
                    </div>
                  </div>
                </Link>
                <Link
                  href="https://play.google.com/store/games?pli=1"
                  className="flex justify-center lg:justify-start"
                >
                  <div className="flex items-center lg:w-47 gap-3 bg-black h-15 rounded-lg px-4 py-2 text-white">
                    <img
                      src="https://freelogopng.com/images/all_img/1664285914google-play-logo-png.png"
                      className="w-7 h-7"
                    />

                    <div>
                      <p className="text-[10px] text-left">Get it on</p>
                      <p className="font-semibold text-sm lg:text-xl">
                        Google Play
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="flex justify-center mt-15">
                <Image src={phone} className="w-80 lg:w-100" alt="image" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Section4;
