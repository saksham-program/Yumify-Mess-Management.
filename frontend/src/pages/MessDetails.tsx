import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useWallet } from "@/contexts/WalletContext";
import { useAppData } from "@/contexts/AppDataContext";
import { ArrowLeft, Loader2 } from "lucide-react";

/* ================= TYPES ================= */

interface Mess {
  id: string;
  name: string;
  address: string;
}

interface Menu {
  id: string;
  mess_id: string;
  day: number; // 0–6
  breakfast_name: string;
  breakfast_price: number;
  lunch_name: string;
  lunch_price: number;
  dinner_name: string;
  dinner_price: number;
}

/* ================= HELPERS ================= */

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/* ================= COMPONENT ================= */

export default function MessDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { balance, makePayment } = useWallet();
  const { createOrder } = useAppData();

  const [mess, setMess] = useState<Mess | null>(null);
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  /* ================= FETCH MESS + MENUS ================= */

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      setLoading(true);

      const { data: messData, error: messError } = await supabase
        .from("messes")
        .select("id, name, address")
        .eq("id", id)
        .eq("is_active", true)
        .single();

      if (messError || !messData) {
        toast.error("Mess not found");
        setMess(null);
        setLoading(false);
        return;
      }

      const { data: menuData, error: menuError } = await supabase
        .from("menus")
        .select("*")
        .eq("mess_id", id)
        .eq("is_active", true)
        .order("day", { ascending: true });

      if (menuError) {
        toast.error("Failed to load menu");
      }

      setMess(messData);
      setMenus(menuData ?? []);
      setLoading(false);
    };

    fetchData();
  }, [id]);

  /* ================= PAYMENT ================= */

  const handlePayment = async (
    mealType: "Breakfast" | "Lunch" | "Dinner",
    price: number
  ) => {
    if (!mess) return;

    if (balance < price) {
      toast.error("Insufficient wallet balance");
      return;
    }

    setIsProcessing(true);

    const success = await makePayment(price, `${mealType} at ${mess.name}`);
    if (!success) {
      toast.error("Payment failed");
      setIsProcessing(false);
      return;
    }

    await createOrder({
      messId: mess.id,
      meals: [mealType],
      amount: price,
      paymentMethod: "Yumify Wallet",
    });

    toast.success("Order placed successfully");
    setIsProcessing(false);
    navigate("/orders");
  };

  /* ================= UI ================= */

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (!mess) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center py-20 gap-4">
          <h1 className="text-xl font-semibold">Mess Not Found</h1>
          <Button onClick={() => navigate("/home")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate("/home")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <Card>
          <CardContent className="p-6 space-y-2">
            <h1 className="text-2xl font-bold">{mess.name}</h1>
            <p className="text-muted-foreground">{mess.address}</p>
          </CardContent>
        </Card>

        {menus.length === 0 && (
          <p className="text-muted-foreground">
            No menu available for this mess.
          </p>
        )}

        {menus.map((menu) => (
          <Card key={menu.id}>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-semibold text-lg">
                {dayNames[menu.day]}
              </h3>

              <div className="flex justify-between">
                <span>
                  🍳 {menu.breakfast_name} – ₹{menu.breakfast_price}
                </span>
                <Button
                  size="sm"
                  disabled={isProcessing}
                  onClick={() =>
                    handlePayment("Breakfast", menu.breakfast_price)
                  }
                >
                  Order
                </Button>
              </div>

              <div className="flex justify-between">
                <span>
                  🍛 {menu.lunch_name} – ₹{menu.lunch_price}
                </span>
                <Button
                  size="sm"
                  disabled={isProcessing}
                  onClick={() =>
                    handlePayment("Lunch", menu.lunch_price)
                  }
                >
                  Order
                </Button>
              </div>

              <div className="flex justify-between">
                <span>
                  🍽️ {menu.dinner_name} – ₹{menu.dinner_price}
                </span>
                <Button
                  size="sm"
                  disabled={isProcessing}
                  onClick={() =>
                    handlePayment("Dinner", menu.dinner_price)
                  }
                >
                  Order
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
}
