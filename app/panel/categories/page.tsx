'use client'
import axios from 'axios';
import Link from 'next/link';
import Router from 'next/router';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaPlus, FaSearch } from 'react-icons/fa'

const Page = () => {
	const router = Router;
	const [blogsList, setBlogsList] = useState<any>([]);
	const [searchTerm, setSearchTerm] = useState('');

	useEffect(() => {
		axios
			.post('https://r0gztdbog9.execute-api.us-east-1.amazonaws.com/dev/category/getcategories')
			.then((response) => {
				setBlogsList(response.data.body);
			});
	}, []);

	const filteredBlogs = blogsList.filter((item: any) =>
		item.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
		item.nameAr.toLowerCase().includes(searchTerm.toLowerCase())
	);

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
							<table className="table ">
								<thead>
									<tr>
										<th> Title</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{filteredBlogs.map((item: any, index: any) => (
										<tr
											onClick={() => {
												location.href = '/panel/categories/' + item._id;
											}}
											key={index}
										>
											<td>
												{item.nameEn} - {item.nameAr}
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
