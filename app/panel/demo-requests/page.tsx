'use client'
import { gql, useQuery } from '@apollo/client';
import Link from 'next/link';
import React from 'react'
import { FaEllipsisV, FaPlus, FaSearch, FaTrash } from 'react-icons/fa'


const GET_User = gql`

  query GetUsers {
    getUsers {
      _id
    fullName
    email
    isActive
    role
    imgUrl
    videoUrl
    desc
    title

  }
  
}


`;
const Page = () => {
	const usersList = useQuery(GET_User);

	
  return (
<>

		<main className="drawer-content">
			<div className="flex flex-col  w-full px-4 py-6 sm:px-6 lg:px-10">
		
		<div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between my-6 sm:my-10 ' >
			<div>
			<h2 className="card-title">
							<a className="link-hover link text-4xl">Demo Requests</a>
						</h2>
			</div>


						<div className="flex flex-wrap gap-3 sm:gap-5 ">
						<label className="input  shadow-sm flex items-center gap-2">
							<div className='text-primary'><FaSearch ></FaSearch> </div>
  <input type="text" className="grow" placeholder="Search" />
</label>		

		{/* <div className="flex flex-wrap gap-3 sm:gap-5 ">
      
      <Link
        href="/panel/consultants/new-consultant"
        className="btn btn-primary"
      >
     <FaPlus />
      </Link>
    </div>	 */}
	
	
			</div>

		</div>
		
				<section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
				
					<div className="overflow-x-auto">
						<table className="table ">
							<thead>
								<tr>
									<th> Name</th>
									<th>Company Name</th>
									<th>email</th>
									<th>Status</th>
									<th></th>

								</tr>
								</thead>
							<tbody>
							{usersList.data?.getUsers.map((item: any,index:any) => (

<tr key={index}>
<td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
<span className='uppercase'>   {item.fullName[0]}</span>
</div>
</div>{item.fullName}</div></td>
<td>{item.title}</td>
<td>
{item.email}
</td>
<td> {item.isActive ? 'Active' : 'Pasif'}</td>
<td><a onClick={()=>{}} className='text-primary'> <FaTrash></FaTrash> </a></td>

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