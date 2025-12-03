import first from "../public/asset2/first.png";
import second from "../public/asset2/second.png";
import third from "../public/asset2/third.png";
import fourth from "../public/asset2/fourth.png";
import TrustUsTop from "../components/TrustUsTop";
import satoshi from "@/public/fonts/Satoshi";
import Image from "next/image";

{
  /* {images and content} */
}
const section1 = () => {
  return (
    <div>
      <section className=" mt-25 lg:px-0">
        <div>
          <TrustUsTop />
        </div>
        <div className="bg-gray-50 py-4 lg:pt-15">
          <div className="lg:flex px-3 max-w-7xl mx-auto justify-between text-center lg:text-left">
            <div className="w-full px-3 lg:w-2/5 mt-10">
              <p className="text-violet-500 font-semibold lg:text-2xl italic text-xl">
                Calendar Entry
              </p>
              <h2 className="text-3xl lg:text-5xl font-bold mt-5">
                Organize your{" "}
                <span className="bg-orange-100 leading-snug">schedule </span>
                with ease.
              </h2>
              <p
                className={`text-lg lg:text-xl mt-5 text-gray-500 ${satoshi.className}`}
              >
                Calendria is the ideal tool for capturing your thoughts
                effortlessly. Whether you’re taking notes, recording voice
                memos, or adding images, everything integrates seamlessly. Its
                user-friendly interface helps you organize your ideas and
                memories easily. Enhance your journaling by including different
                media types, ensuring every moment is captured beautifully. Stay
                inspired and organized with Calendria!
              </p>
            </div>
            <div className="lg:w-1/2 w-full px-5 lg:px-0 mx-auto lg:mx-0 mt-10 lg:mt-0">
              <Image src={first} className="w-150 mx-auto" alt="image" />
            </div>
          </div>
        </div>
        <div className="bg-gray-50 ">
          <div className="lg:flex py-5 lg:pt-20 px-3 max-w-7xl mx-auto justify-between text-center lg:text-left">
            <div className="w-1/2 hidden lg:block mx-auto lg:mx-0 mt-10 lg:mt-0">
              <Image src={second} className="w-150 mx-auto" alt="image" />
            </div>
            <div className="w-full lg:w-2/5 mt-10">
              <p className="text-violet-500 font-semibold lg:text-2xl italic text-xl">
                Notes
              </p>
              <h2 className="text-3xl lg:text-5xl font-bold mt-5">
                <span className="bg-orange-100 leading-snug"> Capture </span>
                thoughts and ideas quickly.
              </h2>
              <p
                className={`text-lg lg:text-xl mt-5 text-gray-500 px-3 lg:px-0 ${satoshi.className}`}
              >
                Calendria is perfect for capturing ideas on the fly. Add text,
                images, voice memos, videos, and even doodles to your notes.
                Everything stays organized with our easy-to-use interface. Make
                every note unique by mixing different media types. Stay creative
                and keep all your thoughts in one place with Calendria!
              </p>
            </div>
            <div className="lg:w-1/2 w-full block lg:hidden px-5 mx-auto lg:mx-0 mt-10 lg:mt-0">
              <Image src={second} className="w-150 mx-auto" alt="image" />
            </div>
          </div>
        </div>
        <div className="bg-gray-50">
          <div className="lg:flex lg:px-3 max-w-7xl mx-auto justify-between text-center lg:text-left py-5 lg:pt-20 px-5">
            <div className="w-full lg:w-2/5 mt-10">
              <p className="text-violet-500 font-semibold lg:text-2xl italic text-xl">
                Journal Entry
              </p>
              <h2 className="text-3xl lg:text-5xl font-bold mt-5">
                Keep track of daily{" "}
                <span className="bg-orange-100 leading-snug">activities. </span>
              </h2>
              <p
                className={`text-lg lg:text-xl mt-5 text-gray-500 ${satoshi.className}`}
              >
                Calendria is the perfect tool for journaling your daily
                experiences. Whether you want to jot down quick notes, record
                voice memos, or add images, everything is integrated seamlessly.
                Its user-friendly interface helps you organize your entries
                easily. Enhance your journal by including different media types,
                ensuring every moment is captured beautifully. Stay inspired and
                organized with Calendria!
              </p>
            </div>
            <div className="lg:w-1/2 w-full px-5 lg:px-0 mx-auto lg:mx-0 mt-10 lg:mt-0">
              <Image src={third} className="w-150 mx-auto" alt="image" />
            </div>
          </div>
        </div>
        <div className="bg-gray-50 ">
          <div className="lg:flex text-center lg:text-left px-5 lg:px-3 max-w-7xl mx-auto py-5 lg:pt-20 justify-between">
            <div className="hidden lg:block w-1/2 mx-auto lg:mx-0">
              <Image src={fourth} className="w-150 mx-auto" alt="image" />
            </div>
            <div className="w-full lg:w-2/5 mt-10">
              <p className="text-violet-500 font-semibold lg:text-2xl italic text-xl">
                Expenses
              </p>
              <h2 className="text-3xl lg:text-5xl font-bold mt-5">
                <span className="bg-orange-100 leading-snug">
                  Track expenses
                </span>{" "}
                and manage your budget.
              </h2>
              <p
                className={`text-lg lg:text-xl mt-5 text-gray-500 ${satoshi.className}`}
              >
                Calenadry is perfect for capturing ideas on the fly. Add text,
                images, voice memos, videos, and even sketches to your expenses.
                Everything stays organized with our simple interface. Make every
                expense unique by mixing different media types. Stay organized
                and keep all your expenses in one place with Calenadry!
              </p>
            </div>
            <div className="lg:w-1/2 lg:hidden block w-full px-5 lg:px-0 mx-auto mt-5 lg:mx-0">
              <Image src={fourth} className="w-150 mx-auto" alt="image"/>
            </div>
          </div>
        </div>
        <div className="bg-linear-to-b from-gray-50 to-white">
          <div className="lg:flex text-center lg:text-left px-3 max-w-7xl mx-auto py-5 lg:pt-20 justify-between mb-5">
            <div className="w-full lg:w-2/5 mt-10">
              <p className="text-violet-500 font-semibold lg:text-2xl italic text-xl">
                Reminder
              </p>
              <h2 className="text-3xl lg:text-5xl font-bold mt-5">
                Never miss an{" "}
                <span className="bg-orange-100 leading-snug">
                  important event.
                </span>
              </h2>
              <p
                className={`text-lg lg:text-2xl mt-5 text-gray-500 ${satoshi.className}`}
              >
                Calendria is the ideal tool for capturing your thoughts
                effortlessly. Whether you’re taking notes, recording voice
                memos, or adding images, everything integrates seamlessly. Its
                user-friendly interface helps you organize your ideas and
                memories easily. Enhance your journaling by including different
                media types, ensuring every moment is captured beautifully. Stay
                inspired and organized with Calendria!
              </p>
            </div>
            <div className="lg:w-1/2 w-full px-5 lg:px-0 mx-auto lg:mx-0 mt-10 lg:mt-0">
              <Image src={first} className="w-150 mx-auto" alt="image"/>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default section1;
