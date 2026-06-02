async function getCustomers() {
  const res = await fetch("http://localhost:3000/api/customers", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch customers");
  }

  return res.json();
}

export default async function CustomersPage() {
  const customers = await getCustomers();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Customers List</h1>

      {customers.length === 0 ? (
        <p>No customers found</p>
      ) : (
        <ul>
          {customers.map((customer: any) => (
            <li key={customer.cust_id}>
              <strong>{customer.name}</strong> - {customer.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}