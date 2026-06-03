"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Restaurant {
  restaurant_id: number;
  name: string;
  address: string;
}

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  async function fetchRestaurants() {
    const res = await fetch("/api/restaurants");

    const data = await res.json();

    setRestaurants(data);
  }

  async function deleteRestaurant(id: number) {
    const res = await fetch(
      `/api/restaurants?id=${id}`,
      {
        method: "DELETE",
      }
    );

    if (res.ok) {
      fetchRestaurants();
    }
  }

  useEffect(() => {
    fetchRestaurants();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Restaurants List</h1>

      <br />

      <Link href="/foodOrderingSystem/restaurants/add">
        <button>Add Restaurant</button>
      </Link>

      <br />
      <br />

      {restaurants.length === 0 ? (
        <p>No restaurants found</p>
      ) : (
        restaurants.map((restaurant) => (
          <div
            key={restaurant.restaurant_id}
            style={{
              border: "1px solid gray",
              marginBottom: "10px",
              padding: "10px",
            }}
          >
            <h3>{restaurant.name}</h3>

            <p>{restaurant.address}</p>

            <Link
              href={`/foodOrderingSystem/restaurants/edit/${restaurant.restaurant_id}`}
            >
              <button>Edit</button>
            </Link>

            <button
              onClick={() =>
                deleteRestaurant(
                  restaurant.restaurant_id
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