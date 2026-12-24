"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail } from "lucide-react";

let Footer = () => {
  let [e, t] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });
  return (
    <div className="bg-black flex flex-col md:p-10 xl:p-0">
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/">
              <Image
                src="/yatikenNewLogo.png"
                width={200}
                height={50}
                alt="logo"
                className="mx-auto md:mx-0 rounded-xl"
              />
            </Link>
            <p className="text-gray-300 text-sm">Empowering businesses with innovative digital solutions since 2014.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6 text-yellow-400">Our Services</h3>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link href="/services/consulting" className="hover:text-yellow-400 transition-colors">
                  Consulting Services
                </Link>
              </li>
              <li>
                <Link href="/services/app-development" className="hover:text-yellow-400 transition-colors">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link href="/services/web-development" className="hover:text-yellow-400 transition-colors">
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services/ai-blockchain" className="hover:text-yellow-400 transition-colors">
                  Blockchain & AI Development
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="hover:text-yellow-400 transition-colors">
                  Digital Marketing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6 text-yellow-400">Quick Links</h3>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link href="/about" className="hover:text-yellow-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/collaborations" className="hover:text-yellow-400 transition-colors">
                  Our Success
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-yellow-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-yellow-400 transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-6 text-yellow-400 flex items-center">
              <MapPin className="mr-2" />
              {" Our Contact"}
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Link href="https://maps.app.goo.gl/iafyZFaTwV49EbCE8" target="_blank">
                  <Image src="/flag-india.svg" width={25} height={25} alt="India" />
                </Link>
                <div>
                  <Link href="https://maps.app.goo.gl/DGTECxC4To8vdnGX9" target="_blank">
                    <p className="text-gray-300">
                      <strong>India</strong>
                    </p>
                  </Link>
                  <a href="tel:+919667800302" className="hover:text-yellow-400 transition-colors text-gray-300 text-sm">
                    +91 (966) 780-0302
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Link href="https://maps.app.goo.gl/6NT5krrFtpU4BUsE8" target="_blank">
                  <Image src="/flag-united-states.svg" width={25} height={25} alt="USA" />
                </Link>
                <div>
                  <Link href="https://maps.app.goo.gl/6NT5krrFtpU4BUsE8" target="_blank">
                    <p className="text-gray-300">
                      <strong>USA Chicago</strong>
                    </p>
                  </Link>
                  <a href="tel:+18722975093" className="hover:text-yellow-400 transition-colors text-gray-300 text-sm">
                    +1 (872) 297-5093
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Link href="https://maps.app.goo.gl/aKakNtuvi4exwMBT7" target="_blank">
                  <Image src="/flag-canada.svg" width={25} height={25} alt="Canada" />
                </Link>
                <div>
                  <Link href="https://maps.app.goo.gl/aKakNtuvi4exwMBT7" target="_blank">
                    <p className="text-gray-300">
                      <strong>Edmonton, Canada</strong>
                    </p>
                  </Link>
                  <a href="tel:+13312430116" className="hover:text-yellow-400 transition-colors text-gray-300 text-sm">
                    +1 (331) 243-0116
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-yellow-400" />
                <a
                  href="mailto:contact@yatiken.com"
                  className="hover:text-yellow-400 transition-colors text-gray-300 text-sm"
                >
                  contact@yatiken.com
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">© 2025 Yatiken Software Solutions. All Rights Reserved.</p>
            <div className="flex space-x-6">
              <Link href="/terms" className="hover:text-yellow-400 transition-colors text-gray-400 text-sm">
                Terms and Conditions
              </Link>
              <Link href="/policies" className="hover:text-yellow-400 transition-colors text-gray-400 text-sm">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
