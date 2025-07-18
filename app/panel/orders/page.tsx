'use client'
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaPlus, FaSearch } from 'react-icons/fa'
import { format } from 'date-fns';

const Page = () => {
	const [blogsList, setBlogsList] = useState<any>([]);
	const [searchTerm, setSearchTerm] = useState('');

	useEffect(() => {
		axios
			.post('https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/orders/getorders')
			.then((response) => {
				console.log(response.data.body);
				setBlogsList(response.data.body);
			});
	}, []);

	const formatDate = (dateString: any) => {
		const date = new Date(dateString);
		return format(date, 'dd.MM.yyyy - H:mm ');
	};

	const filteredBlogs = blogsList.filter(
		(item: any) =>
			item.customers?.toLowerCase().includes(searchTerm.toLowerCase()) ||
		item.pharmacies?.[0]?.nameEn?.toLowerCase().includes(searchTerm.toLowerCase())
		||
			item.totalPrice?.toLowerCase().includes(searchTerm.toLowerCase())

			 

			
	);

	return (
		<>
			<main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
				<div className="max-w-7xl mx-auto px-8 py-10">
					<div className="flex items-center justify-between mb-8">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">الطلبات</h1>
						</div>
						<div className="flex items-center space-x-4 flex-row-reverse">
							<div className="relative">
								<span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
									<FaSearch />
								</span>
								<input
									type="text"
									className="pr-10 pl-4 py-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition w-64 text-right"
									placeholder="بحث عن الطلبات"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
								/>
							</div>
							<Link
								href="/panel/orders/new-order"
								className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
							>
								<FaPlus className="ml-2" />
								طلب جديد
							</Link>
						</div>
					</div>
					<div className="bg-white shadow rounded-lg overflow-hidden">
						<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										رقم الطلب
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										اسم العميل
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										السعر الكلي
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										العنوان
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										الحالة
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										تاريخ الإنشاء
									</th>
									<th className="px-6 py-3"></th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{filteredBlogs.map((item: any, index: any) => (
									<tr key={index} className="hover:bg-gray-50 transition cursor-pointer" onClick={() => (window.location.href = '/panel/orders/' + item._id)}>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{item.no}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{item.address && item.address.name}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{item.totalPrice}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{item.address && item.address.address}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
											<span className="badge badge-primary rounded-md text-xs">{item.status}</span>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{formatDate(item.createdAt)}</td>
										<td className="px-6 py-4 whitespace-nowrap"></td>
									</tr>
								))}
							</tbody>
						</table>
						{filteredBlogs.length === 0 && (
							<div className="p-8 text-center text-gray-400 text-sm">
								لا توجد طلبات.
							</div>
						)}
					</div>
				</div>
			</main>
		</>
	);
};

export default Page;
