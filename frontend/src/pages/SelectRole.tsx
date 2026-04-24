import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChefHat, Users, Check, MapPin, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import yumifyLogo from "@/assets/yumify-icon.png";

const SelectRole = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(false);

  const { setUserRole, user, isLoading } = useAuth();
  const navigate = useNavigate();

  /* ===================== BLOCK IF ROLE ALREADY SET ===================== */
  useEffect(() => {
    if (!isLoading && user?.role) {
      navigate(
        user.role === "mess_manager" ? "/dashboard" : "/home",
        { replace: true }
      );
    }
  }, [user, isLoading, navigate]);

  if (isLoading) return null;
  if (user?.role) return null;

  /* ===================== ROLE OPTIONS ===================== */

  const roles = [
    {
      id: "mess_manager" as UserRole,
      title: "Mess Manager",
      description: "Manage your mess, menus, orders and earnings",
      icon: ChefHat,
      features: [
        "Manage weekly menus",
        "Track orders & payments",
        "View analytics",
        "Engage community",
      ],
    },
    {
      id: "customer" as UserRole,
      title: "Customer",
      description: "Discover messes, view menus, and pre-pay meals",
      icon: Users,
      features: [
        "Find nearby messes",
        "View weekly menus",
        "Pay in advance",
        "AI meal suggestions",
      ],
    },
  ];

  /* ===================== CONTINUE ===================== */

  const handleContinue = async () => {
    if (!selectedRole) {
      toast.error("Please select a role to continue");
      return;
    }

    setLoading(true);

    // Ask location only for customers
    if (selectedRole === "customer") {
      try {
        await new Promise((resolve, reject) => {
          if (!navigator.geolocation) return resolve(null);
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            timeout: 5000,
          });
        });
      } catch {
        toast.info("Location access helps find nearby messes");
      }
    }

    try {
      await setUserRole(selectedRole);

      toast.success("Role selected successfully");

      navigate(
        selectedRole === "mess_manager" ? "/dashboard" : "/home",
        { replace: true }
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to set role. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ===================== UI ===================== */

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-3xl animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <img
            src={yumifyLogo}
            alt="Yumify"
            className="h-14 mx-auto mb-4"
          />
          <h1 className="text-2xl md:text-3xl font-bold">
            Choose Your Role
          </h1>
          <p className="text-muted-foreground mt-2">
            Select how you want to use Yumify
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {roles.map((role) => {
            const isSelected = selectedRole === role.id;

            return (
              <Card
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={cn(
                  "cursor-pointer transition-all duration-300",
                  isSelected
                    ? "ring-2 ring-primary shadow-elevated"
                    : "hover:ring-1 hover:ring-border"
                )}
              >
                <CardHeader>
                  <div className="flex justify-between">
                    <div
                      className={cn(
                        "p-3 rounded-xl",
                        isSelected
                          ? "gradient-primary"
                          : "bg-secondary"
                      )}
                    >
                      <role.icon
                        className={cn(
                          "h-6 w-6",
                          isSelected
                            ? "text-primary-foreground"
                            : "text-secondary-foreground"
                        )}
                      />
                    </div>

                    <div
                      className={cn(
                        "h-6 w-6 rounded-full border-2 flex items-center justify-center",
                        isSelected
                          ? "border-primary bg-primary"
                          : "border-border"
                      )}
                    >
                      {isSelected && (
                        <Check className="h-4 w-4 text-primary-foreground" />
                      )}
                    </div>
                  </div>

                  <CardTitle className="mt-4">
                    {role.title}
                  </CardTitle>
                  <CardDescription>
                    {role.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-2">
                    {role.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Location notice */}
        {selectedRole === "customer" && (
          <div className="mb-6 p-4 rounded-xl bg-secondary/50 border flex gap-3">
            <MapPin className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium">
                Location Access Required
              </p>
              <p className="text-sm text-muted-foreground">
                Used to show nearby messes only.
              </p>
            </div>
          </div>
        )}

        {/* Continue */}
        <Button
          onClick={handleContinue}
          disabled={!selectedRole || loading}
          className="w-full md:w-auto md:min-w-[220px] mx-auto gradient-primary text-primary-foreground"
          size="lg"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Setting up...
            </>
          ) : (
            "Continue"
          )}
        </Button>
      </div>
    </div>
  );
};

export default SelectRole;
