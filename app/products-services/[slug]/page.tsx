import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import products from "@/data/products";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) notFound();

  return (
    <main className="max-w-7xl mx-auto py-16 px-6">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-10">
        <Link
          href="/products-services"
          className="hover:text-gray-700 transition-colors"
        >
          Products & Services
        </Link>
        <span>/</span>
        <span className="text-gray-700">{product.title}</span>
      </nav>

      {/* Hero Image */}
      {product.heroImage && (
        <div className="relative w-full h-72 rounded-2xl overflow-hidden mb-10 bg-gray-100">
          <Image
            src={product.heroImage}
            alt={product.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-900 mb-3 leading-tight">
        {product.title}
      </h1>

      {/* Short description */}
      {product.shortDescription && (
        <p className="text-xl text-black mb-4 leading-relaxed">
          {product.shortDescription}
        </p>
      )}

      {/* Full description */}
      {product.description && (
        <p className="text-black text-xl leading-relaxed mb-12">
          {product.description}
        </p>
      )}

      {/* Sub-products grid */}
      {product.products && product.products.length > 0 ? (
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Our Products
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {product.products.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col"
              >
                <div className="relative w-full h-48 bg-gray-50">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-semibold text-gray-900 text-sm mb-1 leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-black font-medium text-sm mb-3">
                    {item.price}
                  </p>

                  {item.details && (
                    <div className="mt-auto border-t border-gray-100 pt-3 space-y-1">
                      {Object.entries(item.details).map(([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between text-xs gap-2"
                        >
                          <span className="font-medium text-gray-700 shrink-0">
                            {key}
                          </span>
                          <span className="text-gray-500 text-right">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">Product details coming soon.</p>
        </div>
      )}

    </main>
  );
}