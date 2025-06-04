'use client'

import Link from "next/link";
import React, { useEffect, useState } from "react";

import { Amplify } from "aws-amplify";
import config from '../../../aws-exports';
import UseAuthStore from "@/app/store";
import { fetchAuthSession, fetchUserAttributes, getCurrentUser, signOut } from "aws-amplify/auth";
import axios from "axios";
import { FaRegUser, FaSignOutAlt } from "react-icons/fa";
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
            "https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/users/getuserbyemail",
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
      <nav className="flex h-screen justify-between w-72 flex-col gap-2 overflow-y-auto bg-base-100 px-6 py-10">
     <div className="flex flex-col">
        <div className="mx-4 flex items-center gap-2 font-black">
        <img src="../../logo.svg" width={150} ></img>
        </div>


       <ul className="menu mt-10">

{userStore.user?.role === "admin" ? (
  <li>
           <li>
            <Link  className="my-1"href="/panel/products">

 Home
            </Link>
          </li>{" "}

          <li>
            <Link  className="my-1"href="/panel/products">
 

Products
            </Link>
          </li>{" "}

      
       
       <li>
            <Link  className="my-1"href="/panel/categories">
            {/* <img src="../../../icons/categories.svg"></img> */}


Categories 
            </Link>
          </li>{" "}
          <li>
            <Link  className="my-1"href="/panel/depo">
 

Depo 
            </Link>
          </li>{" "}

          <li>
            <Link  className="my-1"href="/panel/brands">
 

            Brands 
            </Link>
          </li>{" "}


          <li>
            <Link  className="my-1"href="/panel/orders">
 

          Orders
            </Link>
          </li>{" "}

 


  </li>
) : userStore.user?.role === "depo" ? (
  <>
  
  
  
  
   <li>
 
            <Link  className="my-1"href="/panel/depo-orders">
 

          Orders 
            </Link>
       
  </li>
   <li>
 
            <Link  className="my-1"href="/panel/depo-update">
 

          Update 
            </Link>
       
  </li>
  </>
  
) : null}
  





        
       
        
        </ul>
        </div>
              <div  className=" flex flex-col gap-5 w-full justify-start mx-5 ">
        {/* <a href="#" className=" flex space-x-5 text-lg text-green-500 w-full items-center px-6 ">
          <FaSignOutAlt/>
          <div>Logout</div>
        </a> */}

<div className="flex justify-start items-center gap-2">
<FaRegUser/>        <h2 className="text-center text-gray-500">{userStore.user?.fullName}</h2>
  </div>
  <div className="flex justify-start items-center gap-2"
  
  onClick={() => {
    signOut();
    userStore.logout();
    window.location.href = "/login";
  }


  }
  >
  <FaSignOutAlt/>
        <h2 className="text-center text-gray-500">Logout</h2>
  </div>
  {/* <div className="flex justify-start items-center gap-2">
        <img src="../../../settings.svg"  ></img>
        <h2 className="text-start text-gray-500">Settings</h2>
  </div> */}
        </div>
      </nav>
      {/* <!-- /sidebar menu --> */}

       
        
    </div>
  );
};

export default Sidebar;
