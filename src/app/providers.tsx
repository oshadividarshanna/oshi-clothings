'use client';

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ThemeProvider } from "next-themes";
import React from "react";
import { FirebaseClientProvider } from "@/firebase";

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      disableTransitionOnChange
    >
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <FirebaseClientProvider>
            <CartProvider>
              <WishlistProvider>
                {children}
                <Toaster />
                <Sonner />
              </WishlistProvider>
            </CartProvider>
          </FirebaseClientProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
