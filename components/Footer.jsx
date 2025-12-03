"use client";
import React, { useState } from "react";
import Image from "next/image";
import axios from "axios";
import { toast } from "react-toastify";
import Calendary from "../public/assets/footer.png";

const Footer = () => {
  const [emailInput, setEmailInput] = useState("");
  const [field, setField] = useState("");

  const handlePost = async () => {
    if (emailInput.trim() === "") {
      setField("Please enter the email address");
      toast.error("Please enter the email address");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(emailInput)) {
      toast.error("Enter a valid email address");
      return;
    }

    try {
      const res = await axios.post(
        "https://dev-api.zunoy.com/sub/0cqebmvr?email=",
        {
          email: emailInput,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setEmailInput("");
      toast.success("Mail sent successfully!");
      console.log("Success:", res.data);
    } catch (error) {
      toast.error("Failed to send mail. Please try again.");
    }
  };

  return (
    <div>
      <section className="px-3 max-w-7xl mx-auto mt-20 mb-10">
        <div className="bg-linear-to-r from-[#6B73FF] to-[#000DFF] px-2 rounded-4xl">
          <div className="lg:flex gap-5 px-5 lg:px-20 py-10">
            <div className="">
              <div className="flex gap-4 py-4">
                <Image src={Calendary} className="w-10 lg:w-12" alt="image" />
                <p className="text-[24px] items-center flex text-white font-bold">
                  Calendria
                </p>
              </div>
              <p className="text-md xs:text-xl lg:text-md mt-7 lg:w-3/4 text-white">
                Track your daily routines, stay consistent, and turn goals into
                habits all in one beautiful app.
              </p>
              <div className="mt-5 flex gap-2">
                <a
                  href="https://www.instagram.com/"
                  className="hover:cursor-pointer hover:bg-gray-400/20 px-2 py-2 rounded-full"
                >
                  <svg
                    width="21"
                    height="24"
                    viewBox="0 0 21 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_9_928)">
                      <path
                        d="M10.5047 6.60977C7.52344 6.60977 5.11876 9.01445 5.11876 11.9957C5.11876 14.977 7.52344 17.3816 10.5047 17.3816C13.4859 17.3816 15.8906 14.977 15.8906 11.9957C15.8906 9.01445 13.4859 6.60977 10.5047 6.60977ZM10.5047 15.4973C8.57813 15.4973 7.00313 13.927 7.00313 11.9957C7.00313 10.0645 8.57344 8.49414 10.5047 8.49414C12.4359 8.49414 14.0063 10.0645 14.0063 11.9957C14.0063 13.927 12.4313 15.4973 10.5047 15.4973ZM17.3672 6.38945C17.3672 7.08789 16.8047 7.6457 16.1109 7.6457C15.4125 7.6457 14.8547 7.0832 14.8547 6.38945C14.8547 5.6957 15.4172 5.1332 16.1109 5.1332C16.8047 5.1332 17.3672 5.6957 17.3672 6.38945ZM20.9344 7.66445C20.8547 5.98164 20.4703 4.49102 19.2375 3.26289C18.0094 2.03477 16.5188 1.65039 14.8359 1.56602C13.1016 1.46758 7.90313 1.46758 6.16876 1.56602C4.49063 1.6457 3.00001 2.03008 1.76719 3.2582C0.534381 4.48633 0.154694 5.97695 0.0703186 7.65977C-0.0281189 9.39414 -0.0281189 14.5926 0.0703186 16.327C0.150006 18.0098 0.534381 19.5004 1.76719 20.7285C3.00001 21.9566 4.48594 22.341 6.16876 22.4254C7.90313 22.5238 13.1016 22.5238 14.8359 22.4254C16.5188 22.3457 18.0094 21.9613 19.2375 20.7285C20.4656 19.5004 20.85 18.0098 20.9344 16.327C21.0328 14.5926 21.0328 9.39883 20.9344 7.66445ZM18.6938 18.1879C18.3281 19.1066 17.6203 19.8145 16.6969 20.1848C15.3141 20.7332 12.0328 20.6066 10.5047 20.6066C8.97657 20.6066 5.69063 20.7285 4.31251 20.1848C3.39376 19.8191 2.68594 19.1113 2.31563 18.1879C1.76719 16.8051 1.89376 13.5238 1.89376 11.9957C1.89376 10.4676 1.77188 7.18164 2.31563 5.80352C2.68126 4.88477 3.38907 4.17695 4.31251 3.80664C5.69532 3.2582 8.97657 3.38477 10.5047 3.38477C12.0328 3.38477 15.3188 3.26289 16.6969 3.80664C17.6156 4.17227 18.3234 4.88008 18.6938 5.80352C19.2422 7.18633 19.1156 10.4676 19.1156 11.9957C19.1156 13.5238 19.2422 16.8098 18.6938 18.1879Z"
                        fill="#E2E8F3"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_9_928">
                        <path d="M0 0H21V24H0V0Z" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </a>
                <a
                  href="https://in.linkedin.com/"
                  className="hover:cursor-pointer hover:bg-gray-400/20 px-2 py-2 rounded-full"
                >
                  <svg
                    width="21"
                    height="24"
                    viewBox="0 0 21 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M21 24H0V0H21V24Z" stroke="#E5E7EB" />
                    <path
                      d="M19.5 1.5H1.49531C0.670312 1.5 0 2.17969 0 3.01406V20.9859C0 21.8203 0.670312 22.5 1.49531 22.5H19.5C20.325 22.5 21 21.8203 21 20.9859V3.01406C21 2.17969 20.325 1.5 19.5 1.5ZM6.34687 19.5H3.23438V9.47812H6.35156V19.5H6.34687ZM4.79062 8.10938C3.79219 8.10938 2.98594 7.29844 2.98594 6.30469C2.98594 5.31094 3.79219 4.5 4.79062 4.5C5.78437 4.5 6.59531 5.31094 6.59531 6.30469C6.59531 7.30312 5.78906 8.10938 4.79062 8.10938ZM18.0141 19.5H14.9016V14.625C14.9016 13.4625 14.8781 11.9672 13.2844 11.9672C11.6625 11.9672 11.4141 13.2328 11.4141 14.5406V19.5H8.30156V9.47812H11.2875V10.8469H11.3297C11.7469 10.0594 12.7641 9.22969 14.2781 9.22969C17.4281 9.22969 18.0141 11.3062 18.0141 14.0062V19.5Z"
                      fill="#E2E8F3"
                    />
                  </svg>
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-7 w-full mt-7">
              <div className="text-white text-md xs:text-xl lg:text-md flex flex-col gap-4">
                <p className="font-bold">Product</p>
                <a href="#">Home</a>
                <a href="/pricing">Pricing</a>
                <a href="/download">Download</a>
                <a href="/contact">Contact</a>
              </div>
              <div className="text-white text-md xs:text-xl lg:text-md flex flex-col gap-4">
                <p className="font-bold">Other</p>
                <a href="/privacy-policy">Privacy Policy</a>
                <a href="/refund-policy">Refund Policy</a>
                <a href="/terms-conditions">Terms & Conditions</a>
                <a href="/eula">Eula</a>
              </div>
              <div className="text-white w-70 lg:w-60 text-md xs:text-xl lg:text-md flex flex-col gap-4">
                <p className="font-bold">Newsletter</p>
                <a href="#">Get tips & updates in your inbox</a>
                <div className="flex lg:block gap-2 w-full ">
                  <div>
                    <input
                      type="email"
                      className={`bg-white border-2 text-black w-full text-sm px-4 rounded-4xl py-2 ${
                        field ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="Enter your email"
                      onChange={(e) => setEmailInput(e.target.value)}
                    />
                  </div>
                  {field && (
                    <p className="text-red-300 text-xs mt-1 hidden lg:block">
                      {field}
                    </p>
                  )}
                  <div>
                    <button
                      className="text-black lg:mt-2 mt-0 text-sm w-full bg-amber-500 hover:cursor-pointer hover:bg-amber-600 px-2 rounded-4xl py-2"
                      onClick={() => handlePost()}
                    >
                      Subscribe
                    </button>
                  </div>
                </div>
                {field && (
                  <p className="text-red-300 text-xs ml-2 -mt-2 lg:hidden block">
                    {field}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="text-center text-white py-7 text-md xs:text-xl lg:text-md border-t border-white">
            <p>@ 2025 Calendria. All rights reserved.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Footer;
