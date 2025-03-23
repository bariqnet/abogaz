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
            "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/users/getusersbyid",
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
    }).catch((error) => {
      console.log("user..3", error);
      window.location.href = "/login";
    }
    );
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
        <img src="../../logo.svg" width={150} ></img>
        </div>


       <ul className="menu mt-10">
        {/* <li className="mx-5 text-gray-400 mt-5">Dashboard</li> */}
        <li>
            <Link  className="my-1"href="/panel/products">

{/* <img src="../../../icons/home.svg"></img> */}
Home
            </Link>
          </li>{" "}

          <li>
            <Link  className="my-1"href="/panel/products">
{/* 
            <img src="../../../icons/products.svg"></img> */}

Products
            </Link>
          </li>{" "}

          {/* <li>
            <Link  className="my-1"href="/panel/orders">

            <img src="../../../icons/orders.svg"></img>

Orders
            </Link>
          </li>{" "}
        */}
       
       <li>
            <Link  className="my-1"href="/panel/categories">
            {/* <img src="../../../icons/categories.svg"></img> */}


Categories 
            </Link>
          </li>{" "}
          <li>
            <Link  className="my-1"href="/panel/depo">
            {/* <img src="../../../icons/categories.svg"></img> */}


Depo 
            </Link>
          </li>{" "}

          <li>
            <Link  className="my-1"href="/panel/brands">
            {/* <img src="../../../icons/categories.svg"></img> */}


            Brands 
            </Link>
          </li>{" "}


          <li>
            <Link  className="my-1"href="/panel/orders">
            {/* <img src="../../../icons/categories.svg"></img> */}


          Orders
            </Link>
          </li>{" "}

          <li>
            <Link  className="my-1"href="/panel/orders-list">
            {/* <img src="../../../icons/categories.svg"></img> */}

       

          Orders List
            </Link>
          </li>{" "}
          {/* <li>
            <Link  className="my-1"href="/panel/brands">
            <img src="../../../icons/brands.svg"></img>

Brands 
            </Link>
          </li>{" "} */}
          {/* <li>
            <Link  className="my-1"href="/panel/brands">

            <img src="../../../icons/customers.svg"></img>

Customers 
            </Link>
          </li>{" "} */}
       
          {/* <li>
            <Link  className="my-1"href="/panel/customers">
            <img src="../../../icons/users.svg"></img>


Users
            </Link>
          </li>{" "} */}
          {/* <li>
            <Link  className="my-1"href="/panel/users">
            <img src="../../../icons/contact.svg"></img>


Contact Requests
            </Link>
          </li>{" "} */}

          {/* <li>
            <Link  className="my-1"href="/panel/contact-requests">
            <img src="../../../icons/email.svg"></img>

Emails Subscriptions 
            </Link>     
          </li> */}
          {/* <li>
            <Link  className="my-1"href="/panel/settings">
            <img src="../../../icons/home.svg"></img>

Settings            </Link>     
          </li> */}
          
          {" "}
       
        
        </ul>
      </nav>
      {/* <!-- /sidebar menu --> */}
    </div>
  );
};

export default Sidebar;
