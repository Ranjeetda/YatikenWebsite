"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { MoveRight } from "lucide-react";
import { useState, useEffect } from "react";

let Section1 = (e) => {
    let { image: t, title: s, description: a, link: o } = e,
      c = useRouter();
    return (
      <div className="w-80 bg-black rounded-2xl shadow-lg px-4 py-2 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-800">
        <div className="flex justify-center">
          <Image src={t} alt={s} width={100} height={100} className="mb-1 w-[250px] h-[250px]" />
        </div>
        <h3 className="text-xl text-white font-semibold pb-4 px-6">{s}</h3>
        <p className="text-gray-400 text-sm my-4">{a}</p>
        <div className="flex justify-center items-center">
          <button
            onClick={() => (o ? c.push(o) : c.push("/getQuote"))}
            className="mt-8 mb-4 text-center flex items-center justify-center gap-2 bg-yellow-400 text-black py-2.5 px-4 rounded-full hover:bg-yellow-500 transition"
          >
            {"Get Started "}
            <MoveRight size={20} className="animate-bounce-right" />
          </button>
        </div>
      </div>
    );
  },
  Section2 = () => {
    let e = [
        {
          src: "/framer.svg",
          alt: "Framer",
        },
        {
          src: "/atlassian.svg",
          alt: "Atlassian",
        },
        {
          src: "/shopify.svg",
          alt: "Shopify",
        },
        {
          src: "/github.svg",
          alt: "Github",
        },
        {
          src: "/LaunchDarkly.svg",
          alt: "Launch Darkly",
        },
        {
          src: "/tailscale.svg",
          alt: "Tailscale",
        },
      ],
      [t, s] = useState(0);
    return (
      useEffect(() => {
        let t = setInterval(() => {
          s((t) => (t + 1) % e.length);
        }, 2e3);
        return () => clearInterval(t);
      }, []),
      (
        <div className="flex flex-col items-start mt-8 bg-black h-full px-4 py-12 md:py-16 lg:py-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-center text-white">
            {"Our "}
            <span className="text-primary">Clients</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-6 items-center mt-12 md:mt-16 lg:mt-20 w-full">
            {e.map((e, s) => (
              <div
                key={s}
                className={"p-2 md:p-4 rounded-full transition-all duration-500 ".concat(
                  t === s ? "shadow-lg scale-125" : "opacity-70",
                )}
              >
                <Image src={e.src} width={120} height={50} alt={e.alt} className="max-w-[100px] md:max-w-[150px]" />
              </div>
            ))}
          </div>
        </div>
      )
    );
  },
  d = [
    {
      image: "/services/web-dev.svg",
      title: "Web Development",
      link: "/services/web-development",
      description:
        "Your website is more than just a digital storefront—it’s the face of your brand. We craft high-performing, visually stunning websites tailored to your business needs. Whether it’s a fresh build or a revamp, our expert team ensures a seamless, fast, and engaging user experience that drives results. ",
    },
    {
      image: "/services/android-dev.svg",
      title: "Android Development",
      link: "/services/app-development",
      description:
        "In today’s mobile-first world, having a powerful app is essential. We design and develop user-friendly, high-performance mobile applications that enhance customer engagement and streamline business operations. From concept to deployment, we deliver apps that keep users coming back. ",
    },
    {
      image: "/services/digital-mark.svg",
      title: "Digital Marketing",
      link: "/services/digital-marketing",
      description:
        "Maximize your reach with strategic digital marketing. We create data-driven campaigns that increase visibility, boost traffic, and convert leads into loyal customers. From SEO and social media to PPC and content marketing, we’ve got your brand covered. ",
    },
    {
      image: "/services/consulting.svg",
      title: "Consulting",
      link: "/services/consulting",
      description:
        "Unlock your business’s full potential with expert guidance. Our consulting services help you identify growth opportunities, streamline processes, and implement effective strategies. We work closely with you to develop solutions that drive measurable success. ",
    },
    {
      image: "/services/blockchain.svg",
      title: "Blockchain And AI",
      link: "/services/ai-blockchain",
      description:
        "Future-proof your business with cutting-edge technology. We offer innovative blockchain and AI solutions that enhance security, automate processes, and unlock valuable insights. Stay ahead of the curve with our next-gen tech expertise. ",
    },
    {
      image: "/services/network.svg",
      title: "Networking Services",
      link: "/services/networking",
      description:
        "Build a reliable and secure network infrastructure with our expert support. We design and implement scalable networking solutions that ensure seamless connectivity and robust security, empowering your business to operate without disruption. ",
    },
  ],
  ServicesPage = () => (
    <div className="h-full flex flex-col items-start px-6 md:px-40 bg-black">
      <div className="h-full flex flex-col lg:flex-row items-center gap-10 lg:gap-20 pt-20 lg:pt-40">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl sm:text-3xl md:text-5xl font-medium text-white font-poppins">
            Empowering businesses
          </h2>
          <h2 className="text-3xl sm:text-3xl md:text-5xl font-medium text-white font-poppins">with smart</h2>
          <h2 className="text-primary text-3xl sm:text-3xl md:text-5xl font-medium font-poppins">software solutions</h2>
          <p className="w-full sm:w-[520px] mt-6 sm:mt-16 text-white text-sm sm:text-base">
            We provide innovative software solutions that streamline operations, enhance efficiency, and drive business
            success. Our cutting-edge technology empowers businesses to make smarter decisions and achieve sustainable
            growth.
          </p>
        </div>
        <div className="flex flex-col items-center sm:justify-center gap-6 sm:gap-8 relative">
          <Image
            src="/services/blockchain.svg"
            width={400}
            height={400}
            alt="Empowering Business"
            className="rounded-lg w-[90%] max-w-[400px]"
          />
          <div className="w-full flex justify-center sm:ml-40">
            <Image
              src="/empowering-business-2.svg"
              width={400}
              height={400}
              alt="Empowering Business"
              className="rounded-lg w-[90%] max-w-[400px]"
            />
          </div>
          <div className="w-full flex justify-center lg:absolute lg:-left-1/3 lg:-bottom-64">
            <Image
              src="/empowering-business-3.svg"
              width={400}
              height={400}
              alt="Empowering Business"
              className="rounded-lg w-[90%] max-w-[400px]"
            />
          </div>
        </div>
      </div>
      <div className="h-full flex flex-col items-start pt-60 lg:pt-80 w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-white text-start mt-16 lg:mt-32">
          {"Our "}
          <span className="text-primary">Services</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-12 md:gap-16 pt-12 sm:pt-20 w-full max-w-[1200px] justify-center">
          {d.map((e, t) => (
            <div key={t} className="flex justify-center">
              <Section1 {...e} />
            </div>
          ))}
        </div>
      </div>
      <Section2 />
    </div>
  );

export default ServicesPage;
