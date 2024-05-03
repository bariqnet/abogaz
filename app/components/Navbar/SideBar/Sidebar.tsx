'use client'

import Link from "next/link";
import React, { useEffect, useState } from "react";

import { Amplify } from "aws-amplify";
import config from '../../../aws-exports';
import UseAuthStore from "@/app/store";
import { fetchAuthSession, fetchUserAttributes, getCurrentUser } from "aws-amplify/auth";
import axios from "axios";
Amplify.configure(config,{ ssr: true });

const Sidebar = () => {
  
  const userStore = UseAuthStore();
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    fetchAuthSession().then(async (session) => {
      console.log("user..start2");
      console.log(session);
    }).catch((error) => {


      console.log("user..start3");
      console.log(error);
      window.location.href = "/login";
    });


    
    console.log("user..start");


    getCurrentUser().then(async (user) => {

      const userAttributes = await fetchUserAttributes();

      console.log(userAttributes.email);
      
      setLoading(true);
      console.log("user..0", user);
      console.log("user..2", user.signInDetails?.loginId);
      try {
        console.log("user..1", user.signInDetails?.loginId);

        const headers = {
          "Content-Type": "application/json",
        };

        axios
          .post(
            "https://cdyl1r6dqf.execute-api.eu-north-1.amazonaws.com/dev/users/getuserbyemail",
            {
              email: userAttributes.email,
            },
            {
              headers: headers,
            }
          )
          .then((response) => {
            // console.log("post-function");
            // console.log(response.data[0]);
            console.log("user ....");
            console.log(JSON.parse(response.data.body)[0]);
            userStore.setUser(JSON.parse(response.data.body)[0]);
            setLoading(false);
          })
          .catch((error) => {
            console.log("post-function");
            setLoading(false);

            console.log(error);
          });
      } catch (error) {
        console.log("user..2..", error);
        setLoading(false);

        window.location.href = "/login";
        return error;
      }
    });
  }, []);
  if (loading) {
    return <div className="absolute flex h-full w-full  top-0 justify-center  bg-white z-50"><span className="loading loading-ring loading-lg text-primary "></span></div>;
  }


  return (
    <div className="drawer-side">
      {" "}
      <label htmlFor="my-drawer" className="drawer-overlay"></label>
      {/* <!-- sidebar menu --> */}
      <nav className="flex min-h-screen w-72 flex-col gap-2 overflow-y-auto bg-base-100 px-6 py-10">
        <div className="mx-4 flex items-center gap-2 font-black">
        <img src="../../logoFooter.png" width={150} ></img>
        </div>


       <ul className="menu">
        <li className="mx-5 text-gray-400 mt-5">Ana Menü</li>
          <li>
            <Link   className="my-1"href="/panel/" >
            <svg
                width="20"
                height="20"
                viewBox="0 0 22 22"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21.4401 11.035C21.3838 11.172 21.2883 11.2892 21.1655 11.372C21.0427 11.4547 20.8982 11.4993 20.7501 11.5H18.5001V19C18.5001 19.5968 18.2631 20.169 17.8411 20.591C17.4191 21.013 16.8468 21.25 16.2501 21.25H13.2501C13.0512 21.25 12.8604 21.171 12.7198 21.0303C12.5791 20.8897 12.5001 20.6989 12.5001 20.5V16C12.5001 15.8011 12.4211 15.6103 12.2804 15.4697C12.1398 15.329 11.949 15.25 11.7501 15.25H10.2501C10.0512 15.25 9.86043 15.329 9.71978 15.4697C9.57912 15.6103 9.5001 15.8011 9.5001 16V20.5C9.5001 20.6989 9.42109 20.8897 9.28043 21.0303C9.13978 21.171 8.94902 21.25 8.7501 21.25H5.75011C5.15337 21.25 4.58107 21.013 4.15911 20.591C3.73716 20.169 3.5001 19.5968 3.5001 19V11.5H1.2501C1.10204 11.4993 0.957498 11.4547 0.834708 11.372C0.711918 11.2892 0.61637 11.172 0.560105 11.035C0.50267 10.8984 0.486978 10.7479 0.515009 10.6024C0.543039 10.4569 0.613536 10.323 0.717605 10.2175L10.4676 0.467515C10.5373 0.397219 10.6203 0.341423 10.7117 0.303347C10.8031 0.26527 10.9011 0.245667 11.0001 0.245667C11.0991 0.245667 11.1971 0.26527 11.2885 0.303347C11.3799 0.341423 11.4629 0.397219 11.5326 0.467515L21.2826 10.2175C21.3867 10.323 21.4572 10.4569 21.4852 10.6024C21.5132 10.7479 21.4975 10.8984 21.4401 11.035Z"
                  fill="currentColor"
                />
              </svg>
              Anasayfa
            </Link>
          </li>
       
          <li>
            <Link  className="my-1"href="/panel/blogs">
            <svg width="20" height="20"viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_6_603)">
