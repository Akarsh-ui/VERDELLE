import React from "react";
import { Metadata } from "next";
import { Users, Mail, ShieldCheck, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Customer Registry | VERDÉLLE Admin",
};

export default function AdminCustomersPage() {
  const customers = [
    {
      id: "cust-1",
      name: "Siddharth Verma",
      email: "customer@verdelle.botanical",
      role: "CUSTOMER",
      ordersCount: 3,
      totalSpent: 7890,
      joined: "Jan 12, 2025",
    },
    {
      id: "cust-2",
      name: "Ananya Deshmukh",
      email: "ananya@studio.design",
      role: "CUSTOMER",
      ordersCount: 5,
      totalSpent: 16400,
      joined: "Feb 04, 2025",
    },
    {
      id: "cust-3",
      name: "Dr. Meera Sen",
      email: "meera.sen@delhi.med",
      role: "CUSTOMER",
      ordersCount: 2,
      totalSpent: 5398,
      joined: "Mar 19, 2025",
    },
    {
      id: "cust-4",
      name: "Julian Brooks",
      email: "staff@verdelle.botanical",
      role: "STAFF",
      ordersCount: 1,
      totalSpent: 1299,
      joined: "Dec 01, 2024",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-widest text-forest-700 font-bold">
            Botanical Community
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
            Customer Directory
          </h1>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-sage-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-sage-50/60 border-b border-sage-200 text-muted-foreground uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Email Address</th>
                <th className="py-3 px-4">Role Access</th>
                <th className="py-3 px-4">Orders Placed</th>
                <th className="py-3 px-4">Lifetime Value</th>
                <th className="py-3 px-4">Member Since</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-100">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-sage-50/40">
                  <td className="py-3.5 px-4 font-serif font-bold text-forest-950">{c.name}</td>
                  <td className="py-3.5 px-4 font-mono text-muted-foreground">{c.email}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        c.role === "STAFF"
                          ? "bg-purple-100 text-purple-900"
                          : "bg-sage-100 text-forest-900"
                      }`}
                    >
                      {c.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">{c.ordersCount} orders</td>
                  <td className="py-3.5 px-4 font-bold text-forest-950">
                    {formatPrice(c.totalSpent)}
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground">{c.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

