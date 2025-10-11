'use client'
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaPlus, FaSearch } from 'react-icons/fa'
import { format } from 'date-fns';
import UseAuthStore from '@/app/store';

const Page = () => {
	    const userStore = UseAuthStore();

		
	const [blogsList, setBlogsList] = useState<any>([]);
	const [searchTerm, setSearchTerm] = useState('');

	useEffect(() => {
		axios
			.post('https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/orders/getorders')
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
			<main className="drawer-content">
				<div className="flex flex-col w-screen sm:w-full p-10">
					<div className="flex flex-row w-full justify-between my-10">
						<h2 className="card-title">
							<a className="link-hover link text-4xl">Orders</a>
						</h2>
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
								<Link href="/panel/blogs/new-blog" className="btn btn-primary">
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
										<th>No.</th>
										<th>Customer Name</th>
 										<th>Total Price</th>
										<th>Address</th>
										<th>Status</th>
										<th>Created Date</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{filteredBlogs
										.filter((order: any) =>
											order.items?.some(
												(item: any) =>
												item.product.vendorDetails  &&	item.product.vendorDetails.vendorName === userStore.user?.fullName
											)
										)
										.map((order: any, index: number) => (
											<tr
												key={index}
												onClick={() =>
													(window.location.href = '/panel/depo-orders/' + order._id)
												}
											>
												<td>{index+1}</td>
												<td>{order.address && order.address.name}</td>
												<td>{order.totalPrice}</td>
												<td>{order.address && order.address.address}</td>
												<td>
													<div
														className={`badge rounded-md text-xs ${
															order.status === 'pending'
																? 'badge-info'
																: order.status === 'preparing'
																? 'badge-info'
																: order.status === 'ready to pick'
																? 'badge-success'
																: order.status === 'Canceled'
																? 'badge-error'
																: 'badge-primary'
														}`}
													>
														{order.status}
													</div>
												</td>
												<td>{formatDate(order.createdAt)}</td>
												<td></td>
											</tr>
										))
									}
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
