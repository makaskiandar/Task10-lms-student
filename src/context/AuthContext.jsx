import { createContext, useContext, useEffect, useState } from "react";
import { getStudent, logout } from "../lib/auth";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const refresh = () =>
    getStudent().then(setStudent).catch(() => setStudent(null)).finally(() => setLoading(false));
  const signOut = async () => { await logout(); setStudent(null); };
  useEffect(() => { refresh(); }, []);
  return <Ctx.Provider value={{ student, loading, refresh, signOut }}>{children}</Ctx.Provider>;
}