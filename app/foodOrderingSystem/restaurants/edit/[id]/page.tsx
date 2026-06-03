"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditRestaurantPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id;

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  // fetch restaurant details
  useEffect(() => {
    async function getRestaurant() {
      const res = await fetch("/api/restaurants");

      const data = await res.json();

      const restaurant = data.find(
        (r: any) =>
          r.restaurant_id === Number(id)
      );

      if (restaurant) {
        setName(restaurant.name);
        setAddress(restaurant.address);
      }
    }

    getRestaurant();
  }, [id]);

  // update restaurant
  async function handleUpdate(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const res = await fetch(
      "/api/restaurants",
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          restaurant_id: id,
          name,
          address,
        }),
      }
    );

    if (res.ok) {
      alert(
        "Restaurant updated successfully"
      );

      router.push("/foodOrderingSystem/restaurants");
    } else {
      alert("Update failed");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Restaurant</h1>

      <form onSubmit={handleUpdate}>
        <div>
          <input
            type="text"
            value={name}
            placeholder="Restaurant name"
            onChange={(e) =>
              setName(e.target.value)
            }
          />
        </div>

        <br />

        <div>
          <input
            type="text"
            value={address}
            placeholder="Address"
            onChange={(e) =>
              setAddress(e.target.value)
            }
          />
        </div>

        <br />

        <button type="submit">
          Update Restaurant
        </button>
      </form>
    </div>
  );
}