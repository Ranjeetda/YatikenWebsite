"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Quote as QuoteIcon,
  CodeXml,
  AppWindow,
  Presentation,
  ChevronRight,
  MoveDown,
  Pause,
  Play,
  MoveRight,
} from "lucide-react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Quote from "./components/custom/Quote";

let TrustedBy = () => {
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
      <div className="flex flex-col items-center bg-black h-full px-4 py-12 md:py-16 lg:py-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-white">
          <span className="text-primary">Trusted</span>
          {" by Teams at"}
        </h2>
        <div className="flex flex-wrap justify-center gap-6 items-center mt-12 md:mt-16 lg:mt-20 w-full">
          {e.map((e, s) => (
            <div
              key={s}
              className={"p-2 md:p-4 rounded-full transition-all duration-500 ".concat(
                t === s ? "shadow-lg scale-110" : "opacity-70",
              )}
            >
              <Image src={e.src} width={120} height={50} alt={e.alt} className="max-w-[100px] md:max-w-[150px]" />
            </div>
          ))}
        </div>
      </div>
    )
  );
};
let TestimonialCarousel = () => {
    let [e, t] = useState(0),
      [s, o] = useState(!1),
      n = useRef(null);
    (useEffect(() => {
      n.current = matchMedia("(max-width: 400px)");
      let e = () => o(n.current.matches);
      return (
        e(),
        n.current.addEventListener ? n.current.addEventListener("change", e) : n.current.addListener(e),
        () => {
          n.current.removeEventListener ? n.current.removeEventListener("change", e) : n.current.removeListener(e);
        }
      );
    }, []),
      useEffect(() => {
        let e = setInterval(() => {
          t((e) => (e + 1) % d.length);
        }, 3e3);
        return () => clearInterval(e);
      }, []));
    let d = [
        {
          id: 1,
          name: "Jane Doe",
          quote:
            "Yatiken's software development team is highly skilled and creative. They always come up with innovative solutions to our challenges.",
          title: "CEO, TechStart",
          rating: 5,
          profileImage: "https://randomuser.me/api/portraits/women/1.jpg",
        },
        {
          id: 2,
          name: "John Smith",
          quote: "The best solution I've found after years of searching. Simple yet powerful.",
          title: "Marketing Director",
          rating: 4,
          profileImage: "https://randomuser.me/api/portraits/men/1.jpg",
        },
        {
          id: 3,
          name: "Alice Johnson",
          quote: "Incredible user experience and stellar support team.",
          title: "Product Manager",
          rating: 2,
          profileImage: "https://randomuser.me/api/portraits/women/2.jpg",
        },
        {
          id: 4,
          name: "Michael Brown",
          quote:
            "Yatiken's software development team is exceptional. They deliver top-notch solutions that exceed our expectations.",
          title: "CEO, TechStart",
          rating: 5,
          profileImage: "https://randomuser.me/api/portraits/men/2.jpg",
        },
        {
          id: 5,
          name: "Maria Garcia",
          quote:
            "I was skeptical at first, but Yatiken's team delivered a stunning website that exceeded my expectations.",
          title: "Designer",
          rating: 5,
          profileImage: "https://randomuser.me/api/portraits/women/4.jpg",
        },
        {
          id: 6,
          name: "Robert Wilson",
          quote:
            "Yatiken's software development team is exceptional. They deliver top-notch solutions that exceed our expectations.",
          title: "CEO, TechStart",
          rating: 5,
          profileImage: "https://randomuser.me/api/portraits/men/3.jpg",
        },
      ],
      c = (t) => {
        let a;
        let r = d.length,
          l = s ? 200 : 400,
          o = Math.min(r, 5),
          i = t - e;
        i < 0 && (i += r);
        let n = Math.floor(o / 2);
        if (i <= n || i >= r - n) {
          let e = (((a = i <= n ? i : i - r) / n) * 0.5 + 0.5) * Math.PI,
            t = Math.cos(e) * l,
            s = -Math.sin(e) * l,
            o = Math.abs(a);
          return {
            style: {
              transform: "translate("
                .concat(-t, "px, ")
                .concat(s, "px) scale(")
                .concat(1 - 0.15 * o, ")"),
              opacity: 1 - 0.3 * o,
              zIndex: 100 - o,
            },
            className: "absolute shadow-lg rounded-lg p-4 transition-all duration-700 w-60 sm:w-72",
            visible: !0,
          };
        }
        return {
          style: {
            opacity: 0,
            zIndex: -1,
            transform: "scale(0)",
          },
          className: "absolute",
          visible: !1,
        };
      };
    return (
      <div className="h-screen w-full flex items-center justify-center px-2 sm:px-0 ">
        <div className="relative w-full max-w-[360px] sm:max-w-full h-[400px] sm:h-[500px] flex items-center justify-center bg-black">
          {d.map((e, s) => {
            let { style: r, className: o, visible: n } = c(s);
            return (
              <div key={e.id} style={r} className={o} onClick={() => n && t(s)}>
                {n && (
                  <div className="w-full max-w-[260px] sm:max-w-[320px] h-[290px] sm:h-[350px] rounded-3xl overflow-hidden bg-white">
                    <div className="p-3 sm:p-6 pb-12 relative">
                      <div className="text-indigo-900 text-lg sm:text-xl mb-2">
                        <QuoteIcon />
                      </div>
                      <p className="text-gray-800 text-xs sm:text-base italic">{e.quote}</p>
                    </div>
                    <div className="absolute -bottom-1 left-2 w-full">
                      <Image
                        src="/testimonialCard.svg"
                        alt="Wave Shape"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-[93%] md:w-[95%] sm:w-[95%] h-auto"
                      />
                    </div>
                    <div className="absolute left-1/2 bottom-4 sm:bottom-0 transform -translate-x-1/2 text-center text-white">
                      <div className="flex justify-center -mt-10 sm:-mt-12 mb-2">
                        <div className="w-14 sm:w-20 h-14 sm:h-20 rounded-full border-4 border-white bg-white overflow-hidden">
                          <img src={e.profileImage} alt={e.name} className="w-full h-full object-cover" />
                        </div>
                      </div>
                      <h3 className="font-semibold text-xs sm:text-base">{e.name}</h3>
                      <p className="text-[10px] sm:text-sm">{e.title}</p>
                      <div className="flex justify-center mt-1 sm:mt-2">
                        {[...Array(e.rating)].map((e, t) => (
                          <span key={t} className="text-yellow-400 text-xs sm:text-lg">
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
  Testimonials = () => (
    <div className="flex flex-col justify-center h-full bg-black pt-40">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
        {"What do our "}
        <span className="text-primary">Customers</span>
        {" Say?"}
      </h2>
      <div className="mt-60">
        <TestimonialCarousel />
      </div>
    </div>
  );
let Process = () => {
    let [e, t] = useState(0),
      [s, o] = useState(0),
      i = [
        "We start by understanding your unique requirements and objectives to create a tailored solution.",
        "Our team designs and develops a strategy to implement the most effective and scalable solutions.",
        "We continuously analyze and optimize the process to ensure long-term success and adaptability.",
      ],
      { ref: n, inView: d } = useInView({
        threshold: 0.5,
        triggerOnce: !0,
      });
    return (
      useEffect(() => {
        if (d && e < i.length - 1) {
          let t = setTimeout(() => {
            o(e + 1);
          }, 1500);
          return () => clearTimeout(t);
        }
      }, [d, e]),
      useEffect(() => {
        if (d && s > e) {
          let e = setTimeout(() => {
            t(s);
          }, 1e3);
          return () => clearTimeout(e);
        }
      }, [d, s, e]),
      (
        <div ref={n} className="flex flex-col items-center justify-center bg-black px-4 py-8 min-h-screen relative">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
            {"Smart and Effective "}
            <span className="text-primary">Process</span>
          </h2>
          <div className="relative w-full flex justify-center mt-12">
            <div className="absolute w-[63%] h-1 flex justify-between z-1">
              <div className="w-full border-t-2 border-dashed border-gray-600" />
            </div>
            <motion.div
              className="absolute top-[-20px]"
              animate={{
                x: "".concat([-600, 50, 670][s], "%"),
              }}
              transition={{
                duration: 1,
                ease: "easeInOut",
              }}
            >
              <Image src="/VectorLeaf.svg" width={50} height={50} alt="leaf" />
            </motion.div>
          </div>
          <div className="flex flex-wrap justify-center gap-16 mt-16 w-full">
            {i.map((t, s) => (
              <motion.div
                key={s}
                className="flex flex-col items-center max-w-xs"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: e >= s ? 1 : 0.3,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 * s,
                }}
              >
                <motion.div
                  className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center font-bold text-white text-2xl"
                  initial={{
                    scale: 1,
                  }}
                  animate={{
                    scale: e === s ? 1.2 : 1,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  style={{
                    background: e >= s ? "linear-gradient(145deg, #3b3363, #2B2359)" : "#2B2359",
                    boxShadow: e >= s ? "0px 0px 20px rgba(91, 82, 196, 0.8)" : "none",
                  }}
                >
                  {s + 1}
                </motion.div>
                <motion.div
                  className="flex flex-col items-center justify-center text-white p-6 w-64 rounded-2xl text-center backdrop-blur-lg bg-white/10 border border-white/20 shadow-lg relative"
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 * s,
                  }}
                >
                  <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_30px_rgba(240,241,255,0.8)]" />
                  <p>{t}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    );
  },
  PricingCard = (e) => {
    let { title: t, price: s, features: r, highlighted: o, icon: i } = e;
    return (
      <div
        className={"p-6 rounded-xl border flex flex-col items-center \n    ".concat(
          o ? "border-[#FFCD29] shadow-lg shadow-[#FFCD29] h-[500px] z-10" : "border-gray-700 h-[440px]",
          " \n    bg-gray-900 text-white w-full sm:w-72 lg:w-80 xl:w-80 transition-transform \n    transform scale-100 hover:scale-105 flex flex-col justify-between",
        )}
      >
        <div className="flex flex-col items-center border-b border-gray-700 pb-2 w-full">
          <div className="flex items-center space-x-2 text-lg font-semibold">
            {o ? <span className="text-yellow-500 text-xl">{i}</span> : <span className="text-white text-xl">{i}</span>}
            <h2 className={"".concat(o ? "text-yellow-500" : "text-gray-300")}>{t}</h2>
          </div>
          <div className="mt-6">
            <p className="font-extralight text-sm sm:text-base tracking-wide">Starting from</p>
            <p className="text-2xl sm:text-3xl font-bold mt-2 text-center">${s}</p>
          </div>
        </div>
        <div className="mt-4 flex-grow flex flex-col text-start items-start w-full">
          <p className="text-white font-thin py-3 sm:py-4 text-start">What's included</p>
          <ul className="space-y-2 w-full">
            {r.map((e, t) => (
              <li key={t} className={"flex items-center space-x-2 ".concat(o ? "text-yellow-400" : "text-white")}>
                <Image src="/checkIcon.png" width={20} height={20} alt="Check Icon" />
                <span className="text-base">{e}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          className={"mt-6 w-full py-2 rounded-lg font-semibold transition \n      ".concat(
            o ? "bg-yellow-500 text-black hover:bg-yellow-400" : "bg-white text-black hover:bg-gray-300",
          )}
        >
          Get Started
        </button>
      </div>
    );
  };
let Budget = () => {
    let [e, t] = useState(0);
    return (
      useEffect(() => {
        let e = setInterval(() => {
          t((e) => (e + 1) % 3);
        }, 1e3);
        return () => clearInterval(e);
      }, []),
      (
        <div className="flex flex-col items-center min-h-screen bg-black pt-10 px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-white mb-10">
            {"Empowering your "}
            <span className="text-primary">Budget</span>
          </h2>
          <div className="flex flex-col md:flex-row sm:flex-col items-center justify-center gap-6 sm:gap-6 mt-12">
            <PricingCard
              icon={<CodeXml size={36} />}
              title="Web Development"
              price={599}
              features={[
                "Custom & Responsive Designs",
                "SEO & Performance Optimization",
                "Modern Frameworks Integration",
                "Secure & Scalable Architecture",
              ]}
              highlighted={0 === e}
              className="sm:w-1/3 sm:order-1 w-full transition-all duration-400"
            />
            <PricingCard
              icon={<AppWindow size={48} />}
              title="App Development"
              price={849}
              features={[
                "Cross-Platform Solutions",
                "Intuitive UI/UX Design",
                "Robust Security & API Integration",
                "High Performance & Scalability",
              ]}
              highlighted={1 === e}
              className="sm:w-1/2 w-full scale-110 sm:scale-105 shadow-lg transition-all duration-300"
            />
            <PricingCard
              icon={<Presentation size={36} />}
              title="Digital Marketing"
              price={349}
              features={[
                "Targeted Social Media Strategies",
                "Content & SEO Optimization",
                "Analytics-Driven Campaigns",
                "Brand Building & Engagement",
              ]}
              highlighted={2 === e}
              className="sm:w-1/3 sm:order-3 w-full transition-all duration-300"
            />
          </div>
        </div>
      )
    );
  },
  OrbitIcons = () => (
    <div className="absolute top-0 left-0 w-full h-full mt-4 overflow-visible pointer-events-none">
      {[
        {
          icon: "/logos_php.png",
          angle: 30,
          distance: 180,
        },
        {
          icon: "/vscode-icons_file-type-node.png",
          angle: 165,
          distance: 180,
        },
        {
          icon: "/devicon_mysql.png",
          angle: 285,
          distance: 180,
        },
        {
          icon: "/lineicons_ios (1).png",
          angle: 220,
          distance: 260,
        },
        {
          icon: "/devicon_kotlin.png",
          angle: 115,
          distance: 260,
        },
        {
          icon: "/vscode-icons_file-type-html.png",
          angle: 410,
          distance: 260,
        },
        {
          icon: "/reactjs.png",
          angle: 340,
          distance: 260,
        },
        {
          icon: "/vs-code.png",
          angle: 270,
          distance: 260,
        },
        {
          icon: "/logos_google-analytics.png",
          angle: 235,
          distance: 350,
        },
        {
          icon: "/logos_flutter.png",
          angle: 200,
          distance: 350,
        },
        {
          icon: "/lineicons_ios.png",
          angle: 150,
          distance: 350,
        },
        {
          icon: "/nodejs.png",
          angle: 55,
          distance: 350,
        },
        {
          icon: "/logos_google-marketing-platform.png",
          angle: 370,
          distance: 350,
        },
        {
          icon: "/mongodb.png",
          angle: 310,
          distance: 350,
        },
      ].map((e, t) => (
        <div
          key={t}
          className="absolute left-1/2 top-1/2"
          style={{
            transform: "translate(-50%, -50%) rotate(".concat(e.angle, "deg)"),
          }}
        >
          <div
            className="absolute bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-[0_0_20px_5px_rgba(255,255,255,0.3)]"
            style={{
              width: e.distance >= 300 ? "44px" : e.distance >= 250 ? "38px" : "32px",
              height: e.distance >= 300 ? "44px" : e.distance >= 250 ? "38px" : "32px",
              transform: "translateX(".concat(e.distance, "px) rotate(-").concat(e.angle, "deg)"),
            }}
          >
            <Image
              src={e.icon}
              alt={"icon-".concat(t)}
              width={15}
              height={15}
              className={"text-lg ".concat(e.distance >= 300 ? "scale-110" : "")}
            />
          </div>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[740px] sm:h-[740px] rounded-full border border-white/20 border-dashed" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[560px] sm:h-[560px] rounded-full border border-white/20 border-dashed" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] rounded-full border border-white/20 border-dashed" />
    </div>
  );
let Intro = () => {
  let [e, t] = useState(!1),
    s = useRouter();
  return (
    <div className="flex flex-col min-h-screen overflow-hidden bg-black -z-0">
      <div className="relative flex flex-col items-center justify-center h-screen overflow-hidden bg-gradient-to-b from-black via-[#121238] to-transparent">
        <div className="absolute h-full">
          <OrbitIcons />
        </div>
        <div className="relative z-10 text-center px-2 sm:px-4 max-w-4xl mx-auto">
          <div onClick={() => s.push("/collaborations")} className="cursor-pointer inline-block mt-12 sm:mt-24">
            <span className="px-2 sm:px-3 py-1.5 flex items-center text-[10px] sm:text-xs font-medium bg-gradient-to-r from-[#AC8924] to-[#544311] text-transparent bg-clip-text rounded-full border border-[#907128] backdrop-blur-md bg-opacity-30">
              Explore our finest projects
              <ChevronRight size={14} className="text-[#AC8924] ml-2" />
            </span>
          </div>
          <h1 className="mt-6 sm:mt-8 text-lg sm:text-2xl md:text-4xl font-bold text-[#9BD0F5] animate-fade-up [animation-delay:200ms] tracking-tight">
            You’re One-Stop Solution,
            <br />
            for Cutting-Edge IT Services.
          </h1>
          <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-white/70 animate-fade-up [animation-delay:400ms] max-w-sm sm:max-w-md mx-auto">
            Get tailored solutions that drive growth. From web, app development, AI automation, Data Analytics to
            staffing, our expert services will help you succeed in the digital age.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-col gap-3 sm:gap-4 justify-center items-center animate-fade-up [animation-delay:600ms]">
            <button
              onMouseEnter={() => t(!0)}
              onMouseLeave={() => t(!1)}
              onClick={() => s.push("/getQuote")}
              className="px-6 sm:px-8 py-2 rounded-full bg-white text-black font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/20"
            >
              Get started today
            </button>
            <Link
              href="/about"
              className="mt-2 sm:mt-4 flex flex-col gap-6 sm:gap-8 items-center text-white/70 hover:text-white transition-colors duration-300"
            >
              Learn more
              <div className="animate-bounce">
                <MoveDown />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
let VideoOverlay = (e) => {
  let { handlePlayPause: t, isPlaying: s } = e;
  return (
    <div className="absolute top-[25%] md:w-[75%] lg:w-[60%] text-[#faebd7] flex flex-col items-start px-12 md:px-20 lg:px-24 text-left">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-4 uppercase">Where Strategy Meets Success</h1>
      <div className="w-full mt-4">
        <p className="text-secondary text-base sm:text-lg font-light mb-4 tracking-widest">
          {"Yatiken Software and IT Solutions "}
          <br />
          {" App Development, AI Automation, Cybersecurity & More"}
        </p>
        <p className="text-secondary text-sm sm:text-base font-thin tracking-wider">
          Empower your brand with our cutting-edge website development, app creation, and marketing solutions. Designed
          for performance and innovation, our services drive growth and success. Build, scale, and thrive in the digital
          world with strategies that make an impact.
        </p>
        <div className="mt-6 flex flex-col">
          <Link href="/about">
            <button className="text-sm sm:text-base font-medium border border-secondary-color text-secondary-color py-1 sm:py-3 px-6 rounded-lg hover:bg-white hover:text-black transition-all duration-300">
              Know More
            </button>
          </Link>
          <div className="flex gap-2">
            <button
              className="flex items-center justify-center gap-2 text-sm sm:text-base font-medium mt-8 border-2 border-secondary-color text-secondary-color p-3 rounded-full hover:bg-white hover:text-black transition-all duration-300"
              onClick={t}
            >
              {s ? (
                <>
                  <Pause className="text-lg" />
                </>
              ) : (
                <>
                  <Play className="text-lg" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
let GlobeGraphic = () => (
    <div className="flex justify-center items-center w-full">
      <div
        style={{
          transformStyle: "preserve-3d",
          perspective: "400px",
        }}
        className="relative"
      >
        <div className="relative w-[470px] h-[570px]">
          <Image
            src="/home/Globe.svg"
            alt="Globe"
            fill={!0}
            priority={!0}
            sizes="(max-width: 768px) 330px, (max-width: 1200px) 430px, 470px"
            className="sm:w-[330px] sm:h-[370px] md:w-[430px] md:h-[470px]"
            quality={100}
            loading="eager"
          />
        </div>
        <div
          style={{
            border: "3px solid transparent",
            borderTop: "3px solid rgb(252, 219, 112)",
            animation: "rotate1 2s linear infinite",
          }}
          className="absolute w-[320px] h-[420px] rounded-full top-2 left-2"
        />
        <div
          style={{
            border: "3px solid transparent",
            borderTop: "3px solid rgb(252, 219, 112)",
            animation: "rotate2 2s linear infinite",
            animationDelay: "0",
          }}
          className="absolute w-[470px] h-[470px] rounded-full top-4 left-4"
        />
        <div
          style={{
            border: "3px solid transparent",
            borderTop: "3px solid rgb(252, 219, 112)",
            animation: "rotate3 2s linear infinite",
            animationDelay: "0",
          }}
          className="absolute w-[470px] h-[470px] rounded-full top-0 left-0"
        />
      </div>
      <style>{
          "@-webkit-keyframes rotate1{from{-webkit-transform:rotatex(35deg)rotatey(-75deg)rotatez(0);transform:rotatex(35deg)rotatey(-75deg)rotatez(0)}to{-webkit-transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg);transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg)}}@-moz-keyframes rotate1{from{-moz-transform:rotatex(35deg)rotatey(-75deg)rotatez(0);transform:rotatex(35deg)rotatey(-75deg)rotatez(0)}to{-moz-transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg);transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg)}}@-o-keyframes rotate1{from{-o-transform:rotatex(35deg)rotatey(-75deg)rotatez(0);transform:rotatex(35deg)rotatey(-75deg)rotatez(0)}to{-o-transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg);transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg)}}@keyframes rotate1{from{-webkit-transform:rotatex(35deg)rotatey(-75deg)rotatez(0);-moz-transform:rotatex(35deg)rotatey(-75deg)rotatez(0);-o-transform:rotatex(35deg)rotatey(-75deg)rotatez(0);transform:rotatex(35deg)rotatey(-75deg)rotatez(0)}to{-webkit-transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg);-moz-transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg);-o-transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg);transform:rotatex(35deg)rotatey(-75deg)rotatez(360deg)}}@-webkit-keyframes rotate2{from{-webkit-transform:rotatex(50deg)rotatey(60deg)rotatez(0);transform:rotatex(50deg)rotatey(60deg)rotatez(0)}to{-webkit-transform:rotatex(50deg)rotatey(60deg)rotatez(360deg);transform:rotatex(50deg)rotatey(60deg)rotatez(360deg)}}@-moz-keyframes rotate2{from{-moz-transform:rotatex(50deg)rotatey(60deg)rotatez(0);transform:rotatex(50deg)rotatey(60deg)rotatez(0)}to{-moz-transform:rotatex(50deg)rotatey(60deg)rotatez(360deg);transform:rotatex(50deg)rotatey(60deg)rotatez(360deg)}}@-o-keyframes rotate2{from{-o-transform:rotatex(50deg)rotatey(60deg)rotatez(0);transform:rotatex(50deg)rotatey(60deg)rotatez(0)}to{-o-transform:rotatex(50deg)rotatey(60deg)rotatez(360deg);transform:rotatex(50deg)rotatey(60deg)rotatez(360deg)}}@keyframes rotate2{from{-webkit-transform:rotatex(50deg)rotatey(60deg)rotatez(0);-moz-transform:rotatex(50deg)rotatey(60deg)rotatez(0);-o-transform:rotatex(50deg)rotatey(60deg)rotatez(0);transform:rotatex(50deg)rotatey(60deg)rotatez(0)}to{-webkit-transform:rotatex(50deg)rotatey(60deg)rotatez(360deg);-moz-transform:rotatex(50deg)rotatey(60deg)rotatez(360deg);-o-transform:rotatex(50deg)rotatey(60deg)rotatez(360deg);transform:rotatex(50deg)rotatey(60deg)rotatez(360deg)}}@-webkit-keyframes rotate3{from{-webkit-transform:rotatex(70deg)rotatey(-0deg)rotatez(0);transform:rotatex(70deg)rotatey(-0deg)rotatez(0)}to{-webkit-transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg);transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg)}}@-moz-keyframes rotate3{from{-moz-transform:rotatex(70deg)rotatey(-0deg)rotatez(0);transform:rotatex(70deg)rotatey(-0deg)rotatez(0)}to{-moz-transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg);transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg)}}@-o-keyframes rotate3{from{-o-transform:rotatex(70deg)rotatey(-0deg)rotatez(0);transform:rotatex(70deg)rotatey(-0deg)rotatez(0)}to{-o-transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg);transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg)}}@keyframes rotate3{from{-webkit-transform:rotatex(70deg)rotatey(-0deg)rotatez(0);-moz-transform:rotatex(70deg)rotatey(-0deg)rotatez(0);-o-transform:rotatex(70deg)rotatey(-0deg)rotatez(0);transform:rotatex(70deg)rotatey(-0deg)rotatez(0)}to{-webkit-transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg);-moz-transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg);-o-transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg);transform:rotatex(70deg)rotatey(-0deg)rotatez(360deg)}}"
        }</style>
    </div>
  ),
  WhyChooseUs = () => (
    <div className="flex flex-col items-center justify-center py-16 px-4 sm:px-8 md:py-32">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center">
        {"Why "}
        <span className="text-[#FDB10B]">Choose</span>
        {" Us"}
      </h2>
      <div className="flex flex-col md:flex-row justify-center items-center mt-8 md:mt-12 w-full">
        <div className="w-full md:w-[50%] flex flex-col justify-center md:ml-10 mt-6 text-center md:text-left">
          <h3 className="text-2xl sm:text-[2.6rem] font-semibold text-white max-w-[90%] mx-auto md:mx-0">
            <span className="text-primary">Innovative</span>
            {" Solutions that caters to your"}
            <span className="text-primary">{" Business"}</span>
            {" needs!"}
          </h3>
          <p className="w-full text-white mt-10 text-sm sm:text-base max-w-[90%] mx-auto md:mx-0">
            With decades of experience, we prioritize customers, ensuring seamless integration and impact. Committed to
            innovation and sustainability, we deliver future-ready solutions tailored to your needs. Backed by global
            partnerships, we drive excellence and growth.
          </p>
          <div className="flex justify-between items-center mt-12 sm:mt-16 md:mt-32 text-sm sm:text-base mx-8">
            <div className="text-white">
              <span className="text-primary">150+</span> <br />
              {" Satisfied Clients"}
            </div>
            <div className="w-[2px] h-12 bg-primary  sm:block" />
            <div className="text-white">
              <span className="text-primary">10+</span> <br />
              {" Years of Experience"}
            </div>
            <div className="w-[2px] h-12 bg-primary sm:block" />
            <div className="text-white">
              <span className="text-primary">97.7%</span> <br />
              {" On - time Project Delivery"}
            </div>
          </div>
        </div>
        <div className="w-full md:w-[40%] flex justify-center mt-8 md:mt-0">
          <GlobeGraphic />
        </div>
      </div>
    </div>
  );
let WhatWeOffer = () => {
  let e = useRouter();
  return (
    <div className="bg-black text-white min-h-screen py-8 sm:py-14 px-6 sm:px-12 md:px-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
          {"What Do We "}
          <span className="text-yellow-400">Offer</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mb-8">
          {[
            {
              icon: "/code.svg",
              title: "Website Development",
            },
            {
              icon: "/mobile.svg",
              title: "Mobile App Development",
            },
            {
              icon: "/marketing.svg",
              title: "Digital Marketing Services",
            },
            {
              icon: "/consulting.svg",
              title: "Consulting Services",
            },
            {
              icon: "/network.svg",
              title: "Networking Services",
            },
            {
              icon: "/blockchain.svg",
              title: "Blockchain and AI Services",
            },
          ].map((t, s) => (
            <div key={s} className="group flex flex-col min-h-24 items-center" onClick={() => e.push("/services")}>
              <div className="h-20 sm:h-24 w-full flex items-center justify-center rounded-lg border border-gray-800 group-hover:border-yellow-400 transition">
                <Image src={t.icon} width={32} height={32} alt="offer icons" />
              </div>
              <h3 className="text-xs sm:text-sm text-center font-medium mt-2 w-full group-hover:text-yellow-400">
                {t.title}
              </h3>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6 items-center pt-8">
          <div className="space-y-4 w-full">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight text-center md:text-left">
              Need a Website That Works as Hard as You Do?
            </h2>
            <p className="text-gray-400 text-sm text-center md:text-left">
              Your website is more than just a digital presence—it's a powerful tool for growth. We create stunning,
              high-performing websites tailored to your brand's needs. Whether you're launching a new site or revamping
              an existing one, our expert team ensures a seamless, user-friendly experience that drives engagement and
              conversions.
            </p>
            <div className="flex justify-center md:justify-start">
              <button
                onClick={() => e.push("/getQuote")}
                className="flex items-center gap-2 pt-2 text-white hover:text-primary transition"
              >
                See our best crafted sites <MoveRight className="animate-bounce-right" />
              </button>
            </div>
          </div>
          <div className="bg-[#1c1532] rounded-lg p-3 overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 px-2 text-sm text-gray-400 border-b-2">recipe.page.tsx</span>
            </div>
            <div className="font-mono text-sm leading-6 relative">
              <pre className="flex">
                <div className="select-none text-gray-500 pr-4 text-right hidden sm:block">
                  {Array.from(
                    {
                      length: 15,
                    },
                    (e, t) => (
                      <div key={t + 1} className="px-2">
                        {t + 1}
                      </div>
                    ),
                  )}
                </div>
                <code className="text-gray-300">
                  <div>
                    import React from <span className="text-yellow-500">'react';</span>
                  </div>
                  <div>{"\xa0"}</div>{" "}
                  <div>
                    <span className="text-blue-500">const</span> <span className="text-yellow-500">RecipePage</span>
                    {" = () => "}
                    {"{"}
                  </div>
                  <div className="pl-4">return (</div>
                  <div className="pl-6">{"<>"}</div>
                  <div className="pl-9">{"<div>RecipePage</div>"}</div>
                  <div className="pl-9">{"<button>Click Me</button>"}</div>
                  <div className="pl-6">{"</>"}</div>
                  <div className="pl-4">);</div>
                  <div>{"}"}</div>
                  <div>{"\xa0"}</div>{" "}
                  <div className="text-blue-400">
                    export default <span className="text-yellow-500">RecipePage;</span>
                  </div>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
let HomePage = () => {
  let e = useRef(null),
    [t, s] = useState(!0),
    [l, i] = useState("video"),
    n = {
      home: useRef(null),
      about: useRef(null),
      whyus: useRef(null),
      ourServices: useRef(null),
      budget: useRef(null),
      process: useRef(null),
      testimonials: useRef(null),
      teams: useRef(null),
      getQuotes: useRef(null),
    };
  return (
    useEffect(() => {
      let e = new IntersectionObserver(
        (e) => {
          e.forEach((e) => {
            e.isIntersecting && i(e.target.id);
          });
        },
        {
          root: null,
          rootMargin: "0px",
          threshold: 0.5,
        },
      );
      return (
        Object.keys(n).forEach((t) => {
          n[t].current && ((n[t].current.id = t), e.observe(n[t].current));
        }),
        () => e.disconnect()
      );
    }, []),
    (
      <div className="relative">
        <div className="fixed right-6 top-1/2 -translate-y-1/2 flex-col gap-4 z-50 hidden min-[651px]:flex">
          {Object.keys(n).map((e, t) => (
            <button
              key={t}
              onClick={() => {
                var t;
                return null === (t = n[e].current) || void 0 === t
                  ? void 0
                  : t.scrollIntoView({
                      behavior: "smooth",
                    });
              }}
              className={"w-2 h-2 rounded-full transition-all duration-300 ".concat(
                l === e ? "bg-white scale-125 shadow-lg" : "bg-gray-500 hover:bg-white",
              )}
            />
          ))}
        </div>
        <section ref={n.home} className="video-container">
          <video ref={e} autoPlay={!0} muted={!0} loop={!0} playsInline={!0} className="background-video">
            <source src="/website video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <VideoOverlay
            handlePlayPause={() => {
              e.current && (t ? e.current.pause() : e.current.play(), s(!t));
            }}
            isPlaying={t}
          />
        </section>
        <section ref={n.about} className="bg-black">
          <Intro />
        </section>
        <section ref={n.whyus} className="bg-black">
          <WhyChooseUs />
        </section>
        <section ref={n.ourServices} className="bg-black ">
          <WhatWeOffer />
        </section>
        <section ref={n.budget} className="bg-black">
          <Budget />
        </section>
        <section ref={n.process} className="bg-black">
          <Process />
        </section>
        <section ref={n.testimonials} className="bg-black">
          <Testimonials />
        </section>
        <section ref={n.teams} className="bg-black">
          <TrustedBy />
        </section>
        <section ref={n.getQuotes} className="bg-black">
          <Quote />
        </section>
      </div>
    )
  );
};

export default HomePage;
