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
        <img src="../../logo.png" width={150} ></img>
        </div>


       <ul className="menu">
        {/* <li className="mx-5 text-gray-400 mt-5">Dashboard</li> */}
          <li>
            <Link   className="my-1"href="/panel/" >
        
              Dashboard
            </Link>
          </li>
       
          <li>
            <Link  className="my-1"href="/panel/blogs">


Blogs
            </Link>
          </li>{" "}
          <li>
            <Link  className="my-1"href="/panel/demo-requests">

Demo requests
            </Link>     
          </li>
          <li>
            <Link  className="my-1"href="/panel/customers">

customers            </Link>     
          </li>
          
          {" "}
       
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
