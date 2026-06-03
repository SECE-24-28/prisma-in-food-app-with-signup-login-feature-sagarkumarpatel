"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddCategoryPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch(
      "/api/categories",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name,
        }),
      }
    );

    setLoading(false);

    if (res.ok) {
      alert(
        "Category added successfully"
      );

      router.push("/foodOrderingSystem/categories");
    } else {
      alert("Failed to add category");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Category</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Category name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          required
        />

        <br />
        <br />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Adding..."
            : "Add Category"}
        </button>
      </form>
    </div>
  );
}