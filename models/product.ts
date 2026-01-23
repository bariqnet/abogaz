// types/Product.ts

interface Product {
  _id?: string;
  nameEn: string;
  nameAr: string;
  sku?: string;
  price?: string | number;
  price_show?: string;
  in_stock?: string;
  subtitleEn?: string;
  subtitleAr?: string;
  guaranteeCount?: number;
  depotCount?: number;
  buyPrice?: string;
  Priceb2b?: number;
  Priceb2c?: number;
  priceBeforeDiscount?: string;
  proPrice?: string;
  proPlusPrice?: string;
  descEn?: string;
  descAr?: string;
  instructionEn?: string;
  instructionAr?: string;
  activeIngredientsEn?: string;
  activeIngredientsAr?: string;
  vendorId?: string;
  catId?: string;
  cat?: { _id?: string; nameEn?: string; nameAr?: string };
  subCatId?: string;
  thirdSubCatId?: string;
  brandId?: string;
  supplierId?: string;
  img?: string[];  // Assuming `img` is an array of image URLs
  isActive?: boolean;
  depoStatus?: boolean;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  stock?: number;
  vendorDetails?:any;
  specialoffer?: boolean;
  bestseller?: boolean;
}

export default Product;
