import { account } from "@/lib/appwrite";
import { createContext, useState } from "react";
import { ID } from "react-native-appwrite";

export const UserContext = createContext({
  user: null as User | null,
  login: async (email: string, password: string) => {},
  register: async (email: string, password: string, username: string) => {},
  logout: async () => {},
});

type User = {
  // username: string;
  email: string;
};

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // const [userProfile, setUserProfile] = useState<any>(null);
  async function login(email: string, password: string) {
    try {
      await account.createEmailPasswordSession(email, password);
      const response = await account.get();

      setUser(response);
    } catch (error) {
      console.log("Login error:", error);
    }
  }

  async function register(email: string, password: string, username: string) {
    try {
      await account.create(ID.unique(), email, password, username);
      await login(email, password);
    } catch (error) {
      console.log("Registration error:", error);
    }
  }
  async function logout() {
    await account.deleteSession("current");
    setUser(null);
  }
  return (
    <UserContext.Provider value={{ user, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
}
