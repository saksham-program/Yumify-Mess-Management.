import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  MapPin,
  Star,
  Search,
  Navigation,
  Clock,
  IndianRupee,
  Leaf,
  Drumstick,
  LocateFixed,
  MapPinOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useLocation } from "@/hooks/useLocation";

/* ================= TYPES ================= */

type SortOption = "rating" | "name" | "price";

interface Mess {
  id: string;
  name: string;
  city: string;
  address: string;
  rating: number;
  opening_time: string;
  closing_time: string;
  breakfast_price: number;
  lunch_price: number;
  dinner_price: number;
  is_veg: boolean;
  is_non_veg: boolean;
  image_url?: string | null;
}

/* ================= COMPONENT ================= */

const CustomerHome = () => {
  const navigate = useNavigate();
  const { location, permissionDenied, requestLocation } = useLocation();

  const [messes, setMesses] = useState<Mess[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("rating");

  /* ================= FETCH MESSES ================= */

  useEffect(() => {
    const fetchMesses = async () => {
      const { data } = await supabase
        .from("messes")
        .select("*")
        .eq("is_active", true);

      setMesses(data || []);
      setIsLoading(false);
    };

    fetchMesses();
  }, []);

  /* ================= HELPERS ================= */

  const isMessOpen = (mess: Mess) => {
    const now = new Date();
    const [oh, om] = mess.opening_time.split(":").map(Number);
    const [ch, cm] = mess.closing_time.split(":").map(Number);

    const open = new Date();
    open.setHours(oh, om, 0);
    const close = new Date();
    close.setHours(ch, cm, 0);

    return now >= open && now <= close;
  };

  const formatTime = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    const hour = h % 12 || 12;
    return `${hour}:${m.toString().padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
  };

  /* ================= FILTER & SORT ================= */

  const filteredMesses = messes
    .filter(
      (m) =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.address.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return a.lunch_price - b.lunch_price;
    });

  /* ================= UI ================= */

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Header */}
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold">Discover Messes</h1>

          <p className="text-muted-foreground flex items-center gap-2">
            {location ? (
              <>
                <LocateFixed className="h-4 w-4 text-success" />
                Location enabled
              </>
            ) : permissionDenied ? (
              <>
                <MapPinOff className="h-4 w-4 text-destructive" />
                Location disabled
              </>
            ) : (
              <>
                <MapPin className="h-4 w-4" />
                Showing available messes
              </>
            )}
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-lg">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search mess by name, city or address"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-[260px] rounded-xl" />
            ))}
          </div>
        )}

        {/* Mess Cards */}
        {!isLoading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMesses.map((mess) => {
              const open = isMessOpen(mess);

              return (
                <Card
                  key={mess.id}
                  className="group overflow-hidden cursor-pointer hover:shadow-elevated transition"
                  onClick={() => navigate(`/mess/${mess.id}`)}
                >
                  {/* Image */}
                  <div className="relative h-[180px] bg-muted">
                    <img
                      src={mess.image_url || "/placeholder-food.jpg"}
                      alt={mess.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-opacity duration-500 opacity-0"
                      onLoad={(e) =>
                        e.currentTarget.classList.replace("opacity-0", "opacity-100")
                      }
                    />

                    <Badge
                      className={cn(
                        "absolute top-3 right-3",
                        open ? "bg-success" : "bg-secondary"
                      )}
                    >
                      {open ? "Open" : "Closed"}
                    </Badge>

                    {mess.is_veg && (
                      <Badge className="absolute top-3 left-3 bg-success gap-1">
                        <Leaf className="h-3 w-3" /> Veg
                      </Badge>
                    )}

                    <div className="absolute bottom-3 right-3 bg-card px-2 py-1 rounded-md flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-semibold">
                        {mess.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <CardContent className="p-4 space-y-3">
                    <div>
                      <h3 className="text-lg font-semibold group-hover:text-primary">
                        {mess.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{mess.city}</p>
                    </div>

                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Navigation className="h-4 w-4" />
                        {mess.address.split(",")[0]}
                      </span>

                      <span className="flex items-center gap-1">
                        <IndianRupee className="h-4 w-4" />
                        ₹{mess.breakfast_price} – ₹{mess.dinner_price}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {formatTime(mess.opening_time)} –{" "}
                        {formatTime(mess.closing_time)}
                      </span>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                         variant="outline"
                         size="sm"
                         className="flex-1"
                         onClick={(e) => {
                           e.stopPropagation();
                           navigate(`/mess/${mess.id}`);
                         }}
                       >
                         View Menu
                       </Button>


                      <Button
                        size="sm"
                        className="flex-1 gradient-primary text-primary-foreground"
                        onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/mess/${mess.id}`);
                        }}
                         >
                          Book Now
                      </Button>

                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {!isLoading && filteredMesses.length === 0 && (
          <p className="text-center text-muted-foreground py-12">
            No messes found.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CustomerHome;
