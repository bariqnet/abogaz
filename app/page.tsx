'use client'
import Sidebar from "./components/Navbar/SideBar/Sidebar";
import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa";
import UseAuthStore from "./store";
import { apiFetch, getStoredToken } from "./lib/api";

async function currentSession() {
  const token = getStoredToken();
  if (!token) return null;
  try {
    const response = await apiFetch<{ user: any }>("/auth/me", { token });
    return response.user ?? null;
  } catch {
    return null;
  }
}



export default function Home() {
  const userStore = UseAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("user..start");
    currentSession()
      .then((user) => {
        if (user) {
          userStore.setUser(user);
          return setLoading(false);
        }
        window.location.href = "/login";
      })
      .catch(() => window.location.href = "/login");
  }, []);

  if (loading) {
    return <div className="flex w-full h-screen justify-center items-center  "><span className="loading loading-ring loading-lg text-primary "></span></div>;
  }
  
  return (
<>
{!loading && ( <div  className="drawer min-h-screen bg-base-200 lg:drawer-open">
		<input id="my-drawer" type="checkbox" className="drawer-toggle" />

    <label
      htmlFor="my-drawer"
      className="btn btn-square btn-ghost fixed right-4 top-4 z-40 bg-white/80 shadow-sm backdrop-blur lg:hidden"
      aria-label="فتح القائمة"
    >
      <FaBars />
    </label>

  <Sidebar></Sidebar>
  <main className="drawer-content">

  <div className="grid grid-cols-12 grid-rows-[min-content] gap-y-12 p-4 lg:gap-x-12 lg:p-10">


  <section className="stats stats-vertical col-span-12 w-full  bg-base-200   justify-center items-center mt-60">
  <img src="../../logo.png" width={250} ></img>



  </section>




</div>
</main>
  </div>)}
</>
   

  );
}
