'use client'
import React, { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { format } from 'date-fns';
import Swal from 'sweetalert2';
import { apiFetch, getStoredToken } from '@/app/lib/api';

const STATUS_LABELS: Record<string, string> = {
	pending: 'قيد الانتظار',
	accepted: 'تمت الموافقة',
	delivered: 'تم التوصيل',
};

const Page = () => {
	const [ordersList, setOrdersList] = useState<any>([]);
	const [vendors, setVendors] = useState<any[]>([]);
	const [vendorsLoading, setVendorsLoading] = useState(false);
	const [assigningId, setAssigningId] = useState<string | null>(null);
	const [searchTerm, setSearchTerm] = useState('');

	useEffect(() => {
		const token = getStoredToken();
		setVendorsLoading(true);
		apiFetch<{ items: any[] }>(
			'/users?role=vendor&isB2bConfirmd=true&isActive=true&page=1&pageSize=200',
			{ token }
		)
			.then((response) => {
				setVendors(response.items ?? []);
			})
			.catch((error) => {
				console.error(error);
			})
			.finally(() => {
				setVendorsLoading(false);
			});
		apiFetch<{ items: any[] }>('/order?page=1&pageSize=200', { token })
			.then((response) => {
				setOrdersList(response.items ?? []);
			})
			.catch((error) => {
				console.error(error);
			});
	}, []);

	const getVendorLabel = (vendor?: any) => {
		return vendor?.fullName || vendor?.phoneNumber || vendor?.email || vendor?._id || '-';
	};

	const formatDate = (dateString: any) => {
		const date = new Date(dateString);
		return format(date, 'dd.MM.yyyy - H:mm ');
	};

	const filteredOrders = ordersList.filter((item: any) => {
		const text = searchTerm.toLowerCase();
		return (
			String(item.user?.fullName ?? '').toLowerCase().includes(text) ||
			String(item.vendor?.fullName ?? '').toLowerCase().includes(text) ||
			String(item.status ?? '').toLowerCase().includes(text) ||
			String(item.totalPrice ?? '').toLowerCase().includes(text)
		);
	});

	const assignVendor = async (order: any, vendorId: string) => {
		if (!order?._id) return;
		const currentVendorId = order.vendorId || order.vendor?._id || '';
		if (currentVendorId === vendorId) return;
		const token = getStoredToken();
		if (!token) return;
		setAssigningId(order._id);
		try {
			const response = await apiFetch(`/order/${order._id}`, {
				method: 'PUT',
				body: { vendorId: vendorId || null },
				token,
			});
			const message =
				typeof response === 'string' ? response : (response as any)?.message;
			if (message && !(response as any)?._id) {
				Swal.fire('خطأ', message, 'error');
				return;
			}
			const selectedVendor = vendors.find((vendor) => vendor._id === vendorId);
			setOrdersList((prev: any[]) =>
				prev.map((item) =>
					item._id === order._id
						? {
							...item,
							vendorId: vendorId || null,
							vendor: vendorId ? (selectedVendor ?? item.vendor) : null,
						}
						: item
				)
			);
			Swal.fire('تم', 'تم تحديث المورد', 'success');
		} catch (error) {
			const message = error instanceof Error ? error.message : 'حدث خطأ';
			Swal.fire('خطأ', message, 'error');
		} finally {
			setAssigningId(null);
		}
	};

	return (
		<>
			<main className="min-h-screen bg-gray-50" dir="rtl">
				<div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
					<div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">
						<div>
							<h1 className="text-3xl font-bold text-gray-900">الطلبات</h1>
						</div>
						<div className="flex flex-col gap-3 sm:flex-row-reverse sm:flex-wrap sm:items-center sm:gap-4 sm:space-x-reverse">
							<div className="relative w-full sm:w-64">
								<span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
									<FaSearch />
								</span>
								<input
									type="text"
									className="w-full rounded-md border border-gray-300 bg-white py-2 pl-4 pr-10 text-right transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
									placeholder="بحث عن الطلبات"
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
								/>
							</div>
						</div>
					</div>
					<div className="overflow-x-auto rounded-lg bg-white shadow">
						<table className="min-w-[1100px] divide-y divide-gray-200">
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
										المورد
									</th>
									<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
										تاريخ الإنشاء
									</th>
									<th className="px-6 py-3"></th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{filteredOrders.map((item: any, index: any) => {
									const orderVendorId = item.vendorId || item.vendor?._id || '';
									const listedVendor = vendors.find((vendor) => vendor._id === orderVendorId);
									const currentVendorLabel = getVendorLabel(listedVendor || item.vendor);
									const showCurrentVendorOption = orderVendorId && !listedVendor;
									return (
										<tr key={index} className="hover:bg-gray-50 transition cursor-pointer" onClick={() => (window.location.href = '/panel/orders/' + item._id)}>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{item.orderNumber ?? item._id}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{item.user?.fullName}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{item.totalPrice}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{item.address && item.address.address}</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
											<span className="badge badge-primary rounded-md text-xs">{STATUS_LABELS[item.status] || item.status}</span>
										</td>
										<td
											className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right"
											onClick={(event) => event.stopPropagation()}
										>
											<select
												className="w-full rounded-md border bg-white px-2 py-1 text-sm sm:w-44"
												value={orderVendorId || ''}
												disabled={vendorsLoading || assigningId === item._id}
												onChange={(event) => assignVendor(item, event.target.value)}
											>
												<option value="">
													{vendorsLoading ? 'جاري تحميل الموردين...' : 'بدون مورد'}
												</option>
												{showCurrentVendorOption && (
													<option value={orderVendorId}>{currentVendorLabel}</option>
												)}
												{vendors.map((vendor) => (
													<option key={vendor._id} value={vendor._id}>
														{getVendorLabel(vendor)}
													</option>
												))}
											</select>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{formatDate(item.createdAt)}</td>
										<td className="px-6 py-4 whitespace-nowrap"></td>
									</tr>
									);
								})}
							</tbody>
						</table>
						{filteredOrders.length === 0 && (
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
