"use client"
import React, { useState } from "react";
import Swal from "sweetalert2";
import { Amplify } from 'aws-amplify';

// import config from '../aws-exports';
const inter = Cairo({ subsets: ['latin'] })

// Amplify.configure(config,{ ssr: true });

import { confirmSignIn, signIn, signOut, type SignInInput, signInWithRedirect, signUp, confirmSignUp } from 'aws-amplify/auth';
import { Cairo } from "next/font/google";

import Signup from "./Signup";


const Page =async () =>{





  
  return (
    <div className={inter.className}>

<Signup  />

 </div>
  );
};

export default Page;
