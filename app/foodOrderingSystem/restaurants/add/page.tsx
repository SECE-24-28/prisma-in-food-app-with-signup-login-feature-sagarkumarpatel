"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddRestaurantPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch(
      "/api/restaurants",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name,
          address,
        }),
      }
    );

    setLoading(false);

    if (res.ok) {
      alert(
        "Restaurant added successfully"
      );

      router.push("/foodOrderingSystem/restaurants");
    } else {
      alert("Failed to add restaurant");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Restaurant</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Restaurant Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />
        </div>

        <br />

        <div>
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            required
          />
        </div>

        <br />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Adding..."
            : "Add Restaurant"}
        </button>
      </form>
    </div>
  );
}