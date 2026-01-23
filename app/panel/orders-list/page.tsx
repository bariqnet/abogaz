'use client'
import React, { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { format } from 'date-fns';
import { apiFetch, getStoredToken } from '@/app/lib/api';

const Page = () => {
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
				<div className="flex w-full flex-col px-4 py-6 sm:px-6 lg:px-10">
					<div className="my-6 flex flex-col gap-4 sm:my-10 sm:flex-row sm:items-center sm:justify-between">
						<h2 className="card-title">
							<a className="link-hover link text-4xl">Orders</a>
						</h2>
						<div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
							<label className="input flex w-full items-center gap-2 shadow-sm sm:w-auto">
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
							{/* <div className="flex flex-wrap gap-3 sm:gap-5">
								<Link href="/panel/blogs/new-blog" className="btn btn-primary">
									<FaPlus />
								</Link>
							</div> */}
						</div>
					</div>
					<section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
						<div className="overflow-x-auto">
							<table className="table">
								<thead>
									<tr>
										<th>No.</th>
										<td> Items Count</td>
          

           
										<th>Status</th>
										<th>Created Date</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{filteredBlogs.map((item: any, index: any) => (
										<tr key={index} onClick={() => (window.location.href = '/panel/orders-list/' + item._id)}>
											<td>#{item._id}</td>
											<td>{item.items?.length ?? 0} pcs</td>
								
											<td>
												<div className="badge badge-primary rounded-md text-xs">{item.status}</div>
											</td>
											<td>{formatDate(item.createdAt)}</td>
											<td></td>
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
