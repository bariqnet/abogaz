
  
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
  }
  
  export default User;