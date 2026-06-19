import ScrollingTestimonials from "../components/ScrollingTestimonial";

export default function OurBusiness() {
  const businessAreas = [
    {
      title: "Signage Solutions",
      description:
        "Custom sign boards, ACP sign boards, name plates, welcome boards, display boards, and branding solutions for businesses and institutions.",
    },
    {
      title: "LED & Digital Displays",
      description:
        "Outdoor LED displays, digital standees, LED clip-on boards, and interactive display solutions for advertising and information systems.",
    },
    {
      title: "Road Safety Products",
      description:
        "Road studs, guard rail reflectors, LED solar blinkers, and traffic safety products designed for highways, roads, and public infrastructure.",
    },
    {
      title: "Promotional & Branding",
      description:
        "Promotional standees, display systems, pharmaceutical gifts, event branding, and marketing materials for corporate promotions.",
    },
    {
      title: "Industrial Fabrication",
      description:
        "MS structural fabrication services, stainless steel products, custom metal fabrication, and industrial engineering solutions.",
    },
    {
      title: "Accessibility Solutions",
      description:
        "Braille signage systems and accessibility products that help organizations comply with inclusive design standards.",
    },
    {
      title: "Defense & Security Products",
      description:
        "Army badges, identification products, customized insignias, and specialized products for defense organizations.",
    },
    {
      title: "Hospitality Services",
      description:
        "Hotel laundry services, welcome signage, display solutions, and branding products for hotels and hospitality businesses.",
    },
    {
      title: "Custom Manufacturing",
      description:
        "Design, development, and manufacturing of customized products according to client specifications and project requirements.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className=" text-orange-500 text-5xl font-bold mb-6">
            Our Business
          </h1>

          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Senthings India delivers innovative signage solutions,
            LED displays, road safety products, fabrication services,
            branding materials, and customized business solutions
            across multiple industries throughout India.
          </p>
        </div>

        {/* Business Areas */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businessAreas.map((business) => (
            <div
              key={business.title}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                {business.title}
              </h2>

              <p className="text-gray-600 leading-relaxed">
                {business.description}
              </p>
            </div>
          ))}
        </div>

        {/* Scrolling Testimonials Section */}
        <section className="mt-24">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-4">
              Why Businesses Trust Us
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto">
              Delivering quality signage, branding, fabrication,
              road safety, LED display solutions, and customized
              manufacturing services across India.
            </p>
          </div>

         <ScrollingTestimonials
  row1={[
    {
      title: "Signage Solutions",
      description:
        "Custom sign boards, ACP sign boards, name plates, welcome boards, display boards, and branding solutions for businesses and institutions.",
    },
    {
      title: "LED & Digital Displays",
      description:
        "Outdoor LED displays, digital standees, LED clip-on boards, and interactive display solutions for advertising and information systems.",
    },
    {
      title: "Road Safety Products",
      description:
        "Road studs, guard rail reflectors, LED solar blinkers, and traffic safety products designed for highways, roads, and public infrastructure.",
    },
  ]}
  row2={[
    {
      title: "Promotional & Branding",
      description:
        "Promotional standees, display systems, pharmaceutical gifts, event branding, and marketing materials for corporate promotions.",
    },
    {
      title: "Industrial Fabrication",
      description:
        "MS structural fabrication services, stainless steel products, custom metal fabrication, and industrial engineering solutions.",
    },
    {
      title: "Accessibility Solutions",
      description:
        "Braille signage systems and accessibility products that help organizations comply with inclusive design standards.",
    },
  ]}
  row3={[
    {
      title: "Defense & Security Products",
      description:
        "Army badges, identification products, customized insignias, and specialized products for defense organizations.",
    },
    {
      title: "Hospitality Services",
      description:
        "Hotel laundry services, welcome signage, display solutions, and branding products for hotels and hospitality businesses.",
    },
    {
      title: "Custom Manufacturing",
      description:
        "Design, development, and manufacturing of customized products according to client specifications and project requirements.",
    },
  ]}
/>
        </section>

        {/* Industries We Serve */}
        <section className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Industries We Serve
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto">
              Our products and services are trusted by organizations
              across diverse sectors, delivering reliable signage,
              branding, safety, fabrication, and display solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Healthcare & Pharmaceutical",
              "Education & Institutions",
              "Retail & Commercial",
              "Hospitality & Hotels",
              "Government & Public Sector",
              "Transportation & Infrastructure",
              "Manufacturing & Industrial",
              "Defense & Security",
              "Real Estate & Construction",
            ].map((industry) => (
              <div
                key={industry}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-center">
                  {industry}
                </h3>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}