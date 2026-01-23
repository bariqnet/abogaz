import React from "react";
import { FaArrowAltCircleLeft, FaEllipsisV, FaSearch } from "react-icons/fa";
import { Amplify } from "aws-amplify";
import config from '../../../aws-exports';
Amplify.configure(config,{ ssr: true });


const Page = () => {
  return (
    <>
      <main className="drawer-content">
        <div className="flex flex-col  w-full px-4 py-6 sm:px-6 lg:px-10">
          <div className="card bg-white p-5">
            <div className="card-title">
              <div className="flex space-x-1 items-baseline">
                <div className="text-lg text-gray-500">
                  <FaArrowAltCircleLeft></FaArrowAltCircleLeft>
                </div>
                <h2 className="card-title">
                  <a className="link-hover link text-2xl">Danışanlarım</a>
                </h2>
              </div>
            </div>
            <div className="card-body ">
                <div className="flex w-full flex-col gap-5 lg:flex-row">
                <div className="flex flex-col w-full lg:w-2/3 space-y-5">
                <div className="flex flex-wrap gap-3 sm:gap-5">
                <div className="avatar">
                  <div className="w-44 rounded-3xl ">
                    <img src="https://daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                  </div>
                </div>

                <div className="card-bordered w-full px-10 py-5 border-gray-200 rounded-3xl h-fit">
                  <div className="card-title">
                    <h2 className="text-2xl">İrem Nur Erenel</h2>
                  </div>
                  <div className="card-body px-0">
                    <div className="flex flex-col space-y-2">
                      <div>
                        <div className="flex flex-wrap gap-3 sm:gap-5">
                          <div className="flex space-x-2">
                            <img src="/admin/icons/ageIcon.svg"></img>

                            <h2 className="text-lg">23</h2>
                          </div>
                          <div className="flex space-x-2">
                            <img src="/admin/icons/femaleIcon.svg"></img>

                            <h2 className="text-lg">Kadın</h2>
                          </div>
                          <div className="flex space-x-2">
                            <img src="/admin/icons/uniIcon.svg"></img>

                            <h2 className="text-lg">Lisans</h2>
                          </div>
                          <div className="flex space-x-2">
                            <img src="/admin/icons/jobIcon.svg"></img>

                            <h2 className="text-lg">Tasarımcı</h2>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div className="flex flex-wrap gap-3 sm:gap-5">
              <div className="card-bordered px-10 py-5 border-gray-200 rounded-3xl h-fit w-full lg:w-1/4">
                  <div className="card-title px-">
                    <h2 className="text-2xl">Seanslar </h2>
                  </div>
             <div className=" card-body px-0 flex flex-col space-y-2 font-bold">
             <a href="#">01.01.2024</a>
                  <a href="#">01.01.2024</a>
                  <a href="#">01.01.2024</a>
                  <a href="#" className="text-primary ">01.01.2024 </a>
                  <a href="#">01.01.2024</a>      <a href="#">01.01.2024</a>     <a href="#">01.01.2024</a>     <a href="#">01.01.2024</a>     <a href="#">01.01.2024</a>
             </div>
         
                </div>

                <div className="card-bordered w-full px-10 py-5 border-gray-200 rounded-3xl h-fit">
                  <div className="card-title">
                    <h2 className="text-2xl">Seanslar Detayları</h2>
                  </div>
                  <div className="card-body px-0">
             <p>Seanslar detayları burada olacak</p>
             <p>Lorem ipsum dolor sit amet consectetur. Sed nunc scelerisque quis convallis. Magna sagittis commodo arcu pellentesque mauris lobortis arcu leo. Sed risus diam eleifend sagittis tellus. Arcu nisl facilisis lectus lorem vulputate ultricies. Amet sit hendrerit duis pellentesque. </p>
             <p>Lorem ipsum dolor sit amet consectetur. Sed nunc scelerisque quis convallis. Magna sagittis commodo arcu pellentesque mauris lobortis arcu leo. Sed risus diam eleifend sagittis tellus. Arcu nisl facilisis lectus lorem vulputate ultricies. Amet sit hendrerit duis pellentesque. </p>
             <p>Lorem ipsum dolor sit amet consectetur. Sed nunc scelerisque quis convallis. Magna sagittis commodo arcu pellentesque mauris lobortis arcu leo. Sed risus diam eleifend sagittis tellus. Arcu nisl facilisis lectus lorem vulputate ultricies. Amet sit hendrerit duis pellentesque. </p>
                
                <div className="flex w-full justify-end">
                <a className="btn btn-primary btn-dm  float-right w-fit">Ödev Ekle</a>

                </div>
                
                  </div>
                </div>
              </div>

</div>                <div className="w-full lg:w-1/3">
<div className="card-bordered w-full px-10 py-5 border-gray-200 rounded-3xl h-fit">
                  <div className="card-title">
                    <h2 className="text-2xl">Eşleşme Formu</h2>
                  </div>
                  <div className="card-body px-0">
             <p>Seanslar detayları burada olacak</p>
             <p>Lorem ipsum dolor sit amet consectetur. Sed nunc scelerisque quis convallis. Magna sagittis commodo arcu pellentesque mauris lobortis arcu leo. Sed risus diam eleifend sagittis tellus. Arcu nisl facilisis lectus lorem vulputate ultricies. Amet sit hendrerit duis pellentesque. </p>
             <p>Lorem ipsum dolor sit amet consectetur. Sed nunc scelerisque quis convallis. Magna sagittis commodo arcu pellentesque mauris lobortis arcu leo. Sed risus diam eleifend sagittis tellus. Arcu nisl facilisis lectus lorem vulputate ultricies. Amet sit hendrerit duis pellentesque. </p>
         
                
           
                
                  </div>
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
