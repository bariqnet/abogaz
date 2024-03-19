import Image from "next/image";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Sidebar from "./components/Navbar/SideBar/Sidebar";

export default function Home() {
  return (
    <div className="drawer min-h-screen bg-base-200 lg:drawer-open">
		<input id="my-drawer" type="checkbox" className="drawer-toggle" />


  <Sidebar></Sidebar>
  <main className="drawer-content">

  <div className="grid grid-cols-12 grid-rows-[min-content] gap-y-12 p-4 lg:gap-x-12 lg:p-10">


  <section className="stats stats-vertical col-span-12 w-full  bg-base-200   justify-center items-center mt-60">
  <img  src="../../logoFooter.png"   ></img>


  </section>




</div>
</main>
  </div>

  );
}
