import { http } from "./http";

export type MemberData = {
  _id: string;
  fullName: string;
  phone: string;
  memberType: string;
  memberStatus: string;
  telegramId: number;
  telegramUsername?: string;
  language: string;
  createdAt: string;
  updatedAt: string;
};

export async function getMemberByTelegramId(
  telegramId: number
): Promise<MemberData> {
  const { data } = await http.get<{ data: MemberData }>(
    `/admin/user/${telegramId}`
  );
  return data.data;
}
