"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface MenuItem {
  item_id: number;
  item_name: string;
  price: number;
}

export default function AddOrderPage() {
  const router = useRouter();

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [cust_id, setCustId] = useState("");

  // fetch menu items
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/menu-items");
      setMenuItems(await res.json());
    }

    fetchData();
  }, []);

  // add to cart
  function addToCart(item: MenuItem) {
    const existing = cart.find(
      (c) => c.item_id === item.item_id
    );

    if (existing) {
      setCart(
        cart.map((c) =>
          c.item_id === item.item_id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  }

  // remove item
  function removeItem(id: number) {
    setCart(cart.filter((c) => c.item_id !== id));
  }

  // place order
  async function placeOrder() {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cust_id: Number(cust_id),
        items: cart.map((c) => ({
          item_id: c.item_id,
          quantity: c.quantity,
        })),
      }),
    });

    if (res.ok) {
      alert("Order placed successfully");
      router.push("/foodOrderingSystem/orders");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Place Order</h1>

      {/* CUSTOMER ID */}
      <input
        placeholder="Customer ID"
        value={cust_id}
        onChange={(e) => setCustId(e.target.value)}
      />

      <hr />

      {/* MENU LIST */}
      <h2>Menu Items</h2>

      {menuItems.map((item) => (
        <div key={item.item_id} style={{ marginBottom: "10px" }}>
          <h4>{item.item_name}</h4>
          <p>₹{item.price}</p>

          <button onClick={() => addToCart(item)}>
            Add
          </button>
        </div>
      ))}

      <hr />

      {/* CART */}
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div key={item.item_id}>
            {item.item_name} - {item.quantity}

            <button onClick={() => removeItem(item.item_id)}>
              Remove
            </button>
          </div>
        ))
      )}

      <hr />

      <button onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}