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
              <div className="label mb-16">
              <img src="../logoFooter.png" width={200} ></img>
              </div>{" "}
              <div className="label">
                <span className="label-text font-bold text-4xl">Giriş yap</span>
              </div>{" "}
              <div className="label">
                <span className="label-text"> Tekrar hoş geldiniz! Lütfen bilgilerinizi giriniz.</span>
              </div>
            </label>
            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text">E-posta</span>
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
              />
            </label>
            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text">Şifre </span>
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
              />
              <div className="label">
                <span className="label-text-alt"> </span>
                <a href="/eawe" className="label-text-alt text-purple-600">
                Şifremi unuttum
                </a>
              </div>
            </label>
            <label className="form-control w-full max-w-xs">
              <button
                className="  btn btn-ghost text-white w-full max-w-xs bg-purple-600 hover:bg-purple-700    "
                onClick={async (e) => {
                  e.preventDefault();
                  var username = user.username;
                  var password = user.password;
                  try {
                    await signOut();
                    console.log(username, password);

                    // const logout = await Auth.signOut();
                    // console.log("logout", logout);
                    //   const as = await DataStore.clear();
                    // console.log(as);
                    const { isSignedIn, nextStep } = await signIn({
                      username,
                      password,
                    });

                    console.log(username, password);

                    if (true) {
                      switch (nextStep.signInStep) {
                        case "DONE":
                          Swal.fire({
                            title: "Congratulations",
                            text: "Login Successful",
                            icon: "success",
                          }).then(() => {
                            // DataStore.start();
                            window.location.href = "/";
                          });
                          break;
                        case "CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED":
                          const { isSignedIn, nextStep } = await confirmSignIn({
                            challengeResponse: "wellzone19?",
                          });

                          break;

                        case "CONFIRM_SIGN_IN_WITH_CUSTOM_CHALLENGE":
                          break;

                        case "CONFIRM_SIGN_IN_WITH_TOTP_CODE":
                          break;
                        case "CONTINUE_SIGN_IN_WITH_TOTP_SETUP":
                          break;
                        case "CONFIRM_SIGN_IN_WITH_SMS_CODE":
                          break;
                        case "CONTINUE_SIGN_IN_WITH_MFA_SELECTION":
                          break;
                        case "RESET_PASSWORD":
                          break;
                        case "CONFIRM_SIGN_UP":
                          break;

                        default:
                          break;
                      }
                    }
                  } catch (error: any) {
                    console.log("error signing in", error);
                    Swal.fire({
                      title: "Error..",
                      text: "" + error,
                      icon: "error",
                    });
                  }
                }}
              >
         Oturum aç
              </button>
            </label>
            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text-alt"> </span>
                <a href="/signup" className="label-text-alt text-purple-600">
                Hesabınız yok mu? Kaydolun
                </a>
              </div>
            </label>{" "}
            {/* <label className="form-control w-full max-w-xs">
              <div className=" flex flex-col space-y-2">
                <button
                  className="btn btn-outline"
                  onClick={(e) => {
                    e.preventDefault();

                    return signInWithRedirect({
                      provider: "Google",
                      customState: "shopping-cart",
                    });
                  }}
                >
                      {translation.continuewith}
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 25 25"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clip-path="url(#clip0_246_5758)">
                      <path
                        d="M24.266 12.4496C24.266 11.6339 24.1999 10.8137 24.0588 10.0112H12.74V14.6322H19.2217C18.9528 16.1226 18.0885 17.441 16.823 18.2787V21.2771H20.69C22.9608 19.1871 24.266 16.1005 24.266 12.4496Z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12.7401 24.1742C15.9766 24.1742 18.7059 23.1115 20.6945 21.2772L16.8276 18.2789C15.7517 19.0108 14.3627 19.4253 12.7445 19.4253C9.61388 19.4253 6.95946 17.3132 6.00705 14.4736H2.0166V17.5646C4.05371 21.6168 8.2029 24.1742 12.7401 24.1742Z"
                        fill="#34A853"
                      />
                      <path
                        d="M6.00253 14.4736C5.49987 12.9832 5.49987 11.3694 6.00253 9.87903V6.78809H2.01649C0.31449 10.1789 0.31449 14.1737 2.01649 17.5645L6.00253 14.4736Z"
                        fill="#FBBC04"
                      />
                      <path
                        d="M12.7401 4.923C14.4509 4.89654 16.1044 5.54031 17.3434 6.72201L20.7695 3.29596C18.6001 1.25884 15.7208 0.138874 12.7401 0.174149C8.2029 0.174149 4.05371 2.73156 2.0166 6.78815L6.00264 9.87909C6.95064 7.03507 9.60947 4.923 12.7401 4.923Z"
                        fill="#EA4335"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_246_5758">
                        <rect
                          width="24"
                          height="24"
                          fill="white"
                          transform="translate(0.5 0.17334)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
              </div>{" "}
            </label>
            <label className="form-control w-full max-w-xs">
              <div className=" flex flex-col space-y-2">
                <button
                  className="btn btn-outline  text-xl"
                  onClick={(e) => {
                    e.preventDefault();

                    return signInWithRedirect({
                      provider: "Facebook",
                      customState: "shopping-cart",
                    });
                  }}
                >
                  {translation.continuewith}
                  <span className=" text-blue-700">
                    <FaFacebook />
                  </span>
                </button>
              </div>
            </label>{" "}
            <label className="form-control w-full max-w-xs">
              <div className=" flex flex-col space-y-2">
                <button
                  className="btn btn-outline text-xl"
                  onClick={(e) => {
                    e.preventDefault();

                    return signInWithRedirect({
                      provider: "Apple",
                      customState: "shopping-cart",
                    });
                  }}
                >
                  {translation.continuewith}
                  <span className=" text-gray-700">
                    <FaApple />
                  </span>
                </button>
              </div>
            </label> */}
          </div>
        </form>
      </div>

      <div
        className=" hidden  w-1/2  sm:flex justify-end p-5 "
        style={{
          backgroundImage: "url('admin/login-back.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
     
      </div>
    </div>
  );
};

export default Login;
