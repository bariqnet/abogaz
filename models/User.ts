
  
  interface User {
    _id?: string;
    fullName?: string;
    email?: string;
    isActive?: boolean;
    role?: string;
    imgUrl?: string;
    videoUrl?: string;
    desc?:string;
    title?:string;
    password?: string;
    type?:string
    address?: string;
    phone?: string;
  }
  
  export default User;