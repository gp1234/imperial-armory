import Input from "@/components/input";
import Table from "@/components/table";
import { Counter } from "@/components/counter";

import { products, Product } from "@/data/data";

type Params = {
  searchParams?: {
    title?: string;
    page?: string;
    category?: string;
    sort?: "price_asc" | "price_desc";
    limit?: string;
  };
};

const PAGE_SIZE = 10;

function applyFilters(items: Product[], query?: string, category?: string) {
  let result = items;

  if (query)
    result = result.filter((item) => {
      const matcht = item.title.toLowerCase().includes(query.toLowerCase());
      return matcht;
    });
  if (category) result = result.filter((item) => item.category === category);

  return result;
}

function applySorting(items: Product[], sort: "price_asc" | "price_desc" | "") {
  if (!sort) return items;
  return items.sort((a, b) => {
    if (sort === "price_asc") return a.price - b.price;
    return b.price - a.price;
  });
}

export default async function Home({ searchParams }: Params) {
  const params = await searchParams;
  const query = params?.title || "";
  const categoryParam = params!.category;
  const sort = params!.sort || "";
  const limit = params!.limit ? parseInt(params!.limit) : PAGE_SIZE;

  const filteredProducts = applySorting(
    applyFilters(products, query, categoryParam),
    sort
  );
  const pages = Math.ceil(filteredProducts.length / limit);

  const page = parseInt(params?.page || "1");
  const start = (page - 1) * limit;
  const end = start + limit;

  const paginatedProducts = filteredProducts.slice(start, end);

  return (
    <>
      <Counter />
      <section className="w-full">
        <div className="flex flex-col ">
          <h1 className="text-4xl font-bold mb-4">Hello, Star Wars!</h1>
          <div className="mt-12 ">
            <Input />
            <Table category={categoryParam} products={paginatedProducts} />
            <main className="mt-4">
              Page <strong>{page}</strong> of <strong>{pages}</strong>
            </main>
          </div>
        </div>
      </section>
    </>
  );
}
