// types/Product.ts

interface Product {
  _id?: string;
  title: string;
 
  subtitleEn?: string;
  subtitleAr?: string;
  guaranteeCount?: number;
  depotCount?: number;
  buyPrice?: string;
  price?: string;
  priceBeforeDiscount?: string;
  proPrice?: string;
  proPlusPrice?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  instructionEn?: string;
  instructionAr?: string;
  activeIngredientsEn?: string;
  activeIngredientsAr?: string;
  catId?: string;
  subCatId?: string;
  brandId?: string;
  supplierId?: string;
  img?: string[];  // Assuming `img` is an array of image URLs
  isActive?: boolean;
  depoStatus?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  stock?: number;
}

export default Product;
