"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id;

  const [name, setName] = useState("");

  // fetch category data
  useEffect(() => {
    async function getCategory() {
      const res = await fetch(
        "/api/categories"
      );

      const data = await res.json();

      const category = data.find(
        (c: any) =>
          c.cat_id === Number(id)
      );

      if (category) {
        setName(category.name);
      }
    }

    getCategory();
  }, [id]);

  // update category
  async function handleUpdate(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const res = await fetch(
      "/api/categories",
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          cat_id: id,
          name,
        }),
      }
    );

    if (res.ok) {
      alert(
        "Category updated successfully"
      );

      router.push("/foodOrderingSystem/categories");
    } else {
      alert("Update failed");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Category</h1>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          value={name}
          placeholder="Category Name"
          onChange={(e) =>
            setName(e.target.value)
          }
          required
        />

        <br />
        <br />

        <button type="submit">
          Update Category
        </button>
      </form>
    </div>
  );
}