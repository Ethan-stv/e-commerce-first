import { useAuthStore } from "../../../../store/auth";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";

interface DecodedToken {
  id: string;
  email: string;
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string;
  iat: number;
  exp: number;
  iss: string;
  aud: string;
}

export const useRoleCheck = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  const [role, setRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (accessToken) {
      try {
        const decoded = jwtDecode<DecodedToken>(accessToken);
        setRole(
          decoded[
            "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
          ]
        );
      } catch (error) {
        console.error("Error decoding token:", error);
        setRole(null);
      }
    } else {
      setRole(null);
    }
    setIsLoading(false);
  }, [accessToken]);

  const isAdmin = (): boolean => {
    return role === "2";
  };

  const isUser = (): boolean => {
    return role === "1";
  };

  return {
    role,
    isAdmin,
    isUser,
    isLoading,
    hasRole: (requiredRole: string) => role === requiredRole,
  };
};
