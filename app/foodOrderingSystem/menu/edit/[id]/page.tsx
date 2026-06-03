"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditMenuItem() {
  const router = useRouter();
  const params = useParams();

  const id = params.id;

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

  // fetch current menu item
  useEffect(() => {
    async function fetchItem() {
      const res = await fetch("/api/menu-items");
      const data = await res.json();

      const item = data.find(
        (i: any) => i.item_id === Number(id)
      );

      if (item) {
        setItemName(item.item_name);
        setPrice(item.price);
        setCatId(item.cat_id);
        setRestaurantId(item.restaurant_id);
      }
    }

    fetchItem();
  }, [id]);

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/menu-items", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        item_id: Number(id),
        item_name,
        price: Number(price),
        cat_id: Number(cat_id),
        restaurant_id: Number(restaurant_id),
      }),
    });

    if (res.ok) {
      alert("Menu item updated successfully");
      router.push("/foodOrderingSystem/menu");
    } else {
      alert("Update failed");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Menu Item</h1>

      <form onSubmit={handleUpdate}>
        <input
          value={item_name}
          onChange={(e) => setItemName(e.target.value)}
          placeholder="Item Name"
        />

        <br /><br />

        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
        />

        <br /><br />

        {/* CATEGORY */}
        <select
          value={cat_id}
          onChange={(e) => setCatId(e.target.value)}
        >
          <option>Select Category</option>
          {categories.map((c: any) => (
            <option key={c.cat_id} value={c.cat_id}>
              {c.name}
            </option>
          ))}
        </select>

        <br /><br />

        {/* RESTAURANT */}
        <select
          value={restaurant_id}
          onChange={(e) => setRestaurantId(e.target.value)}
        >
          <option>Select Restaurant</option>
          {restaurants.map((r: any) => (
            <option key={r.restaurant_id} value={r.restaurant_id}>
              {r.name}
            </option>
          ))}
        </select>

        <br /><br />

        <button type="submit">Update Item</button>
      </form>
    </div>
  );
}