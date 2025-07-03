'use client'
import axios from 'axios';
import { set } from 'date-fns';
import Link from 'next/link';
import Router from 'next/router';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaInfo, FaInfoCircle, FaPlus, FaRegTrashAlt, FaSearch } from 'react-icons/fa'
import Swal from 'sweetalert2';

const Page = () => {
	const router = Router;
	const [blogsList, setBlogsList] = useState<any>([]);
	const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

	useEffect(() => {
		axios
			.post('https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/category/getcategories')
			.then((response) => {
				setBlogsList(response.data.body);
			});
	}, []);

	const filteredBlogs = blogsList.filter((item: any) =>
		item.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
		item.nameAr.toLowerCase().includes(searchTerm.toLowerCase())
	);


	var deletehandler = async (item:any) => {
		setLoading(true); 

		var category =item;
		category.isActive=false;
		console.log( {"_id": category._id,"data": category},  );
		try {
		  try {
			const response = await axios.put(
			  "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/category",
			  {"_id": category._id,"data": category},   
			  {
				headers: {
				  "Content-Type": "application/json",
				},
			  }
			);
			console.log('delete',response.data);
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

					setBlogsList(blogsList.filter((blog: any) => blog._id !== item._id));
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

	return (
		<>
			<main className="drawer-content">
				<div className="flex flex-col  w-screen sm:w-full p-10">
					<div className='flex flex-row w-full   justify-between  my-10 '>
						<div>
							<h2 className="card-title">
								<a className="link-hover link text-4xl">Categories</a>
							</h2>
						</div>
						<div className="flex space-x-5 ">
							<label className="input shadow-sm flex items-center gap-2">
								<div className='text-primary'>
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
							<div className="flex space-x-5 ">
								<Link
									href="/panel/categories/new-category"
									className="btn btn-primary"
								>
									<FaPlus />
								</Link>
							</div>
						</div>
					</div>
					<section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
						<div className="overflow-x-auto">
							<table className="table table-zebra ">
								<thead>
									<tr>
										<th> Title</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{filteredBlogs.map((item: any, index: any) => (
										<tr
											
											key={index}
										>
											<td>
												{item.nameEn} - {item.nameAr}
											</td>
											<td className='flex justify-end space-x-2'>
											<button
													onClick={() => {
														Swal.fire({
															title: "Are you sure?",
															text: "You won't be able to revert this!",
															icon: "warning",
															showCancelButton: true,
															confirmButtonText: "Yes, delete it!",
															cancelButtonText: "No, cancel!",
														}).then((result) => {
															if (result.isConfirmed) {
																deletehandler(item);
															}
														});
													 
													}}
													className="btn btn-error  btn-outline  rounded-sm btn-xs"	
												>
												<FaRegTrashAlt/>	
												</button>
												<button
													onClick={() => {
														location.href = '/panel/categories/' + item._id;
													}}
													className="btn btn-primary btn-outline  rounded-sm btn-xs"	
												>
												<FaInfoCircle/>	
												</button>

											</td>
										</tr>
									))}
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
