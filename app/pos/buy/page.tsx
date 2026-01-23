// Add Shopify-style UI using Tailwind CSS and some design tweaks

'use client';

import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Product from '@/models/product';
import User from '@/models/User';
import { FaArrowLeft, FaFileInvoice, FaPlus } from 'react-icons/fa';
import Swal from 'sweetalert2';
import Invoice from '@/models/invoice';
import { useParams,useRouter } from 'next/navigation';
 import { FaRegUser, FaRegTrashAlt } from "react-icons/fa";
import { buildApiUrl } from '@/app/lib/api';
 
import { uploadData } from "aws-amplify/storage";
import AddProductModal from './addnewmodel';
 
 
interface CartItem extends Product {
    productId: string;
    product: any;
    price: number;
    count: number;
    quantity: number;
    discount?: number;
}

export default function POSPage() {

  const params = useParams();
  const router = useRouter();
    const [customerQuery, setCustomerQuery] = useState('');
    const [customers, setCustomers] = useState<User[]>([]);
    const [selectedCustomer, setSelectedCustomer] = useState<User | null>(null);

    const [productQuery, setProductQuery] = useState('');
    const [products, setProducts] = useState<Product[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [showProductDropdown, setShowProductDropdown] = useState(false);
    const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);

    const [showCreateProductModal, setShowCreateProductModal] = useState(false);

    const [invoiceType, setInvoiceType] = useState<  'buy'>('buy');

    const productInputRef = useRef<HTMLInputElement>(null);
    const customerInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!customerQuery) return setCustomers([]);
        axios.post(buildApiUrl('/users/getusers'), { search: customerQuery })
            .then(res => {
                setShowCustomerDropdown(true);
                setCustomers(JSON.parse(res.data.body).results);
            })
            .catch(() => setCustomers([]));
    }, [customerQuery]);

    useEffect(() => {
        if (!productQuery) return setProducts([]);
        axios.post(buildApiUrl('/products/getproducts'), { search: productQuery })
            .then(res => {
                console.log('products', JSON.parse(res.data.body));
                const results = JSON.parse(res.data.body).results || [];
                setProducts(results);
                const match = results.find((prod: Product) => prod.sku?.toLowerCase() === productQuery.trim().toLowerCase());

                console.log('match', match);    
                console.log('productQuery', productQuery);
                console.log('productsx', results);   
                if (match) {
                    addProduct(match);
                } else {
                    setShowProductDropdown(true);
                }
            })
            .catch((err) => {
                console.error('Error fetching products:', err);
                return setProducts([]);
            });
    }, [productQuery]);

    const addProduct = (prod: Product) => {
        setCart(prev => {
            const exists = prev.find(i => i._id === prod._id);
            if (exists) return prev.map(i => i._id === prod._id ? { ...i, quantity: i.quantity + 1 } : i);
            return [
                ...prev,
                {
                    ...prod,
                    productId: prod._id ?? '', // or prod.sku ?? ''
                    product: prod,
                    price: prod.Priceb2b ?? 0,
                    count: 1,
                    quantity: 1,
                    discount: 0,
                }
            ];
        });
        setProductQuery('');
        setProducts([]);
        setShowProductDropdown(false);
        productInputRef.current?.focus();
    };

    const updateCart = (id: string, field: 'quantity' | 'discount', value: number) => {
        setCart(prev => prev.map(item =>
            item._id === id ? { ...item, [field]: value } : item
        ));
    };

    const removeItem = (id: string) => setCart(prev => prev.filter(i => i._id !== id));

    const subtotal = cart.reduce((sum, item) => sum + item.Priceb2b! * item.quantity, 0);
    const discountTotal = cart.reduce((sum, item) => sum + (item.Priceb2b! * item.quantity * (item.discount || 0)) / 100, 0);
    const total = subtotal - discountTotal;

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (!(e.target as HTMLElement).closest('.dropdown-customer')) setShowCustomerDropdown(false);
            if (!(e.target as HTMLElement).closest('.dropdown-product')) setShowProductDropdown(false);
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);


    const handleCreateOrder= () => {

        // Validation: prevent empty invoice or invoice without customer
        if (!selectedCustomer) {
            Swal.fire({
                title: 'تنبيه',
                text: 'يرجى اختيار زبون قبل إنشاء الفاتورة.',
                icon: 'warning',
                confirmButtonText: 'حسناً',
            });
            return;
        }
        if (cart.length === 0) {
            Swal.fire({
                title: 'تنبيه',
                text: 'لا يمكن إنشاء فاتورة بدون منتجات.',
                icon: 'warning',
                confirmButtonText: 'حسناً',
            });
            return;
        }

        const invoiceData:Invoice = {
            customerId: selectedCustomer?._id ?? undefined,
            customerName: selectedCustomer?.fullName || "Unknown Customer",
            customerPhone: selectedCustomer?.phone || "",
            orderId: Array.isArray(params.id) ? params.id[0] : params.id, // fill if available
            items: cart.map(item => ({
                productId: item._id ?? '',
                name: item.nameEn || item.nameAr || '',
                quantity: item.quantity,
                unitPrice: item.Priceb2b || 0,
                total: item.Priceb2b! * item.quantity
            })),
            discountRate: 0,
            totalAmount: total,
            paymentMethod: "pay on delivery",
            notes: "",
            createdAt: new Date(),
            // optional fields for POS-style extension:
            currency: "IQD",
            userType: "pos",
            cargoPrice: 0,
            paymentId: "",
            promoCode: "",
            deliveryType: "",
            invoiceType: "buy",
            invoiceNumber:  `INV-${Date.now().toString().slice(-6)}`,
        };

        axios.post(buildApiUrl('/invoices'), invoiceData)
            .then((res) => {
                console.log(invoiceData);
                console.log("res",JSON.parse(res.data.body)._id);




                if (res.data.statusCode != 200 && res.data.statusCode != 201      ) {

                    Swal.fire({
                        title: 'خطأ',
                        text: 'حدث خطأ أثناء إنشاء الطلب',
                        icon: 'error',
                        confirmButtonText: 'حسناً',
                    });
                    return;
                }


 
                invoiceData.items.forEach(item => {
                    const purchaseData = {
                        productId: item.productId,
                        quantity: item.quantity,
                        unitCost: item.unitPrice,
                        totalCost: item.total,
                        supplierId: selectedCustomer?._id,
                        invoiceId:JSON.parse(res.data.body)._id, // link purchase to invoice
                  
                    };


                    axios.post(buildApiUrl('/purchase'), purchaseData)
                        .then(() => {
                            console.log('Purchase created successfully:', purchaseData);
                        })
                        .catch(err => {
                            console.error('Error creating purchase:', err);
                        });
                });

                Swal.fire({
                    title: 'نجاح',
                    text: 'تم إنشاء الطلب بنجاح',
                    icon: 'success',
                    showCancelButton: false,
                    confirmButtonText: 'طباعة الفاتورة',
            
                 }).then((result) => {
                    
                
                    setCart([]);
                    setSelectedCustomer(null);
                    setCustomerQuery('');
                    setProductQuery('');

                         printInvoice(false);
                });

          
            })
            .catch(err => {
                console.error(err);
   
                Swal.fire({
                    title: 'خطأ',
                    text: 'حدث خطأ أثناء إنشاء الطلب',
                    icon: 'error',
                    confirmButtonText: 'حسناً',
                });

            });
    }



    const printInvoice = (draft: boolean) => {
        const printWindow = window.open('', '_blank', 'width=900,height=1000');
        if (!printWindow) return;
        const logoUrl = '/logo.png';
        const invoiceNumber = `INV-${Date.now().toString().slice(-6)}`;
        const invoiceTitle = draft
            ?  'فاتورة شراء (مسودة)'
            :  'فاتورة شراء';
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
            .two-line-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
            .two-line-grid > div { padding: 2px 0; }
            @media(max-width: 600px) {
            .header { flex-direction: column; align-items: flex-start; gap: 16px; }
            .totals { width: 100%; }
            .invoice-container { padding: 16px 2px; }
            .two-line-grid { grid-template-columns: 1fr; }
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
            <div>رقم الفاتورة: <strong>${invoiceNumber}</strong></div>
            <div>التاريخ: <strong>${new Date().toLocaleDateString('ar-EG')} ${new Date().toLocaleTimeString('ar-EG')}</strong></div>
            </div>
            </div>
            ${draft ? `<div class="draft-label">مسودة</div>` : ''}
            <div class="invoice-title">${invoiceTitle}</div>
            <div class="customer-info two-line-grid">
            <div>
                <strong> 'اسم المورد:</strong>
                ${selectedCustomer?.fullName ?? 'غير محدد'}
            </div>
            <div>
                <strong>العنوان:</strong>
                ${selectedCustomer?.address ?? 'غير محدد'}
            </div>
            <div>
                <strong>رقم الهاتف:</strong>
                ${selectedCustomer?.phone ?? 'غير محدد'}
            </div>
            <div>
                <strong>نوع الدفع:</strong>
                غير محدد
            </div>
            </div>
            <table>
            <thead>
            <tr>
            <th class="sku-cell">#</th>
            <th class="sku-cell">المنتج</th>
            <th>الرمز</th>
            <th>الكمية</th>
         <th>سعر الكلفة</th>            <th>سعر البيع</th>
            <th>الخصم %</th>
            <th>الإجمالي</th>
            </tr>
            </thead>
            <tbody>
            ${cart.map((item,index) => `
            <tr>
                 <td>${index +1}</td>
            <td class="sku-cell">${item.nameEn ?? item.nameAr ?? ''}</td>
            <td>${item.sku}</td>
            <td>${item.quantity}</td>
            <td>${item.Priceb2b?.toLocaleString()} د.ع</td>
            <td>${item.discount || 0}%</td>
            <td>${(item.Priceb2b! * item.quantity * (1 - (item.discount || 0) / 100)).toLocaleString()} د.ع</td>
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
            <td style="color: #DC2626;">-${discountTotal.toLocaleString()} د.ع</td>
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

        if (!draft) {
              setCart([]);
        setSelectedCustomer(null);
        setCustomerQuery('');
        setProductQuery('');
        }

      
        printWindow.close();
    }






    return (
        <div className="min-h-screen " dir="rtl" lang="ar" style={{ fontFamily: "'Cairo', sans-serif" }}>
            <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet" />


{showCreateProductModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="  p-6 rounded-lg shadow-lg w-full max-w-7xl">
 

                    
                    <div className="max-h-[80vh] overflow-y-auto">
                        <AddProductModal onClose={() => setShowCreateProductModal(false)} />
                    </div>










                        <button
                            className="mt-4 px-4 py-2 bg-[#6c47ff] text-white rounded-md hover:bg-[#5533d2] transition"
                            onClick={() => setShowCreateProductModal(false)}
                        >
                            إغلاق
                        </button>
                    </div>
                </div>
            )
    }

            <div className="flex w-full min-h-screen flex-col overflow-hidden bg-white md:flex-row">
            {/* Sidebar */}
            <aside className="w-full bg-[#23272f] px-4 py-6 text-white md:w-1/4 md:px-8 md:py-10 flex flex-col gap-8 min-h-full">
                <div>
                <h2 className="text-lg font-semibold mb-4 tracking-tight">
المورد                </h2>
                <div className="relative dropdown-customer">
                    <input
                    ref={customerInputRef}
                    type="text"
                    placeholder="بحث عن الزبائن"
                    value={customerQuery}
                    onChange={e => {
                        setCustomerQuery(e.target.value);
                        setShowCustomerDropdown(true);
                    }}
                    className="w-full bg-[#23272f] border border-[#3a3f4b] rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6c47ff] transition text-white placeholder:text-[#b1b5c3]"
                    autoComplete="off"
                    />
                    {showCustomerDropdown && customers.length > 0 && (
                    <div className="absolute z-20 left-0 right-0 bg-[#23272f] border border-[#3a3f4b] rounded-md shadow-lg mt-2 max-h-56 overflow-y-auto">
                        {customers.map(c => (
                        <div
                            key={c._id}
                            className={`px-4 py-2 cursor-pointer hover:bg-[#2e3240] rounded ${selectedCustomer?._id === c._id ? 'bg-[#6c47ff] text-white font-semibold' : ''}`}
                            onClick={() => {
                            setSelectedCustomer(c);
                            setCustomerQuery(c.fullName ?? '');
                            setShowCustomerDropdown(false);
                            }}
                        >
                            <div>{c.fullName ?? ''}</div>
                            <div className="text-xs text-[#b1b5c3]">#{c.fullName}</div>
                        </div>
                        ))}
                    </div>
                    )}
                </div>
                <button className="w-full mt-4 bg-[#2e3240] text-[#b1b5c3] text-sm py-2 rounded-md font-semibold hover:bg-[#3a3f4b] transition">+ إضافة زبون جديد</button>
                </div>
                {selectedCustomer && (
                <div className="p-4 bg-[#2e3240] rounded-md text-white border border-[#3a3f4b]">
                    <div className="font-semibold">{selectedCustomer.fullName ?? ''}</div>
                    <div className="text-xs text-[#b1b5c3]">المعرف: {selectedCustomer._id}</div>
                </div>
                )}
            </aside>

            {/* Main */}
            <div className="flex w-full flex-col justify-between bg-[#f6f7fb] px-4 py-6 sm:px-8 sm:py-10 min-h-screen" >
                  <div >
                      <header className="flex flex-col gap-4 border-b border-[#e5e7eb] pb-10 sm:flex-row sm:items-center sm:justify-between sm:pb-20">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <img src="/logo.png" alt="AboGas Logo" className="w-14 h-14 rounded" />
            <div>
                <div className="text-xl font-bold text-[#23272f]">AboGas Supplies <span className='text-[#6c47ff] font-thin text-xs'> {invoiceType ==="buy" ? "فاتورة شراء":"فاتورة بيع" }   </span></div>
                <div className="text-sm text-[#6c47ff]">منتجات للعناية بالبشرة و الشعر</div>
            </div>
            </div>
            <div className="flex flex-col items-start gap-1 sm:items-end">
                {/* Toggle Buy/Sell Invoice */}
             <div className="flex flex-wrap items-center gap-2 py-2">
                  
                    <span
                        className={`flex gap-2 items-center px-3 py-1 rounded cursor-pointer font-semibold border text-xs ${invoiceType === 'buy' ? 'bg-[#6c47ff] text-white border-[#6c47ff]' : 'bg-[#f6f7fb] text-[#23272f] border-[#6c47ff]'}`}
               onClick={()=>{

                           router.push('/pos/')


                    }}        
                    >
                                       فاتورة بيع
   <FaArrowLeft></FaArrowLeft>

                    </span>
                </div>
                {/* <div className="text-sm text-[#23272f] font-semibold">
                    رقم الفاتورة: <span className="font-bold">INV-{Date.now().toString().slice(-6)}</span>
                </div> */}
                <div className="text-sm text-[#6c47ff]">
                    التاريخ: {new Date().toLocaleDateString('ar-EG')}
                </div>
                   
            </div>
        </header> 
        <div className="relative dropdown-product mb-8 flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
                ref={productInputRef}
                type="text"
                placeholder="مسح أو بحث عن المنتجات بالاسم أو الرمز..."
                value={productQuery}
                onChange={e => {
                    setProductQuery(e.target.value);
                    setShowProductDropdown(true);
                }}
                className="w-full border border-[#e5e7eb] rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6c47ff] transition bg-white placeholder:text-[#b1b5c3]"
                autoComplete="off"
            />
            <button
                type="button"
                className="px-4 py-2 bg-[#6c47ff] text-white rounded-md font-semibold hover:bg-[#5533d2] transition shadow"
                onClick={() => {
            

                    setShowCreateProductModal(true);}}
                 title="إضافة المنتج المحدد"
            >
