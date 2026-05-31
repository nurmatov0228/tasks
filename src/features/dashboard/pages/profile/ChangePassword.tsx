import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useState } from "react";
import { changePassword } from "../../../admin/api/admin.api";

type ChangePasswordForm = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export default function ChangePassword() {
  const [serverError, setServerError] = useState<string | null>(null);

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const EyeIcon = ({ open }: { open: boolean }) => {
    if (open) {
      // eye-off
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="opacity-70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 3L21 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M10.58 10.58A3 3 0 0012 15a3 3 0 002.42-4.42"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M9.88 5.08A10.94 10.94 0 0112 5c7 0 10 7 10 7a18.3 18.3 0 01-3.17 4.16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M6.11 6.11C3.37 8.02 2 12 2 12s3 7 10 7c1.55 0 2.96-.36 4.22-.92"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    // eye
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="opacity-70"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  };

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordForm>();

  const newPassword = watch("newPassword") || "";
  const confirmPassword = watch("confirmPassword") || "";

  const passwordsMatch =
    !!newPassword && !!confirmPassword && newPassword === confirmPassword;

  const mutation = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success("Password changed successfully 🔐");
      reset();
      setServerError(null);
    },
    onError: (err: any) => {
      setServerError(
        err?.response?.data?.message || "Incorrect current password"
      );
    },
  });

  const onSubmit = (values: ChangePasswordForm) => {
    setServerError(null);
    mutation.mutate({
      oldPassword: values.currentPassword,
      newPassword: values.newPassword,
    });
  };

  const inputClass = (opts?: { error?: boolean; success?: boolean }) => {
    const { error, success } = opts || {};

    let cls =
      "w-full rounded-2xl px-5 py-3.5 pr-12 outline-none transition " +
      "bg-slate-50 text-slate-900 placeholder-slate-400 " +
      "border border-slate-200 " +
      "focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/40 " +
      "dark:bg-white/5 dark:text-white dark:placeholder-slate-500 " +
      "dark:border-white/10 dark:focus:ring-blue-500/35 dark:focus:border-blue-500/40";

    if (error) {
      cls =
        "w-full rounded-2xl px-5 py-3.5 pr-12 outline-none transition " +
        "bg-slate-50 text-slate-900 placeholder-slate-400 " +
        "border border-red-300 focus:ring-2 focus:ring-red-500/30 focus:border-red-500/40 " +
        "dark:bg-white/5 dark:text-white dark:placeholder-slate-500 " +
        "dark:border-red-500/40 dark:focus:ring-red-500/35 dark:focus:border-red-500/50";
    }

    if (success) {
      cls =
        "w-full rounded-2xl px-5 py-3.5 pr-12 outline-none transition " +
        "bg-slate-50 text-slate-900 placeholder-slate-400 " +
        "border border-green-300 focus:ring-2 focus:ring-green-500/25 focus:border-green-500/40 " +
        "dark:bg-white/5 dark:text-white dark:placeholder-slate-500 " +
        "dark:border-green-500/35 dark:focus:ring-green-500/30 dark:focus:border-green-500/45";
    }

    return cls;
  };

  const EyeButton = ({
    shown,
    onClick,
  }: {
    shown: boolean;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2
               text-slate-400 hover:text-slate-600
               dark:hover:text-slate-300 transition"
    >
      <EyeIcon open={shown} />
    </button>
  );

  return (
    <div className="min-h-[calc(100vh-56px)]">
      <div className="max-w-4xl px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Change Password
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mt-2">
            Use a strong password to keep your account secure.
          </p>
        </div>

        {/* Card */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 dark:border-white/10 bg-white dark:bg-[#111c2f] shadow-[0_18px_60px_rgba(15,23,42,0.08)] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative p-8 md:p-10 space-y-6"
          >
            {/* CURRENT PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Current password
              </label>
              <div className="relative">
                <input
                  type={showCurrent ? "text" : "password"}
                  {...register("currentPassword", {
                    required: "Current password is required",
                  })}
                  className={inputClass({
                    error: !!errors.currentPassword || !!serverError,
                  })}
                  placeholder="Enter current password"
                />
                <EyeButton
                  shown={showCurrent}
                  onClick={() => setShowCurrent((v) => !v)}
                />
              </div>
              {!errors.currentPassword && serverError && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                  {serverError}
                </p>
              )}
            </div>

            {/* NEW PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                New password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  {...register("newPassword", {
                    required: "New password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  className={inputClass({ error: !!errors.newPassword })}
                  placeholder="Enter new password"
                />
                <EyeButton
                  shown={showNew}
                  onClick={() => setShowNew((v) => !v)}
                />
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Confirm new password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  {...register("confirmPassword", {
                    required: "Please confirm the password",
                    validate: (v) =>
                      v === newPassword || "Passwords do not match",
                  })}
                  className={inputClass({
                    error:
                      !!errors.confirmPassword ||
                      (!!confirmPassword && !passwordsMatch),
                    success: !!confirmPassword && passwordsMatch,
                  })}
                  placeholder="Re-enter new password"
                />
                <EyeButton
                  shown={showConfirm}
                  onClick={() => setShowConfirm((v) => !v)}
                />
              </div>
              {!!confirmPassword && (
                <p
                  className={`mt-2 text-sm ${
                    passwordsMatch
                      ? "text-green-700 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {passwordsMatch
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting || mutation.isPending || !passwordsMatch}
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
              {mutation.isPending ? "Changing..." : "Change Password"}
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tip: Use at least 8 characters with numbers and symbols.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}