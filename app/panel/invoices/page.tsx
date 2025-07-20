'use client'
import Invoice from '@/models/invoice';
import axios from 'axios';
import { set } from 'date-fns';
import Link from 'next/link';
import Router from 'next/router';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaInfo, FaInfoCircle, FaPlus, FaRegTrashAlt, FaSearch } from 'react-icons/fa'
import Swal from 'sweetalert2';

const Page = () => {
	const router = Router;
	const [blogsList, setBlogsList] = useState<any>([]);
	const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

	useEffect(() => {
		axios
			.post('https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/invoices/getinvoices')
			.then((response) => {
                console.log('xx',JSON.parse(response.data.body).invoices);    
				setBlogsList(JSON.parse(response.data.body).invoices);
			});
	}, []);

	const filteredBlogs = blogsList.filter((item: any) =>
		item.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())  ||
        item.customerName.toLowerCase().includes(searchTerm.toLowerCase())||
        item.customerPhone.toLowerCase().includes(searchTerm.toLowerCase())
	);


	var deletehandler = async (item:any) => {
		setLoading(true); 

		var category =item;
		category.isActive=false;
		console.log( {"_id": category._id,"data": category},  );
		try {
		  try {
			const response = await axios.put(
			  "https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/invoices",
			  {"_id": category._id,"data": category},   
			  {
				headers: {
				  "Content-Type": "application/json",
				},
			  }
			);
			console.log('delete',response.data);
			if (response.data.statusCode !== 200) {
			  setLoading(false); 
	
			  Swal.fire({
				title: "Error",
				text: "An error occured",
				icon: "error",
				confirmButtonText: "Ok",
			  });
			  return;
			} else {
			  setLoading(false); 
	
			  Swal.fire({
				title: "Success",
				text: "Item created successfully",
				icon: "success",
				confirmButtonText: "Ok",
			  }).then((result) => {
				if (result.isConfirmed) {

					setBlogsList(blogsList.filter((blog: any) => blog._id !== item._id));
				}
			  });
			}
		  } catch (error) {
			setLoading(false); 
	
			console.error(error);
			console.log(error);
		  }
		} catch (error) {
		  setLoading(false); 
	
		  Swal.fire({
			title: "Error",
			text: "An error occured",
			icon: "error",
			confirmButtonText: "Ok",
		  });
		}
	  };


       const printInvoice = (invoice:Invoice) => {
        // Define missing variables with default/mock values or from invoice
   
        const invoiceType = invoice.invoiceType ?? 'sell';
         const cart: Array<{
            nameEn?: string;
            nameAr?: string;
            sku: string;
            quantity: number;
            Priceb2b?: number;
            discount?: number;
        }> = (invoice.items ?? []).map((item: any) => ({
            nameEn: item.nameEn,
            nameAr: item.nameAr,
            sku: item.sku ?? '',
            quantity: item.quantity,
            Priceb2b: item.Priceb2b,
            discount: item.discount,
        }));
        const subtotal = invoice.totalAmount ?? 0;
        const total = invoice.totalAmount ?? 0;

        const printWindow = window.open('', '_blank', 'width=900,height=1000');
        if (!printWindow) return;
        const logoUrl = '/logo.png';
        const invoiceNumber = `INV-${Date.now().toString().slice(-6)}`;
    
          invoiceType === 'sell' ?  
             'فاتورة بيع' : 'فاتورة شراء';
        const formattedDate = invoice.createdAt
            ? new Date(invoice.createdAt).toLocaleString('ar-EG', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
            })
            : '';

        const invoiceHtml = `
            <html dir="rtl" lang="ar">
            <head>
            <title>فاتورة</title>
            <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
            <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet">
            <style>
            body { font-family: 'Cairo', sans-serif; background-color: #fff; margin: 0; padding: 0; color: #1F2937; }
            .invoice-container { width: 100vw; max-width: none; margin: 0; padding: 40px 24px; border: none; box-sizing: border-box; }
            .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
            .logo { width: 90px; }
            .company-info { text-align: right; font-size: 0.95rem; line-height: 1.6; }
            .company-name { font-size: 1.25rem; font-weight: 600; color: #111827; }
            .invoice-title { font-size: 1.1rem; font-weight: 600; margin-bottom: 20px; border-top: 1px solid #E5E7EB; padding-top: 20px; }
            .customer-info { background: #F9FAFB; border: 1px solid #E5E7EB; padding: 12px 20px; border-radius: 6px; margin-bottom: 24px; font-size: 0.95rem; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
            th, td { text-align: right; padding: 10px 6px; font-size: 0.95rem; }
            th { border-bottom: 1px solid #D1D5DB; color: #374151; font-weight: 600; }
            td { border-bottom: 1px solid #F3F4F6; vertical-align: top; }
            .sku-cell { max-width: 300px; width: 300px; }
            .totals { text-align: left; font-size: 0.95rem; }
            .totals tr td:first-child { padding-left: 10px; color: #6B7280; }
            .totals tr td:last-child { text-align: right; font-weight: 600; color: #111827; }
            .footer { margin-top: 40px; text-align: center; color: #6B7280; font-size: 0.85rem; }
            .draft-label { color: #dc2626; font-size: 1.2rem; font-weight: bold; margin-bottom: 12px; text-align: center; }
            @media(max-width: 600px) {
            .header { flex-direction: column; align-items: flex-start; gap: 16px; }
            .totals { width: 100%; }
            .invoice-container { padding: 16px 2px; }
            }
            </style>
            </head>
            <body>
            <div class="invoice-container">
            <div class="header">
            <img src="${logoUrl}" class="logo" alt="الشعار" />
            <div class="company-info">
                <div class="company-name">VSH Supplies</div>
                <div>منتجات للعناية بالبشرة و الشعر</div>
                <div>العراق - بغداد</div>
                <div>رقم الفاتورة: <strong>${invoiceNumber}</strong></div>
                <div>التاريخ: <strong>${formattedDate}</strong></div>
            </div>
            </div>
        
            <div class="invoice-title">${invoiceType === 'sell' ? 'فاتورة بيع' : 'فاتورة شراء'}</div>
            <div class="customer-info">
            <div>
                <strong>
                ${invoiceType === 'sell' ? 'اسم الزبون:' : 'اسم المورد:'}
                </strong>
                ${invoice.customerName ?? 'غير محدد'}
            </div>
            </div>
            <table>
            <thead>
                <tr>
                <th class="sku-cell">المنتج</th>
           
                <th>الكمية</th>
                <th>سعر الوحدة</th>
                <th>الخصم %</th>
                <th>الإجمالي</th>
                </tr>
            </thead>
            <tbody>
                ${invoice.items.map((item: any) => `
                <tr>
                <td class="sku-cell">${item.name }</td>
               
                <td>${item.quantity}</td>
                <td>${(item.unitPrice).toLocaleString()} د.ع</td>
                <td>${item.discount || 0}%</td>
                <td>${item.total} د.ع</td>
                </tr>
                `).join('')}
            </tbody>
            </table>
            <table class="totals">
            <tr>
                <td>المجموع الفرعي:</td>
                <td>${subtotal.toLocaleString()} د.ع</td>
            </tr>
            <tr>
                <td>إجمالي الخصومات:</td>
                <td style="color: #DC2626;">
                - ${cart.reduce((acc, item) => acc + (((item.Priceb2b ?? item.Priceb2b ?? 0) * item.quantity * ((item.discount || 0) / 100))), 0).toLocaleString()} د.ع
                </td>
            </tr>
            <tr>
                <td><strong>الإجمالي الكلي:</strong></td>
                <td><strong>${total.toLocaleString()} د.ع</strong></td>
            </tr>
            </table>
            <div class="footer">
            شكراً لتعاملكم معنا!<br/>
            www.vshsupplies.com
            </div>
            </div>
            </body>
            </html>
        `;
        printWindow.document.write(invoiceHtml);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();

       
      
        printWindow.close();
    }



	return (
		<>
            <main className="drawer-content min-h-screen bg-gray-50" dir="rtl">
                <div className="max-w-7xl mx-auto px-8 py-10">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">الفواتير</h1>
                        </div>
                        <div className="flex items-center space-x-4 flex-row-reverse">
                            <div className="relative">
                                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
                                    <FaSearch />
                                </span>
                                <input
                                    type="text"
                                    className="pr-10 pl-4 py-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition w-64 text-right"
                                    placeholder="بحث عن الفواتير"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <Link
                                href="/panel/invoices/new-invoice"
                                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                            >
                                <FaPlus className="ml-2" />
                                فاتورة جديدة
                            </Link>
                        </div>
                    </div>
                    <div className="bg-white shadow rounded-lg overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        رقم الفاتورة
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        اسم العميل
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        المبلغ
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        تاريخ الإنشاء
                                    </th>
                                    <th className="px-6 py-3"></th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredBlogs.map((item: any, index: any) => (
                                    <tr key={index} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                            {item.invoiceNumber}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                            {item.customerName}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                            {item.totalAmount.toLocaleString( { style: 'currency', currency: item.currency || 'IQD' })}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap flex justify-start space-x-2 flex-row-reverse">
                                          
                                            <button
                                                onClick={() => {
                                    printInvoice(item);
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
                        {filteredBlogs.length === 0 && (
                            <div className="p-8 text-center text-gray-400 text-sm">
                                لا توجد فواتير.
                            </div>
                        )}
                    </div>
                </div>
            </main>
		</>
	);
};

export default Page;
