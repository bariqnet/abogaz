"use client";
import React, { useState, useEffect } from "react";
import Product from "@/models/product";
import { uploadData } from "@aws-amplify/storage";
import axios from "axios";
import { FaRegUser, FaRegTrashAlt } from "react-icons/fa";
import Swal from "sweetalert2";
import Link from "next/link";

const NewProductForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [product, setProduct] = useState<Product>({
        nameAr: "",
        nameEn: "",
        subtitleEn: "",
        subtitleAr: "",
        guaranteeCount: 0,
        depotCount: 0,
        buyPrice: "",
        Priceb2b: 0,
        Priceb2c: 0,
        priceBeforeDiscount: "",
        proPrice: "",
        proPlusPrice: "",
        descEn: "",
        descAr: "",
        instructionEn: "",
        instructionAr: "",
        activeIngredientsEn: "",
        activeIngredientsAr: "",
        catId: "",
        subCatId: "",
        thirdSubCatId: undefined,
        brandId: "",
     
        vendorDetails: {},
        img: [],
        isActive: true,
        depoStatus: false,
        stock: 0,
        specialoffer: false,
        bestseller: false,
        sku: "",
    });
    const [loading, setLoading] = useState(false);
    const [brandsList, setBrandsList] = useState<any[]>([]);
    const [categoriesList, setCategoriesList] = useState<any[]>([]);
    const [subCategoriesList, setSubCategoriesList] = useState<any[]>([]);
    const [thirdSubCategoriesList, setThirdSubCategoriesList] = useState<any[]>([]);
    const [vendorsList, setVendorsList] = useState<any[]>([]);

    const handleImageChange = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setLoading(true);
        const file = event.target.files && event.target.files[0];
        if (file) {
            const FileDateString =
                "images/products/" + Date.now().toString() + "_" + file.name;
            try {
                const result = await uploadData({
                    key: FileDateString,
                    data: file,
                    options: { accessLevel: "guest" },
                }).result;
                setProduct((prev) => ({
                    ...prev,
                    img: [...(prev.img ?? []), result.key],
                }));
            } catch (error) {
                console.log("Error : ", error);
            }
        }
        setLoading(false);
    };

    const saveHandler = async () => {
        try {
            const response = await axios.post(
                "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/products",
                product,
                { headers: { "Content-Type": "application/json" } }
            );
            console.log("Response: ", response.data);
            if (response.data.statusCode !== 200) {
                
                Swal.fire({
                    title: "Error",
                    text: "An error occured",
                    icon: "error",
                    confirmButtonText: "Ok",
                });
                return;
            }
            Swal.fire({
                title: "Success",
                text: "Product created",
                icon: "success",
                confirmButtonText: "Ok",
            }).then(() => {
                onClose();
            });
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: "An error occured",
                icon: "error",
                confirmButtonText: "Ok",
            });
        }
    };

    useEffect(() => {
        axios
            .post(
                "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/brands/getbrands",
                {}
            )
            .then((response) => setBrandsList(response.data.body ?? []));
        axios
            .post(
                "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/category/getcategories",
                {}
            )
            .then((response) => setCategoriesList(response.data.body ?? []));
        axios
            .post(
                "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/vendors/getvendors",
                { headers: { "Content-Type": "application/json" } }
            )
            .then((response) => setVendorsList(JSON.parse(response.data.body).results));
    }, []);

    useEffect(() => {
        const cat = categoriesList.find((cat) => cat._id === product.catId);
        setSubCategoriesList(cat?.subCategories ?? []);
    }, [product.catId, categoriesList]);

    useEffect(() => {
        const subCat = subCategoriesList.find((cat) => cat._id === product.subCatId);
        setThirdSubCategoriesList(subCat?.thirdsubcategories ?? []);
    }, [product.subCatId, subCategoriesList]);

    return (
        <div dir="rtl" lang="ar" style={{ fontFamily: "'Cairo', sans-serif" }}>
            <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet" />
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-7xl mx-auto">
                <h2 className="text-xl font-semibold mb-6 text-[#6c47ff]">إضافة منتج جديد</h2>
                <form className="space-y-6"        >
 
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">العنوان (En)</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                value={product.nameEn}
                                onChange={(e) => setProduct({ ...product, nameEn: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">العنوان (Ar)</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                value={product.nameAr}
                                onChange={(e) => setProduct({ ...product, nameAr: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">سعر الشراء</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                value={product.buyPrice}
                                onChange={(e) => setProduct({ ...product, buyPrice: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">سعر البيع بالجملة</label>
                            <input
                                type="number"
                                className="input input-bordered w-full"
                                value={product.Priceb2b}
                                onChange={(e) => setProduct({ ...product, Priceb2b: parseFloat(e.target.value) })}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">سعر البيع بالمفرق</label>
                            <input
                                type="number"
                                className="input input-bordered w-full"
                                value={product.Priceb2c}
                                onChange={(e) => setProduct({ ...product, Priceb2c: parseFloat(e.target.value) })}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">المخزون</label>
                            <input
                                type="number"
                                className="input input-bordered w-full"
                                value={product.stock}
                                onChange={(e) => setProduct({ ...product, stock: parseInt(e.target.value) })}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">الماركة</label>
                            <select
                                className="input input-bordered w-full"
                                value={product.brandId}
                                onChange={(e) => setProduct({ ...product, brandId: e.target.value })}
                            >
                                <option value="">اختر الماركة</option>
                                {brandsList.map((brand: any) => (
                                    <option key={brand._id} value={brand._id}>
                                        {brand.nameEn}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">التصنيف</label>
                            <select
                                className="input input-bordered w-full"
                                value={product.catId}
                                onChange={(e) => setProduct({ ...product, catId: e.target.value })}
                            >
                                <option value="">اختر التصنيف</option>
                                {categoriesList.map((cat: any) => (
                                    <option key={cat._id} value={cat._id}>
                                        {cat.nameEn}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">التصنيف الفرعي</label>
                            <select
                                className="input input-bordered w-full"
                                value={product.subCatId}
                                onChange={(e) => setProduct({ ...product, subCatId: e.target.value })}
                            >
                                <option value="">اختر التصنيف الفرعي</option>
                                {subCategoriesList.map((cat: any) => (
                                    <option key={cat._id} value={cat._id}>
                                        {cat.nameEn}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">تصنيف ثالث</label>
                            <select
                                className="input input-bordered w-full"
                                value={product.thirdSubCatId}
                                onChange={(e) => setProduct({ ...product, thirdSubCatId: e.target.value })}
                            >
                                <option value="">اختر التصنيف الثالث</option>
                                {thirdSubCategoriesList.map((cat: any) => (
                                    <option key={cat._id} value={cat._id}>
                                        {cat.nameEn}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">الصور</label>
                            <input
                                disabled={loading}
                                type="file"
                                className="input input-bordered w-full"
                                onChange={handleImageChange}
                            />
                            <div className="flex flex-wrap gap-2 mt-2">
                                {product.img?.map((img, idx) => (
                                    <div key={idx} className="flex flex-col items-center">
                                        <img
                                            src={"https://djd1yxrzsg3j5.cloudfront.net/public/" + img}
                                            alt={`img${idx}`}
                                            className="w-20 rounded"
                                        />
                                        <button
                                            type="button"
                                            className="btn btn-outline btn-xs mt-1"
                                            onClick={() => {
                                                const updated = [...(product.img ?? [])];
                                                updated.splice(idx, 1);
                                                setProduct({ ...product, img: updated });
                                            }}
                                        >
                                            <FaRegTrashAlt /> حذف
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">المورد</label>
                            <select
                                className="input input-bordered w-full"
                                value={product.vendorId}
                                onChange={(e) =>
                                    setProduct({
                                        ...product,
                                        vendorId: e.target.value,
                                        vendorDetails: {
                                            ...product.vendorDetails,
                                            vendorName: e.target.options[e.target.selectedIndex].text,
                                        },
                                    })
                                }
                            >
                                <option value="">اختر المورد</option>
                                {vendorsList.map((v: any, index: number) => (
                                    <option key={index} value={v._id}>
                                        {v.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">SKU</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                value={product.sku}
                                onChange={(e) => setProduct({ ...product, sku: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">الوصف (En)</label>
                            <textarea
                                className="input input-bordered w-full h-20"
                                value={product.descEn}
                                onChange={(e) => setProduct({ ...product, descEn: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-2 text-[#23272f]">الوصف (Ar)</label>
                            <textarea
                                className="input input-bordered w-full h-20"
                                value={product.descAr}
                                onChange={(e) => setProduct({ ...product, descAr: e.target.value })}
                            />
                        </div>
                        <div className="flex gap-4 items-center">
                            <label className="flex items-center font-semibold text-[#23272f]">
                                <input
                                    type="checkbox"
                                    className="checkbox"
                                    checked={product.specialoffer || false}
                                    onChange={(e) =>
                                        setProduct({ ...product, specialoffer: e.target.checked })
                                    }
                                />
                                <span className="ml-2">عرض خاص</span>
                            </label>
                            <label className="flex items-center font-semibold text-[#23272f]">
                                <input
                                    type="checkbox"
                                    className="checkbox"
                                    checked={product.bestseller || false}
                                    onChange={(e) =>
                                        setProduct({ ...product, bestseller: e.target.checked })
                                    }
                                />
                                <span className="ml-2">الأكثر مبيعاً</span>
                            </label>
                        </div>
                    </div>
                    <div className="flex gap-4 justify-end mt-8">
                        <Link href={"/panel/products"} className="btn btn-outline">
                            إلغاء
                        </Link>
                        <button
                            type="button"
                            className="btn btn-primary bg-[#6c47ff] text-white hover:bg-[#5533d2] transition"
                            onClick={saveHandler}
                            disabled={loading}
                        >
                            حفظ المنتج
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default function AddProductModal({ onClose }: { onClose: () => void }) {
    return <NewProductForm onClose={onClose} />;
}
