import { http } from "../../../lib/api/http";

export type AdminProfile = {
  _id: string;
  fullName: string;
  phone: string;
};

export type UpdateAdminProfilePayload = {
  fullName: string;
  phone: string;
  password?: string;
};

// 🔹 GET profile
export const getAdminMe = async (): Promise<AdminProfile> => {
  const { data } = await http.get<AdminProfile>("/admin/profile");
  return data;
};

// 🔹 UPDATE profile (faqat ruxsat etilgan fieldlar)
export const updateAdminMe = async (payload: UpdateAdminProfilePayload) => {
  const { data } = await http.post("/admin/profile/update", payload);
  return data;
};

export const changePassword = async (data: {
  oldPassword: string;
  newPassword: string;
}) => {
  const res = await http.post("/admin/change-password", data);
  return res.data;
};