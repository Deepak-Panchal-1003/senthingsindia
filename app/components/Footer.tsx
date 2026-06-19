"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-orange-500 text-black border-t-3 border-black/60 pt-14 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Senthing India Pvt. Ltd.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-black ">
              Delivering innovative solutions in technology, design, and digital
              transformation. Building trust and quality for the future of India.
            </p>

            {/* GST Number */}
            <p className="mt-4 text-base text-white ">
              <span className="text-white font-semibold">GST No:</span> 09ABCCS6655D1Z7
            </p>
          </div>

          {/* Quick Links (FIXED) */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-base">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/products" className="hover:text-white transition">
                  Products & Services
                </Link>
              </li>

              <li>
                <Link href="/contact-us" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>

              <li>
                <Link href="/our-business" className="hover:text-white transition">
                  Our Business
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact
            </h3>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt />
                Noida, Gautam Buddha Nagar, Uttar Pradesh
              </li>

              <li className="flex items-center gap-2">
                <FaPhoneAlt />
                +91 81789 99858
              </li>

              <li className="flex items-center gap-2">
                <FaEnvelope />
                info@senthingindia.in
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4 text-xl">
              <a href="#" className="hover:text-blue-500 transition">
                <FaFacebookF />
              </a>

              <a href="#" className="hover:text-pink-500 transition">
                <FaInstagram />
              </a>

              <a href="#" className="hover:text-blue-400 transition">
                <FaLinkedinIn />
              </a>

              <a href="#" className="hover:text-sky-400 transition">
                <FaTwitter />
              </a>
            </div>

            <p className="mt-6 text-sm text-white">
              Stay connected for updates and announcements.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-white">
          © {new Date().getFullYear()} Senthing India Private Limited. All rights reserved.
        </div>
      </div>
    </footer>
  );
}