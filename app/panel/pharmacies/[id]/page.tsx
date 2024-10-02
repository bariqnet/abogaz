"use client";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";
import {
  FaBox,
  FaEllipsisV,
  FaGlobe,
  FaMapMarked,
  FaMapPin,
  FaPhone,
  FaPhoneAlt,
  FaPlus,
  FaRegAddressBook,
  FaRegAddressCard,
  FaRegBookmark,
  FaRegEnvelope,
  FaRegMap,
  FaRegUser,
  FaSearch,
  FaSuitcase,
  FaUser,
  FaUserAlt,
} from "react-icons/fa";
import { format } from 'date-fns';
import { Editor } from "@tinymce/tinymce-react";

import { uploadData } from "aws-amplify/storage";

import Swal from "sweetalert2";
import axios from "axios";
import User from "@/models/User";
import { useParams } from "next/navigation";
const Page = () => {
  const [pharmacy, setPharmacy] = useState<any>();
  const [citiesList, setCitiesList] = useState<any>([]);
  const [areas, setAreas] = useState<any>([]);
  const [orders, setOrders] = useState<any>([]);

  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    try {
      axios
        .post(
          "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/orders/getorders",
          { pharmacyId: id }
        )
        .then((response) => {
          console.log(response.data.body[0]);
          setOrders(response.data.body);

          setLoading(false);
        });
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    try {
      axios
        .post(
          "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/categories/getcategories",
          { id: id }
        )
        .then((response) => {
          console.log(response.data.body[0]);
          setPharmacy(response.data.body[0]);

          setLoading(false);
        });
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    try {
      axios
        .post(
          "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/cities/getcities"
        )
        .then((response) => {
          console.log(response.data.body);
          setCitiesList(response.data.body);

          setLoading(false);
        });
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    try {
      axios
        .post(
          "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/areas/getareas"
        )
        .then((response) => {
          console.log(response.data.body);
          setAreas(response.data.body);

          setLoading(false);
        });
    } catch (error) {
      console.error(error);
    }
  }, []);

  var savehandler = async () => {
    setLoading(true);
    console.log("customer", pharmacy);
    try {
      try {
        const response = await axios.put(
          "https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/categories",
          { _id: id, data: pharmacy },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        console.log(response.data);
        if (response.data.statusCode !== 200) {
          setLoading(false);

          Swal.fire({
            title: "Error",
            text: "An error occured",
            icon: "error",
            confirmButtonText: "Ok",
          });
          return;
        } else {
          setLoading(false);

          Swal.fire({
            title: "Success",
            text: "Item created successfully",
            icon: "success",
            confirmButtonText: "Ok",
          }).then((result) => {
            if (result.isConfirmed) {
              window.location.href = "/panel/categories";
            }
          });
        }
      } catch (error) {
        setLoading(false);

        console.error(error);
        console.log(error);
      }
    } catch (error) {
      setLoading(false);

      Swal.fire({
        title: "Error",
        text: "An error occured",
        icon: "error",
        confirmButtonText: "Ok",
      });
    }
  };

  const formatDate = (dateString:any) => {
    const date = new Date(dateString);
    return format(date, 'dd.MM.yyyy - H:mm ');
  };


  if (loading) {
    <div className="flex w-full h-screen justify-center items-center  ">
      <span className="loading loading-ring loading-lg text-primary "></span>
    </div>;
  }

  return (
    <>
      <main className="drawer-content">
        <div className="flex flex-col  w-screen sm:w-full p-10">
          <div className=" flex w-full">
            <div className="flex flex-col space-y-10 w-full">
              <div className="w-full ">
                <div className="sm:card-body flex-col w-full  ">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 w-full">
                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg font-normal">
                          Title (Ar)
                        </h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg "
                          value={pharmacy?.nameAr}
                          onChange={(e) =>
                            setPharmacy({ ...pharmacy, nameAr: e.target.value })
                          }
                        />{" "}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg font-normal">
                          Title (En)
                        </h2>
                        <input
                          type="text"
                          placeholder="Type here"
                          className="input input-bordered w-full max-w-lg"
                          value={pharmacy?.nameEn}
                          onChange={(e) =>
                            setPharmacy({ ...pharmacy, nameEn: e.target.value })
                          }
                        />{" "}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg font-normal">City</h2>
                        <select
                          className="input input-bordered w-full max-w-lg"
                          value={pharmacy?.city}
                          onChange={(e) =>
                            setPharmacy({ ...pharmacy, city: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
                      <div className="flex-col w-full space-y-2 ">
                        <h2 className="card-title text-lg font-normal">Area</h2>
                        <select
                          className="input input-bordered w-full max-w-lg"
                          value={pharmacy?.area}
                          onChange={(e) =>
                            setPharmacy({ ...pharmacy, area: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="divider"></div>
        
          <section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
				
        <div className="overflow-x-auto">
          <table className="table ">
            <thead>
              <tr>
                <th> No.</th>
        
                <th>Customer Name</th>
                 <th>Total Price</th>
                <th>Address</th>
                <th>Status</th>
                <th>Created Date</th>

                <th></th>

              </tr>
              </thead>
            <tbody>
            {orders.map((item: any,index:any) => (

<tr key={index}>


<td>
{item.title}
</td>	
<td>
{item.category}
</td>
 
<td> {item.isActive ? 'Active' : 'Pasif'}</td>
{/* <td><a href='/panel/myusers/irem'> <FaEllipsisV></FaEllipsisV> </a></td> */}

</tr> 

          
                 ))}
            {/* <tr>
                <td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
  <span>SY</span>
</div>
</div> İrem Nur</div></td>
                <td>Erenel</td>
                <td>
                eiremnur28@gmail.com
                </td>
                <td><a href='/panel/myusers/irem' className='link-primary   underline'> Detaylar</a> </td>

<td><a href='/panel/myusers/irem'> <FaEllipsisV></FaEllipsisV> </a></td>

              </tr> */}
            
            </tbody>
          </table>
        </div>
      </section>


        </div>
        <div className="sm:card-body flex  flex-col sm:flex-row  justify-end  space-y-5 sm:space-y-0 sm:space-x-5">
          <Link
            href={"/panel/sliders"}
            className="btn btn-outline w-full sm:btn-wide "
          >
            Cancels
          </Link>
          <button
            onClick={() => savehandler()}
            className="btn btn-primary w-full sm:btn-wide"
            disabled={loading}
          >
            Save
          </button>
        </div>
      </main>
    </>
  );
};

export default Page;
