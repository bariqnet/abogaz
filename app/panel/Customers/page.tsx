'use client'
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaPlus, FaSearch } from 'react-icons/fa'

const Page = () => {
	const [customersList, setCustomersList] = useState<any[]>([]);

	useEffect(() => {
		axios.get('https://your-api-endpoint/customers').then((response) => {
			// Adjust parsing as per your API response
			setCustomersList(JSON.parse(response.data.body));
		});
	}, []);

	return (
		<>
			<main className="drawer-content">
				<div className="flex flex-col  w-screen sm:w-full p-10">
					<div className='flex flex-row w-full   justify-between  my-10 ' >
						<div>
							<h2 className="card-title">
								<a className="link-hover link text-4xl">Customers</a>
							</h2>
						</div>
						<div className="flex space-x-5 ">
							<label className="input  shadow-sm flex items-center gap-2">
								<div className='text-primary'><FaSearch /></div>
								<input type="text" className="grow" placeholder="Search" />
							</label>
							<div className="flex space-x-5 ">
								<Link
									href="/panel/customers/new-customer"
									className="btn btn-primary"
								>
									<FaPlus />
								</Link>
							</div>
						</div>
					</div>
					<section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
						<div className="overflow-x-auto">
							<table className="table ">
								<thead>
									<tr>
										<th>Name</th>
										<th>Email</th>
										<th>Created Date</th>
										<th>Status</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{customersList.map((item: any, index: number) => (
										<tr key={index}>
											<td>{item.name}</td>
											<td>{item.email}</td>
											<td>{item.createdAt}</td>
											<td>{item.isActive ? 'Active' : 'Inactive'}</td>
											<td>
												<a href={`/panel/customers/${item.id}`}>
													<FaEllipsisV />
												</a>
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
	)
}

export default Page
