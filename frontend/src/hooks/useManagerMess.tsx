import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

/* ===================== TYPES ===================== */

export interface ManagerMess {
  id: string;
  name: string;
  description?: string | null;
  address: string;
  city: string;
  rating: number;
  isVeg: boolean;
  isNonVeg: boolean;
  breakfastPrice: number;
  lunchPrice: number;
  dinnerPrice: number;
  openingTime: string;
  closingTime: string;
  imageUrl?: string | null;
  isActive: boolean;
}

export interface MessMenu {
  id: string;
  dayOfWeek: number;
  breakfast?: string | null;
  lunch?: string | null;
  dinner?: string | null;
}

/* ===================== HOOK ===================== */

export const useManagerMess = () => {
  const { user } = useAuth();

  const [mess, setMess] = useState<ManagerMess | null>(null);
  const [menus, setMenus] = useState<MessMenu[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ===================== FETCH MESS ===================== */

  const fetchMess = async () => {
    if (!user || user.role !== "mess_manager") {
      setIsLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("messes")
        .select("*")
        .eq("manager_id", user.id)
        .single();

      if (error) throw error;

      setMess({
        id: data.id,
        name: data.name,
        description: data.description,
        address: data.address,
        city: data.city,
        rating: data.rating,
        isVeg: data.is_veg,
        isNonVeg: data.is_non_veg,
        breakfastPrice: data.breakfast_price,
        lunchPrice: data.lunch_price,
        dinnerPrice: data.dinner_price,
        openingTime: data.opening_time,
        closingTime: data.closing_time,
        imageUrl: data.image_url,
        isActive: true,
      });
    } catch (err) {
      console.error(err);
      setError("Failed to load mess");
    } finally {
      setIsLoading(false);
    }
  };

  /* ===================== FETCH MENUS ===================== */

  const fetchMenus = async () => {
    if (!mess) return;

    try {
      const { data, error } = await supabase
        .from("menus")
        .select("*")
        .eq("mess_id", mess.id)
        .order("day_of_week");

      if (error) throw error;

      setMenus(
        data.map((menu) => ({
          id: menu.id,
          dayOfWeek: menu.day_of_week,
          breakfast: menu.breakfast,
          lunch: menu.lunch,
          dinner: menu.dinner,
        }))
      );
    } catch (err) {
      console.error(err);
    }
  };

  /* ===================== UPDATE MENU ===================== */

  const updateMenu = async (
    dayOfWeek: number,
    menuData: { breakfast?: string; lunch?: string; dinner?: string }
  ): Promise<boolean> => {
    if (!mess) return false;

    setIsSaving(true);

    try {
      const { error } = await supabase
        .from("menus")
        .update(menuData)
        .eq("mess_id", mess.id)
        .eq("day_of_week", dayOfWeek);

      if (error) throw error;

      await fetchMenus();
      return true;
    } catch (err) {
      console.error(err);
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  /* ===================== EFFECTS ===================== */

  useEffect(() => {
    fetchMess();
  }, [user?.id]);

  useEffect(() => {
    if (mess) {
      fetchMenus();
    }
  }, [mess?.id]);

  /* ===================== RETURN ===================== */

  return {
    mess,
    menus,
    isLoading,
    isSaving,
    error,
    updateMenu,
    refreshData: () => {
      fetchMess();
      if (mess) fetchMenus();
    },
  };
};
