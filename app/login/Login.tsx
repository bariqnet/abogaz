"use client";
import {
  signOut,
  signIn,
  confirmSignIn,
  signInWithRedirect,
} from "aws-amplify/auth";
import React, { useState } from "react";
import { FaFacebook, FaApple } from "react-icons/fa";
import Swal from "sweetalert2";
var CdnPath = "https://d21qfi4r7vk66.cloudfront.net/public/";

import { Amplify } from "aws-amplify";
import config from '../aws-exports';

Amplify.configure(config,{ ssr: true });

// Amplify.configure(config,{ ssr: true });


const Login = () => {
  const [user, setUser] = useState({
    username: "",
    password: "",
    confirmCode: "",
  });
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
          <span className="label-text">البريد الإلكتروني</span>
          </div>
          <input
          value={user.username}
          onChange={(e) =>
            setUser({
            ...user,
            username: e.target.value,
            })
          }
          type="text"
          className="input input-bordered w-full max-w-xs"
          dir="rtl"
          />
        </label>
        <label className="form-control w-full max-w-xs">
          <div className="label">
          <span className="label-text">كلمة المرور</span>
          </div>
          <input
          value={user.password}
          onChange={(e) =>
            setUser({
            ...user,
            password: e.target.value,
            })
          }
          type="password"
          className="input input-bordered w-full max-w-xs"
          dir="rtl"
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
          onClick={async (e) => {
            e.preventDefault();
            var username = user.username;
            var password = user.password;
            try {
            await signOut();
            const { isSignedIn, nextStep } = await signIn({
              username,
              password,
            });

            if (true) {
              switch (nextStep.signInStep) {
              case "DONE":
                Swal.fire({
                title: "تهانينا",
                text: "تم تسجيل الدخول بنجاح",
                icon: "success",
                }).then(() => {
                window.location.href = "/";
                });
                break;
              case "CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED":
                await confirmSignIn({
                challengeResponse: "samaAdmin?",
                });
                break;
              default:
                break;
              }
            }
            } catch (error: any) {
            Swal.fire({
              title: "خطأ..",
              text: "" + error,
              icon: "error",
            });
            }
          }}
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
