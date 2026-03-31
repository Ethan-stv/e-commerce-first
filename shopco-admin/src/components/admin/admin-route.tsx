// "use client";
// 
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useAuthStore } from "../../../store/auth";
// import { useRoleCheck } from "../hooks/role/use-role-check";
// 
// interface AdminRouteProps {
//   children: React.ReactNode;
// }
// 
// export default function AdminRoute({ children }: AdminRouteProps) {
//   const router = useRouter();
//   const isAuthenticated = useAuthStore((state) => !!state.accessToken);
//   const { isAdmin, isLoading } = useRoleCheck();
//   const [showAccessDenied, setShowAccessDenied] = useState(false);
// 
//   useEffect(() => {
//     if (isLoading) return;
// 
//     if (!isAuthenticated) {
//       router.replace("/auth/sign-in");
//     } else if (!isAdmin()) {
//       setShowAccessDenied(true);
//       const timer = setTimeout(() => {
//         router.replace("/auth/sign-in");
//       }, 3000);
//       
//       return () => clearTimeout(timer);
//     }
//   }, [isAuthenticated, isAdmin, isLoading, router]);
// 
//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-900">
//         <div className="text-white">Loading...</div>
//       </div>
//     );
//   }
// 
//   if (showAccessDenied) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-900">
//         <div className="text-center">
//           <div className="text-red-500 text-2xl font-bold mb-4">
//             Доступ запрещен!
//           </div>
//           <div className="text-white text-lg">
//             У вас нет прав для доступа к админ-панели
//           </div>
//           <div className="text-gray-400 mt-2">
//             Возвращаем на страницу авторизации...
//           </div>
//         </div>
//       </div>
//     );
//   }
// 
//   if (!isAuthenticated || !isAdmin()) {
//     return null;
//   }
// 
//   return <>{children}</>;
// }