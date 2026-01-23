'use client'
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaInfoCircle, FaPlus, FaRegTrashAlt, FaSearch } from 'react-icons/fa'
import Swal from 'sweetalert2';
import { apiFetch, getStoredToken } from '@/app/lib/api';

const Page = () => {
	const [customersList, setCustomersList] = useState<any[]>([]);
	const [searchTerm, setSearchTerm] = useState<string>('');
	const [roleFilter, setRoleFilter] = useState<'all' | 'vendor' | 'user' | 'pending_vendor'>('all');
	const [loading, setLoading] = useState(false);

	// Filter customers based on search term
	const filteredCustomers = customersList.filter((customer) =>
		customer.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
		customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
		customer.phoneNumber?.toLowerCase().includes(searchTerm.toLowerCase())
	);

	// Function to handle customer deletion
	const deletehandler = async (customer: any) => {
		try {
			const token = getStoredToken();
			await apiFetch(`/users/${customer._id}`, {
				method: "PUT",
				body: { isActive: false },
				token,
			});
			// Remove the deleted customer from the list
			setCustomersList((prev) => prev.filter((c) => c._id !== customer._id));
			Swal.fire('تم الحذف!', 'تم حذف العميل بنجاح.', 'success');
		} catch (error) {
			Swal.fire('خطأ!', 'حدث خطأ أثناء حذف العميل.', 'error');
		}
	};

	const confirmVendor = async (customer: any) => {
		const token = getStoredToken();
		if (!token) return;
		try {
			setLoading(true);
			const response = await apiFetch(`/users/${customer._id}/confirm`, {
				method: "PUT",
				body: { confirmB2b: true },
				token,
			});
			const message =
				typeof response === "string" ? response : (response as any)?.message;
			if (message && !(response as any)?._id) {
				Swal.fire('خطأ!', message, 'error');
				return;
			}
			Swal.fire('تم', 'تم تأكيد المورد بنجاح.', 'success');
			setCustomersList((prev) => {
				if (roleFilter === "pending_vendor") {
					return prev.filter((item) => item._id !== customer._id);
				}
				return prev.map((item) =>
					item._id === customer._id ? { ...item, isB2bConfirmd: true } : item
				);
			});
		} catch (error) {
			Swal.fire('خطأ!', 'حدث خطأ أثناء تأكيد المورد.', 'error');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const token = getStoredToken();
		setLoading(true);
		const params = new URLSearchParams({ page: "1", pageSize: "200" });
		if (roleFilter === "vendor") {
			params.set("role", "vendor");
		} else if (roleFilter === "user") {
			params.set("role", "user");
		} else if (roleFilter === "pending_vendor") {
			params.set("role", "vendor");
			params.set("isB2bConfirmd", "false");
		}
		apiFetch<{ items: any[] }>(`/users?${params.toString()}`, { token })
			.then((response) => {
				setCustomersList(response.items ?? []);
			})
			.catch((error) => {
				console.error(error);
			})
			.finally(() => setLoading(false));
	}, [roleFilter]);

	const totalVendors = customersList.filter((item) => item.role === "vendor").length;
	const pendingVendors = customersList.filter(
		(item) => item.role === "vendor" && item.isB2bConfirmd === false
	).length;

	return (


 
		<>
			<main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
				<div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
					<div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">المستخدمين</h1>
						</div>
						<div className="flex flex-col gap-3 sm:flex-row-reverse sm:flex-wrap sm:items-center sm:gap-4 sm:space-x-reverse">
							<div className="relative w-full sm:w-64">
								<span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
									<FaSearch />
								</span>
								<input
									type="text"
									className="w-full rounded-md border border-gray-300 bg-white py-2 pl-4 pr-10 text-right transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
									placeholder="بحث عن المستخدمين"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
								/>
							</div>
							<Link
								href="/panel/customers/new-customer"
								className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 sm:w-auto"
							>
								<FaPlus className="ml-2" />
								مستخدم جديد
							</Link>
						</div>
					</div>
					<div className="flex flex-wrap gap-2 mb-6">
						<button
							onClick={() => setRoleFilter("all")}
							className={`px-3 py-1 rounded border text-sm ${
								roleFilter === "all" ? "bg-blue-50 border-blue-400 text-blue-700" : "bg-white"
							}`}
						>
							الكل
						</button>
						<button
							onClick={() => setRoleFilter("user")}
							className={`px-3 py-1 rounded border text-sm ${
								roleFilter === "user" ? "bg-blue-50 border-blue-400 text-blue-700" : "bg-white"
							}`}
						>
							العملاء
						</button>
						<button
							onClick={() => setRoleFilter("vendor")}
							className={`px-3 py-1 rounded border text-sm ${
								roleFilter === "vendor" ? "bg-blue-50 border-blue-400 text-blue-700" : "bg-white"
							}`}
						>
							الموردين ({totalVendors})
						</button>
						<button
							onClick={() => setRoleFilter("pending_vendor")}
							className={`px-3 py-1 rounded border text-sm ${
								roleFilter === "pending_vendor" ? "bg-blue-50 border-blue-400 text-blue-700" : "bg-white"
							}`}
						>
							طلبات الموردين ({pendingVendors})
						</button>
					</div>
					<div className="overflow-x-auto rounded-lg bg-white shadow">
						<table className="min-w-[1100px] divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										الاسم
									</th>
									
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										البريد الإلكتروني
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										رقم الهاتف
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										الدور
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										تأكيد المورد
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										تاريخ الإنشاء
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										الحالة
									</th>
									<th className="px-6 py-3"></th>
								</tr>
							</thead>
										<tbody className="bg-white divide-y divide-gray-200">
										{loading ? (
											<tr>
												<td colSpan={8} className="text-center py-6 text-gray-400">
													جاري التحميل...
												</td>
											</tr>
										) : (
										filteredCustomers.map((item: any, index: number) => (
											<tr key={index} className="hover:bg-gray-50 transition">
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">
													{item.fullName}
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
													{item.email}
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
													{item.phoneNumber || "-"}
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
													{item.role || "-"}
												</td>
												<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
													{item.role === "vendor" ? (
														item.isB2bConfirmd ? (
															<span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-100 text-green-700">
																تمت الموافقة
															</span>
														) : (
															<span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-700">
																بانتظار الموافقة
															</span>
														)
													) : (
														<span className="text-gray-400">-</span>
													)}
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
													{item.role === "vendor" && !item.isB2bConfirmd && (
														<button
															onClick={() => confirmVendor(item)}
															className="inline-flex items-center px-3 py-1 border border-amber-500 text-amber-600 rounded hover:bg-amber-50 transition text-xs"
															disabled={loading}
														>
															تأكيد المورد
														</button>
													)}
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
															className="inline-flex items-center px-3 py-1 border border-blue-500 text-blue-500 rounded hover:bg-blue-50 transition text-xs"
														>
															<FaInfoCircle className="ml-1" />
															تفاصيل
														</button>
													</td>
												</tr>
											))
										)}
										</tbody>
									</table>
									{!loading && filteredCustomers.length === 0 && (
										<div className="p-8 text-center text-gray-400 text-sm">
											لا توجد مستخدمين.
										</div>
									)}
								</div>
							</div>
						</main>
		</>
	)
}

export default Page

			 
 