<path d="M13.382 22.7273V23.4909C13.382 23.6727 13.2365 23.8546 13.0183 23.8546H0.727406C0.509224 23.8546 0.36377 23.6727 0.36377 23.4909V22.7273C0.36377 19.4182 3.05468 16.7273 6.36377 16.7273H7.38195C10.691 16.7273 13.382 19.4182 13.382 22.7273Z" fill="#464255"/>
<path d="M23.6365 22.7273V23.4909C23.6365 23.6727 23.4547 23.8546 23.2729 23.8546H14.0365C14.0729 23.7455 14.1093 23.6364 14.1093 23.4909C14.0365 23.0909 14.4729 20.6909 12.5093 18.3637C13.6002 17.3091 15.0911 16.7273 16.6184 16.7273H17.6365C20.9456 16.7273 23.6365 19.4182 23.6365 22.7273Z" fill="#464255"/>
<path d="M20.0003 12.9092C20.0003 14.4728 18.7276 15.7819 17.1276 15.7819C15.5276 15.7819 14.2549 14.5092 14.2549 12.9092C14.2549 11.3455 15.5276 10.0364 17.1276 10.0364C18.7276 10.0364 20.0003 11.3092 20.0003 12.9092Z" fill="#464255"/>
<path d="M9.7457 12.9092C9.7457 14.4728 8.47297 15.7819 6.87297 15.7819C5.30933 15.7819 4.00024 14.5092 4.00024 12.9092C4.00024 11.3455 5.27297 10.0364 6.87297 10.0364C8.43661 10.0364 9.7457 11.3092 9.7457 12.9092Z" fill="#464255"/>
<path d="M14.9091 3.60005C14.9091 5.52733 12.7637 7.0546 10.1455 7.0546C9.92729 7.0546 9.70911 7.0546 9.49093 7.01824L6.65456 8.76369C6.40002 8.94551 6.03638 8.69096 6.10911 8.36369L6.76365 6.03642C5.89093 5.38187 5.38184 4.50914 5.38184 3.60005C5.38184 1.67278 7.52729 0.145508 10.1091 0.145508C12.7637 0.145508 14.9091 1.70914 14.9091 3.60005Z" fill="#464255"/>
<path d="M18.8365 9.38186C19.0183 9.70913 18.6183 10.0364 18.3274 9.85459L15.8183 8.29095C14.4365 8.4364 13.1637 8.07277 12.291 7.45459C14.2547 6.80004 15.6365 5.34549 15.6365 3.60004C15.6365 3.05459 15.491 2.58186 15.2728 2.10913C17.6001 2.10913 19.491 3.52731 19.491 5.2364C19.491 6.07277 19.0547 6.8364 18.291 7.41822L18.8365 9.38186Z" fill="#464255"/>
</g>
<defs>
<clipPath id="clip0_6_603">
<rect width="24" height="20"fill="white"/>
</clipPath>
</defs>
</svg>

