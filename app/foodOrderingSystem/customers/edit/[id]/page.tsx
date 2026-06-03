"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditCustomerPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    async function getCustomer() {
      const res = await fetch("/api/customers");

      const data = await res.json();

      const customer = data.find(
        (c: any) => c.cust_id === Number(id)
      );

      if (customer) {
        setName(customer.name);
        setEmail(customer.email);
        setPassword(customer.password);
      }
    }

    getCustomer();
  }, [id]);

  async function handleUpdate(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const res = await fetch("/api/customers", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cust_id: id,
        name,
        email,
        password,
      }),
    });

    if (res.ok) {
      alert("Customer updated successfully");
      router.push("/foodOrderingSystem/customers");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Customer</h1>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          value={name}
          placeholder="name"
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="email"
          value={email}
          placeholder="email"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="password"
          value={password}
          placeholder="password"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">
          Update Customer
        </button>
      </form>
    </div>
  );
}