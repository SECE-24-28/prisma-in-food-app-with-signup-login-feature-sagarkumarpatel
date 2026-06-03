"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface MenuItem {
  item_id: number;
  item_name: string;
  price: number;
  cat_id: number;
  restaurant_id: number;
}

export default function MenuPage() {
  const [menuItems, setMenuItems] =
    useState<MenuItem[]>([]);

  async function fetchMenuItems() {
    const res = await fetch(
      "/api/menu-items"
    );

    const data = await res.json();

    setMenuItems(data);
  }

  async function deleteMenuItem(
    id: number
  ) {
    const res = await fetch(
      `/api/menu-items?id=${id}`,
      {
        method: "DELETE",
      }
    );

    if (res.ok) {
      fetchMenuItems();
    }
  }

  useEffect(() => {
    fetchMenuItems();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Menu Items</h1>

      <br />

      <Link href="/foodOrderingSystem/menu/add">
        <button>Add Menu Item</button>
      </Link>

      <br />
      <br />

      {menuItems.length === 0 ? (
        <p>No menu items found</p>
      ) : (
        menuItems.map((item) => (
          <div
            key={item.item_id}
            style={{
              border:
                "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{item.item_name}</h3>

            <p>
              Price: ₹{item.price}
            </p>

            <p>
              Category ID:
              {item.cat_id}
            </p>

            <p>
              Restaurant ID:
              {
                item.restaurant_id
              }
            </p>

            <Link
              href={`/foodOrderingSystem/menu/edit/${item.item_id}`}
            >
              <button>Edit</button>
            </Link>

            <button
              onClick={() =>
                deleteMenuItem(
                  item.item_id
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