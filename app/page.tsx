'use client'
import Image from "next/image";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Sidebar from "./components/Navbar/SideBar/Sidebar";
import { useEffect, useState } from "react";
import { fetchUserAttributes, getCurrentUser ,fetchAuthSession,AuthSession } from "aws-amplify/auth";
import axios from "axios";
import UseAuthStore from "./store";

import { Amplify } from "aws-amplify";
import config from './aws-exports';
Amplify.configure(config,{ ssr: true });


async function currentSession() {

  try {

    const { accessToken, idToken } = (await fetchAuthSession()).tokens ?? {};
    return true;
  } catch (err) {

   window.location.href = "/login"; 

  }

}



export default function Home() {
  const userStore = UseAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("user..start");
    currentSession().then((session) => {
      if (session) {
        // getCurrentUser().then((user) => {
        //   fetchUserAttributes(user).then((attributes) => {
        //     userStore.setUser(attributes);
        //     return setLoading(false);
        //   });
        // });
        return setLoading(false);

      } 
    }).catch(() =>  window.location.href = "/login");
  }, []);

  if (loading) {
    return <div className="flex w-full h-screen justify-center items-center  "><span className="loading loading-ring loading-lg text-primary "></span></div>;
  }
  
  return (
<>
{!loading && ( <div  className="drawer min-h-screen bg-base-200 lg:drawer-open">
		<input id="my-drawer" type="checkbox" className="drawer-toggle" />


  <Sidebar></Sidebar>
  <main className="drawer-content">

  <div className="grid grid-cols-12 grid-rows-[min-content] gap-y-12 p-4 lg:gap-x-12 lg:p-10">


  <section className="stats stats-vertical col-span-12 w-full  bg-base-200   justify-center items-center mt-60">
  <img src="../../nooraliraq_logo.svg" width={250} ></img>



  </section>




</div>
</main>
  </div>)}
</>
   

  );
}
