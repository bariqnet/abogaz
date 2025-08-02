'use client'
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaInfoCircle, FaPlus, FaRegTrashAlt, FaSearch } from 'react-icons/fa'
import Swal from 'sweetalert2';

const Page = () => {
	const [customersList, setCustomersList] = useState<any[]>([]);
	const [searchTerm, setSearchTerm] = useState<string>('');

	// Filter customers based on search term
	const filteredCustomers = customersList.filter((customer) =>
		customer.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
		customer.email?.toLowerCase().includes(searchTerm.toLowerCase())
	);

	// Function to handle customer deletion
	const deletehandler = async (customer: any) => {
		try {
			// Replace with your actual delete API endpoint and payload
			await axios.post('https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/users/deleteuser', {
				id: customer._id,
			});
			// Remove the deleted customer from the list
			setCustomersList((prev) => prev.filter((c) => c._id !== customer._id));
			Swal.fire('تم الحذف!', 'تم حذف العميل بنجاح.', 'success');
		} catch (error) {
			Swal.fire('خطأ!', 'حدث خطأ أثناء حذف العميل.', 'error');
		}
	};

	useEffect(() => {
		axios.post('https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/users/getusers',{limit:1000}).then((response) => {
			// Adjust parsing as per your API response
 			// Assuming response.data.body is a JSON string
			console.log(response.data);
			setCustomersList(JSON.parse(response.data.body).results);
		});
	}, []);

	return (


 
		<>
			<main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
				<div className="max-w-7xl mx-auto px-8 py-10">
					<div className="flex items-center justify-between mb-8">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">العملاء</h1>
						</div>
						<div className="flex items-center space-x-4 flex-row-reverse">
							<div className="relative">
								<span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
									<FaSearch />
								</span>
								<input
									type="text"
									className="pr-10 pl-4 py-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition w-64 text-right"
									placeholder="بحث عن العملاء"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
								/>
							</div>
							<Link
								href="/panel/customers/new-customer"
								className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
							>
								<FaPlus className="ml-2" />
								عميل جديد
							</Link>
						</div>
					</div>
					<div className="bg-white shadow rounded-lg overflow-hidden">
						<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										الاسم</th>
									
												<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
													الحالة
												</th>
												<th className="px-6 py-3"></th>
											</tr>
										</thead>
										<tbody className="bg-white divide-y divide-gray-200">
											{filteredCustomers.map((item: any, index: number) => (
												<tr key={index} className="hover:bg-gray-50 transition">
													<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">
														{item.fullName}
													</td>
													<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
														{item.email}
													</td>
													<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
														{item.createdAt}
													</td>
													<td className="px-6 py-4 whitespace-nowrap text-sm text-right">
														<span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${item.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
															{item.isActive ? 'نشط' : 'غير نشط'}
														</span>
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
																location.href = '/panel/customers/' + item._id;
															}}
															className="inline-flex items-center px-3 py-1 border border-indigo-500 text-indigo-500 rounded hover:bg-indigo-50 transition text-xs"
														>
															<FaInfoCircle className="ml-1" />
															تفاصيل
														</button>
													</td>
												</tr>
											))}
										</tbody>
									</table>
									{filteredCustomers.length === 0 && (
										<div className="p-8 text-center text-gray-400 text-sm">
											لا توجد عملاء.
										</div>
									)}
								</div>
							</div>
						</main>
		</>
	)
}

export default Page

			 
 
