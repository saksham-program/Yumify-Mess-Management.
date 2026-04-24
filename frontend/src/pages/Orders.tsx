import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import {
  ShoppingBag,
  Calendar,
  IndianRupee,
  Download,
  Users,
} from "lucide-react";

/* ===================== MOCK DATA ===================== */

const CUSTOMER_ORDERS = [
  {
    id: "ORD001",
    messName: "Shree Krishna Mess",
    date: "2026-01-10",
    meals: ["Lunch", "Dinner"],
    amount: 160,
    status: "Completed",
    payment: "Wallet",
  },
  {
    id: "ORD002",
    messName: "Annapurna Mess",
    date: "2026-01-15",
    meals: ["Breakfast"],
    amount: 60,
    status: "Upcoming",
    payment: "Wallet",
  },
];

const MANAGER_ORDERS = [
  {
    id: "ORD101",
    customer: "Rahul Sharma",
    meals: ["Lunch", "Dinner"],
    date: "2026-01-10",
    amount: 160,
    status: "Completed",
    payment: "Wallet",
  },
  {
    id: "ORD102",
    customer: "Neha Singh",
    meals: ["Lunch"],
    date: "2026-01-11",
    amount: 90,
    status: "Cancelled",
    payment: "Wallet",
  },
];

/* ===================== COMPONENT ===================== */

const Orders = () => {
  const { user } = useAuth();
  const isCustomer = user?.role === "customer";

  /* ===================== CUSTOMER STATS ===================== */

  const totalOrders = CUSTOMER_ORDERS.length;
  const upcomingOrders = CUSTOMER_ORDERS.filter(
    (o) => o.status === "Upcoming"
  ).length;
  const totalSpent = CUSTOMER_ORDERS.reduce(
    (sum, o) => sum + o.amount,
    0
  );
  const lastOrderStatus = CUSTOMER_ORDERS[0]?.status || "—";

  /* ===================== RECEIPT DOWNLOAD ===================== */

  const downloadReceipt = (order: any) => {
    const content = `
Order ID: ${order.id}
Mess: ${order.messName}
Date: ${order.date}
Meals: ${order.meals.join(", ")}
Amount Paid: ₹${order.amount}
Payment Method: ${order.payment}
Status: ${order.status}
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${order.id}_receipt.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  /* ===================== UI ===================== */

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">
            {isCustomer ? "My Orders" : "Customer Orders"}
          </h1>
          <p className="text-muted-foreground">
            {isCustomer
              ? "Track your meals, payments, and order history"
              : "View and manage orders received by your mess"}
          </p>
        </div>

        {/* ================= CUSTOMER DASHBOARD ================= */}
        {isCustomer && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-primary/10">
                <CardContent className="p-5">
                  <ShoppingBag className="h-6 w-6 text-primary mb-2" />
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                  <p className="text-2xl font-bold">{totalOrders}</p>
                </CardContent>
              </Card>

              <Card className="bg-warning/10">
                <CardContent className="p-5">
                  <Calendar className="h-6 w-6 text-warning mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Upcoming Orders
                  </p>
                  <p className="text-2xl font-bold">{upcomingOrders}</p>
                </CardContent>
              </Card>

              <Card className="bg-success/10">
                <CardContent className="p-5">
                  <IndianRupee className="h-6 w-6 text-success mb-2" />
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="text-2xl font-bold">₹{totalSpent}</p>
                </CardContent>
              </Card>

              <Card className="bg-secondary">
                <CardContent className="p-5">
                  <p className="text-sm text-muted-foreground">
                    Last Order Status
                  </p>
                  <p className="text-xl font-bold">{lastOrderStatus}</p>
                </CardContent>
              </Card>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
              {CUSTOMER_ORDERS.map((order) => (
                <Card key={order.id}>
                  <CardHeader className="flex flex-row justify-between">
                    <CardTitle>Order #{order.id}</CardTitle>
                    <Badge
                      variant={
                        order.status === "Completed"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {order.status}
                    </Badge>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="grid md:grid-cols-2 gap-2 text-sm">
                      <p>
                        <strong>Mess:</strong> {order.messName}
                      </p>
                      <p>
                        <strong>Date:</strong> {order.date}
                      </p>
                      <p>
                        <strong>Meals:</strong>{" "}
                        {order.meals.join(", ")}
                      </p>
                      <p>
                        <strong>Payment:</strong> {order.payment}
                      </p>
                    </div>

                    <Separator />

                    <div className="flex justify-between items-center">
                      <p className="font-semibold">
                        Total: ₹{order.amount}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadReceipt(order)}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Receipt
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* ================= MANAGER DASHBOARD ================= */}
        {!isCustomer && (
          <div className="space-y-4">
            {MANAGER_ORDERS.map((order) => (
              <Card key={order.id}>
                <CardHeader className="flex flex-row justify-between">
                  <CardTitle>Order #{order.id}</CardTitle>
                  <Badge
                    variant={
                      order.status === "Completed"
                        ? "default"
                        : order.status === "Cancelled"
                        ? "destructive"
                        : "secondary"
                    }
                  >
                    {order.status}
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-2 text-sm">
                    <p className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {order.customer}
                    </p>
                    <p>
                      <strong>Date:</strong> {order.date}
                    </p>
                    <p>
                      <strong>Meals:</strong>{" "}
                      {order.meals.join(", ")}
                    </p>
                    <p>
                      <strong>Payment:</strong> {order.payment}
                    </p>
                  </div>

                  <Separator />

                  <p className="font-semibold">
                    Total: ₹{order.amount}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Orders;
