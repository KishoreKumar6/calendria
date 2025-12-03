"use client";
import { useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Faq from "../../components/Faq";
import Image from "next/image";
import side1 from "../../public/assets/side1.png";
import { Mail, Phone } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import Link from "next/link";

const contact = () => {
  const [inputName, setInputName] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [inputSubject, setInputSubject] = useState("");
  const [inputMessage, setInputMessage] = useState("");
  const [field, setField] = useState("");
  const [submitted, setSubmitted] = useState(false);
  console.log(field, "field");

  // https://submit.zunoy.com/sub/vWfnwrrj

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handlePost = async () => {
    setSubmitted(true);
    if (
      inputEmail.trim() === "" ||
      inputName.trim() === "" ||
      inputSubject.trim() === "" ||
      inputMessage.trim() === ""
    ) {
      setField("Please fill all the required fields");
      toast.error("Please fill all the required fields");
      return;
    }

    if (!emailRegex.test(inputEmail)) {
      toast.error("Enter a valid email address");
      return;
    }

    try {
      const res = await axios.post(
        "https://submit.zunoy.com/sub/vWfnwrrj",
        {
          name: inputName,
          email: inputEmail,
          subject: inputSubject,
          message: inputMessage,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setInputName("");
      setInputMessage("");
      setInputEmail("");
      setInputSubject("");
      setField("");
      setSubmitted(false);
      toast.success("Message sent successfully!");
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <div>
      {/* {header} */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <Header />
      </div>

      {/* {contactForm} */}
      <div className="w-full  mx-auto">
        <div className="relative z-20 text-center lg:px-3 pt-5 lg:pt-20 pb-20">
          <div className="">
            <Image
              src={side1}
              className="absolute -z-10 w-100 lg:w-70 lg:h-150 bottom-0 left-0"
              alt="image"
            />
          </div>
          <div className="lg:flex justify-between max-w-7xl mx-auto lg:px-0 px-5">
            {/* {left} */}
            <div className="text-left lg:w-5/9 w-full">
              <h1 className="font-bold text-3xl lg:text-7xl leading-snug">
                We’d Love To <br></br>
                <span className="bg-orange-100">Hear from </span> You{" "}
              </h1>
              <p className="text-[20px] text-gray-600 mt-5">
                Have a question, feedback, or partnership idea?
                <br></br>Our team is here to help you get the most out of
                Calendria.
              </p>
              <div className="mt-4">
                <h2 className="font-bold">Get In Touch</h2>
                <Link href="https://mail.google.com/">
                  <div className="flex gap-6 mt-3">
                    <Mail className="text-violet-600" size={22} />
                    <p>support@calendria.app</p>
                  </div>
                </Link>
                <a href="https://contacts.google.com/">
                  <div className="flex gap-6 mt-3">
                    <Phone className="text-violet-600" size={22} />
                    <p>+91-98765-43210</p>
                  </div>
                </a>
              </div>
            </div>

            {/* {right} */}
            <div className="lg:w-4/9 w-full text-left lg:mt-0 mt-10">
              <h2 className="font-bold">
                Send Us a Message, We usually reply within 24 hours
              </h2>
              <div className="mt-5">
                <input
                  className={`border bg-white py-2 px-3 rounded-md w-full ${
                    field ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Full Name"
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                />
              </div>
              <div className="mt-5">
                <input
                  className={`${
                    submitted && !emailRegex.test(inputEmail)
                      ? "border-red-500"
                      : ""
                  } border bg-white py-2 px-3 rounded-md w-full ${
                    field ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Email Address"
                  value={inputEmail}
                  onChange={(e) => setInputEmail(e.target.value)}
                />
                {submitted && !emailRegex.test(inputEmail) ? (
                  <p className="text-red-600 text-sm">
                    Enter a valid email address
                  </p>
                ) : (
                  ""
                )}
              </div>
              <div className="mt-5">
                <input
                  className={`border bg-white py-2 px-3 rounded-md w-full ${
                    field ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Subject"
                  value={inputSubject}
                  onChange={(e) => setInputSubject(e.target.value)}
                />
              </div>
              <div className="mt-5">
                <textarea
                  className={`border bg-white py-2 px-3 rounded-md w-full ${
                    field ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Message"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                ></textarea>
              </div>
              {field && <p className="text-red-500 text-sm mt-1">{field}</p>}
              <div
                className="bg-[#3843FF] text-white py-2 rounded-md mt-5 mb-5 font-bold hover:cursor-pointer hover:bg-blue-600"
                onClick={() => handlePost()}
              >
                <button className="w-full hover:cursor-pointer">
                  Submit Message
                </button>
              </div>
              <p className="text-center">
                We respect your privacy, your information will never be shared.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* {faq} */}
      <div>
        <Faq />
      </div>

      {/* {footer} */}
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default contact;
