'use client'
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaPlus, FaSearch } from 'react-icons/fa'
import { buildApiUrl } from '@/app/lib/api';

 
const Page = () => {
	const [blogsList, setBlogsList] = useState<any>([]);

	useEffect(() => {
	 axios.get(buildApiUrl('/email-subscriptions')).then((response) => {
		console.log(JSON.parse(response.data.body))
		setBlogsList(JSON.parse(response.data.body));
	}
	);
	}
	, []);
 
  return (
<>

		<main className="drawer-content">
			<div className="flex flex-col  w-full px-4 py-6 sm:px-6 lg:px-10">
		
		<div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between my-6 sm:my-10 ' >
			<div>
			<h2 className="card-title">
							<a className="link-hover link text-4xl">Email Subscription List</a>
						</h2>
			</div>


						<div className="flex flex-wrap gap-3 sm:gap-5 ">
						<label className="input  shadow-sm flex items-center gap-2">
							<div className='text-primary'><FaSearch ></FaSearch> </div>
  <input type="text" className="grow" placeholder="Search" />
</label>				<div className="flex flex-wrap gap-3 sm:gap-5 ">
      
      <Link
        href="/panel/sliders/new-slider"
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
									<th> Email</th>
								 
						 

								</tr>
								</thead>
							<tbody>
							{blogsList .map((item: any,index:any) => (

<tr key={index}>
	
	
<td>
{item.email}
</td> 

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
		</main>



</>
  )
}

export default Page
