'use client';

import {
  FaBoxOpen,
  FaChartBar,
  FaShippingFast,
  FaUserCheck,
  FaTimesCircle
} from 'react-icons/fa';
import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export default function Dashboard() {
  const [orderStats, setOrderStats] = useState({
    pending: 10,
    preparing: 5,
    shipping: 8,
    delivered: 15,
    canceled: 2,
  });

  const statusData = [
    { name: 'Pending', value: orderStats.pending },
    { name: 'Preparing', value: orderStats.preparing },
    { name: 'Shipping', value: orderStats.shipping },
    { name: 'Delivered', value: orderStats.delivered },
    { name: 'Canceled', value: orderStats.canceled },
  ];

  const COLORS = ['#FACC15', '#60A5FA', '#34D399', '#10B981', '#F87171'];

  const monthlyData = [
    { month: 'Jan', orders: 30 },
    { month: 'Feb', orders: 45 },
    { month: 'Mar', orders: 60 },
    { month: 'Apr', orders: 50 },
    { month: 'May', orders: 80 },
    { month: 'Jun', orders: 70 },
  ];

  const icons = {
    Pending: <FaBoxOpen />,
    Preparing: <FaChartBar />,
    Shipping: <FaShippingFast />,
    Delivered: <FaUserCheck />,
    Canceled: <FaTimesCircle />,
  };

  return (
	<main className="drawer-content min-h-screen bg-[#f9fafb] p-4 sm:p-6 lg:p-8">
	  <h1 className="text-3xl font-bold text-gray-800 mb-8">📊 نظرة عامة على لوحة التحكم</h1>

	  {/* الإحصائيات */}
	  <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
		{Object.entries(orderStats).map(([key, value], idx) => (
		  <div
			key={key}
			className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4"
		  >
			<div className="text-2xl text-[#635DFF]">{icons[key as keyof typeof icons]}</div>
			<div>
			  <p className="text-sm text-gray-500 capitalize">
				{key === 'pending' && 'قيد الانتظار'}
				{key === 'preparing' && 'قيد التحضير'}
				{key === 'shipping' && 'قيد الشحن'}
				{key === 'delivered' && 'تم التوصيل'}
				{key === 'canceled' && 'ملغي'}
			  </p>
			  <p className="text-xl font-bold text-gray-800">{value}</p>
			</div>
		  </div>
		))}
	  </section>

	  {/* قسم الرسوم البيانية */}
	  <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
		{/* الطلبات حسب الشهر */}
		<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
		  <h2 className="text-lg font-semibold text-gray-800 mb-4">الطلبات حسب الشهر</h2>
		  <ResponsiveContainer width="100%" height={250}>
			<BarChart data={monthlyData}>
			  <CartesianGrid strokeDasharray="3 3" />
			  <XAxis dataKey="month" />
			  <YAxis />
			  <Tooltip />
			  <Bar dataKey="orders" fill="#635DFF" />
			</BarChart>
		  </ResponsiveContainer>
		</div>

		{/* توزيع حالة الطلبات */}
		<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
		  <h2 className="text-lg font-semibold text-gray-800 mb-4">توزيع حالات الطلبات</h2>
		  <ResponsiveContainer width="100%" height={250}>
			<PieChart>
			  <Pie
				data={statusData}
				cx="50%"
				cy="50%"
				outerRadius={100}
				fill="#8884d8"
				dataKey="value"
				label
			  >
				{statusData.map((entry, index) => (
				  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
				))}
			  </Pie>
			  <Tooltip />
			</PieChart>
		  </ResponsiveContainer>
		</div>
	  </section>

	  {/* آخر الطلبات والعملاء والمنتجات */}
	  <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
		{/* آخر الطلبات */}
		<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
		  <h2 className="text-lg font-semibold text-gray-800 mb-4">آخر الطلبات</h2>
		  <ul className="divide-y divide-gray-100">
			{[
			  { id: 101, customer: 'أحمد علي', status: 'قيد الانتظار', total: '15000 د.ع' },
			  { id: 102, customer: 'سارة محمد', status: 'تم التوصيل', total: '22000 د.ع' },
			  { id: 103, customer: 'علي حسين', status: 'قيد التحضير', total: '18000 د.ع' },
			].map(order => (
			  <li key={order.id} className="py-2 flex justify-between items-center">
				<div>
				  <p className="font-medium">{order.customer}</p>
				  <p className="text-xs text-gray-500">{order.status}</p>
				</div>
				<span className="text-sm text-gray-700">{order.total}</span>
			  </li>
			))}
		  </ul>
		</div>

		{/* آخر العملاء */}
		<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
		  <h2 className="text-lg font-semibold text-gray-800 mb-4">آخر العملاء</h2>
		  <ul className="divide-y divide-gray-100">
			{[
			  { id: 1, name: 'أحمد علي', joined: 'قبل يوم' },
			  { id: 2, name: 'سارة محمد', joined: 'قبل ساعتين' },
			  { id: 3, name: 'علي حسين', joined: 'قبل 5 ساعات' },
			].map(customer => (
			  <li key={customer.id} className="py-2 flex justify-between items-center">
				<p className="font-medium">{customer.name}</p>
				<span className="text-xs text-gray-500">{customer.joined}</span>
			  </li>
			))}
		  </ul>
		</div>

		{/* آخر المنتجات */}
		<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
		  <h2 className="text-lg font-semibold text-gray-800 mb-4">آخر المنتجات</h2>
		  <ul className="divide-y divide-gray-100">
			{[
			  { id: 201, name: 'هاتف سامسونج', added: 'قبل ساعة' },
			  { id: 202, name: 'سماعات بلوتوث', added: 'قبل 3 ساعات' },
			  { id: 203, name: 'ساعة ذكية', added: 'قبل يوم' },
			].map(product => (
			  <li key={product.id} className="py-2 flex justify-between items-center">
				<p className="font-medium">{product.name}</p>
				<span className="text-xs text-gray-500">{product.added}</span>
			  </li>
			))}
		  </ul>
		</div>
	  </section>
	</main>
  );
}
