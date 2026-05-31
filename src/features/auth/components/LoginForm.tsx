import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { loginApi } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const schema = z.object({
  phone: z.string().min(7, "Phone is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;

export default function LoginForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { phone: "+998", password: "" },
  });

  const onSubmit = async (values: FormData) => {
    try {
      const res = await loginApi(values);
      const token = res.accessToken || res.token;

      if (token) {
        login(token);
      }

      navigate("/admin/dashboard", { replace: true });
    } catch {
      setError("password", {
        message: t("LoginForm.Invalid phone number or password"),
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#0E1628] to-[#0B1120]">
      <div className="relative w-full max-w-md px-10 py-12 rounded-3xl bg-white/5 backdrop-blur-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]">
        {/* Glow */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent blur-2xl" />

        <form onSubmit={handleSubmit(onSubmit)} className="relative space-y-6">
          {/* Header */}
          <div className="text-center mb-2">
            <h1 className="text-3xl font-bold text-white">{t("LoginForm.Admin Login")}</h1>
            <p className="text-gray-400 mt-2 text-sm">
              {t("LoginForm.Sign in to your admin panel")}
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              {t("LoginForm.Phone number")}
            </label>
            <input
              {...register("phone")}
              placeholder="+998 90 123 45 67"
              className="
                w-full rounded-2xl bg-black/30
                text-white placeholder-gray-500
                px-5 py-4
                outline-none
                focus:ring-2 focus:ring-blue-500/40
                transition
              "
            />
            {errors.phone && (
              <p className="text-sm text-red-400 mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              {t("LoginForm.Password")}
            </label>
            <input
              {...register("password")}
              type="password"
              placeholder="••••••••"
              className="
                w-full rounded-2xl bg-black/30
                text-white placeholder-gray-500
                px-5 py-4
                outline-none
                focus:ring-2 focus:ring-blue-500/40
                transition
              "
            />
            {errors.password && (
              <p className="text-sm text-red-400 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Button */}
          <button
            disabled={isSubmitting}
            className="
              w-full mt-2
              rounded-2xl py-4
              font-medium text-white
              bg-gradient-to-r from-blue-600 to-blue-500
              hover:from-blue-500 hover:to-blue-400
              shadow-lg shadow-blue-500/30
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all
            "
          >
            {isSubmitting ? t("LoginForm.Signing in...") : t("LoginForm.Login")}
          </button>
        </form>
      </div>
    </div>
  );
}
