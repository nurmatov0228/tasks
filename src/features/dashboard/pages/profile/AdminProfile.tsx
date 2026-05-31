import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { getAdminMe, updateAdminMe } from "../../../admin/api/admin.api";
import Loader from "../../../../components/common/Loader";

type FormValues = {
  fullName: string;
  phone: string;
};

export default function AdminProfile() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-me"],
    queryFn: getAdminMe,
    retry: false,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { fullName: "", phone: "" },
  });

  useEffect(() => {
    if (data) {
      reset({
        fullName: data.fullName ?? "",
        phone: data.phone ?? "",
      });
    }
  }, [data, reset]);

  const mutation = useMutation({
    mutationFn: updateAdminMe,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin-me"] });
      toast.success(t("AdminProfile.Success") || "Profile updated successfully ✨");
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        (t("AdminProfile.Error") || "Failed to update profile. Try again.");
      toast.error(msg);
    },
  });

  const onSubmit = (values: FormValues) => {
    mutation.mutate(values);
  };

  // ✅ Use your loader (not skeleton)
  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-56px)] p-8">
        <div className="h-[520px] flex items-center justify-center">
          <Loader label={t("AdminProfile.Loading") || "Loading profile..."} />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-[calc(100vh-56px)] p-8">
        <div className="rounded-3xl border border-red-200/70 bg-red-50 p-6 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {t("AdminProfile.LoadFail") || "Failed to load profile"}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-56px)]">
      <div className="max-w-4xl px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {t("AdminProfile.Title") || "Edit Profile"}
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mt-2">
            {t("AdminProfile.Subtitle") || "Update your personal information"}
          </p>
        </div>

        {/* Card */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 dark:border-white/10 bg-white dark:bg-[#111c2f] shadow-[0_18px_60px_rgba(15,23,42,0.08)] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          {/* Soft glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative p-8 md:p-10 space-y-6"
          >
            {/* Full name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t("AdminProfile.FullName") || "Full name"}
              </label>
              <input
                {...register("fullName", { required: true })}
                placeholder={t("AdminProfile.FullNamePlaceholder") || "Your full name"}
                className="
                  w-full rounded-2xl px-5 py-3.5
                  bg-slate-50 text-slate-900 placeholder-slate-400
                  border border-slate-200
                  outline-none
                  focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/40
                  transition
                  dark:bg-white/5 dark:text-white dark:placeholder-slate-500
                  dark:border-white/10 dark:focus:ring-blue-500/35 dark:focus:border-blue-500/40
                "
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                {t("AdminProfile.Phone") || "Phone number"}
              </label>
              <input
                {...register("phone", { required: true })}
                placeholder={t("AdminProfile.PhonePlaceholder") || "+998 90 123 45 67"}
                className="
                  w-full rounded-2xl px-5 py-3.5
                  bg-slate-50 text-slate-900 placeholder-slate-400
                  border border-slate-200
                  outline-none
                  focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/40
                  transition
                  dark:bg-white/5 dark:text-white dark:placeholder-slate-500
                  dark:border-white/10 dark:focus:ring-blue-500/35 dark:focus:border-blue-500/40
                "
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting || mutation.isPending}
                className="
                  inline-flex items-center justify-center
                  rounded-2xl px-7 py-3.5
                  font-medium text-white
                  bg-blue-600 hover:bg-blue-500
                  shadow-lg shadow-blue-600/20
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition
                "
              >
                {mutation.isPending
                  ? t("AdminProfile.Saving") || "Saving..."
                  : t("AdminProfile.Update") || "Update Profile"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
