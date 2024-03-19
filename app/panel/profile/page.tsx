import Link from "next/link";
import React from "react";
import {
  FaArrowAltCircleLeft,
  FaEllipsisV,
  FaEnvelope,
  FaSearch,
} from "react-icons/fa";

const Page = () => {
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
                        <img src="https://daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                      </div>
                    </div>

                    <div className="card w-full px-10 py-5 border-gray-200 rounded-3xl h-fit">
                      <div className="card-title">
                        <h2 className="text-2xl">İrem Nur Erenel</h2>
                      </div>
                      <div className="card-body px-0">
                        <div className="flex space-x-2">
                          <span>Psikolog </span>{" "}
                          <span className="text-primary font-bold">
                            {" "}
                            WellZone
                          </span>
                        </div>
                        <div className="flex w-full space-x-10  justify-between ">
                          <Link href={'/panel/profile/edit-profile'}  className="btn btn-ms btn-neutral.200">
                            Profil Düzenle{" "}
                          </Link>

                          <div className="flex space-x-3 ">
                            <div className="bg-secondary rounded-full text-primary text-2xl p-3">
                              <FaEnvelope></FaEnvelope>
                            </div>
                            <div className="flex flex-col">
                              <h2 className="text-gray-400 font-bold">EMAIL</h2>
                              <h2 className="  font-bold">
                                bigwindadmin@mail.com
                              </h2>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <hr />
                  <h2 className="card-title">Hakkında</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum
                  </p>
                  <h2 className="card-title">Eğitim</h2>
                  <p>
                    İstanbul Medipol Üniversitesi Eğitim Fakültesi - Psikolojik
                    Danışmanlık ve Rehberlik (İngilizce Lisans)
                  </p>
                  <h2 className="card-title">Sertifikalar</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum
                  </p>
                  <h2 className="card-title">
                    Uzmanlık Ve Danışmanlık Alanları
                  </h2>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum
                  </p>
                  ot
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
