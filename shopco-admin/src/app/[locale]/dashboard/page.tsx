"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "../../../../store/auth";
import { useRoleCheck } from "@/components/hooks/role/use-role-check";
import { useEffect } from "react";

export default function Dashboard() {
  const router = useRouter();
  const clearAuth = useAuthStore((state) => state.logout);
  const { isUser, isLoading } = useRoleCheck();
  const isAuthenticated = useAuthStore((state) => !!state.accessToken);

  useEffect(() => {
    if (isLoading) return;
    
    if (!isAuthenticated || !isUser()) {
      router.replace("/auth/sign-in");
    }
  }, [isAuthenticated, isUser, isLoading, router]);

  const handleLogout = () => {
    clearAuth();
    router.replace("/auth/sign-in");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated || !isUser()) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">User Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2"
        >
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" 
            />
          </svg>
          Выйти
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Мои данные</h2>
          <p>Здесь ваша информация</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Настройки</h2>
          <p>Настройки профиля</p>
        </div>
      </div>
    </div>
  );
}