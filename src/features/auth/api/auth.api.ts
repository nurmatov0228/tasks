import { http } from "../../../lib/api/http";

export type LoginPayload = {
  phone: string;
  password: string;
};

export type LoginResponse = {
  accessToken?: string;
  token?: string;
};

export type ChangePasswordDto = {
  oldPassword: string;
  newPassword: string;
};

export const changePassword = async (data: {
  currentPassword: string;
  newPassword: string;
}) => {
  const res = await http.post("/auth/change-password", data);
  return res.data;
};



export const loginApi = async (payload: LoginPayload): Promise<LoginResponse> => {
  // ✅ Postman'dagi endpointni yozing:
  // masalan /admin/login yoki /admin/auth/login
  const { data } = await http.post<LoginResponse>("/admin/login", payload);
  return data;
};
