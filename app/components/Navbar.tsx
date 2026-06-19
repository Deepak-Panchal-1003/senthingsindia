"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo Section */}
         <Link
  href="/"
  className="flex items-center gap-3 hover:opacity-90 transition"
>
  <Image
    src="/Logo.png"
    alt="Senthings India Logo"
    width={150}
    height={150}
    className="object-contain"
  />

  
</Link>
          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-Black font-medium">
            <li>
              <Link href="/about" className="hover:text-orange-500 hover:underline text-2xl font-bold transition">
                About
              </Link>
            </li>

            <li>
              <Link
                href="/products-services"
                className="hover:text-orange-500 hover:underline text-2xl font-bold transition"
              >
                Products & Services
              </Link>
            </li>

            <li>
              <Link
                href="/our-business"
                className="hover:text-orange-500 hover:underline text-2xl font-bold transition"
              >
                Our Business
              </Link>
            </li>

            <li>
              <Link
                href="/contact-us"
                className="hover:text-orange-500 hover:underline text-2xl font-bold transition"
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4">
            <ul className="flex flex-col gap-4 text-gray-700 font-medium">
              <li>
                <Link href="/about" onClick={() => setMenuOpen(false)}>
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/products-services"
                  onClick={() => setMenuOpen(false)}
                >
                  Products & Services
                </Link>
              </li>

              <li>
                <Link
                  href="/our-business"
                  onClick={() => setMenuOpen(false)}
                >
                  Our Business
                </Link>
              </li>

              <li>
                <Link href="/contact" onClick={() => setMenuOpen(false)}>
                  Contact-Us
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}