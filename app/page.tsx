
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";
import Link from "next/link";

interface MenuItem {
  item_id: number;
  item_name: string;
  price: number;
  cat_id: number;
  restaurant_id: number;
  restaurant_name?: string;
  category_name?: string;
}

interface Restaurant {
  restaurant_id: number;
  name: string;
}

interface Category {
  cat_id: number;
  name: string;
}

export default function MainPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [loadingMenu, setLoadingMenu] = useState(false);

  // Protect route - redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  // Fetch menu items and related data
  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  async function fetchData() {
    setLoadingMenu(true);
    try {
      const [itemRes, restRes, catRes] = await Promise.all([
        fetch("/api/menu-items"),
        fetch("/api/restaurants"),
        fetch("/api/categories"),
      ]);

      const items = await itemRes.json();
      const rests = await restRes.json();
      const cats = await catRes.json();

      setRestaurants(rests);
      setCategories(cats);

      // Merge restaurant and category names into menu items
      const enrichedItems = items.map((item: any) => ({
        ...item,
        restaurant_name: rests.find((r: any) => r.restaurant_id === item.restaurant_id)?.name || "Unknown",
        category_name: cats.find((c: any) => c.cat_id === item.cat_id)?.name || "Unknown",
      }));

      setMenuItems(enrichedItems);
    } catch (error) {
      console.error("Failed to fetch menu items", error);
    } finally {
      setLoadingMenu(false);
    }
  }

  // Add to cart
  function addToCart(item: MenuItem) {
    const existing = cart.find((c) => c.item_id === item.item_id);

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

  // Remove from cart
  function removeFromCart(id: number) {
    setCart(cart.filter((c) => c.item_id !== id));
  }

  // Place order
  async function placeOrder() {
    if (!user || cart.length === 0) {
      alert("Please add items to cart first");
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cust_id: user.cust_id,
        items: cart.map((c) => ({
          item_id: c.item_id,
          quantity: c.quantity,
        })),
      }),
    });

    if (res.ok) {
      alert("Order placed successfully!");
      setCart([]);
      router.push("/orders");
    } else {
      alert("Failed to place order");
    }
  }

  if (loading || !user) {
    return <div style={{ padding: "20px" }}>Loading...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, {user.name}!</h1>

      <div style={{ display: "flex", gap: "30px" }}>
        {/* Menu Items */}
        <div style={{ flex: 2 }}>
          <h2>Menu Items</h2>

          {loadingMenu ? (
            <p>Loading menu...</p>
          ) : menuItems.length === 0 ? (
            <p>No menu items available</p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {menuItems.map((item) => (
                <div
                  key={item.item_id}
                  style={{
                    border: "1px solid #ddd",
                    padding: "15px",
                    borderRadius: "5px",
                  }}
                >
                  <h3>{item.item_name}</h3>
                  <p>
                    <strong>Price:</strong> ₹{item.price}
                  </p>
                  <p>
                    <strong>Category:</strong> {item.category_name}
                  </p>
                  <p>
                    <strong>Restaurant:</strong> {item.restaurant_name}
                  </p>
                  <button onClick={() => addToCart(item)}>Add to Cart</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart */}
        <div style={{ flex: 1, borderLeft: "1px solid #ddd", paddingLeft: "20px" }}>
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.item_id}
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                    marginBottom: "10px",
                    borderRadius: "3px",
                  }}
                >
                  <p>
                    <strong>{item.item_name}</strong>
                  </p>
                  <p>
                    Qty: {item.quantity} x ₹{item.price} = ₹
                    {item.quantity * item.price}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.item_id)}
                    style={{ color: "red" }}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div
                style={{
                  borderTop: "2px solid #333",
                  paddingTop: "10px",
                  marginTop: "10px",
                }}
              >
                <p>
                  <strong>
                    Total: ₹
                    {cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
                  </strong>
                </p>
                <button
                  onClick={placeOrder}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: "green",
                    color: "white",
                    border: "none",
                    borderRadius: "3px",
                    cursor: "pointer",
                  }}
                >
                  Place Order
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}