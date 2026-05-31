import { create } from "zustand";
import { getUsers, updateUser, type User } from "../lib/api/users.api";

// ✅ UI status (what you show in select)
export type UIStatus = "Active" | "Block";

// ✅ API/DB status (what backend expects)
export type APIStatus = "Active" | "Blocked";

// ✅ mapper
const toApiStatus = (s: UIStatus): APIStatus => (s === "Block" ? "Blocked" : "Active");
const toUiStatus = (s: APIStatus): UIStatus => (s === "Blocked" ? "Block" : "Active");

type UsersState = {
  users: (Omit<User, "memberStatus"> & { memberStatus: UIStatus })[];
  loading: boolean;

  page: number;
  limit: number;
  total: number;

  fetchUsers: (page?: number) => Promise<void>;

  changeUserStatus: (userId: string, status: UIStatus) => Promise<void>;

  changeUserLanguage: (
    userId: string,
    language: "uz" | "ru" | "en"
  ) => Promise<void>;
};

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  loading: false,

  page: 1,
  limit: 10,
  total: 0,

  fetchUsers: async (page = get().page) => {
    try {
      set({ loading: true, page });
      const { users, total } = await getUsers(page, get().limit);

      // ✅ convert API status -> UI status
      const mapped = users.map((u) => ({
        ...u,
        memberStatus: toUiStatus(u.memberStatus as APIStatus),
      }));

      set({ users: mapped, total });
    } finally {
      set({ loading: false });
    }
  },

  changeUserStatus: async (userId, status) => {
    const prevUsers = get().users;

    // optimistic UI update
    set({
      users: prevUsers.map((u) =>
        u._id === userId ? { ...u, memberStatus: status } : u
      ),
    });

    try {
      // ✅ send API status
      await updateUser({ _id: userId, memberStatus: toApiStatus(status) });
    } catch (e) {
      set({ users: prevUsers });
      throw e;
    }
  },

  changeUserLanguage: async (userId, language) => {
    const prevUsers = get().users;

    set({
      users: prevUsers.map((u) => (u._id === userId ? { ...u, language } : u)),
    });

    try {
      await updateUser({ _id: userId, language });
    } catch (e) {
      set({ users: prevUsers });
      throw e;
    }
  },
}));
