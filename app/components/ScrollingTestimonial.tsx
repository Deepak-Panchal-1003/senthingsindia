"use client";

interface Item {
  title: string;
}

interface Props {
  row1: Item[];
  row2: Item[];
  row3: Item[];
}

function ProductCard({ item }: { item: Item }) {
  return (
    <div className="w-72 bg-white rounded-xl shadow-md border p-6 flex-shrink-0 hover:shadow-xl transition-all duration-300">
      <h3 className="text-xl font-semibold text-center text-orange-500">
        {item.title}
      </h3>
    </div>
  );
}

export default function ScrollingTestimonials({
  row1,
  row2,
  row3,
}: Props) {
  return (
    <div className="space-y-6 overflow-hidden">
      <div className="overflow-hidden">
        <div className="flex gap-6 animate-scroll w-max">
          {[...row1, ...row1].map((item, index) => (
            <ProductCard key={`r1-${index}`} item={item} />
          ))}
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="flex gap-6 animate-scroll-reverse w-max">
          {[...row2, ...row2].map((item, index) => (
            <ProductCard key={`r2-${index}`} item={item} />
          ))}
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="flex gap-6 animate-scroll w-max">
          {[...row3, ...row3].map((item, index) => (
            <ProductCard key={`r3-${index}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}