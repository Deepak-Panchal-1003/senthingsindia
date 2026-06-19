import Link from "next/link";
import products from "@/data/products";

export default function ProductsServices() {
  return (
    <main>
        <div className="text-center m-10">
          <h1 className=" text-orange-500 text-5xl font-bold ">
            Products & Services
          </h1>
          </div>
      <section className="py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products-services/${product.slug}`}
            >
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <h3 className="font-semibold text-lg">{product.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="py-20 bg-orange-50 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Let's Build Something Great Together
        </h2>
        <p className="text-gray-600 mb-6">
          Contact Senthings India for custom signage and display solutions.
        </p>

        <a
          href="/contact-us"
          className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-500 transition"
        >
          Enquire Now
        </a>
      </section>
    </main>
  );
}