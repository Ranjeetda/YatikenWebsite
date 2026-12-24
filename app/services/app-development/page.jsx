"use client";

import { useState } from "react";
import { CodeXml, Rocket, Shield, Gauge, Smartphone } from "lucide-react";
import Image from "next/image";
import Quote from "@/app/components/custom/Quote";

let AppDevelopmentPage = () => {
  let [e, t] = useState(0),
    l = [
      {
        icon: <Smartphone className="w-8 h-8 text-yellow-400" />,
        title: "Native App Development",
        description: "Build powerful native applications for iOS and Android platforms",
      },
      {
        icon: <CodeXml className="w-8 h-8 text-yellow-400" />,
        title: "Cross-Platform Solutions",
        description: "Create efficient apps that work seamlessly across all devices",
      },
      {
        icon: <Rocket className="w-8 h-8 text-yellow-400" />,
        title: "Rapid Development",
        description: "Quick turnaround with our agile development process",
      },
      {
        icon: <Shield className="w-8 h-8 text-yellow-400" />,
        title: "Secure Development",
        description: "Built-in security features to protect user data",
      },
      {
        icon: <Gauge className="w-8 h-8 text-yellow-400" />,
        title: "Performance Optimization",
        description: "Optimized for speed and efficiency",
      },
    ],
    x = [
      {
        step: "01",
        title: "Planning & Strategy",
        description: "We analyze your requirements and create a detailed development roadmap",
      },
      {
        step: "02",
        title: "UI/UX Design",
        description: "Creating intuitive and engaging user interfaces",
      },
      {
        step: "03",
        title: "Development",
        description: "Coding and implementing features using latest technologies",
      },
      {
        step: "04",
        title: "Testing & QA",
        description: "Rigorous testing to ensure quality and performance",
      },
      {
        step: "05",
        title: "Deployment",
        description: "Launching your app on app stores with proper optimization",
      },
    ];
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-900 to-black text-white py-20  ">
        <div className="container mx-auto px-4 mt-20">
          <div className="flex flex-col md:flex-row items-center justify-between px-12">
            <div className="md:w-1/2 text-center md:text-left ml-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">
                Mobile App Development
              </h1>
              <p className="text-xl mb-8 text-gray-300">
                Transform your ideas into powerful mobile applications that users and your business love.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button
                  onClick={() => {
                    let e = document.getElementById("quote-section");
                    e &&
                      e.scrollIntoView({
                        behavior: "smooth",
                      });
                  }}
                  className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition"
                >
                  Get Started
                </button>
              </div>
            </div>
            <div className="md:w-1/2 mt-8 md:mt-0">
              <div className="relative h-[350px] w-full">
                <Image src="/mobile3.svg" alt="Mobile Development" fill={!0} className="object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-black py-20">
        <div className="container mx-auto px-16 ">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose Our <span className="text-yellow-400">App Development</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {l.map((e, t) => (
              <div key={t} className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition">
                <div className="mb-4">{e.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-white">{e.title}</h3>
                <p className="text-gray-400">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-br from-gray-900 to-black py-20">
        <div className="container mx-auto px-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {"Our Development "}
            <span className="text-yellow-400">Process</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {x.map((e, t) => (
              <div key={t} className="relative">
                <div className="bg-gray-800 p-6 rounded-xl h-full hover:bg-gray-700 transition">
                  <div className="text-4xl font-bold text-yellow-400 mb-4">{e.step}</div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{e.title}</h3>
                  <p className="text-gray-400 text-sm">{e.description}</p>
                </div>
                {t < x.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-3 h-0.5 bg-yellow-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-black py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            {"Our Technology "}
            <span className="text-yellow-400">Stack</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center">
              <Image src="/logos_flutter.png" alt="Flutter" width={40} height={40} />
              <span className="mt-2">Flutter</span>
            </div>
            <div className="flex flex-col items-center">
              <Image src="/devicon_kotlin.png" alt="Kotlin" width={40} height={40} />
              <span className="mt-2">Kotlin</span>
            </div>
            <div className="flex flex-col items-center">
              <Image src="/lineicons_ios.png" alt="iOS" width={40} height={40} />
              <span className="mt-2">iOS</span>
            </div>
            <div className="flex flex-col items-center">
              <Image src="/reactjs.png" alt="React Native" width={40} height={40} />
              <span className="mt-2">React Native</span>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-br from-gray-900 to-black py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {"Our Success "}
            <span className="text-yellow-400">Stories</span>
          </h2>
          <div className="flex flex-col md:flex-row flex-wrap justify-between px-20 items-center mt-12 md:mt-16 lg:mt-20 w-full">
            {[
              {
                src: "/collaboration/YKNeer.jpg",
                alt: "YKNeer",
              },
              {
                src: "/collaboration/YKZini.png",
                alt: "YKZini",
              },
              {
                src: "/collaboration/adigo-logo.jpg",
                alt: "Adigo",
              },
              {
                src: "/collaboration/CaptainCalling.png",
                alt: "Captain Calling",
              },
            ].map((e, t) => (
              <div key={t} className="p-2 md:p-4 rounded-full transition-transform duration-500 ">
                <Image src={e.src} width={120} height={50} alt={e.alt} className="max-w-[100px] md:max-w-[150px]" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="quote-section" className="bg-black">
        <Quote />
      </section>
    </div>
  );
};

export default AppDevelopmentPage;
