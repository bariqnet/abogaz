'use client'
import { gql, useQuery } from "@apollo/client";
import Link from "next/link";
import React from "react";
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
          <div className="card w-2/3 bg-white p-5">
            <div className="card-title">
              <div className="flex space-x-1 items-baseline">
                <div  className="text-lg text-gray-500">
                  <FaArrowAltCircleLeft></FaArrowAltCircleLeft>
                </div>
                <h2 className="card-title">
                  <a className="link-hover link text-2xl">Profile</a>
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
                        <h2 className="text-2xl">                  {!loading && data && data.getUserById[0].fullName}
</h2>
                      </div>
                      <div className="card-body px-0 flex flex-col space-y-5">
                        <div className="flex space-x-2">
                          <span>                  {!loading && data && data.getUserById[0].title}
 </span>{" "}
                          <span className="text-primary font-bold">
                            {" "}
                            WellZone
                          </span>
                        </div>
                        <div className="flex flex-col w-full space-y-5 justify-between ">
                       

                          <div className="flex  space-x-3 ">
                            <div className="bg-secondary rounded-full text-primary text-2xl p-3">
                              <FaEnvelope></FaEnvelope>
                            </div>
                            <div className="flex flex-col">
                              <h2 className="text-gray-400 font-bold">EMAIL</h2>
                              <h2 className="  font-bold">
                              {!loading && data && data.getUserById[0].email}
                              </h2>
                            </div>
                          </div>
                          <Link href={'/panel/profile/edit-profile'}  className="btn btn-ms btn-neutral.200">
                            Profil Düzenle{" "}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <hr />

                  <div dangerouslySetInnerHTML={{ __html:   !loading && !error&& data &&data.getUserById[0].desc} }></div>

               
                </div>
              </div>
            </div>
          </div>
          <div className="w-1/3 flex flex-col  space-y-5 ">
            <div className="flex flex-col h-fit card p-5 bg-white">
              <h2 className="card-title text-lg">Uzaman Tanıtım Videosu</h2>
              <br />
              <input
                type="file"
                className="file-input input-sm m-5 w-full max-w-xs"
              />
            </div>

            <div className="flex  flex-row   card p-5 bg-white">
              <div className="flex flex-col p-5 bg-white">
                <h2 className="card-title text-xs">Toplam Danışan Sayısı</h2>
                <br />
                <h2 className="card-title">100</h2>
              </div>{" "}
              <div className="flex flex-col p-5 bg-white">
                <h2 className="card-title text-xs">Toplam Seans Sayısı</h2>
                <br />
                <h2 className="card-title">100</h2>
              </div>
            </div>
            <a className="btn btn-primary btn-dm  float-right ">Ödeme Bilgileri</a>



          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
