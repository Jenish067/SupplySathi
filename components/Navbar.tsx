import React from "react";
import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="border-b bg-card">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <span className="text-xl font-bold text-foreground">
              SupplySathi
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="/products"
              className="text-sm text-foreground/70 hover:text-foreground"
            >
              Browse Products
            </a>
            <a
              href="/categories"
              className="text-sm text-foreground/70 hover:text-foreground"
            >
              Categories
            </a>
            <a
              href="/sellers"
              className="text-sm text-foreground/70 hover:text-foreground"
            >
              Sellers
            </a>
            <a
              href="/help"
              className="text-sm text-foreground/70 hover:text-foreground"
            >
              Help
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-foreground/70 hover:text-foreground">
              <Search className="h-5 w-5" />
            </button>
            <button className="relative text-foreground/70 hover:text-foreground">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                0
              </span>
            </button>
            <Button variant="outline" size="sm">
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
