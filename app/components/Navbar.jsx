"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, X, Menu } from "lucide-react";

let Navbar = () => {
  let [e, s] = useState(!1),
    [t, r] = useState(!1),
    o = usePathname(),
    m = [
      {
        name: "Web Development",
        path: "/services/web-development",
      },
      {
        name: "App Development",
        path: "/services/app-development",
      },
      {
        name: "Consulting",
        path: "/services/consulting",
      },
      {
        name: "Digital Marketing",
        path: "/services/digital-marketing",
      },
      {
        name: "AI & Blockchain",
        path: "/services/ai-blockchain",
      },
      {
        name: "Networking",
        path: "/services/networking",
      },
    ],
    g = (e) => ("/services" === e ? o.startsWith("/services") : o === e),
    u = function (e) {
      let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      return ""
        .concat("hover:text-gray-300 transition relative", " ")
        .concat(
          g(e)
            ? ""
                .concat("text-[#FFCD29]", " ")
                .concat(
                  "after:content-[''] after:block after:mx-auto after:mt-1 after:w-6 after:h-[2px] after:bg-[#FFCD29]",
                )
            : "",
          " ",
        )
        .concat(s)
        .trim();
    },
    p = () => {
      (s(!1), r(!1));
    };
  return (
    <nav className="bg-white/5 fixed top-0 left-0 w-full z-50">
      <div className="mt-2 px-3 flex justify-between items-center h-20">
        <Link href="/" onClick={p}>
          <Image src="/yatikenStrippedLogo.png" alt="Logo" width={80} height={80} className="rounded bg-white p-2" />
        </Link>
        <ul className="hidden md:flex lg:flex gap-6 items-center">
          <li className="mt-1">
            <Link href="/about" className={u("/about")}>
              About
            </Link>
          </li>
          <li className="mt-1 relative group">
            <div
              className="flex items-center gap-1 cursor-pointer"
              onMouseEnter={() => r(!0)}
              onMouseLeave={() => r(!1)}
            >
              <Link href="/services" className={u("/services")}>
                Our Services
              </Link>
              <ChevronDown size={16} className={"transition-transform duration-300 ".concat(t ? "rotate-180" : "")} />
              <div
                className={"absolute top-full left-0 mt-2 w-48 bg-gray-900 rounded-lg shadow-xl py-2 transition-all duration-300 ".concat(
                  t ? "opacity-100 visible" : "opacity-0 invisible",
                )}
              >
                {m.map((e) => (
                  <Link
                    key={e.path}
                    href={e.path}
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-800 hover:text-yellow-400 transition-colors"
                    onClick={p}
                  >
                    {e.name}
                  </Link>
                ))}
              </div>
            </div>
          </li>
          <li className="mt-1">
            <Link href="/collaborations" className={u("/collaborations")}>
              Our Success
            </Link>
          </li>
          <li className="mt-1">
            <Link href="/blogs" className={u("/blogs")}>
              Blogs
            </Link>
          </li>
          <li className="mt-1">
            <Link href="/careers" className={u("/careers")}>
              Careers
            </Link>
          </li>
          <li className="mt-1">
            <Link href="/contact" className={u("/contact")}>
              Contact Us
            </Link>
          </li>
          <li className="mt-1">
            <Link href="/getQuote">
              <button className="bg-white px-6 py-1 rounded-lg font-semibold text-black">Get a quote</button>
            </Link>
          </li>
        </ul>
        <button className="md:hidden lg:hidden p-2 z-50" onClick={() => s(!e)} aria-label="Toggle Menu">
          {e ? <X size={32} /> : <Menu size={32} />}
        </button>
        <div
          className={"lg:hidden fixed top-0 left-0 w-full py-10 px-4 bg-black bg-opacity-90 transition-transform transform ".concat(
            e ? "translate-y-0" : "-translate-y-full",
            " flex flex-col",
          )}
        >
          <ul className="text-white text-xl space-y-6">
            <li className="ml-2">
              <Link href="/about" onClick={p} className={u("/about")}>
                About
              </Link>
            </li>
            <li className="ml-2">
              <div className="space-y-2">
                <Link href="/services" onClick={p} className={u("/services")}>
                  Our Services
                </Link>
                <div className="pl-4 space-y-2">
                  {m.map((e) => (
                    <Link
                      key={e.path}
                      href={e.path}
                      className="block text-sm text-gray-300 hover:text-yellow-400 py-1"
                      onClick={p}
                    >
                      {e.name}
                    </Link>
                  ))}
                </div>
              </div>
            </li>
            <li className="ml-2">
              <Link href="/collaborations" onClick={p} className={u("/collaborations")}>
                Our Success
              </Link>
            </li>
            <li className="ml-2">
              <Link href="/blogs" onClick={p} className={u("/blogs")}>
                Blogs
              </Link>
            </li>
            <li className="ml-2">
              <Link href="/careers" onClick={p} className={u("/careers")}>
                Careers
              </Link>
            </li>
            <li className="ml-2">
              <Link href="/contact" onClick={p} className={u("/contact")}>
                Contact Us
              </Link>
            </li>
            <li className="ml-2">
              <Link href="/getQuote" onClick={p}>
                <button className="bg-white px-6 py-1 rounded-lg text-black">Get a quote</button>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
