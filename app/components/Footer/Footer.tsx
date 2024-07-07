import React from 'react'

const Footer = () => {
  return (
    <>
    <div  style={{backgroundColor:'#8D65DC'}} >
<footer className="footer p-10   container mx-auto text-primary" style={{color:'#EEE1FD'}}>
  <aside>
  <img height={50} width={200}  src='logo_footer.svg' />
    <p className='py-2'>Online terapi, aile danışmanlığı ve aktivite <br /> önerileri</p>
  </aside> 
  <nav>
  <header className="footer-title capitalize text-xl" style={{color:"#241369"}}>NoorAliraq</header> 
    <a className="link link-hover">Uzmanlarımız</a> 
    <a className="link link-hover">NoorAliraq Öneri Kiti</a> 
    <a className="link link-hover">S.S.S.</a> 
    <a className="link link-hover">İletişim</a>
    <a className="link link-hover">Terapist Başvurus</a>
  </nav> 
  <nav>
    <header className="footer-title text-xl capitalize" style={{color:"#241369"}}>Şartlar ve Gizlik</header> 
    <a className="link link-hover">Kullanıcı Sözleşmesi</a> 
    <a className="link link-hover">Gizlilik Politikası</a> 
    <a className="link link-hover">Çerez Politikası</a> 
    <a className="link link-hover">Aydınlatma Metni</a>
    <a className="link link-hover">KVKK Politikası</a>
  </nav> 
  <nav>
  <header className="footer-title text-xl capitalize" style={{color:"#241369"}}>Blog</header> 
    <a className="link link-hover">Online Terapi Nedir?</a> 
    <a className="link link-hover">Aile Danışmanlığı ve Ergoterapi</a> 
  </nav>
</footer> 
</div>

<div className='py-5'   style={{backgroundColor:'#6C49BD'}} >
<div className='container mx-auto flex justify-between  '  >

<p style={{color:'#D6BBFB'}}>© 2023 NoorAliraq. All rights reserved.</p>
<div className='flex space-x-5'>

<img    src='s2.svg' />
<img   src='s1.svg' />
</div>
  </div></div>
</>
 )
}

export default Footer