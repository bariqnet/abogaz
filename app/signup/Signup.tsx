"use client";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { Amplify } from "aws-amplify";
import { buildApiUrl } from "@/app/lib/api";

// import config from "../aws-exports";
const inter = Cairo({ subsets: ["latin"] });
var CdnPath = "https://d21qfi4r7vk66.cloudfront.net/public/";

// Amplify.configure(config,{ ssr: true });

import {
  confirmSignIn,
  signIn,
  signOut,
  type SignInInput,
  signInWithRedirect,
  signUp,
  confirmSignUp,
} from "aws-amplify/auth";
import { Cairo } from "next/font/google";
// import { Locale } from "@/i18n.config";

const Signup = () => {
  const [user, setUser] = useState({
    username: "",
    password: "",
    confirmCode: "",
    fullName: "",
  });

  const [viewType, setViewType] = useState("signUp");

  return (
    <div className="flex min-h-screen text-black">
      <div className="flex w-full flex-col sm:w-1/2">
        <form className="w-full">
          {viewType == "signUp" ? (
            <>
              <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-5 px-4 py-10">

                <label className="form-control w-full max-w-xs">
            <div className="label mb-10">
            <img src="../logo.png" width={200} ></img>
            </div>{" "}
            <div className="label">
            <span className="label-text font-bold text-3xl">Kaydolun</span>
            </div>{" "}
        
          </label>
           
                <label className="form-control w-full max-w-xs">
                  <div className="label">
                    <span className="label-text"> Adı</span>
                  </div>
                  <input
                    value={user.fullName}
                    onChange={(e) =>
                      setUser({
                        ...user,
                        fullName: e.target.value,
                      })
                    }
                    type="text"
                    className="input input-bordered w-full max-w-xs"
                  />
                </label>
                <label className="form-control w-full max-w-xs">
                  <div className="label">
                    <span className="label-text"> E-posta</span>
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
                    <span className="label-text"> Şifre*</span>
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
                  {/* <div className="label">
              <span className="label-text-alt"> </span>
              <a href="/eawe" className="label-text-alt text-purple-600">
                نسيت كلمة المرور
              </a>
            </div> */}
                </label>
                <label className="form-control w-full max-w-xs">
                  <button
                    className="  btn btn-ghost text-white w-full max-w-xs bg-purple-500    "
                    onClick={async (e) => {
                      e.preventDefault();
                      var username = user.username;
                      var password = user.password;
                      var fullName = user.fullName;
                      try {
                        await signOut();  

                        // const logout = await Auth.signOut();
                        // console.log("logout", logout);
                        //   const as = await DataStore.clear();
                        // console.log(as);
                        const { isSignUpComplete, userId, nextStep } =
                          await signUp({ username, password ,      options: {

                            userAttributes: {
                    
                              email: username,
                              name: fullName,

                    
                    
                            },
                    
                            // optional
                    
                            autoSignIn: true // or SignInOptions e.g { authFlowType: "USER_SRP_AUTH" }
                    
                          } });

                        console.log("isSignUpComplete", isSignUpComplete);
                        console.log("userId", userId);
                        console.log("nextStep", nextStep);

                        if (true) {
                          Swal.fire({
                            title: "تم التسجيل بنجاح",
                            text: "لقد تم ارسال رمز التحقق الى بريدك الالكتروني",
                            icon: "success",
                          }).then((result) => {
                            if (result.isConfirmed) {
                              setViewType("confirm");

                              fetch(
                                buildApiUrl("/user/"),
                                {
                                  method: "POST",
                                  headers: {
                                    "Content-Type": "application/json",
                                  },
                                  body: JSON.stringify({
                                    fullName: user.fullName,
                                    email: user.username,
                                  }),
                                }
                              )
                                .then((res) => {
                                  console.log("res", res);
                                  return res.json();
                                })
                                .then(function (data) {
                                  console.log("data", data);

                                  // if ( data.statusCode !== 200) {
                                  //   Swal.fire({
                                  //     icon: "error",
                                  //     title: "Something went wrong!",
                                  //     text: `status code ${data.statusCode}`,
                                  //   });
                                  // }else{
                                  //   Swal.fire({
                                  //     icon: "success",
                                  //     title: "لقد تم تقديم طلبك بنجاح",
                                  //     text: `سوف يتم التواصل معكم من قبل الادارة لتاكيد الطلب`,
                                  //   }).then((result) => {
                                  //     if (result.isConfirmed) {
                                  //       window.location.href = "/";
                                  //     }});
                                  // }

                                  return console.log("data", data.statusCode);
                                });
                            }
                          });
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
Başlayın                  </button>
                </label>
                <label className="form-control w-full max-w-xs">
                  <div className="label">
                    <span className="label-text-alt"> </span>
                    <a href="/login" className="label-text-alt text-purple-600">
                    Zaten bir hesabınız var mı? Giriş yap                   </a>
                  </div>
                </label>{" "}
                {/* <label className="form-control w-full max-w-xs">
      
            <button className="btn btn-outline" onClick={() => signInWithRedirect({ provider: "Google", customState: "shopping-cart" })}>
            تسجيل الدخول بواسطة    <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_246_5758)">
<path d="M24.266 12.4496C24.266 11.6339 24.1999 10.8137 24.0588 10.0112H12.74V14.6322H19.2217C18.9528 16.1226 18.0885 17.441 16.823 18.2787V21.2771H20.69C22.9608 19.1871 24.266 16.1005 24.266 12.4496Z" fill="#4285F4"/>
<path d="M12.7401 24.1742C15.9766 24.1742 18.7059 23.1115 20.6945 21.2772L16.8276 18.2789C15.7517 19.0108 14.3627 19.4253 12.7445 19.4253C9.61388 19.4253 6.95946 17.3132 6.00705 14.4736H2.0166V17.5646C4.05371 21.6168 8.2029 24.1742 12.7401 24.1742Z" fill="#34A853"/>
<path d="M6.00253 14.4736C5.49987 12.9832 5.49987 11.3694 6.00253 9.87903V6.78809H2.01649C0.31449 10.1789 0.31449 14.1737 2.01649 17.5645L6.00253 14.4736Z" fill="#FBBC04"/>
<path d="M12.7401 4.923C14.4509 4.89654 16.1044 5.54031 17.3434 6.72201L20.7695 3.29596C18.6001 1.25884 15.7208 0.138874 12.7401 0.174149C8.2029 0.174149 4.05371 2.73156 2.0166 6.78815L6.00264 9.87909C6.95064 7.03507 9.60947 4.923 12.7401 4.923Z" fill="#EA4335"/>
</g>
<defs>
<clipPath id="clip0_246_5758">
<rect width="24" height="24" fill="white" transform="translate(0.5 0.17334)"/>
</clipPath>
</defs>
</svg>
</button>
          </label> */}
              </div>
            </>
          ) : (
            <>
              <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-5 px-4 py-10">
                <img
                  width={200}
                  src={CdnPath + "telosImages/public/telos_logo.png"}
                ></img>
                {/* <label className="form-control w-full max-w-xs">
            <div className="label">
              <img width={100} src="telos_logo.png"></img>
            </div>{" "}
            <div className="label">
              <span className="label-text font-bold">تسجيل الدخول؟</span>
            </div>{" "}
            <div className="label">
              <span className="label-text">أهلاً وسهلاً</span>
            </div>
          </label> */}
                <label className="form-control w-full max-w-xs">
                  <div className="label">
                    <span className="label-text">  Kodu Gırın</span>
                  </div>
                  <input
                    value={user.confirmCode}
                    onChange={(e) =>
                      setUser({
                        ...user,
                        confirmCode: e.target.value,
                      })
                    }
                    type="text"
                    className="input input-bordered w-full max-w-xs"
                  />
                </label>
                <label className="form-control w-full max-w-xs">
                  <button
                    className="  btn btn-ghost text-white w-full max-w-xs bg-purple-500    "
                    onClick={async (e) => {
                      e.preventDefault();
                      var username = user.username;
                      var password = user.password;
                      var confirmationCode = user.confirmCode;
                      try {
                        // const logout = await Auth.signOut();
                        // console.log("logout", logout);
                        //   const as = await DataStore.clear();
                        // console.log(as);
                        const { isSignUpComplete, nextStep } =
                          await confirmSignUp({
                            username,

                            confirmationCode,
                          });

                        console.log("isSignUpComplete", isSignUpComplete);
                        console.log("nextStep", nextStep);

                        if (isSignUpComplete) {
                          const { isSignedIn, nextStep } = await signIn({
                            username,
                            password,
                          });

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
                                const { isSignedIn, nextStep } =
                                  await confirmSignIn({
                                    challengeResponse: "Bariq1991??",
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
                        }

                        // if (isSignUpComplete) {

                        //   Swal.fire({
                        //     title: "تم التسجيل بنجاح",
                        //     text: "لقد تم ارسال رمز التحقق الى بريدك الالكتروني",
                        //     icon: "success",
                        //   }).then((result) => {
                        //     if (result.isConfirmed) {
                        //       setViewType("confirm");
                        //     }
                        //   }
                        //   );

                        // }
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
               Tammam
                  </button>
                </label>{" "}
              </div>
            </>
          )}
        </form>
      </div>

      <div
        className=" hidden  w-1/2  sm:flex justify-end p-5 "
        style={{
          backgroundImage: "url('admin/signup-back.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
     
      </div>
    </div>
  );
};

export default Signup;
