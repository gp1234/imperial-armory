import { Product } from "@/data/data";

export default function Table({
  products,
  category,
}: {
  products: Product[];
  category?: string;
}) {
  return (
    <>
      <table className="w-full border-collapse bg-white dark:bg-gray-900">
        <thead>
          <tr>
            <th className="border border-gray-300 dark:border-gray-600 p-3 text-left text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800">
              ID
            </th>
            <th className="border border-gray-300 dark:border-gray-600 p-3 text-left text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800">
              Title
            </th>
            <th className="border border-gray-300 dark:border-gray-600 p-3 text-left text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800">
              Price
            </th>
            <th className="border border-gray-300 dark:border-gray-600 p-3 text-left text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800">
              Category
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="even:bg-gray-50 dark:even:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <td className="border border-gray-300 dark:border-gray-600 p-2 text-gray-900 dark:text-gray-100">
                {product.id}
              </td>
              <td className="border border-gray-300 dark:border-gray-600 p-2 text-gray-900 dark:text-gray-100">
                {product.title}
              </td>
              <td className="border border-gray-300 dark:border-gray-600 p-2 text-gray-900 dark:text-gray-100">
                ${product.price.toFixed(2)}
              </td>
              <td className="border border-gray-300 dark:border-gray-600 p-2 text-gray-900 dark:text-gray-100">
                {product.category}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
