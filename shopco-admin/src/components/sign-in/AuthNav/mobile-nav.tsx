import { AuthNavProps } from "@/types/sign-in-props";

export default function MobileNav({
  activeNav,
  navItems,
  handleNavClick,
  isVisible
}: AuthNavProps & { isVisible: boolean }) {
  return (
    <div className={`md:hidden flex justify-center space-x-2 py-4 border-b border-gray-700/30 transform transition-all duration-800 ease-out ${
      isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
    }`}>
      
    </div>
  );
}