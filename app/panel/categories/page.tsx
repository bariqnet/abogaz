'use client'
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaInfoCircle, FaPlus, FaRegTrashAlt, FaSearch } from 'react-icons/fa'
import Swal from 'sweetalert2';
import { apiFetch } from '@/app/lib/api';

const Page = () => {
	const [blogsList, setBlogsList] = useState<any>([]);
	const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

	useEffect(() => {
		let isMounted = true;
		apiFetch<{ items: any[] }>('/category?page=1&pageSize=200')
			.then((response) => {
				if (!isMounted) return;
				setBlogsList(response.items ?? []);
			})
			.catch((error) => {
				console.error(error);
			});
		return () => {
			isMounted = false;
		};
	}, []);

	const filteredBlogs = blogsList.filter((item: any) =>
		item.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
		item.nameAr.toLowerCase().includes(searchTerm.toLowerCase())
	);


	var deletehandler = async (item:any) => {
		setLoading(true); 

		try {
			const response = await apiFetch(`/category/${item._id}`, {
				method: "PUT",
				body: { isActive: false },
			});
			const message =
				typeof response === "string" ? response : (response as any)?.message;
			if (message && !(response as any)?._id) {
				Swal.fire({
					title: "Error",
					text: message,
					icon: "error",
					confirmButtonText: "Ok",
				});
				return;
			}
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
		} catch (error) {
			const message = error instanceof Error ? error.message : "An error occured";
			Swal.fire({
				title: "Error",
				text: message,
				icon: "error",
				confirmButtonText: "Ok",
			});
		} finally {
			setLoading(false);
		}
	  };

	return (
		<>
			<main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
				<div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
					<div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">الفئات</h1>
						</div>
						<div className="flex flex-col gap-3 sm:flex-row-reverse sm:flex-wrap sm:items-center sm:gap-4 sm:space-x-reverse">
							<div className="relative w-full sm:w-64">
								<span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
									<FaSearch />
								</span>
								<input
									type="text"
									className="w-full rounded-md border border-gray-300 bg-white py-2 pl-4 pr-10 text-right transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
									placeholder="بحث عن الفئات"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
								/>
							</div>
							<Link
								href="/panel/categories/new-category"
								className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 sm:w-auto"
							>
								<FaPlus className="ml-2" />
								فئة جديدة
							</Link>
						</div>
					</div>
					<div className="overflow-x-auto rounded-lg bg-white shadow">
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
