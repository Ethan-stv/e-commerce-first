"use client";

import { ChevronDown, Menu, User, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useProductsStore } from "../../../../../store/products";
import { useAuthStore } from "../../../../../store/auth";
import SignOutButton from "@/components/ui/sign-out-button";
import { useRouter, usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import "/node_modules/flag-icons/css/flag-icons.min.css";

const locales = [
  { code: "en", label: "EN", flagCode: "us" },
  { code: "ru", label: "RU", flagCode: "ru" },
  { code: "ja", label: "JP", flagCode: "jp" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState("");

  const currentLocaleCode = pathname.split("/")[1] || "en";
  const currentLocale =
    locales.find((l) => l.code === currentLocaleCode) || locales[0];

  const { products, fetchProducts, searchProducts } = useProductsStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const switchLocale = (localeCode: string) => {
    const newPath = pathname.replace(/^\/(en|ru|ja)/, `/${localeCode}`);
    router.push(newPath);
    setDropdownOpen(false);
  };

  const t = useTranslations("navbar");

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-white/95 border-b border-gray-200 px-4 py-4 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/">
            <h1 className="text-2xl font-sans font-bold text-black">ADMIN</h1>
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-8 font-satoshi">
          <Link
            href="/products"
            className="block text-black hover:text-gray-600 transition-colors"
          >
            Products
          </Link>
          <Link
            href="/roles"
            className="block text-black hover:text-gray-600 transition-colors"
          >
            Roles
          </Link>
          <Link
            href="/orders"
            className="block text-black hover:text-gray-600 transition-colors"
          >
            Orders
          </Link>
          <Link
            href="/rules"
            className="block text-black hover:text-gray-600 transition-colors"
          >
            Rules
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated ? (
            <SignOutButton />
          ) : (
            <button
              onClick={() => router.push("/auth/sign-in")}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label={t("sign_in")}
            >
              <User className="w-6 h-6 text-gray-700" />
            </button>
          )}
        </div>

        <button
          className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <X className="w-6 h-6 text-gray-700" />
          ) : (
            <Menu className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 space-y-4 px-2">
          <Link
            href="/products"
            className="block text-black hover:text-gray-600 transition-colors"
          >
            Products
          </Link>
          <Link
            href="/roles"
            className="block text-black hover:text-gray-600 transition-colors"
          >
            Roles
          </Link>
          <Link
            href="/orders"
            className="block text-black hover:text-gray-600 transition-colors"
          >
            Orders
          </Link>
          <Link
            href="/rules"
            className="block text-black hover:text-gray-600 transition-colors"
          >
            Rules
          </Link>

          <div className="flex items-center space-x-4 pt-2 border-t border-gray-200">
            {!isAuthenticated && (
              <button
                onClick={() => router.push("/auth/sign-in")}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label={t("sign_in")}
              >
                <User className="w-6 h-6 text-gray-700" />
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
