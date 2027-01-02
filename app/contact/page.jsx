"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail } from "lucide-react";
import Link from "next/link";
import { submitForm } from "../lib/submitForm";

let ContactPage = () => {
  let [e, t] = useState({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
      subjects: [],
    }),
    s = (e) => {
      let { name: s, value: a } = e.target;
      t((e) => ({
        ...e,
        [s]: a,
      }));
    },
    r = (e) => {
      t((t) => ({
        ...t,
        subjects: t.subjects.includes(e) ? t.subjects.filter((t) => t !== e) : [...t.subjects, e],
      }));
    };
  return (
    <div className="flex flex-col items-center justify-center bg-black font-poppins py-28">
      <h2 className="text-xl sm:text-3xl md:text-5xl lg:text-5xl text-center text-white">Get in Touch With Us</h2>
      <div className="mt-12 flex flex-col md:flex-row md:items-center bg-black border-2 border-gray-500 w-[90%] md:w-[80%] rounded-lg md:justify-between  p-4 md:p-8">
        <div className="w-full md:w-2/5 bg-white h-full relative pb-8 rounded-lg">
          <Image
            src="/contact-ellipse.svg"
            alt="Decorative Ellipse"
            width={180}
            height={180}
            className="absolute right-0 bottom-0 rounded-lg"
          />
          <div className="flex flex-col items-start h-full mt-8 px-4 sm:px-10">
            <h4 className="text-xl sm:text-2xl text-start font-bold text-black">Contact Information</h4>
            <p className="text-sm sm:text-base text-gray-800">Say something to start a live chat!</p>
          </div>
          <div className="flex flex-col items-start mt-20 px-4 md:px-10 mb-8 text-black gap-8">
            <li className="list-none flex gap-4 items-center">
              <img
                src="https://flagcdn.com/w40/us.png"
                alt="United States Flag"
                className="w-7 h-7 rounded-full shadow-md"
              />
              <div className="w-full sm:w-72">
                <p className="text-sm sm:text-base">478 W 28th St, Chicago, IL 60616, United States</p>
                <a href="tel:+18722975093" className="text-sm sm:text-base hover:text-[#66B848]">
                  +1 (872) 297-5093
                </a>
              </div>
            </li>
            <li className="list-none flex gap-4 items-center">
              <img src="https://flagcdn.com/w40/ca.png" alt="Canada Flag" className="w-7 h-7 rounded-full shadow-md" />
              <div className="w-full sm:w-72">
                <p className="text-sm sm:text-base">
                  9241 34a, Ave NW, Edmonton, AB T6E 5T5, Edmonton, Canada
                </p>
                <a href="tel:+13312430116" className="text-sm sm:text-base hover:text-[#66B848]">
                  +1 (331) 243-0116
                </a>
              </div>
            </li>
            <li className="list-none flex gap-4 items-center">
              <img src="/flag-india.svg" alt="India Flag" className="w-7 h-7 rounded-full shadow-md" />
              <div className="w-full sm:w-72">
                <p className="text-sm sm:text-base">
                  E SQUARE, 1703 & 1704, Sector 96, Noida, UP- 201301, India
                </p>
                <a href="tel:+919667800302" className="text-sm sm:text-base hover:text-[#66B848]">
                  +91 9667800302
                </a>
              </div>
            </li>
            <li className="list-none flex gap-4 items-center">
              <Mail size={22} className="font-bold flex-shrink-0" />
              <p className="text-sm sm:text-base overflow-hidden text-ellipsis">contact@yatiken.com</p>
            </li>
          </div>
          <div className="mt-40 px-10">
            <div className="relative z-10 flex gap-2">
              <Link
                href="https://www.instagram.com/yatiken.it/?utm_source=waios&utm_campaign=ig_links_cta_test_ni"
                className="rounded-full text-black hover:scale-110 transition"
              >
                <Image src="/social-icons/Instagram.png" width={35} height={35} alt="Instagram" />
              </Link>
              <Link
                href="https://www.facebook.com/login"
                className="rounded-full text-black hover:scale-110 transition"
              >
                <Image src="/social-icons/Facebook.png" width={35} height={35} alt="Facebook" />
              </Link>
              <Link
                href="https://www.linkedin.com/login"
                className="rounded-full text-black hover:scale-110 transition"
              >
                <Image src="/social-icons/LinkedIn.png" width={35} height={35} alt="LinkedIn" />
              </Link>
              <Link href="https://x.com/i/flow/login" className="rounded-full text-black hover:scale-110 transition">
                <Image src="/social-icons/X.png" width={35} height={35} alt="Twitter" />
              </Link>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 mt-10 md:mt-6 px-4 md:p-0">
          <form
            className="space-y-10"
            onSubmit={async (s) => {
              s.preventDefault();
              const ok = await submitForm("contact", e);
              if (!ok) return alert("Sorry, your message could not be sent. Please try again.");
              alert("Message sent.");
              t({ firstName: "", lastName: "", email: "", phone: "", message: "", subjects: [] });
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-white">
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  className="p-2 bg-black text-white border-b border-gray-300 focus:outline-none w-full"
                  onChange={s}
                  value={e.firstName}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-white">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  className="p-2 bg-black text-white border-b border-gray-300 focus:outline-none w-full"
                  onChange={s}
                  value={e.lastName}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-white">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="p-2 bg-black text-white border-b border-gray-300 focus:outline-none w-full"
                  onChange={s}
                  value={e.email}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-white">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  className="p-2 bg-black text-white border-b border-gray-300 focus:outline-none w-full"
                  onChange={s}
                  value={e.phone}
                />
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-white">Select Subject</label>
              <div className="flex flex-wrap gap-8">
                {["General Inquiry", "Support", "Feedback", "Other"].map((t, s) => (
                  <label key={s} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="hidden peer"
                      onChange={() => r(t)}
                      checked={e.subjects.includes(t)}
                    />
                    <div
                      className={"w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center transition ".concat(
                        e.subjects.includes(t) ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-400",
                      )}
                    >
                      {e.subjects.includes(t) && "✔"}
                    </div>
                    <span className="text-white">{t}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-white">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="px-2 py-1 bg-black text-white border border-gray-300 focus:outline-none w-full min-h-[100px]"
                onChange={s}
                value={e.message}
              />
            </div>
            <div className="flex justify-center md:justify-end">
              <button
                type="submit"
                className="px-6 py-2 bg-[#66B848] hover:bg-[#5aa53e] text-white rounded-lg transition-all"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
