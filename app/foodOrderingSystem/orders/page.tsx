"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import Link from "next/link";

interface Order {
  order_id: number;
  cust_id: number;
  total: number;
  status: string;
  created_at: string;
}

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  // Protect route
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  async function fetchOrders() {
    if (!user) return;

    try {
      const res = await fetch("/api/orders");
      const allOrders = await res.json();

      // Filter orders for current user
      const userOrders = allOrders.filter((o: Order) => o.cust_id === user.cust_id);
      setOrders(userOrders);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  }

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  if (loading || !user) {
    return <div style={{ padding: "20px" }}>Loading...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Orders</h1>

      <Link href="/">
        <button>← Back to Menu</button>
      </Link>

      <br />
      <br />

      {orders.length === 0 ? (
        <p>No orders yet. <Link href="/">Start ordering!</Link></p>
      ) : (
        orders.map((order) => (
          <div
            key={order.order_id}
            style={{
              border: "1px solid gray",
              marginBottom: "10px",
              padding: "10px",
            }}
          >
            <h3>Order ID: {order.order_id}</h3>

            <p>Total: ₹{order.total}</p>

            <p>Status: {order.status}</p>

            <p>
              Date: {new Date(order.created_at).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}