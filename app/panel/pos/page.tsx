'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Product from '@/models/product';

interface Customer { id: string; name: string; }
 interface CartItem extends Product { quantity: number; }

export default function POSPage() {
    const [customerQuery, setCustomerQuery] = useState('');
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

    const [productQuery, setProductQuery] = useState('');
    const [products, setProducts] = useState<Product[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);

    useEffect(() => {
        if (!customerQuery) return setCustomers([]);
        axios
            .post('/api/customers/search', { query: customerQuery })
            .then(res => setCustomers(res.data))
            .catch(() => setCustomers([]));
    }, [customerQuery]);

    useEffect(() => {
        console.log('Product query:', productQuery);
        if (!productQuery) return setProducts([]);
        axios
            .post("https://8p92n66tw0.execute-api.us-east-1.amazonaws.com/dev/products/getproducts",{
        //   "page": currentPage,
        //   "limit": limit,
          "search": productQuery,
          // "vendorFilter":vendorFilter
        })
            .then(res => {
                console.log('Products response:', res.data.body ? JSON.parse(res.data.body).results : []);

                return setProducts(JSON.parse(res.data.body).results || []);
            })
            .catch(() => setProducts([]));
    }, [productQuery]);

    const addProduct = (prod: Product) => {
        setCart(prev => {
            const exists = prev.find(i => i._id === prod._id);
            if (exists) return prev.map(i => i._id === prod._id ? { ...i, quantity: i.quantity + 1 } : i);
            return [...prev, { ...prod, quantity: 1 }];
        });
        setProductQuery('');
        setProducts([]);
    };

    const removeItem = (id: string) => {
        setCart(prev => prev.filter(i => i._id !== id));
    };

    const handleCheckout = () => {
        if (!selectedCustomer) return alert('Please select a customer.');
        axios
            .post('/api/sales/create', {
                customerId: selectedCustomer.id,
                items: cart.map(({ _id, quantity }) => ({ _id, quantity })),
            })
            .then(() => {
                alert('Sale recorded!');
                setCart([]);
            })
            .catch(() => alert('Error during checkout.'));
    };

    // Shopify-like color palette
    const shopifyGreen = "bg-[#008060]";
    const shopifyGreenHover = "hover:bg-[#00634a]";
    const shopifyBorder = "border-[#e1e3e5]";
    const shopifyBg = "bg-[#f6f6f7]";
    const shopifyCard = "bg-white shadow rounded-lg border border-[#e1e3e5]";
    const shopifyInput = "border border-[#c4cdd5] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#008060] transition";
    const shopifyButton = `${shopifyGreen} ${shopifyGreenHover} text-white px-6 py-3 rounded-lg font-semibold transition`;

    return (
        <div className={ `drawer-content ${shopifyBg} min-h-screen py-10`}>
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-[#212b36]">Point of Sale</h1>

                {/* Customer Search */}
                <section className={`${shopifyCard} p-6 mb-8`}>
                    <label className="block text-sm font-semibold mb-2 text-[#212b36]">Customer</label>
                    <input
                        type="text"
                        value={customerQuery}
                        onChange={e => { setCustomerQuery(e.target.value); setSelectedCustomer(null); }}
                        placeholder="Search customer..."
                        className={`w-full ${shopifyInput}`}
                    />
                    {customers.length > 0 && (
                        <ul className={`border ${shopifyBorder} rounded bg-white mt-1 max-h-40 overflow-auto shadow`}>
                            {customers.map(c => (
                                <li
                                    key={c.id}
                                    onClick={() => { setSelectedCustomer(c); setCustomerQuery(c.name); setCustomers([]); }}
                                    className="px-3 py-2 hover:bg-[#f1f3f5] cursor-pointer transition"
                                >
                                    {c.name}
                                </li>
                            ))}
                        </ul>
                    )}
                    {selectedCustomer && (
                        <div className="mt-3 flex items-center gap-2">
                            <span className="inline-block w-2 h-2 rounded-full bg-[#008060]" />
                            <span className="text-[#008060] font-medium">Customer: {selectedCustomer.name}</span>
                        </div>
                    )}
                </section>

                {/* Product Search */}
                <section className={`${shopifyCard} p-6 mb-8`}>
                    <label className="block text-sm font-semibold mb-2 text-[#212b36]">Product</label>
                    <input
                        type="text"
                        value={productQuery}
                        onChange={e => setProductQuery(e.target.value)}
                        placeholder="Search product..."
                        className={`w-full ${shopifyInput}`}
                    />
                    {products.length > 0 && (
                        <ul className={`border ${shopifyBorder} rounded bg-white mt-1 max-h-40 overflow-auto shadow`}>
                            {products.map(p => (
                                <li
                                    key={p._id}
                                    onClick={() => addProduct(p)}
                                    className="px-3 py-2 hover:bg-[#f1f3f5] cursor-pointer flex justify-between items-center transition"
                                >
                                    <span>{p.nameEn}</span>
                                    <span className="text-[#637381] text-sm">
                                   <span className="ml-2 text-xs text-[#b3b3b3]">د.ع</span>      {p.Priceb2b} <span className="ml-2 text-xs text-[#b3b3b3]">(Stock: {p.stock??0})</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                {/* Cart */}
                <section className={`${shopifyCard} p-6 mb-8`}>
                    <h2 className="text-xl font-semibold mb-4 text-[#212b36]">Cart</h2>
                    {cart.length === 0 ? (
                        <p className="text-[#637381]">No items in cart.</p>
                    ) : (
                        <table className="w-full table-auto border-collapse">
                            <thead>
                                <tr className="bg-[#f6f6f7]">
                                    <th className="border-b px-2 py-2 text-left font-medium text-[#637381]">Name</th>
                                    <th className="border-b px-2 py-2 text-center font-medium text-[#637381]">Qty</th>
                                    <th className="border-b px-2 py-2 text-right font-medium text-[#637381]">Total</th>
                                    <th className="border-b px-2 py-2 text-center font-medium text-[#637381]">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map(item => (
                                    <tr key={item._id} className="hover:bg-[#f9fafb] transition">
                                        <td className="border-b px-2 py-2">{item.nameEn}</td>
                                        <td className="border-b px-2 py-2 text-center">{item.quantity}</td>
                                        <td className="border-b px-2 py-2 text-right">
                                            ${(item.Priceb2b! * item.quantity).toFixed(2)}
                                        </td>
                                        <td className="border-b px-2 py-2 text-center">
                                            <button
                                                onClick={() => removeItem(item._id!)}
                                                className="text-[#d72c0d] hover:underline font-medium"
                                            >
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </section>

                <div className="flex justify-end">
                    <button
                        onClick={handleCheckout}
                        className={shopifyButton}
                    >
                        Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}
