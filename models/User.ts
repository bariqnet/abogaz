
  
interface User {
  _id?: string;
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  isActive?: boolean;
  isEmailVerified?: boolean;
  isB2bConfirmd?: boolean;
  role?: string;
  plateNumber?: string;
  certificateNumber?: string;
  gender?: string;
  appLanguage?: string;
  appToken?: string;
  currency?: string;
  connectionId?: string;
  ordersList?: string[];
  productsLikes?: string[];
  wishlist?: string[];
  addressList?: any[];
  basketItems?: any[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
  imgUrl?: string;
  videoUrl?: string;
  desc?:string;
  title?:string;
  password?: string;
  type?:string
  address?: string;
  phone?: string;
  city?: string;
}
  
  export default User;
