"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

let Section1 = (e) => {
    let { title: t, imageSrc: r, projectName: l, projectUrl: n, description: c, linkLabel: a } = e;
    return (
      <div className="bg-black rounded-2xl shadow-xl overflow-hidden max-w-md mx-auto mt-6 transition-transform hover:scale-105 duration-300">
        <div className="relative h-64 w-full">
          <Image src={r} alt="card-img" fill={!0} className="object-contain" />
        </div>
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="text-xl font-semibold text-white">{l}</h4>
              <Link href={n} target="_blank" className="block mt-1 text-blue-400 hover:underline">
                {a || n.replace(/(https?:\/\/)/, "")}
              </Link>
            </div>
            <Link href={n} target="_blank" className="bg-gray-800 p-2 rounded-full hover:bg-gray-700 transition">
              <ArrowUpRight size={24} className="text-white" />
            </Link>
          </div>
          <p className="mt-4 text-gray-400 text-base">{c}</p>
        </div>
      </div>
    );
  },
  c = [
    {
      title: "YKNeer App",
      imageSrc: "/collaboration/YKNeer.jpg",
      projectName: "YKNeer",
      projectUrl: "https://ykneer.com",
      description: "We crafted an elegant, intuitive hydration tracking app for effortless daily water management.",
    },
    {
      title: "Platform for Ride Booking",
      imageSrc: "/collaboration/rod24-logo.png",
      projectName: "ROD24",
      projectUrl: "https://play.google.com/store/search?q=rod24&c=apps&hl=en_IN",
      linkLabel: "Get it on Google Play",
      description: "A ride booking app with flexible options for local, city and outstation travel.",
    },
  ],
  d = [
    {
      title: "Platform for Sports App",
      imageSrc: "/collaboration/captain-calling-logo.png",
      projectName: "Captain Calling",
      projectUrl: "https://www.captaincalling.com",
      description: "We developed a visually stunning and user-friendly sports events hosting app.",
    },
  ],
  m = [
    {
      title: "Platform for Agriculture Products",
      imageSrc: "/collaboration/adigo-logo.jpg",
      projectName: "Adigo",
      projectUrl: " https://adigoecom.com",
      description:
        "We built an intuitive platform connecting farmers with quality agricultural products and equipment through a seamless shopping experience.",
    },
    {
      title: "Platform for Shipping",
      imageSrc: "/collaboration/shipDuniya-logo.png",
      projectName: "ShipDuniya",
      projectUrl: "https://shipduniya.in",
      description: "We developed a sleek and user-friendly app for shipping, courier, and packaging services.",
    },
  ],
  p = [
    {
      title: "Platform for Immigration Services",
      imageSrc: "/collaboration/ImmigrationCompanyLogo.png",
      projectName: "The Immigration Company",
      projectUrl: "https://immigrationcompany.ca",
      description: "We developed a sleek and user-friendly platform for immigration services.",
    },
  ],
  CollaborationsPage = () => (
    <div className="bg-black flex flex-col py-28 px-4 sm:px-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-center px-4">
        <span className="text-[#C19F33]">Success</span>
        {" Stories At"} <span className="text-[#C19F33]">Yatiken</span>
      </h1>
      <h2 className="px-4 text-center text-sm mt-4">
        {"We have had the privilege of providing softwares for diverse industries and wide range of users. "}
        <br />
        We proudly deliver exceptional digital products that drive success.
      </h2>
      <div className="mt-16">
        <h3 className="text-2xl font-semibold text-[#C19F33] mb-8 px-16">Our Products</h3>
        <div className="flex flex-row flex-wrap justify-center gap-16 mx-16">
          {c.map((e, t) => (
            <Section1
              key={t}
              title={e.title}
              imageSrc={e.imageSrc}
              projectName={e.projectName}
              projectUrl={e.projectUrl}
              description={e.description}
              linkLabel={e.linkLabel}
            />
          ))}
        </div>
      </div>
      <div className="mt-20">
        <h3 className="text-2xl font-semibold text-[#C19F33] mb-8 px-16">Partnered Projects</h3>
        <div className="flex flex-row flex-wrap justify-center gap-16 mx-16">
          {d.map((e, t) => (
            <Section1
              key={t}
              title={e.title}
              imageSrc={e.imageSrc}
              projectName={e.projectName}
              projectUrl={e.projectUrl}
              description={e.description}
            />
          ))}
        </div>
      </div>
      <div className="mt-20">
        <h3 className="text-2xl font-semibold text-[#C19F33] mb-8 px-16">Indian Clients</h3>
        <div className="flex flex-row flex-wrap justify-center gap-16 mx-16">
          {m.map((e, t) => (
            <Section1
              key={t}
              title={e.title}
              imageSrc={e.imageSrc}
              projectName={e.projectName}
              projectUrl={e.projectUrl}
              description={e.description}
            />
          ))}
        </div>
      </div>
      <div className="mt-20">
        <h3 className="text-2xl font-semibold text-[#C19F33] mb-8 px-16">North American Clients</h3>
        <div className="flex flex-row flex-wrap justify-center items-start gap-16 mx-16">
          {p.map((e, t) => (
            <Section1
              key={t}
              title={e.title}
              imageSrc={e.imageSrc}
              projectName={e.projectName}
              projectUrl={e.projectUrl}
              description={e.description}
            />
          ))}
        </div>
      </div>
    </div>
  );

export default CollaborationsPage;
