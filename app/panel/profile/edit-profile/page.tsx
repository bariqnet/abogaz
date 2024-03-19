'use client'
import { gql, useQuery } from "@apollo/client";
import Link from "next/link";
import React, { useEffect } from "react";
import {
  FaArrowAltCircleLeft,
  FaEllipsisV,
  FaEnvelope,
  FaSearch,
} from "react-icons/fa";


interface Props {
  id: string;
}



const getProductById = gql`
  query getUserById($productId: String!) {
    getUserById(id: $productId) {
fullName
    email
    isActive
    role
    imgUrl
    videoUrl
    desc
    title
    type
    }
  }
`;



const Page = () => {

  const {loading,data,error}  = useQuery(getProductById, {
    variables: { productId: '658c13f2b6736678b2ebdb31' },
  });

  

  
const [user, setUser] = React.useState({
  fullName: "",
  email: "",
  isActive: false,
  role: "",
  imgUrl: "",
  videoUrl: "",
  desc: "",
  title: "",
  type: "",
});

useEffect(() => {
  if (data) {
    setUser(data.getUserById[0]);

  }
}, [data]);

  
    if (loading)
    return (
      <>
       loading
        
      </>
    );

  return (
    <>
      <main className="drawer-content">
        <div className="flex  space-x-5  w-screen sm:w-full p-10">
          <div className="card w-full bg-white p-5">
            <div className="card-title">
              <div className="flex space-x-1 items-baseline">
              <Link href={'/panel/profile'}  className="text-lg text-gray-500">
                  <FaArrowAltCircleLeft></FaArrowAltCircleLeft>
                </Link>
                <h2 className="card-title">
                  <a className="link-hover link text-2xl">Profil Düzenleme</a>
                </h2>
              </div>
            </div>
            <div className="card-body ">
              <div className="flex w-full space-x-5">
                <div className="flex flex-col w-full space-y-5">
                  <div className="flex space-x-5">
                    <div className="avatar">
                      <div className="w-44 rounded-3xl ">
                      <img src={'https://d2fjulk1ykgrr2.cloudfront.net/public/'+data.getUserById[0].imgUrl} className='rounded-2xl shadow-lg' width={300} height={1000} alt={""} />
                      </div>
                    </div>

                    <div className="card w-full px-10 py-5 border-gray-200 rounded-3xl h-fit">
                      <div className="card-title">
                      <h2 className="text-2xl">{data && user&& user.fullName}</h2>
                      </div>
                      <div className="card-body px-0">
                        <div className="flex space-x-2">
                          <span>                                {user.email}
 </span>{" "}
                        
                        </div>
                 
                      </div>
                    </div>
                  </div>
                  <hr />
                
                  <div className="flex flex-row justify-between w-full space-x-10">
                <label className="form-control w-full ">
  <div className="label">
    <span className="label-text">Ad</span>
  </div>
  <input type="text" placeholder="Type here" className="input  bg-gray-100 w-full " 
  
  value={user.fullName}
  onChange={(e) => {
    setUser({ ...user, fullName: e.target.value });
  }}

  />
  <div className="label">

  </div>
</label>
{/* <label className="form-control w-full ">
  <div className="label">
    <span className="label-text">Soyad</span>
  </div>
  <input type="text" placeholder="Type here" className="input  bg-gray-100 w-full " />
  <div className="label">

  </div>
</label> */}
                </div>
                <div className="flex flex-row justify-between w-full space-x-10">
                <label className="form-control w-full ">
  <div className="label">
    <span className="label-text">Cinsiyet</span>
  </div>
  <input type="text" placeholder="Type here" className="input  bg-gray-100 w-full " />
  <div className="label">

  </div>
</label>
<label className="form-control w-full ">
  <div className="label">
    <span className="label-text">Eğitim Geçmişi</span>
  </div>
  <input type="text" placeholder="Type here" className="input  bg-gray-100 w-full " />
  <div className="label">

  </div>
</label>
                </div>
                <div className="flex flex-row justify-between w-full space-x-10">
                <label className="form-control w-full ">
  <div className="label">
    <span className="label-text">Sertifka</span>
  </div>
  <input type="text" placeholder="Type here" className="input  bg-gray-100 w-full " />
  <div className="label">

  </div>
</label>
<label className="form-control w-full ">
  <div className="label">
    <span className="label-text">Uzmanlık alanları</span>
  </div>
  <input type="text" placeholder="Type here" className="input  bg-gray-100 w-full " />
  <div className="label">

  </div>
</label>
                </div>
                <div className="flex flex-row justify-between w-full space-x-10">
                <label className="form-control w-full ">
  <div className="label">
    <span className="label-text">Hakkında</span>
  </div>
  <input type="text" placeholder="Type here" className="input  bg-gray-100 w-full " />
  <div className="label">

  </div>
</label>
<label className="form-control w-full ">
  <div className="label">
    <span className="label-text">Video Ekle</span>
  </div>
  <input type="file" placeholder="Type here" className="input  bg-gray-100 w-full " />
  <div className="label">

  </div>
</label>
                </div>

      
                <div className="flex w-full justify-end">
                <a className="btn btn-primary btn-dm  float-right w-fit">Kaydet</a>

                </div>
                </div>
              </div>
            </div>
          </div>
       
        </div>
      </main>
    </>
  );
};

export default Page;
