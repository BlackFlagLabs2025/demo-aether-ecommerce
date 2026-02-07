import React from "react";
import { AdminLayout } from "../../components/dashboard/AdminLayout";
import { OrderStream } from "../../components/dashboard/OrderStream";

export default function DashboardOrders() {
  return (
    <AdminLayout>
      <OrderStream />
    </AdminLayout>
  );
}
