export interface DecodedToken {
  id: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
  iss: string;
  aud: string;
}

export const decodeJWT = (token: string): DecodedToken | null => {
  try {
    const cleanToken = token.replace("Bearer ", "");

    const payload = cleanToken.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    );
    const decoded = JSON.parse(atob(padded));

    return decoded;
  } catch (error) {
    console.error("Error decoding JWT:", error);
    return null;
  }
};

export const getUserIdFromToken = (token: string): number | null => {
  const decoded = decodeJWT(token);
  if (decoded && decoded.id) {
    return parseInt(decoded.id, 10);
  }
  return null;
};
