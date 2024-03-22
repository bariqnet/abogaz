'use client'
import { gql, useQuery } from '@apollo/client';
import Link from 'next/link';
import React from 'react'
import { FaEllipsisV, FaPlus, FaSearch } from 'react-icons/fa'


const GET_Blogs = gql`

  query getBlogs {
	getBlogs {
    name
    img
    category
    isActive
    _id
	createdAt
  }
  
}


`;
const Page = () => {
	const blogsList = useQuery(GET_Blogs);

	
  return (
<>

		<main className="drawer-content">
			<div className="flex flex-col  w-screen sm:w-full p-10">
		
		<div className='flex flex-row w-full   justify-between  my-10 ' >
			<div>
			<h2 className="card-title">
							<a className="link-hover link text-4xl">Makaleler</a>
						</h2>
			</div>


						<div className="flex space-x-5 ">
						<label className="input  shadow-sm flex items-center gap-2">
							<div className='text-primary'><FaSearch ></FaSearch> </div>
  <input type="text" className="grow" placeholder="Arama" />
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
									<th> Unvan</th>
									<th>Kategori</th>
									<th>Tarih</th>
									<th>Durum</th>
									<th></th>

								</tr>
								</thead>
							<tbody>
							{blogsList.data?.getBlogs.map((item: any,index:any) => (

<tr key={index}>
<td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
<span className='uppercase'>   {item.title}</span>
</div>
</div>{item.category}</div></td>
<td>
{item.createdAt}
</td>
<td> {item.isActive ? 'Aktif' : 'Pasif'}</td>
<td><a href='/panel/myusers/irem'> <FaEllipsisV></FaEllipsisV> </a></td>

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