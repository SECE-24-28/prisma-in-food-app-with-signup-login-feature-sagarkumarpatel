"use client";

import Link from "next/link";
import { useAuth } from "@/app/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <ul style={{ listStyle: "none", display: "flex", gap: "20px", padding: "10px" }}>
        {user ? (
          <>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/orders">My Orders</Link>
            </li>
            <li>
              <button onClick={logout} style={{ background: "none", border: "none", cursor: "pointer", color: "blue", textDecoration: "underline" }}>
                Logout ({user.name})
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href="/login">Login</Link>
            </li>
            <li>
              <Link href="/signup">Sign Up</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
