"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function setParam(params: URLSearchParams, key: string, value?: string | null) {
  if (value && value.length) params.set(key, value);
  else params.delete(key);
}

export default function Input() {
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("title") || "");
  const router = useRouter();

  useEffect(() => {
    const id = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      setParam(params, "title", searchTerm);
      router.replace(`/?${params.toString()}`);
    }, 300);

    return () => clearTimeout(id);
  }, [searchTerm]);

  return (
    <input
      type="text"
      placeholder="Search..."
      className="mb-4 p-2 w-full border border-gray-300 rounded"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}
