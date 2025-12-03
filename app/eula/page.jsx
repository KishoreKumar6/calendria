import React from "react";
import Calendary from "../../public/assets/calendary.png";
import satoshi from "@/public/fonts/Satoshi";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const policy = () => {
  return (
    <div className="">
      <section>
        {/* {header} */}
        <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
          <Header />
        </div>

        {/* {policy} */}
        <div className={`max-w-4xl mx-auto mt-10 px-5 lg:px-0`}>
          <h1 className="text-4xl lg:text-[68px] font-bold text-center">
            End-User License<span className="bg-orange-100"> Agreement</span>
          </h1>
          <p
            className={`text-md lg:text-[18px] mt-3 text-center ${satoshi.className}`}
          >
            Last Updated: January 2025
          </p>
          <p className={`text-left mt-10 text-gray-700 ${satoshi.className}`}>
            Welcome to Calendria — your all-in-one productivity companion for
            managing calendars, notes, journals, expenses, and reminders. Your
            privacy is very important to us. This Privacy Policy explains how we
            collect, use, and protect your personal information when you use
            Calendria’s mobile app and website.
          </p>
          <div>
            <h2 className="text-2xl lg:text-[32px] text-gray-700 font-bold text-left mt-10">
              1. Information We Collect
            </h2>
            <p className={`${satoshi.className}`}>
              We collect only the information necessary to provide you with a
              smooth and personalized experience.
            </p>
            <h3 className="font-bold mt-10">A. Information You Provide</h3>
            <ul className="list-disc mt-3 px-7">
              <li className={`${satoshi.className}`}>
                Account Information: When you sign up, we collect your name,
                email address, and password.
              </li>
              <li className={`${satoshi.className}`}>
                User Content: Notes, journal entries, reminders, expense
                records, and calendar events you create or upload.
              </li>
              <li className={`${satoshi.className}`}>
                Support Requests: Information you share when contacting our
                support team.
              </li>
            </ul>

            <h3 className="font-bold mt-10">
              B. Automatically Collected Information
            </h3>
            <ul className="list-disc mt-3 px-7">
              <li className={`${satoshi.className}`}>
                Account Information: When you sign up, we collect your name,
                email address, and password.
              </li>
              <li className={`${satoshi.className}`}>
                User Content: Notes, journal entries, reminders, expense
                records, and calendar events you create or upload.
              </li>
              <li className={`${satoshi.className}`}>
                Support Requests: Information you share when contacting our
                support team.
              </li>
            </ul>

            <h3 className="font-bold mt-10">C. Optional Permissions</h3>
            <ul className="list-disc mt-3 px-7">
              <li className={`${satoshi.className}`}>
                Calendar, notifications, microphone (for voice notes), or
                storage — only if you enable these features.1. 📋 Information We
                Collect
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl lg:text-[32px] text-gray-700 font-bold text-left mt-10">
              2. How We Use Your Information
            </h2>
            <p className={`${satoshi.className}`}>We use your data to:</p>

            <ul className="list-disc mt-3 px-7">
              <li className={`${satoshi.className}`}>
                Provide and improve our app’s functionality.
              </li>
              <li className={`${satoshi.className}`}>
                Sync your data securely across devices.
              </li>
              <li className={`${satoshi.className}`}>
                Send you reminders, updates, or notifications.
              </li>
              <li className={`${satoshi.className}`}>
                Respond to your questions and support requests.
              </li>
              <li className={`${satoshi.className}`}>
                Analyze usage trends to enhance user experience.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl lg:text-[32px] text-gray-700 font-bold text-left mt-10">
              3. Data Storage & Security
            </h2>
            <p className={`${satoshi.className}`}>
              Your data is securely stored on encrypted servers. We implement
              strong safeguards to protect against unauthorized access, loss, or
              alteration. Sensitive data like passwords is encrypted using
              industry-standard protocols.
            </p>
          </div>

          <div>
            <h2 className="text-2xl lg:text-[32px] text-gray-700 font-bold text-left mt-10">
              4. Data Sync & Backup
            </h2>
            <p className={`${satoshi.className}`}>
              If you sign in using your account, your data may be backed up to
              the cloud to enable access across devices. You can delete your
              data at any time from the app settings or by contacting our
              support team.
            </p>
          </div>

          <div>
            <h2 className="text-2xl lg:text-[32px] text-gray-700 font-bold text-left mt-10">
              5. Your Privacy Controls
            </h2>
            <ul className="list-disc mt-3 px-7">
              <li className={`${satoshi.className}`}>
                Provide and improve our app’s functionality.
              </li>
              <li className={`${satoshi.className}`}>
                Sync your data securely across devices.
              </li>
              <li className={`${satoshi.className}`}>
                Send you reminders, updates, or notifications.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl lg:text-[32px] text-gray-700 font-bold text-left mt-10">
              6. Changes to This Policy
            </h2>
            <p className={`${satoshi.className}`}>
              We may update this Privacy Policy from time to time. <br></br>When
              we do, we’ll notify users via in-app alert or email. <br></br>{" "}
              Please review this page periodically for updates.
            </p>
          </div>
        </div>

        {/* {footer} */}
        <div>
          <Footer />
        </div>
      </section>
    </div>
  );
};

export default policy;
