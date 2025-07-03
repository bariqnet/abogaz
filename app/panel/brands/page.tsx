'use client'
import axios from 'axios';
import { set } from 'date-fns';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { FaEdit, FaEllipsisV, FaPlus, FaRegTrashAlt, FaSearch } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Page = () => {
	const [blogsList, setBlogsList] = useState<any[]>([]);
	const [searchTerm, setSearchTerm] = useState('');
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		axios
			.post('https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/brands/getbrands')
			.then((response) => {
				setBlogsList(response.data.body);
			});
	}, []);

	const filteredList = blogsList.filter((item) => {
		const search = searchTerm.toLowerCase();
		const nameEn = item.nameEn?.toLowerCase() || '';
		const nameAr = item.nameAr?.toLowerCase() || '';
		return nameEn.includes(search) || nameAr.includes(search);
	});


	const deleteHandler = async (id:any) => {
 		setLoading(true);
		try {
		  // Using PUT for updating the brand
		  const response = await axios.put(
			`https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/brands/`,
			{_id:id,data:{isActive:false}},
			{
			  headers: {
				"Content-Type": "application/json",
			  },
			}
		  );
		  console.log(response.data);
		  if (response.data.statusCode && response.data.statusCode !== 200) {
			Swal.fire({
			  title: "Error",
			  text: "An error occurred",
			  icon: "error",
			  confirmButtonText: "Ok",
			});
		  } else {
			Swal.fire({
			  title: "Success",
			  text: "Item deleted successfully",
			  icon: "success",
			  confirmButtonText: "Ok",
			}).then((result) => {
			  if (result.isConfirmed) {
	 
				setBlogsList(blogsList.filter((item) => item._id !== id));
			  }
			});
		  }
		} catch (error) {
		  console.error(error);
		  Swal.fire({
			title: "Error",
			text: "An error occurred",
			icon: "error",
			confirmButtonText: "Ok",
		  });
		} finally {
		  setLoading(false);
		}
	  };


	return (
		<>
			<main className="drawer-content">
				<div className="flex flex-col w-screen sm:w-full p-10">
					<div className="flex flex-row w-full justify-between my-10">
						<div>
							<h2 className="card-title">
								<a className="link-hover link text-4xl">Brands</a>
							</h2>
						</div>

						<div className="flex space-x-5">
							<label className="input shadow-sm flex items-center gap-2">
								<div className="text-primary">
									<FaSearch />
								</div>
								<input
									type="text"
									className="grow"
									placeholder="Search"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
								/>
							</label>
							<div className="flex space-x-5">
								<Link href="/panel/brands/new-brand" className="btn btn-primary">
									<FaPlus />
								</Link>
							</div>
						</div>
					</div>

					<section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
						<div className="overflow-x-auto">
							<table className="table">
								<thead>
									<tr>
										<th>Title</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{filteredList.map((item, index) => (
										<tr key={index}>
											<td>
												{item.nameEn} - {item.nameAr}
											</td>
											{/* <td><a href='/panel/myusers/irem'> <FaEllipsisV /> </a></td> */}
											<td className='flex space-x-2'>
												<div  onClick={() =>{
													Swal.fire({
														title: 'Are you sure?',
														text: 'You will not	be able to recover this item!',
														icon: 'warning',
														showCancelButton: true,
														confirmButtonText: 'Yes, delete it!',
														cancelButtonText: 'No, keep it',
													}).then((result) => {
														if (result.isConfirmed) {
															deleteHandler(item._id);
														}
													});
									 
												} } className='cursor-pointer'>
													 
														<FaRegTrashAlt />
												 
												</div>
												<Link href={`/panel/brands/${item._id}`}>
													<FaEdit />	
												</Link>
											</td>
										</tr>
									))}
									{/* Additional static rows or comments */}
								</tbody>
							</table>
						</div>
					</section>
				</div>
			</main>
		</>
	);
};

export default Page;