<FaPlus/>           </button>
            {showProductDropdown && products.length > 0 && (
                <div className="absolute z-20 left-0 right-0 bg-white border border-[#e5e7eb] rounded-md shadow-lg mt-2 max-h-64 overflow-y-auto">
                    {products.map(prod => (
                        <div
                            key={prod._id}
                            className="flex items-center px-4 py-2 cursor-pointer hover:bg-[#f3f4f6] rounded"
                            onClick={() => addProduct(prod)}
                        >
                            <div className="flex-1">
                                <div className="font-medium">{prod.nameEn ?? prod.nameAr}</div>
                                <div className="text-xs text-[#b1b5c3]">{prod.nameAr ?? prod.nameEn}</div>
                            </div>
                            <div className="text-sm text-[#6c47ff] font-semibold">{prod.Priceb2b?.toLocaleString()} د.ع</div>
                        </div>
                    ))}
                </div>
            )}
        </div>

                <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
                <table className="min-w-[900px] text-sm text-[#23272f]">
                    <thead>
                    <tr className="bg-[#f6f7fb] text-xs text-[#6c47ff]">
                        <th className="text-right px-4 py-2 font-semibold">#</th>
                        <th className="text-right px-4 py-2 font-semibold">المنتج</th>
                        <th className="text-right px-4 py-2 font-semibold">الرمز</th>
                        <th className="text-center px-4 py-2 font-semibold">الكمية</th>
                        <th className="text-left px-4 py-2 font-semibold">سعر الكلفة</th>
                        <th className="text-left px-4 py-2 font-semibold">سعر البيع</th>
                         <th className="text-left px-4 py-2 font-semibold">الإجمالي</th>
                        <th></th>
                    </tr>
                    </thead>
                    <tbody>
                    {cart.length === 0 && (
                        <tr>
                        <td colSpan={7} className="text-center py-8 text-[#b1b5c3]">لا توجد منتجات في السلة. ابحث وأضف المنتجات أعلاه.</td>
                        </tr>
                    )}
                    {cart.map((item,index) => (
                        <tr key={item._id} className="border-t hover:bg-[#f3f4f6] transition">
                                              <td className="px-4 py-2">{index+1}</td>

  <td className="px-4 py-2">
                            {item.nameEn}
                            {item. nameAr&& (
                                <span className="block text-xs text-[#b1b5c3]">{item.nameAr}</span>
                            )}
                        </td>
                        <td className="px-4 py-2">{item.sku}</td>
                        <td className="text-center px-4 py-2">
                            <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={e => updateCart(item._id!, 'quantity', +e.target.value)}
                            className="w-16 border rounded text-center focus:ring-2 focus:ring-[#6c47ff] bg-[#f6f7fb]"
                            />
                        </td>
                        <td className="text-left px-4 py-2">{item.Priceb2b?.toLocaleString()} د.ع</td>
                        <td className="text-center px-4 py-2">
                            <input
                            type="number"
                            min={0}
                            max={100}
                            value={item.discount || 0}
                            onChange={e => updateCart(item._id!, 'discount', +e.target.value)}
                            className="w-16 border rounded text-center focus:ring-2 focus:ring-[#6c47ff] bg-[#f6f7fb]"
                            />
                        </td>
                        <td className="text-left px-4 py-2 font-semibold">
                            {(item.Priceb2b! * item.quantity * (1 - (item.discount || 0) / 100)).toLocaleString()} د.ع
                        </td>
                        <td className="text-center px-4 py-2">
                            <button
                            onClick={() => removeItem(item._id!)}
                            className="text-[#dc2626] font-bold text-lg hover:text-[#b91c1c] transition"
                            title="حذف"
                            >×</button>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                </div>
                </div>

                {/* Totals and Actions */}
                {/* Bottom Bar for Totals and Actions */}
                <div className=" w-full bottom-0 left-0 right-0 z-30 bg-white border-t border-[#e5e7eb] shadow-lg px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex w-full justify-between items-center text-xs font-semibold">
                        <span className="flex w-full justify-between items-center gap-8 whitespace-nowrap leading-relaxed">
                            <span className="text-[#6c47ff]">المجموع الفرعي: <br /> {subtotal.toLocaleString()} د.ع</span>
                            <span className="text-[#dc2626]">إجمالي الخصومات:<br /> -{discountTotal.toLocaleString()} د.ع</span>
                            <span className="text-[#23272f]">الإجمالي الكلي: <br /> {total.toLocaleString()} د.ع</span>
                        </span>
                    </div>
                    <div className="w-full flex items-center gap-3"></div>
                        <button className="w-full text-sm px-5 py-2 bg-[#f6f7fb] border border-[#e5e7eb] rounded-md font-semibold hover:bg-[#e5e7eb] transition shadow-sm">
                            حفظ الفاتورة
                        </button>
                     
                        <button
                            className="text-sm px-5 py-2 bg-[#6c47ff] w-full text-white rounded-md font-semibold hover:bg-[#5533d2] transition shadow"
                            onClick={() => {
                          handleCreateOrder();

                      

                            }}
                            title="إنشاء فاتورة"
                        >
                        <FaFileInvoice className="inline-block m-1" />
                             ادخال فاتورة
                        </button>
                    </div>
                </div>
          
                </div>
            </div>
  
    );
}
