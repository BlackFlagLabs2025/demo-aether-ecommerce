import React from "react";
import { AdminLayout } from "../../components/dashboard/AdminLayout";
import { ProductManager } from "../../components/dashboard/ProductManager";

export default function DashboardProducts() {
  return (
    <AdminLayout>
      <ProductManager />
    </AdminLayout>
  );
}
