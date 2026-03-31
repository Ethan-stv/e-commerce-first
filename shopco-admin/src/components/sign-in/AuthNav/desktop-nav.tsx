"use client";

import { useTranslations } from "next-intl";

interface DesktopNavProps {
  activeNav: string;
  navItems: { id: string; label: string }[];
  handleNavClick: (id: string) => void;
  isVisible: boolean;
}

export default function DesktopNav({
  activeNav,
  navItems,
  handleNavClick,
  isVisible
}: DesktopNavProps) {
  const t = useTranslations("login");

  return (
    <div 
      className={`hidden md:block mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-700/30 transform transition-all duration-800 ease-out delay-1600 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      
    </div>
  );
}