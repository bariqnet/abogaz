'use client'
import axios from 'axios';
 import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaPlus, FaSearch } from 'react-icons/fa'
import { format } from 'date-fns';
import { Router } from 'next/router';

 
const Page = () => {
	const [blogsList, setBlogsList] = useState<any>([]);

	useEffect(() => {
	 axios.post('https://cnloyesyeb.execute-api.us-east-1.amazonaws.com/dev/orders/getorders').then((response) => {
		console.log('orders:',response.data.body )
		setBlogsList(response.data.body );
	}
	);
	}
	, []);

	const formatDate = (dateString:any) => {
		const date = new Date(dateString);
		return format(date, 'dd.MM.yyyy - H:mm ');
	  };

 
  return (
<>

		<main className="drawer-content">
			<div className="flex flex-col  w-screen sm:w-full p-10">
		
		<div className='flex flex-row w-full   justify-between  my-10 ' >
			<div>
			<h2 className="card-title">
							<a className="link-hover link text-4xl">Orders</a>
						</h2>
			</div>


						<div className="flex space-x-5 ">
						<label className="input  shadow-sm flex items-center gap-2">
							<div className='text-primary'><FaSearch ></FaSearch> </div>
  <input type="text" className="grow" placeholder="Search" />
</label>				<div className="flex space-x-5 ">
      
      <Link
        href="/panel/blogs/new-blog"
        className="btn btn-primary"
      >
     <FaPlus />
      </Link>
    </div>			</div>

		</div>
		
				<section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
				
					<div className="overflow-x-auto">
						<table className="table ">
							<thead>
								<tr>
									<th> No.</th>
					
									<th>Customer Name</th>
									<th>Pharmacy</th>
									<th>Total Price</th>
									<th>Address</th>
									<th>Status</th>
									<th>Created Date</th>

									<th></th>

								</tr>
								</thead>
							<tbody>
							{blogsList.map((item: any,index:any) => (

<tr key={index} onClick={()=>window.location.href='/panel/orders/'+item._id}>
	
	
<td>
{item.no}
</td>
<td>
{item.title}
</td>	
<td>
{item.address}
</td>
<td>
{item.pharmacies.length > 0 ? item.pharmacies[0].nameEn : 'No Pharmacy'}
</td>
<td> {item.isActive ? 'Active' : 'Pasif'}</td>
{/* <td><a href='/panel/myusers/irem'> <FaEllipsisV></FaEllipsisV> </a></td> */}

<td>{item.address}</td>
<td><div className='badge badge-primary rounded-md text-xs'>{item.status}</div></td>
<td>{formatDate(item.createdAt)}</td>
</tr> 

            
                   ))}
							
							
							</tbody>
						</table>
					</div>
				</section>
	

			</div>
		</main>



</>
  )
}

export default Page