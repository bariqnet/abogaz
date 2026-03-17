"use client";
import React, { useState } from "react";
import Swal from "sweetalert2";

import { apiFetch } from "@/app/lib/api";
import UseAuthStore from "@/app/store";


const Login = () => {
  const userStore = UseAuthStore();
  const [credentials, setCredentials] = useState({
    phoneNumber: "",
    otp: "",
  });
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const requestOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!credentials.phoneNumber.trim()) {
      Swal.fire({
        title: "تنبيه",
        text: "يرجى إدخال رقم الهاتف.",
        icon: "warning",
      });
      return;
    }
    setLoading(true);
    try {
      await apiFetch("/auth/request-otp", {
        method: "POST",
        body: { phoneNumber: credentials.phoneNumber.trim() },
      });
      setOtpSent(true);
      Swal.fire({
        title: "تم",
        text: "تم إرسال رمز التحقق.",
        icon: "success",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "حدث خطأ";
      Swal.fire({
        title: "خطأ",
        text: message,
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const login = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!credentials.phoneNumber.trim() || !credentials.otp.trim()) {
      Swal.fire({
        title: "تنبيه",
        text: "يرجى إدخال رقم الهاتف ورمز التحقق.",
        icon: "warning",
      });
      return;
    }
    setLoading(true);
    try {
      const response = await apiFetch<{
        token?: string;
        user?: any;
      }>("/auth/login", {
        method: "POST",
        body: {
          phoneNumber: credentials.phoneNumber.trim(),
          otp: credentials.otp.trim(),
        },
      });
      if (!response?.token) {
        throw new Error("لم يتم استلام رمز الدخول.");
      }
      window.localStorage.setItem("gas_admin_token", response.token);
      if (response.user) {
        userStore.setUser(response.user);
      }
      Swal.fire({
        title: "تهانينا",
        text: "تم تسجيل الدخول بنجاح",
        icon: "success",
      }).then(() => {
        window.location.href = "/panel";
      });
    } catch (error: any) {
      const message = error instanceof Error ? error.message : "حدث خطأ";
      Swal.fire({
        title: "خطأ..",
        text: message,
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4efe7] text-[#1b2a27]">
      <div className="pointer-events-none absolute inset-0">
        <div className="login-float absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.45),_transparent_70%)] blur-2xl" />
        <div className="login-float-slow absolute -bottom-28 -left-16 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,_rgba(248,174,115,0.6),_transparent_70%)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(15,118,110,0.10),transparent_45%),linear-gradient(0deg,rgba(255,255,255,0.82),rgba(255,255,255,0.6))]" />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(15,118,110,0.15)_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>
      <div className="relative mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-6 py-12">
        <form
          className="login-fade-in w-full max-w-md rounded-[32px] border border-white/80 bg-white/75 p-8 shadow-[0_30px_60px_-40px_rgba(15,118,110,0.55)] backdrop-blur-md"
          dir="rtl"
        >
          <div className="login-fade-up text-center" style={{ animationDelay: "0ms" }}>
            <img
              src="/logo.png"
              width={220}
              alt="الشعار"
              className="mx-auto drop-shadow-sm"
            />
            <p className="mt-6 text-[11px] font-semibold text-[#0f766e]">
              بوابة الإدارة
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-[#0f4c45]">
              تسجيل الدخول
            </h1>
            <p className="mt-2 text-sm text-[#4b5c57]">
              أدخل رقم هاتفك ثم رمز التحقق لإكمال الدخول.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            <label
              className="login-fade-up block space-y-2 text-sm font-medium text-[#153d38]"
              style={{ animationDelay: "80ms" }}
            >
              <span>رقم الهاتف</span>
              <input
                value={credentials.phoneNumber}
                onChange={(e) =>
                  setCredentials({
                    ...credentials,
                    phoneNumber: e.target.value,
                  })
                }
                type="text"
                className="w-full rounded-2xl border border-[#d7e4df] bg-white/90 px-4 py-3 text-base text-[#0f2c28] placeholder:text-[#8aa19a] focus:border-[#0f766e] focus:outline-none focus:ring-4 focus:ring-[#0f766e]/15"
                dir="rtl"
              />
            </label>

            <label
              className="login-fade-up block space-y-2 text-sm font-medium text-[#153d38]"
              style={{ animationDelay: "140ms" }}
            >
              <span>رمز التحقق</span>
              <input
                value={credentials.otp}
                onChange={(e) =>
                  setCredentials({
                    ...credentials,
                    otp: e.target.value,
                  })
                }
                type="text"
                className="w-full rounded-2xl border border-[#d7e4df] bg-white/90 px-4 py-3 text-base text-[#0f2c28] placeholder:text-[#8aa19a] focus:border-[#0f766e] focus:outline-none focus:ring-4 focus:ring-[#0f766e]/15 disabled:cursor-not-allowed disabled:opacity-60"
                dir="rtl"
                disabled={!otpSent}
              />
            </label>

            <div
              className="login-fade-up text-right text-xs"
              style={{ animationDelay: "180ms" }}
            >
              <a href="/eawe" className="font-medium text-[#0f766e] hover:text-[#0b5b53]">
                هل نسيت كلمة المرور؟
              </a>
            </div>
          </div>

          <div
            className="login-fade-up mt-8 space-y-3"
            style={{ animationDelay: "220ms" }}
          >
            <button
              className="w-full rounded-2xl bg-[#0f766e] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-16px_rgba(15,118,110,0.9)] transition hover:translate-y-[-1px] hover:bg-[#0b5b53] disabled:cursor-not-allowed disabled:opacity-60"
              onClick={requestOtp}
              disabled={loading}
            >
              إرسال رمز التحقق
            </button>
            <button
              className="w-full rounded-2xl bg-[#0f172a] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-16px_rgba(15,23,42,0.8)] transition hover:translate-y-[-1px] hover:bg-[#0b1020] disabled:cursor-not-allowed disabled:opacity-60"
              onClick={login}
              disabled={loading || !otpSent}
            >
              تسجيل الدخول
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
