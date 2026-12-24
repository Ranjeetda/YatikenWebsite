"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MoveRight } from "lucide-react";

let Section1 = (e) => {
    let { title: t, description: l, imageSrc: s } = e;
    return (
      <div className="group w-full sm:w-80 max-w-md mx-auto mb-10 sm:mb-20 bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-transform duration-300 ease-in-out hover:scale-105">
        <div className="px-6 py-6 text-black">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wide mb-4 text-gray-800">{t}</h2>
          <p className="text-base sm:text-lg mb-6 leading-relaxed text-gray-600">{l}</p>
        </div>
        <div className="relative w-full h-48 sm:h-64 mt-2 overflow-hidden">
          <Image
            src={s}
            width={400}
            height={100}
            alt="People collaborating at a table with hands stacked together"
            className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110 group-hover:opacity-90"
          />
        </div>
      </div>
    );
  },
  o = [
    {
      id: 4,
      image: "/about/himani.jpg",
      name: "Himani Saini",
      role: "Digital Lead",
      linkedin: "https://www.linkedin.com/in/himani-sain-8a60b8216/",
    },
    {
      id: 1,
      image: "/about/nawaz.jpg",
      name: "Nawaz Shareef Shaikh",
      role: "Project Manager",
      linkedin: "https://www.linkedin.com/in/nawaz-ssm/",
    },
    {
      id: 3,
      image: "/about/subhajit.jpg",
      name: "Subhajit Bokshi",
      role: "Tech Lead",
      linkedin: "https://www.linkedin.com/in/subhajit-bokshi/",
    },
    {
      id: 2,
      image: "/about/ram.jpg",
      name: "Ram Chandel",
      role: "Full-Stack Developer",
      linkedin: "https://www.linkedin.com/in/ram-chandel-074a71174/",
    },
    {
      id: 6,
      image: "/about/rohit.jpg",
      name: "Rohit Kumar",
      role: "App Developer",
      linkedin: "https://www.linkedin.com/in/thedevrohit/",
    },
    {
      id: 8,
      image: "/about/aqib.jpg",
      name: "Mohhamad Aqib",
      role: "Developer Intern",
      linkedin: "https://www.linkedin.com/in/mohammad-aqib-0316a3220/",
    },
  ],
  Section2 = () => (
    <div className="flex flex-wrap justify-between gap-4">
      {o.map((e, t) => (
        <div
          key={e.id}
          className={"relative overflow-hidden rounded-full h-[45vh] border-2 border-primary w-[200px] transition-all duration-500 cursor-pointer group \n        ".concat(
            t % 2 != 0 ? "mt-16" : "",
          )}
          onClick={() => window.open(e.linkedin, "_blank")}
        >
          <Image
            src={e.image}
            alt={e.role}
            width={200}
            height={100}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 bg-white"
          />
          <div className="absolute bottom-0 left-0 right-0  bg-gradient-to-t from-black/80 to-transparent text-white transition-all duration-500 ease-in-out z-20 flex justify-center items-center pb-40">
            {e.role && (
              <>
                <p className=" font-semibold text-white opacity-0 translate-y-50 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y- 0 -rotate-90 origin-right mr-16 uppercase text-sm">
                  {e.name}
                  <br />
                  <span className="text-xs font bold">{e.role}</span>
                </p>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  ),
  Section3 = (e) => {
    let { cards: t } = e,
      [l, s] = useState(null);
    return (
      <div className="flex w-full gap-6 overflow-y-auto max-h-[600px] scrollbar-hide">
        <div className="flex flex-col w-1/2 space-y-6">
          {t.slice(0, 4).map((e, t) => (
            <div
              key={t}
              className="relative w-full aspect-[3/4] min-h-[250px] rounded-md overflow-hidden"
              onMouseEnter={() => s(t)}
              onMouseLeave={() => s(null)}
            >
              <Image
                src={e.img}
                alt={"Event ".concat(t + 1)}
                fill={!0}
                className={"object-cover transition-transform duration-300 ".concat(
                  l === t ? "scale-110" : "scale-100",
                )}
              />
              <div
                className={"absolute inset-0 bg-black/20 transition-opacity duration-300 ".concat(
                  l === t ? "opacity-0" : "opacity-100",
                )}
              />
            </div>
          ))}
        </div>
        <div className="flex flex-col w-1/2 space-y-6 mt-36">
          {t.slice(4).map((e, t) => (
            <div
              key={t + 4}
              className="relative w-full aspect-[3/4] min-h-[250px] rounded-md overflow-hidden"
              onMouseEnter={() => s(t + 4)}
              onMouseLeave={() => s(null)}
            >
              <Image
                src={e.img}
                alt={"Event ".concat(t + 5)}
                fill={!0}
                className={"object-cover transition-transform duration-300 ".concat(
                  l === t + 4 ? "scale-110" : "scale-100",
                )}
              />
              <div
                className={"absolute inset-0 bg-black/20 transition-opacity duration-300 ".concat(
                  l === t + 4 ? "opacity-0" : "opacity-100",
                )}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };
let AboutPage = () => {
  let [e, t] = useState(!1);
  useEffect(() => {
    let e = setTimeout(() => {
      t(!0);
    }, 800);
    return () => clearTimeout(e);
  }, []);
  let l = useRouter();
  return (
    <div className="bg-black h-full">
      <div className="flex flex-col items-center px-4 md:px-8">
        <div className="mt-28 flex flex-col gap-2 items-center text-center">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold">We Build Software Solutions That</h2>
          <span className="text-primary text-2xl sm:text-4xl md:text-5xl font-bold">empower businesses</span>
        </div>
        <div className="mt-4">
          <button
            onClick={() => l.push("/getQuote")}
            className="w-auto mt-8 flex gap-2 text-base md:text-xl font-medium items-center bg-[#0D1B61] text-secondary py-3 md:py-4 px-4 md:px-6 rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            {"Get Started "}
            <MoveRight className="animate-bounce-right" />
          </button>
        </div>
      </div>
      <div className="h-full mt-12 px-4 md:px-8">
        <div className="flex flex-col items-center">
          <Image src="/about/banner.svg" width={800} height={650} alt="about" className="w-[80%] max-w-full" />
        </div>
        <div className="flex flex-col justify-start mt-16 md:mt-24 mx-4 md:ml-10 lg:ml-40">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium">
            {"Achieved  "}
            <span className="text-primary">Milestones</span>
          </h2>
          <div className="flex flex-col md:flex-row md:gap-10 lg:gap-28 mt-8 md:mt-16">
            <div className="flex flex-col text-white mb-6 md:mb-0">
              <span className="text-primary text-2xl md:text-3xl font-semibold">150 +</span>
              <h3 className="text-xl md:text-2xl font-semibold">Satisfied Clients</h3>
            </div>
            <div className="hidden md:block w-[2px] h-16 bg-primary" />
            <div className="flex flex-col text-white mb-6 md:mb-0">
              <span className="text-primary text-2xl md:text-3xl font-semibold">10 + </span>
              <h3 className="text-xl md:text-2xl font-semibold">Years of Experience</h3>
            </div>
            <div className="hidden md:block w-[2px] h-16 bg-primary" />
            <div className="flex flex-col text-white">
              <span className="text-primary text-2xl md:text-3xl font-semibold">97.7 %</span>
              <h3 className="text-xl md:text-2xl font-semibold">On - time project delivery</h3>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center mt-20 md:ml-10 lg:ml-40">
        <div className="flex flex-col md:flex-col md:justify-evenly md:gap-10 md:ml-10 lg:ml-16 w-full ">
          <div className="mt-16 px-8 md:mt-32 flex justify-between md:flex-col md:justify-normal">
            <div className="flex flex-col sm:flex-row md:flex-col gap-2">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium md:w-60">We do this</h2>
              <span className="text-3xl md:text-4xl lg:text-5xl font-medium text-primary">differently</span>
            </div>
            <div className="mt-0 md:mt-4">
              <button className="w-40 md:w-48 mt-0 md:mt-8  flex gap-2 text-base md:text-xl font-medium items-center bg-[#ABD55A] text-black py-3 md:py-4 px-4 md:px-6 rounded-full hover:bg-white hover:text-black transition-all duration-300">
                {"Get Started "}
                <MoveRight className="animate-bounce-right" />
              </button>
            </div>
          </div>
          <div className="mt-20 md:mt-80 relative xl:absolute md:absolute md:left-[43.5%] px-4 sm:left-0 md:w-auto w-full">
            <Section1
              title="Transparent Partnerships"
              imageSrc="/about-card1.png"
              description="We believe in clear communication and accountability. No hidden costs, no guesswork—just honest collaboration and trust at every step."
              imageAlt="Transparency"
              featured={!0}
            />
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between w-full gap-6 md:gap-4 px-4 md:px-10 lg:px-40 mt-16 md:mt-32">
          <div className="w-full md:w-auto">
            <Section1
              title="Tailored Excellence"
              imageSrc="/about-card2.png"
              description="Every solution is custom-built to fit your unique business goals. We don’t follow templates—we craft strategies that deliver real, measurable results."
              imageAlt="Tailored Excellence"
              featured={!0}
            />
          </div>
          <div className="w-full md:w-auto mt-6 md:mt-0">
            <Section1
              title="Future-Ready Innovation"
              imageSrc="/about-card3.png"
              description="We harness the latest technology to give you a competitive edge. From AI to seamless design, we future-proof your business for sustained success."
              imageAlt="Future-Ready Innovation"
              featured={!0}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center h-full px-4 md:px-40">
        <div className="flex flex-col items-center mt-20 md:mt-32">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium">Our Professional</h2>
          <span className="text-3xl md:text-4xl lg:text-5xl font-medium text-primary">Team</span>
        </div>
        <div className="md:w-full w-64 mx-4 md:mx-10 lg:mx-40 mt-10 md:mt-20 mb-10">
          <Section2 />
        </div>
      </div>
      <div className="flex flex-col items-center h-full mt-20 md:mt-20 px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-10 md:gap-20 w-full md:px-10 lg:px-40">
          <div className="flex flex-col gap-4 items-center md:items-start mt-10 md:mt-32">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium">Our Journey in</h2>
            <span className="text-3xl md:text-4xl lg:text-5xl font-medium md:pl-14 text-primary">Moments</span>
            <div className="flex text-white w-full md:w-96 h-full mt-10 md:mt-28 relative px-4 md:px-0">
              <Image src="/quotesUP.svg" width={10} height={10} alt="quote" className="absolute -top-5 -left-4" />
              <p className="text-white text-xl md:text-2xl lg:text-[2rem] px-1 font-poppins">
                From team celebrations to milestone achievements, we cherish every moment that shapes our journey.
              </p>
              <Image src="/quotesDown.svg" width={10} height={10} alt="quote" className="absolute bottom-3 right-4" />
            </div>
          </div>
          <div className="flex mt-16 md:mt-32 w-full md:w-[40%]">
            <Section3
              cards={[
                {
                  bgColor: "bg-white",
                  img: "/about/event1.jpg",
                },
                {
                  bgColor: "bg-blue-900",
                  img: "/about/event2.jpg",
                },
                {
                  bgColor: "bg-white",
                  img: "/about/event3.jpg",
                },
                {
                  bgColor: "bg-blue-900",
                  img: "/about/event4.jpg",
                },
                {
                  bgColor: "bg-white",
                  img: "/about/event5.jpg",
                },
                {
                  bgColor: "bg-blue-900",
                  img: "/about/event6.jpg",
                },
                {
                  bgColor: "bg-white",
                  img: "/about/event7.jpg",
                },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
