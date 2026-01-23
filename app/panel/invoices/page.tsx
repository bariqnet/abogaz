'use client'
import Invoice from '@/models/invoice';
import axios from 'axios';
import { set } from 'date-fns';
import Link from 'next/link';
import Router from 'next/router';
import React, { useEffect, useState } from 'react'
import { FaEllipsisV, FaInfo, FaInfoCircle, FaPlus, FaRegTrashAlt, FaSearch } from 'react-icons/fa'
import Swal from 'sweetalert2';
import { buildApiUrl } from '@/app/lib/api';

const Page = () => {
	const router = Router;
const [blogsList, setBlogsList] = useState<any>([]);
const [searchTerm, setSearchTerm] = useState('');
const [loading, setLoading] = useState(false);
const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
const [showPaymentModal, setShowPaymentModal] = useState(false);
const [invoiceTypeFilter, setInvoiceTypeFilter] = useState<string>('');

	useEffect(() => {
		axios
			.post(buildApiUrl('/invoices/getinvoices'),{limit:10000})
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
			  buildApiUrl('/invoices'),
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
        const subtotal = (invoice.items || []).reduce((sum: number, item: any) => {
            const lineTotal = typeof item.total === 'number'
            ? item.total
            : (item.unitPrice || 0) * (item.quantity || 0);
            return sum + lineTotal;
        }, 0);
        const total = invoice.totalAmount ?? 0;

        const printWindow = window.open('', '_blank', 'width=900,height=1000');
        if (!printWindow) return;
        const logoUrl = '/logo.png';
     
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
                <div class="company-name">AboGas Supplies</div>
                <div>منتجات للعناية بالبشرة و الشعر</div>
                <div>العراق - بغداد</div>
                <div>رقم الفاتورة: <strong>${invoice.invoiceNumber}</strong></div>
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
                 <th>الإجمالي</th>
                </tr>
            </thead>
            <tbody>
                ${invoice.items.map((item: any) => `
                <tr>
                <td class="sku-cell">${item.name }</td>
               
                <td>${item.quantity}</td>
                <td>${(item.unitPrice).toLocaleString()} د.ع</td>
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
                - ${( ( invoice.totalAmount / (1- ((invoice.discountRate||0)/100)))- invoice.totalAmount).toLocaleString()} د.ع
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
                <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
                    <div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">الفواتير</h1>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row-reverse sm:flex-wrap sm:items-center sm:gap-4 sm:space-x-reverse">
                            <div className="relative w-full sm:w-64">
                                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
                                    <FaSearch />
                                </span>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-gray-300 bg-white py-2 pl-4 pr-10 text-right transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="بحث عن الفواتير"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            {/* <Link
                                href="/panel/invoices/new-invoice"
                                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                            >
                                <FaPlus className="ml-2" />
                                فاتورة جديدة
                            </Link> */}
                            <div className="w-full sm:w-auto">
                                <select
                                    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:w-auto"
                                    value={invoiceTypeFilter}
                                    onChange={e => setInvoiceTypeFilter(e.target.value)}
                                >
                                    <option value="">كل الأنواع</option>
                                    <option value="sell">بيع</option>
                                    <option value="buy">شراء</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="overflow-x-auto rounded-lg bg-white shadow">
                        <table className="min-w-[800px] divide-y divide-gray-200">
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
                                       <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  نوع الفاتورة
                                    </th>
                                    <th className="px-6 py-3"></th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredBlogs
                                    .filter((item: any) =>
                                        invoiceTypeFilter === ''
                                            ? true
                                            : item.invoiceType === invoiceTypeFilter
                                    )
                                .map((item: any, index: any) => (
                                    <React.Fragment key={index}>
                                        <tr className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                                {item.invoiceNumber}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                                {item.customerName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                                {item.totalAmount.toLocaleString({ style: 'currency', currency: item.currency || 'IQD' })}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                                {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                                <span
                                                    className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                                                        item.invoiceType === 'sell'
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-blue-100 text-blue-700'
                                                    }`}
                                                >
                                                    {item.invoiceType === 'sell' ? 'بيع' : 'شراء'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap flex justify-start space-x-2 flex-row-reverse">
                                                <button
                                                    onClick={() => {
                                                        printInvoice(item);
                                                    }}
                                                    className="inline-flex items-center px-3 py-1 border border-blue-500 text-blue-500 rounded hover:bg-blue-50 transition text-xs"
                                                >
                                                    <FaInfoCircle className="ml-1" />
                                                    تفاصيل
                                                </button>
                                                <button
                                                    className="inline-flex items-center px-3 py-1 border border-green-500 text-green-500 rounded hover:bg-green-50 transition text-xs ml-2"
                                                    title="دفع"
                                                    onClick={() => {
                                                        setSelectedInvoice(item);
                                                        setShowPaymentModal(true);
                                                    }}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-1" width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm2-1a1 1 0 00-1 1v1h14V6a1 1 0 00-1-1H4zm13 3H3v6a1 1 0 001 1h12a1 1 0 001-1V8zm-6 2a2 2 0 100 4 2 2 0 000-4z"/>
                                                    </svg>
                                                    دفع
                                                </button>
                                            </td>
                                        </tr>
                                        {showPaymentModal && selectedInvoice && (
                                            <>
                                                <div className="fixed inset-0 z-50 flex items-center bg-black bg-opacity-5 justify-center  ">
                                                    <div className="bg-white rounded-xl  w-full max-w-md p-8 relative animate-fade-in">
                                                        <button
                                                            className="absolute left-4 top-4 text-gray-400 hover:text-gray-700 transition"
                                                            onClick={() => setShowPaymentModal(false)}
                                                            aria-label="إغلاق"
                                                        >
                                                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                <path d="M6 6l12 12M6 18L18 6" />
                                                            </svg>
                                                        </button>
                                                        <div className="flex items-center mb-6">
                                                            <div className="bg-green-100 text-green-600 rounded-full p-2 mr-3">
                                                                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                    <path d="M12 20v-6M12 14l-4-4m4 4l4-4M4 4h16v16H4V4z" />
                                                                </svg>
                                                            </div>
                                                            <h2 className="text-xl font-bold text-gray-900">دفع الفاتورة</h2>
                                                        </div>
                                                        <div className="mb-4 text-gray-700">
                                                            <span>هل تريد دفع الفاتورة رقم </span>
                                                            <span className="font-bold text-blue-600">{selectedInvoice.invoiceNumber}</span>
                                                            ؟
                                                        </div>
                                                        <div className="space-y-2 mb-6">
                                                            <div className="flex justify-between text-sm">
                                                                <span>المبلغ الإجمالي:</span>
                                                                <span className="font-bold text-gray-900">{selectedInvoice.totalAmount?.toLocaleString()} د.ع</span>
                                                            </div>
                                                            <div className="flex justify-between text-sm">
                                                                <span>نسبة الخصم:</span>
                                                                <span className="font-bold">{selectedInvoice.discountRate ?? 0}%</span>
                                                            </div>
                                                            <div className="flex justify-between text-sm">
                                                                <span>قيمة الخصم:</span>
                                                                <span className="font-bold text-red-500">
                                                                    {((selectedInvoice.totalAmount ?? 0) * ((selectedInvoice.discountRate ?? 0) / 100)).toLocaleString()} د.ع
                                                                </span>
                                                            </div>
                                                            <div className="flex justify-between text-sm">
                                                                <span>خصم إضافي:</span>
                                                                <span className="font-bold text-red-500">{selectedInvoice.extraDiscount ?? 0} د.ع</span>
                                                            </div>
                                                            <div className="flex justify-between text-sm border-t pt-2">
                                                                <span>الإجمالي بعد الخصم:</span>
                                                                <span className="font-bold text-green-600">
                                                                    {(
                                                                        (selectedInvoice.totalAmount ?? 0)
                                                                        - ((selectedInvoice.totalAmount ?? 0) * ((selectedInvoice.discountRate ?? 0) / 100))
                                                                        - (selectedInvoice.extraDiscount ?? 0)
                                                                    ).toLocaleString()} د.ع
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="mb-6">
                                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                                خصم إضافي (د.ع)
                                                            </label>
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                                                value={selectedInvoice.extraDiscount ?? ''}
                                                                onChange={e => {
                                                                    const value = Number(e.target.value);
                                                                    setSelectedInvoice({
                                                                        ...selectedInvoice,
                                                                        extraDiscount: isNaN(value) ? 0 : value
                                                                    });
                                                                }}
                                                                placeholder="أدخل قيمة الخصم الإضافي"
                                                            />
                                                        </div>
                                                        <div className="flex justify-end gap-3">
                                                            <button
                                                                className="px-5 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition font-semibold"
                                                                onClick={() => setShowPaymentModal(false)}
                                                            >
                                                                إلغاء
                                                            </button>
                                                            <button
                                                                className="px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition font-semibold flex items-center gap-2"
                                                                onClick={() => {
                                                                    Swal.fire({
                                                                        title: 'تم الدفع بنجاح',
                                                                        icon: 'success',
                                                                        confirmButtonText: 'موافق'
                                                                    });
                                                                    setShowPaymentModal(false);
                                                                }}
                                                            >
                                                                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                                                                    <path d="M5 9l4 4L17 7" />
                                                                </svg>
                                                                دفع
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <style jsx>{`
                                                        .animate-fade-in {
                                                            animation: fadeInModal 0.25s ease;
                                                        }
                                                        @keyframes fadeInModal {
                                                            from { opacity: 0; transform: translateY(20px);}
                                                            to { opacity: 1; transform: translateY(0);}
                                                        }
                                                    `}</style>
                                                </div>
                                            </>
                                        )}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                        {filteredBlogs.filter((item: any) =>
                            invoiceTypeFilter === ''
                                ? true
                                : item.invoiceType === invoiceTypeFilter
                        ).length === 0 && (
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
