"use client";

import { useEffect, useState } from "react";

interface Customer {
  cust_id: number;
  name: string;
  email: string;
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  async function fetchCustomers() {
    const res = await fetch("/api/customers");
    const data = await res.json();

    setCustomers(data);
  }

  async function deleteCustomer(id: number) {
    const res = await fetch(`/api/customers?id=${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      fetchCustomers();
    }
  }

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Customers List</h1>

      {customers.length === 0 ? (
        <p>No customers found</p>
      ) : (
        customers.map((customer) => (
          <div
            key={customer.cust_id}
            style={{
              marginBottom: "10px",
              border: "1px solid gray",
              padding: "10px",
            }}
          >
            <h3>{customer.name}</h3>
            <p>{customer.email}</p>

            <button
              onClick={() => deleteCustomer(customer.cust_id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}