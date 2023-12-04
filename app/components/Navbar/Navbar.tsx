// components/Navbar.js

import Link from 'next/link';
import { HiShoppingCart } from 'react-icons/hi';

const Navbar = () => {
  return (
    <div className='flex justify-center '>
    <div className="  navbar  absolute container "  >
    <div className="flex-1  ">
    <a className="btn btn-ghost normal-case text-xl"><img width={150} src='logoHeader.png' /></a>
    <div className=" hidden sm:block text-white font-bold">
      <ul className="menu menu-horizontal px-1">
      <li><a>Ana sayfa</a></li>
      <li><a>Uzmanlarımız</a></li>
      <li><a>WellZone Öneri Kiti</a></li>
      <li><a>S.S.S</a></li>
      <li><a>Blog</a></li>
      </ul>
    </div>
    
    </div>
    


      
    <div className="hidden  sm:block flex-none ">
    <button className="btn btn-ghost text-white">Giriş yap</button>
    <button className="btn btn-primary  ">Kayıt ol</button>    </div>
    </div>
    </div>
  );
};

export default Navbar;
