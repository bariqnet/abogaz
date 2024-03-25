import User from "@/models/User";
import { create } from "zustand";





interface AuthStore {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
  updateUser: (updatedUser: User) => void; 
}

const UseAuthStore = create<AuthStore>((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  setUser: (user) => set({ user }),
  updateUser: (updatedUser) => set(state => ({ user: updatedUser })),
}));

export default UseAuthStore;
