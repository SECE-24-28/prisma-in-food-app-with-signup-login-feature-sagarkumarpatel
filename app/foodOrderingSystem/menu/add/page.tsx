"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddMenuItem() {
  const router = useRouter();

  const [item_name, setItemName] = useState("");
  const [price, setPrice] = useState("");

  const [cat_id, setCatId] = useState("");
  const [restaurant_id, setRestaurantId] = useState("");

  const [categories, setCategories] = useState([]);
  const [restaurants, setRestaurants] = useState([]);

  // fetch dropdown data
  useEffect(() => {
    async function fetchData() {
      const catRes = await fetch("/api/categories");
      const restRes = await fetch("/api/restaurants");

      setCategories(await catRes.json());
      setRestaurants(await restRes.json());
    }

    fetchData();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/menu-items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        item_name,
        price: Number(price),
        cat_id: Number(cat_id),
        restaurant_id: Number(restaurant_id),
      }),
    });

    if (res.ok) {
      alert("Menu item added");
      router.push("/foodOrderingSystem/menu");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Menu Item</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Item Name"
          value={item_name}
          onChange={(e) => setItemName(e.target.value)}
        />

        <br /><br />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <br /><br />

        {/* CATEGORY DROPDOWN */}
        <select onChange={(e) => setCatId(e.target.value)}>
          <option>Select Category</option>
          {categories.map((c: any) => (
            <option key={c.cat_id} value={c.cat_id}>
              {c.name}
            </option>
          ))}
        </select>

        <br /><br />

        {/* RESTAURANT DROPDOWN */}
        <select onChange={(e) => setRestaurantId(e.target.value)}>
          <option>Select Restaurant</option>
          {restaurants.map((r: any) => (
            <option key={r.restaurant_id} value={r.restaurant_id}>
              {r.name}
            </option>
          ))}
        </select>

        <br /><br />

        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}