"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Category {
  cat_id: number;
  name: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] =
    useState<Category[]>([]);

  async function fetchCategories() {
    const res = await fetch(
      "/api/categories"
    );

    const data = await res.json();

    setCategories(data);
  }

  async function deleteCategory(
    id: number
  ) {
    const res = await fetch(
      `/api/categories?id=${id}`,
      {
        method: "DELETE",
      }
    );

    if (res.ok) {
      fetchCategories();
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Categories List</h1>

      <br />

      <Link href="/foodOrderingSystem/categories/add">
        <button>Add Category</button>
      </Link>

      <br />
      <br />

      {categories.length === 0 ? (
        <p>No categories found</p>
      ) : (
        categories.map((category) => (
          <div
            key={category.cat_id}
            style={{
              border:
                "1px solid gray",
              marginBottom: "10px",
              padding: "10px",
            }}
          >
            <h3>{category.name}</h3>

            <Link
              href={`/foodOrderingSystem/categories/edit/${category.cat_id}`}
            >
              <button>Edit</button>
            </Link>

            <button
              onClick={() =>
                deleteCategory(
                  category.cat_id
                )
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}