Makaleler
            </Link>
          </li>{" "}
          <li>
            <Link  className="my-1"href="/panel/consultants">
            <svg width="20" height="20"viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_6_603)">
<path d="M13.382 22.7273V23.4909C13.382 23.6727 13.2365 23.8546 13.0183 23.8546H0.727406C0.509224 23.8546 0.36377 23.6727 0.36377 23.4909V22.7273C0.36377 19.4182 3.05468 16.7273 6.36377 16.7273H7.38195C10.691 16.7273 13.382 19.4182 13.382 22.7273Z" fill="#464255"/>
<path d="M23.6365 22.7273V23.4909C23.6365 23.6727 23.4547 23.8546 23.2729 23.8546H14.0365C14.0729 23.7455 14.1093 23.6364 14.1093 23.4909C14.0365 23.0909 14.4729 20.6909 12.5093 18.3637C13.6002 17.3091 15.0911 16.7273 16.6184 16.7273H17.6365C20.9456 16.7273 23.6365 19.4182 23.6365 22.7273Z" fill="#464255"/>
<path d="M20.0003 12.9092C20.0003 14.4728 18.7276 15.7819 17.1276 15.7819C15.5276 15.7819 14.2549 14.5092 14.2549 12.9092C14.2549 11.3455 15.5276 10.0364 17.1276 10.0364C18.7276 10.0364 20.0003 11.3092 20.0003 12.9092Z" fill="#464255"/>
<path d="M9.7457 12.9092C9.7457 14.4728 8.47297 15.7819 6.87297 15.7819C5.30933 15.7819 4.00024 14.5092 4.00024 12.9092C4.00024 11.3455 5.27297 10.0364 6.87297 10.0364C8.43661 10.0364 9.7457 11.3092 9.7457 12.9092Z" fill="#464255"/>
<path d="M14.9091 3.60005C14.9091 5.52733 12.7637 7.0546 10.1455 7.0546C9.92729 7.0546 9.70911 7.0546 9.49093 7.01824L6.65456 8.76369C6.40002 8.94551 6.03638 8.69096 6.10911 8.36369L6.76365 6.03642C5.89093 5.38187 5.38184 4.50914 5.38184 3.60005C5.38184 1.67278 7.52729 0.145508 10.1091 0.145508C12.7637 0.145508 14.9091 1.70914 14.9091 3.60005Z" fill="#464255"/>
<path d="M18.8365 9.38186C19.0183 9.70913 18.6183 10.0364 18.3274 9.85459L15.8183 8.29095C14.4365 8.4364 13.1637 8.07277 12.291 7.45459C14.2547 6.80004 15.6365 5.34549 15.6365 3.60004C15.6365 3.05459 15.491 2.58186 15.2728 2.10913C17.6001 2.10913 19.491 3.52731 19.491 5.2364C19.491 6.07277 19.0547 6.8364 18.291 7.41822L18.8365 9.38186Z" fill="#464255"/>
</g>
<defs>
<clipPath id="clip0_6_603">
<rect width="24" height="20"fill="white"/>
</clipPath>
</defs>
</svg>

Consultants
            </Link>     
          </li>{" "}
       
          {/* <li>
                    <details>
                        <summary>
                            <svg
                                data-src="https://unpkg.com/heroicons/20/solid/squares-2x2.svg"
                                className="h-5 w-5"></svg>
                            Products
                        </summary>
                        <ul>
                            <li><a>All Products</a></li>
                            <li><a>Add New</a></li>
                            <li><a>Categories</a></li>
                            <li><a>Tags</a></li>
                            <li><a>Reports</a></li>
                            <li><a>Archive</a></li>
                        </ul>
                    </details>
                </li>
                */}
        </ul>
      </nav>
      {/* <!-- /sidebar menu --> */}
    </div>
  );
};

export default Sidebar;
