import { http } from "./http";

/* =======================
   Domain types
======================= */
export type User = {
    _id: string;
    fullName: string;
    phone: string;
    memberType: "Client" | "Admin";
    memberStatus: "Active" | "Blocked";
    telegramId: number;
    telegramUsername: string;
    language: "uz" | "ru" | "en";
};

/* =======================
   API types
======================= */

type UsersResponse = {
  data: User[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

/* =======================
   API functions
======================= */

export const getUsers = async (
  page = 1,
  limit = 10
): Promise<{
  users: User[];
  total: number;
}> => {
  const { data } = await http.get<UsersResponse>(
    `/admin/users?page=${page}&limit=${limit}`
  );

  return {
    users: data.data,
    total: data.meta.total,
  };
};

export const updateUser = async (payload: {
    _id: string;
    memberStatus?: "Active" | "Blocked";
    language?: "uz" | "ru" | "en";
}) => {
    const { data } = await http.post("/admin/user/update", payload);
    return data;
};


/* =======================
   Export users
======================= */

export type ExportFormat = "xlsx" | "csv";

const getFilenameFromDisposition = (disposition?: string) => {
  if (!disposition) return null;

  // attachment; filename="users_2026-01-16.xlsx"
  // attachment; filename*=UTF-8''users_2026-01-16.xlsx
  const match =
    disposition.match(/filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i);

  return match?.[1] ? decodeURIComponent(match[1]) : null;
};

const buildDefaultFilename = (format: ExportFormat) => {
  const date = new Date().toISOString().slice(0, 10);
  return `users_${date}.${format}`;
};

export const exportUsers = async (format: ExportFormat) => {
  const res = await http.get(`/admin/users/export?format=${format}`, {
    responseType: "blob",
    // withCredentials: true, // agar cookie auth ishlatsangiz http ichida bo'lishi ham mumkin
  });

  const disposition =
    (res.headers?.["content-disposition"] as string | undefined) ?? undefined;

  const filename =
    getFilenameFromDisposition(disposition) ?? buildDefaultFilename(format);

  return {
    blob: res.data as Blob,
    filename,
  };
};
