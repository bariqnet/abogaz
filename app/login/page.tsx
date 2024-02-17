
import React, { useState } from "react";
import Swal from "sweetalert2";
import { Amplify } from 'aws-amplify';

//import config from '../aws-exports';
const inter = Cairo({ subsets: ['latin'] })

// Amplify.configure(config,{ ssr: true });

import { confirmSignIn, signIn, signOut, type SignInInput, signInWithRedirect } from 'aws-amplify/auth';
import { Cairo } from "next/font/google";
import { FaApple, FaFacebook } from "react-icons/fa";
// import { Locale } from "@/i18n.config";
// import { getDictionary } from "@/lib/lib/dictionary";
import Login from "./Login";


const Page =async () =>{






  
  return (
    <div className={inter.className}>

<Login   />

 </div>
  );
};

export default Page;
