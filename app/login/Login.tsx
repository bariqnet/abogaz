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
        window.location.href = "/";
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
    <div className=" flex h-screen">
      <div className="flex flex-col sm:w-1/2 w-full">
      <form>
        <div className="flex flex-col justify-center h-screen w-full items-center text-black  space-y-5">

        <label className="form-control w-full max-w-xs">
          <div className="label mb-10">
          <img src="../../logo.png" width={250} alt="الشعار" />
          </div>
     
        </label>
        <label className="form-control w-full max-w-xs">
          <div className="label">
          <span className="label-text">رقم الهاتف</span>
          </div>
          <input
          value={credentials.phoneNumber}
          onChange={(e) =>
            setCredentials({
            ...credentials,
            phoneNumber: e.target.value,
            })
          }
          type="text"
          className="input input-bordered w-full max-w-xs"
          dir="rtl"
          />
        </label>
        <label className="form-control w-full max-w-xs">
          <div className="label">
          <span className="label-text">رمز التحقق</span>
          </div>
          <input
          value={credentials.otp}
          onChange={(e) =>
            setCredentials({
            ...credentials,
            otp: e.target.value,
            })
          }
          type="text"
          className="input input-bordered w-full max-w-xs"
          dir="rtl"
          disabled={!otpSent}
          />
          <div className="label">
          <span className="label-text-alt"> </span>
          <a href="/eawe" className="label-text-alt text-primary">
            هل نسيت كلمة المرور؟
          </a>
          </div>
        </label>
        <label className="form-control w-full max-w-xs">
          <button
          className="btn btn-ghost text-white w-full max-w-xs bg-primary hover:bg-blue-950"
          onClick={requestOtp}
          disabled={loading}
          >
          إرسال رمز التحقق
          </button>
        </label>
        <label className="form-control w-full max-w-xs">
          <button
          className="btn btn-ghost text-white w-full max-w-xs bg-primary hover:bg-blue-950"
          onClick={login}
          disabled={loading || !otpSent}
          >
          تسجيل الدخول
          </button>
        </label>
        <label className="form-control w-full max-w-xs">
          <div className="label">
          <span className="label-text-alt"> </span>
          </div>
        </label>
        </div>
      </form>
      </div>

      <div
      className="hidden w-1/2 sm:flex justify-end p-5"
      style={{
        backgroundImage: "url('login1.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
      ></div>
    </div>
  );
};

export default Login;
