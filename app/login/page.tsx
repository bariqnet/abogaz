import { Cairo } from "next/font/google";
import Login from "./Login";

const inter = Cairo({ subsets: ["latin"] });


const Page = async () => {
  return (
    <div className={inter.className}>

<Login   />

 </div>
  );
};

export default Page;
