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
			.post(        "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/categories/getcategories",
)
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
			          "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/categories/",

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
			<main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
				<div className="max-w-7xl mx-auto px-8 py-10">
					<div className="flex items-center justify-between mb-8">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">الفئات</h1>
						</div>
						<div className="flex items-center space-x-4 flex-row-reverse">
							<div className="relative">
								<span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
									<FaSearch />
								</span>
								<input
									type="text"
									className="pr-10 pl-4 py-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition w-64 text-right"
									placeholder="بحث عن الفئات"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
								/>
							</div>
							<Link
								href="/panel/categories/new-category"
								className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
							>
								<FaPlus className="ml-2" />
								فئة جديدة
							</Link>
						</div>
					</div>
					<div className="bg-white shadow rounded-lg overflow-hidden">
						<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										العنوان
									</th>
									<th className="px-6 py-3"></th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{filteredBlogs.map((item: any, index: any) => (
									<tr key={index} className="hover:bg-gray-50 transition">
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
											<span className="font-medium">{item.nameAr}</span>
											<span className="mx-2 text-gray-400">|</span>
											<span className="text-gray-500">{item.nameEn}</span>
										</td>
										<td className="px-6 py-4 whitespace-nowrap flex justify-start space-x-2 flex-row-reverse">
											<button
												onClick={() => {
													Swal.fire({
														title: "هل أنت متأكد؟",
														text: "لن تتمكن من التراجع عن هذا!",
														icon: "warning",
														showCancelButton: true,
														confirmButtonText: "نعم، احذفها!",
														cancelButtonText: "لا، إلغاء!",
													}).then((result) => {
														if (result.isConfirmed) {
															deletehandler(item);
														}
													});
												}}
												className="inline-flex items-center px-3 py-1 border border-red-500 text-red-500 rounded hover:bg-red-50 transition text-xs"
											>
												<FaRegTrashAlt className="ml-1" />
												حذف
											</button>
											<button
												onClick={() => {
													location.href = '/panel/categories/' + item._id;
												}}
												className="inline-flex items-center px-3 py-1 border border-blue-500 text-blue-500 rounded hover:bg-blue-50 transition text-xs"
											>
												<FaInfoCircle className="ml-1" />
												تفاصيل
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
						{filteredBlogs.length === 0 && (
							<div className="p-8 text-center text-gray-400 text-sm">
								لا توجد فئات.
							</div>
						)}
					</div>
				</div>
			</main>
		</>
	);
};

export default Page;
