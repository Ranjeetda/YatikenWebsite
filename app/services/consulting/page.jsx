"use client";

import { useState } from "react";
import { ChartNoAxesColumnIncreasing, Settings, Brain, Target, Lightbulb, Users } from "lucide-react";
import Image from "next/image";
import Quote from "@/app/components/custom/Quote";

let ConsultingPage = () => {
  let [e, t] = useState(0),
    s = [
      {
        icon: <Lightbulb className="w-8 h-8 text-yellow-400" />,
        title: "Strategic Planning",
        description: "Develop comprehensive strategies for sustainable growth",
      },
      {
        icon: <ChartNoAxesColumnIncreasing className="w-8 h-8 text-yellow-400" />,
        title: "Business Analysis",
        description: "In-depth analysis of your business processes and opportunities",
      },
      {
        icon: <Settings className="w-8 h-8 text-yellow-400" />,
        title: "Process Optimization",
        description: "Streamline operations for maximum efficiency",
      },
      {
        icon: <Brain className="w-8 h-8 text-yellow-400" />,
        title: "Innovation Consulting",
        description: "Transform your business with cutting-edge solutions",
      },
      {
        icon: <Target className="w-8 h-8 text-yellow-400" />,
        title: "Strategic Implementation",
        description: "Execute strategies with precision and measurable results",
      },
      {
        icon: <Users className="w-8 h-8 text-yellow-400" />,
        title: "Team Development",
        description: "Build and optimize high-performing teams",
      },
    ],
    n = [
      {
        step: "01",
        title: "Discovery",
        description: "Understanding your business goals and challenges",
      },
      {
        step: "02",
        title: "Analysis",
        description: "Detailed assessment of current situation",
      },
      {
        step: "03",
        title: "Strategy",
        description: "Developing tailored solutions and roadmap",
      },
      {
        step: "04",
        title: "Implementation",
        description: "Executing the planned strategies",
      },
      {
        step: "05",
        title: "Evaluation",
        description: "Measuring results and refining approach",
      },
    ];
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-900 to-black text-white py-20">
        <div className="container mx-auto px-4 mt-20">
          <div className="flex flex-col md:flex-row items-center justify-between px-12">
            <div className="md:w-1/2 text-center md:text-left ml-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">
                Business Consulting Excellence
              </h1>
              <p className="text-xl mb-8 text-gray-300">
                Strategic guidance and expertise to transform your business vision into reality.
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
                <Image src="/consulting2.svg" alt="Consulting Services" fill={!0} className="object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-black py-20">
        <div className="container mx-auto px-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {"Why Choose Our "}
            <span className="text-yellow-400">Consulting</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {s.map((e, t) => (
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
            {"Our Consulting "}
            <span className="text-yellow-400">Process</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {n.map((e, t) => (
              <div key={t} className="relative">
                <div className="bg-gray-800 p-6 rounded-xl h-full hover:bg-gray-700 transition">
                  <div className="text-4xl font-bold text-yellow-400 mb-4">{e.step}</div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{e.title}</h3>
                  <p className="text-gray-400 text-sm">{e.description}</p>
                </div>
                {t < n.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-3 h-0.5 bg-yellow-400" />
                  </div>
                )}
              </div>
            ))}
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
                src: "/collaboration/united.jpg",
                alt: "United",
              },
              {
                src: "/collaboration/macys.png",
                alt: "Macys",
              },
              {
                src: "/collaboration/grainger.png",
                alt: "Grainger",
              },
              {
                src: "/collaboration/cvs.jpg",
                alt: "CVS",
              },
              {
                src: "/collaboration/atnt.jpg",
                alt: "At&t",
              },
              {
                src: "/collaboration/boa.jpg",
                alt: "Bank of America",
              },
            ].map((e, t) => (
              <div key={t} className="p-2 md:p-4 rounded-full transition-transform duration-500">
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

export default ConsultingPage;
