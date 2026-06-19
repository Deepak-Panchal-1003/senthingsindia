export default function AboutPage() {
  return (
    <main className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-700 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            About Senthings India
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            We are a leading manufacturer and supplier of signage,
            display solutions, LED boards, fabrication services,
            and customized branding products in India.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-3xl font-bold mb-4">
              Who We Are
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Senthings India is a trusted name in the field of
              signage manufacturing and industrial display solutions.
              Based in Noida, India, we specialize in designing and
              delivering high-quality LED sign boards, acrylic signage,
              road signage, totem poles, and customized branding solutions.
            </p>

            <p className="text-gray-700 leading-relaxed">
              With years of experience and a skilled team, we focus on
              innovation, quality, and customer satisfaction. Our products
              are widely used in retail stores, corporate offices, hotels,
              hospitals, and public infrastructure projects.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-semibold mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 mb-6">
              To deliver high-quality, innovative, and affordable signage
              solutions that help businesses enhance their visibility and
              brand identity.
            </p>

            <h3 className="text-2xl font-semibold mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600">
              To become one of the most trusted signage and display solution
              providers in India with cutting-edge technology and design.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-12">
            Why Choose Us
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">

            <div className="p-6 shadow-md rounded-xl">
              <h3 className="text-2xl font-bold text-orange-500">
                Quality
              </h3>
              <p className="text-gray-900 mt-2">
                Premium materials & advanced manufacturing.
              </p>
            </div>

            <div className="p-6 shadow-md rounded-xl">
              <h3 className="text-2xl font-bold text-orange-500">
                Customization
              </h3>
              <p className="text-gray-900 mt-2">
                Tailor-made signage solutions for every need.
              </p>
            </div>

            <div className="p-6 shadow-md rounded-xl">
              <h3 className="text-2xl font-bold text-orange-500">
                Innovation
              </h3>
              <p className="text-gray-900 mt-2">
                Modern designs with latest LED technology.
              </p>
            </div>

            <div className="p-6 shadow-md rounded-xl">
              <h3 className="text-2xl font-bold text-orange-500">
                Support
              </h3>
              <p className="text-gray-900 mt-2">
                Dedicated customer support & service.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-orange-50 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Let’s Build Your Brand Visibility
        </h2>
        <p className="text-gray-600 mb-6">
          Contact Senthings India for custom signage and display solutions.
        </p>

        <a
          href="/contact-us"
          className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-500 transition"
        >
          Contact Us
        </a>
      </section>

    </main>
  );
}