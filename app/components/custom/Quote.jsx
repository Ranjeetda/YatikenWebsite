"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";

const LottieAnimation = dynamic(() => import("./LottieAnimation"), { ssr: false });

let Quote = () => {
  let [e, t] = useState({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    }),
    s = (e) => {
      let { name: s, value: l } = e.target;
      t((e) => ({
        ...e,
        [s]: l,
      }));
    };
  return (
    <div className="flex flex-col items-center w-full py-28 px-4 text-center">
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-thin text-[#9BD0F5]">We boost businesses</h3>
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-extralight text-[#9BD0F5]">with technology</h3>
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-10 border-2 border-white px-3 sm:px-4 md:px-6 md:mx-12 pt-4 sm:pt-5 md:pt-6 rounded-xl mt-4 sm:mt-6 md:mt-8 shadow-inner">
        <div className="w-full md:w-auto mx-auto md:mx-0">
          <LottieAnimation />
        </div>
        <form
          onSubmit={async (s) => {
            s.preventDefault();
            const res = await fetch("/api/quote/", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(e),
            }).catch(() => null);
            if (!res?.ok) return alert("Sorry, your request could not be sent. Please try again.");
            alert("Request sent.");
            t({ name: "", email: "", phone: "", company: "", service: "", message: "" });
          }}
          className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-5 md:space-y-6 bg-black backdrop-blur-lg p-4 sm:p-6 md:p-8 rounded-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border border-gray-400/30 text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
              value={e.name}
              onChange={s}
              required={!0}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border border-gray-400/30 text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
              value={e.email}
              onChange={s}
              required={!0}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border border-gray-400/30 text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
              value={e.phone}
              onChange={s}
            />
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border border-gray-400/30 text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
              value={e.company}
              onChange={s}
            />
            <div className="relative">
              <select
                name="service"
                className="w-full px-3 py-2 sm:py-3 rounded-lg bg-black border border-gray-400/30 text-gray-400 focus:outline-none focus:border-sky-400 text-sm sm:text-base appearance-none overflow-auto max-h-60"
                value={e.service}
                onChange={s}
                required={!0}
              >
                <option value="">Select Service</option>
                <option value="web">Website Development</option>
                <option value="mobile">Mobile App Development</option>
                <option value="consulting">Tech Consulting</option>
                <option value="marketing">Digital Marketing</option>
                <option value="staffing">Staffing</option>
                <option value="cloud">Cloud & DevOps</option>
                <option value="blockchain">Blockchain & AI Integration</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
            </div>
          </div>
          <textarea
            name="message"
            placeholder="Project Details"
            rows={3}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border border-gray-400/30 text-white placeholder-gray-500 focus:outline-none focus:border-sky-400"
            value={e.message}
            onChange={s}
            required={!0}
          />
          <button
            type="submit"
            className="w-full sm:w-1/2 md:w-1/3 bg-white text-black font-semibold py-2 rounded-lg hover:bg-gray-300 transition-all duration-200"
          >
            Get Quote
          </button>
        </form>
      </div>
    </div>
  );
};

export default Quote;
