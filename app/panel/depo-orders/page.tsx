'use client'
import React, { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { format } from 'date-fns';
import UseAuthStore from '@/app/store';
import { apiFetch, getStoredToken } from '@/app/lib/api';

const Page = () => {
	    const userStore = UseAuthStore();

		
	const [blogsList, setBlogsList] = useState<any>([]);
	const [searchTerm, setSearchTerm] = useState('');

	useEffect(() => {
		const token = getStoredToken();
		apiFetch<{ items: any[] }>('/order?page=1&pageSize=200', { token })
			.then((response) => {
				setBlogsList(response.items ?? []);
			})
			.catch((error) => {
				console.error(error);
			});
	}, []);

	const formatDate = (dateString: any) => {
		const date = new Date(dateString);
		return format(date, 'dd.MM.yyyy - H:mm ');
	};

	const filteredBlogs = blogsList.filter((item: any) => {
		const text = searchTerm.toLowerCase();
		return (
			item.user?.fullName?.toLowerCase().includes(text) ||
			item.status?.toLowerCase().includes(text) ||
			String(item.totalPrice ?? '').toLowerCase().includes(text)
		);
	});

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
										.filter((order: any) => {
											if (!userStore.user?._id) return true;
											return (
												order.vendorId === userStore.user._id ||
												order.status === "pending"
											);
										})
										.map((order: any, index: number) => (
											<tr
												key={index}
												onClick={() =>
													(window.location.href = '/panel/depo-orders/' + order._id)
												}
											>
												<td>{order._id}</td>
												<td>{order.user?.fullName}</td>
												<td>{order.totalPrice}</td>
												<td>{order.address && order.address.address}</td>
												<td>
													<div
														className={`badge rounded-md text-xs ${
															order.status === 'pending'
																? 'badge-info'
																: order.status === 'accepted'
																? 'badge-success'
																: order.status === 'delivered'
																? 'badge-primary'
																: 'badge-ghost'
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
