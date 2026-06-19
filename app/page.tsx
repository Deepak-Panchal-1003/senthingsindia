"use client";

import Link from "next/link";
import Counter from "./components/Counter";
import ScrollingTestimonials from "./components/ScrollingTestimonial";

export default function Home() {
  const categories = [
    "Sign Boards",
    "LED Displays",
    "Digital Standees",
    "Road Safety Products",
    "Fabrication Services",
    "Promotional Products",
  ];

  const featuredProducts = [
    "ACP Sign Board",
    "Outdoor LED Display",
    "Braille Signage",
    "Road Stud",
    "Digital Standee",
    "Name Plate",
    "Promotional Standee",
    "Wooden Photo Frame",
  ];

  return (
    <main className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center text-white px-6 max-w-5xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            Complete Signage & Display Solutions
          </h1>

          <p className="text-lg md:text-2xl mb-8">
            Senthings India specializes in Sign Boards, ACP Signage,
            LED Displays, Digital Standees, Road Safety Products,
            Fabrication Services, Promotional Products and
            Customized Branding Solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products-services"
              className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              Explore Products
            </Link>

            <Link
              href="/contact-us"
              className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/about.jpg"
              alt="Senthings India"
              className="rounded-xl shadow-lg w-full"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              About Senthings India
            </h2>

            <p className="text-gray-600 leading-8 mb-4">
              Senthings India is a trusted provider of innovative
              signage, display, branding, fabrication, and industrial
              solutions.
            </p>

            <p className="text-gray-600 leading-8">
              We offer high-quality ACP Sign Boards, LED Displays,
              Digital Standees, Braille Signage, Road Safety Products,
              Promotional Materials, Fabrication Services and more.
            </p>

            <Link
              href="/our-business"
              className="inline-block mt-8 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Our Core Solutions
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-semibold text-center">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-6">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold mb-4">
        Our Products & Solutions
      </h2>

      <p className="text-gray-600 max-w-3xl mx-auto">
        Discover our wide range of signage, display systems,
        safety products, fabrication services, hospitality
        solutions, and customized manufacturing offerings.
      </p>
    </div>

    <ScrollingTestimonials
      row1={[
        { title: "Sign Board" },
        { title: "Name Plate" },
        { title: "Road Stud" },
        { title: "ACP Sign Board" },
        { title: "Signage Board" },
        { title: "Promotional Standee" },
        { title: "LED Clip On Board" },
        { title: "Outdoor LED Display" },
      ]}
      row2={[
        { title: "Industrial Washing Machine" },
        { title: "Display Boards" },
        { title: "Display Board" },
        { title: "Welcome Board" },
        { title: "Braille Signage" },
        { title: "Guard Rail Reflectors" },
        { title: "Wooden Photo Frame" },
        { title: "Lanyard Printing Service" },
      ]}
      row3={[
        { title: "Pharmaceutical Gifts" },
        { title: "MS Structural Fabrication Service" },
        { title: "LED Solar Blinker" },
        { title: "Digital Standee" },
        { title: "Interactive Display" },
        { title: "Stainless Steel Products" },
        { title: "Army Badges" },
        { title: "Hotel Laundry Service" },
      ]}
    />

    {/* View All Products Button */}
    <div className="text-center mt-12">
      <Link
        href="/products-services"
        className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        View All Products
        <span>→</span>
      </Link>
    </div>
  </div>
</section>


      {/* Why Choose Us */}
      <section className="py-20 bg-gray-100 px-6">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl font-bold text-center mb-14">
      Why Choose Senthings India?
    </h2>

    <div className="grid md:grid-cols-4 gap-8 text-center">

      <div className="bg-white p-8 rounded-xl shadow">
        <div className="flex justify-center items-center">
          <Counter
            targetValue={500}
            className="text-5xl font-bold text-orange-500"
          />
          <span className="text-5xl font-bold text-orange-500">+</span>
        </div>
        <p className="mt-3 text-gray-600">
          Projects Delivered
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow">
        <div className="flex justify-center items-center">
          <Counter
            targetValue={10}
            className="text-5xl font-bold text-orange-500"
          />
          <span className="text-5xl font-bold text-orange-500">+</span>
        </div>
        <p className="mt-3 text-gray-600">
          Years Experience
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow">
        <div className="flex justify-center items-center">
          <Counter
            targetValue={100}
            className="text-5xl font-bold text-orange-500"
          />
          <span className="text-5xl font-bold text-orange-500">%</span>
        </div>
        <p className="mt-3 text-gray-600">
          Customer Satisfaction
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow">
        <h3 className="text-5xl font-bold text-orange-500">
          Quality
        </h3>
        <p className="mt-3 text-gray-600">
          Premium Materials & Service
        </p>
      </div>

    </div>
  </div>
</section>

      {/* Product Highlights */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Product Highlights
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-orange-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">
                Signage Solutions
              </h3>

              <p>
                ACP Sign Boards, Name Plates, Welcome Boards,
                Braille Signage and Custom Sign Boards.
              </p>
            </div>

            <div className="bg-orange-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">
                Digital Displays
              </h3>

              <p>
                Outdoor LED Displays, Interactive Displays,
                Digital Standees and LED Clip Boards.
              </p>
            </div>

            <div className="bg-orange-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">
                Road Safety Products
              </h3>

              <p>
                Road Studs, Guard Rail Reflectors,
                LED Solar Blinkers and Safety Solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-20 text-center px-6">
        <h2 className="text-4xl font-bold mb-6">
          Looking For Signage & Branding Solutions?
        </h2>

        <p className="max-w-2xl mx-auto mb-8 text-gray-300">
          Contact Senthings India today for customized signage,
          display, fabrication and branding solutions.
        </p>

        <Link
          href="/contact-us"
          className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-semibold"
        >
          Request a Quote
        </Link>
      </section>
    </main>
  );
}