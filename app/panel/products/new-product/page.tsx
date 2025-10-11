"use client";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";
import {
  FaBox,
  FaEllipsisV,
  FaGlobe,
  FaMapMarked,
  FaMapPin,
  FaPhone,
  FaPhoneAlt,
  FaPlus,
  FaRegAddressBook,
  FaRegAddressCard,
  FaRegBookmark,
  FaRegEnvelope,
  FaRegMap,
  FaRegTrashAlt,
  FaRegUser,
  FaSearch,
  FaSuitcase,
  FaUser,
  FaUserAlt,
} from "react-icons/fa";
import { Editor } from "@tinymce/tinymce-react";

import { uploadData } from "aws-amplify/storage";

import Swal from "sweetalert2";
import axios from "axios";
import User from "@/models/User";
import Product from "@/models/product";
import { useParams } from "next/navigation";
const Page = () => {
  const { id } = useParams();

  const [product, setProduct] = useState<Product>({
    nameEn: "",
    nameAr: "",
    subtitleEn: "",
    subtitleAr: "",
    guaranteeCount: 0,
    depotCount: 0,
    buyPrice: "",
    price: 0,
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
    vendorId: "",
    subCatId: "",
    brandId: "",
    supplierId: "",
    img: [],
    isActive: false,
    depoStatus: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    stock: 0,
    specialoffer: false,
    bestseller: false,
    sku: "",
  });
  const [image, setImage] = useState<File | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [vendorsList, setVendorsList] = useState<any[]>([]);
  const [brandsList, setBrandsList] = useState<any[]>([]);
  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [subCategoriesList, setSubCategoriesList] = useState<any[]>([]);
  const [thirdSubCategoriesList, setThirdSubCategoriesList] = useState<any[]>(
    []
  );

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files && event.target.files[0];
    setFile(file);
    console.log("Logo:", file);
    if (file) {
      var FileDateString =
        "images/products/" + Date.now().toString() + "_" + file.name;

      try {
        const result = await uploadData({
          key: FileDateString,

          data: file,

          options: {
            accessLevel: "guest", // defaults to `guest` but can be 'private' | 'protected' | 'guest'

            //   onProgress // Optional progress callback.
          },
        }).result;

        console.log("Succeeded: ", result);
        setProduct({ ...product, img: [...(product.img ?? []), result.key] });

        setLoading(false);
      } catch (error) {
        console.log("Error : ", error);
        setLoading(false);
      }
    } else {
      console.log("Failed uploading");
      setLoading(false);
    }
  };

  var deletehandler = async () => {
    console.log("customer", product);

    Swal.fire({
      title: "هل أنت متأكد؟",
      text: "لن تتمكن من التراجع عن هذا!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "نعم، احذفه!",
      cancelButtonText: "إلغاء",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await axios.put(
            "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/products",
            { _id: id, data: { _id: product._id, isActive: false } },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          console.log(response.data);
          if (response.data.statusCode !== 200) {
            Swal.fire({
              title: "خطأ",
              text: "حدث خطأ",
              icon: "error",
              confirmButtonText: "حسناً",
            });
            return;
          } else {
            Swal.fire({
              title: "تم",
              text: "تم حذف المنتج",
              icon: "success",
              confirmButtonText: "حسناً",
            }).then((result) => {
              if (result.isConfirmed) {
                window.location.href = "/panel/products";
              }
            });
          }
        } catch (error) {
          console.error(error);
          console.log(error);
        }
      }
    });
  };

  var savehandler = async () => {
    console.log("customer", product);
    try {
      try {
        const response = await axios.put(
          "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/products",
          { _id: id, data: product },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        console.log(response.data);
        if (response.data.statusCode !== 200) {
          Swal.fire({
            title: "خطأ",
            text: "حدث خطأ",
            icon: "error",
            confirmButtonText: "حسناً",
          });
          return;
        } else {
          Swal.fire({
            title: "تم",
            text: "تم حفظ المنتج",
            icon: "success",
            confirmButtonText: "حسناً",
          }).then((result) => {
            if (result.isConfirmed) {
              window.location.href = "/panel/products";
            }
          });
        }
      } catch (error) {
        console.error(error);
        console.log(error);
      }
    } catch (error) {
      Swal.fire({
        title: "خطأ",
        text: "حدث خطأ",
        icon: "error",
        confirmButtonText: "حسناً",
      });
    }
  };

  useEffect(() => {
    if (id) {
      axios
        .post(
          "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/products/getproducts",
          {
            id: id,
          }
        )
        .then((response) => {
          console.log("productx", id);
          console.log("productx", response.data);
          setProduct((JSON.parse(response.data.body).results)[0]);
        });
    }
  }, [id]);

  useEffect(() => {
    axios
      .post(
        "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/brands/getbrands",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("brands", response.data.body);
        setBrandsList(response.data.body);
      });
  }, []);

  useEffect(() => {
    axios
      .post(
        "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/categories/getcategories",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("categories", response.data.body);
        setCategoriesList(response.data.body);
      });
  }, []);

  useEffect(() => {
    axios
      .post(
        "https://l8l867ifn2.execute-api.us-east-1.amazonaws.com/dev/vendors/getvendors",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        console.log("vendors", JSON.parse(response.data.body).results);
        setVendorsList(JSON.parse(response.data.body).results);
      });
  }, []);

  useEffect(() => {
    console.log("product.catId", product.catId);
    console.log(
      "categoriesList",
      categoriesList.filter((cat) => cat._id === product.catId)[0]
        ?.subCategories
    );
    setSubCategoriesList(
      categoriesList.filter((cat) => cat._id === product.catId)[0]
        ?.subCategories
    );
  }, [product.catId]);

  useEffect(() => {
    if (subCategoriesList) {
      console.log("product.catId", product.catId);
      console.log(
        "categoriesList",
        subCategoriesList.filter((cat) => cat._id === product.subCatId)[0]
          ?.thirdsubcategories
      );
      setThirdSubCategoriesList(
        subCategoriesList.filter((cat) => cat._id === product.subCatId)[0]
          ?.thirdsubcategories
      );
    }
  }, [product.subCatId]);

  if (loading) {
    <div className="flex w-full h-screen justify-center items-center  ">
      <span className="loading loading-ring loading-lg text-primary "></span>
    </div>;
  }

  return (
    <>
      <main dir="rtl" className="drawer-content min-h-screen bg-gray-100 p-6">
        <header className="w-full mx-auto mb-6 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">لوحة التحكم / <Link href="/panel/products" className="text-gray-700">المنتجات</Link> / <span className="font-medium">{product?.nameAr || "تفاصيل المنتج"}</span></div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={deletehandler}
              disabled={loading}
              className="px-3 py-1 border rounded text-red-600"
            >
              حذف
            </button>
            <button
              onClick={savehandler}
              disabled={loading}
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              حفظ
            </button>
          </div>
        </header>

        <section className="w-full mx-auto bg-white rounded shadow p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-600">العنوان (عربي)</label>
            <input
              type="text"
              className="mt-2 w-full border rounded px-3 py-2"
              value={product?.nameAr || ""}
              onChange={(e) => setProduct({ ...product, nameAr: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">السعر</label>
              <input
                type="number"
                step="0.01"
                className="mt-2 w-full border rounded px-3 py-2"
                value={product?.price ?? 0}
                onChange={(e) => setProduct({ ...product, price: parseFloat(e.target.value || "0") })}
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">المخزون</label>
              <input
                type="number"
                className="mt-2 w-full border rounded px-3 py-2"
                value={product?.stock ?? 0}
                onChange={(e) => setProduct({ ...product, stock: parseInt(e.target.value || "0") })}
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600">الفئة</label>
            <select
              className="mt-2 w-full border rounded px-3 py-2"
              value={product?.catId || ""}
              onChange={(e) => setProduct({ ...product, catId: e.target.value })}
            >
              <option value="">بدون</option>
              {categoriesList.map((cat: any) => (
                <option key={cat._id} value={cat._id}>{cat.nameAr || cat.nameEn}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">الوصف (عربي)</label>
            <textarea
              className="mt-2 w-full border rounded px-3 py-2 min-h-[100px]"
              value={product?.descAr || ""}
              onChange={(e) => setProduct({ ...product, descAr: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={product?.specialoffer || false}
                onChange={(e) => setProduct({ ...product, specialoffer: e.target.checked })}
              />
              <span className="text-sm">عرض خاص</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={product?.bestseller || false}
                onChange={(e) => setProduct({ ...product, bestseller: e.target.checked })}
              />
              <span className="text-sm">الأكثر مبيعًا</span>
            </label>

            <label className="ml-auto inline-flex items-center gap-2">
              <input type="file" className="hidden" onChange={handleImageChange} />
              <button
                onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                رفع صورة
              </button>
            </label>
          </div>

          <div>
            <div className="text-sm text-gray-500 mb-2">صور المنتج</div>
            <div className="flex gap-3 flex-wrap">
              {(product.img || []).length > 0 ? (
                (product.img || []).map((img: string, idx: number) => (
                  <div key={idx} className="w-24 h-24 border rounded overflow-hidden relative">
                    <img src={"https://djd1yxrzsg3j5.cloudfront.net/public/" + img} alt={`img-${idx}`} className="w-full h-full object-cover" />
                    <button
                      onClick={() => {
                        const updated = [...(product.img ?? [])];
                        updated.splice(idx, 1);
                        setProduct({ ...product, img: updated });
                      }}
                      className="absolute top-1 left-1 text-xs bg-white/80 px-1 rounded text-red-600"
                    >
                      حذف
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-400">لا توجد صور</div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Link href="/panel/products" className="px-3 py-1 border rounded text-gray-700">إلغاء</Link>
            <button onClick={savehandler} disabled={loading} className="px-3 py-1 bg-blue-600 text-white rounded">حفظ</button>
          </div>
        </section>
      </main>
    </>
  );
};

export default Page;
