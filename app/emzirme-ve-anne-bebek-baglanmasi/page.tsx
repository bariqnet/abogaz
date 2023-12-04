import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Navbar2 from "../components/Navbar/Navbar2";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  return (
    <>
      <Navbar2 />

      <hr />

      <div className="flex flex-col sm:flex-row justify-between items-center h-screen">
        <div className="w-full felx flex-col justify-center items-center space-y-5 text-center container mx-10 ">
          <h2 className="text-3xl">
            {" "}
            Emzirme ve Anne-Bebek Bağlanması Eğitim{" "}
          </h2>
          <p className="text-md text-gray-500">
            Anne-bebek bağlanması, bebeklerin fiziksel, duygusal ve sosyal
            gelişimi için temel bir öneme sahiptir. Bu bağlanma, bebeğin
            ilerleyen yaşlarında sosyal ilişkilerini, aile bağlarını ve hatta
            kendi çocuklarına yönelik bakış açısını etkiler.
          </p>
          <Link href="https://docs.google.com/forms/d/e/1FAIpQLSd7NWfbsdW754Er-tCQ0iK-pts2Xm6A59PsWHsfmm0PWb7JEg/viewform" className="btn btn-primary btn-wide"> Kait ol </Link>{" "}
        </div>
        <div className="w-full text-center">
          <Image src="/ws1.jpeg" width={600} height={1000} alt={""} />
        </div>
      </div>
      <div className="container mx-auto sm:my-10 flex flex-col space-y-5 ">
        <h1 className="font-bold ">
          Emzirme ve Anne-Bebek Bağlanması” Eğitim Bilgilendirmesi
        </h1>
        <p>
          Anne-bebek bağlanması, bebeklerin fiziksel, duygusal ve sosyal
          gelişimi için temel bir öneme sahiptir. Bu bağlanma, bebeğin ilerleyen
          yaşlarında sosyal ilişkilerini, aile bağlarını ve hatta kendi
          çocuklarına yönelik bakış açısını etkiler.
        </p>
        <p>
          Bağlanmayı etkileyen faktörler arasından özellikle anne sütüyle
          beslenmenin, bebeklerin fiziksel gelişimini sağlamada ve anne-bebek
          arasındaki bağın kurulmasında önemli bir rol oynadığı bilinmektedir.
        </p>
        <p>
          “Emzirme ve Bağlanma” eğitiminde anne-bebek bağlanmasının temellerine
          bakıp bu bağı nasıl güçlendireceğimizi konuşacak, aynı zamanda emzirme
          sürecinde dikkat edilmesi gerekenler, emzirmenin anneye ve bağlanmaya
          etkisine odaklanacağız.
        </p>
          <h2 className="font-bold ">Eğitimden Nasıl Fayda Sağlanılacak?</h2>
        <p>Ebeveynlerden sıkça duyulan şu soruları tekrar hatırlayalım;</p>
        <ul className="list-disc">
          <li>
            “Sezaryen doğum sütümün gelmesini veya bebeğimle bağlanmamı engeller
            mi?”
          </li>
          <li>
            “Bana sürekli sütün az geliyor, iyi beslenmiyorsun diyorlar.
            Beslenme ve sütümün gelmesi arasında bir ilişki var mı? Nasıl
            beslenmeliyim?”
          </li>
          <li>
            “İkinci çocuğumu doğurduktan sonra ilk çocuğumla yeteri kadar
            ilgilenemedim, ona haksızlık ediyor muyum?”
          </li>
          <li>“Doğuma az kaldı, ne yapacağımı bilmiyorum?!”</li>
        </ul>
        <p>
          Bu sorulara alanında uzman profesyonellerden yanıt bulabilecekler.
        </p>
          <h2 className="font-bold ">Eğitimin Kazanımları</h2>
        <p>
          Eğitimle, anneler/ alanla ilgili bilgi sahibi olmak isteyerek eğitime
          katılan kişiler;
        </p>{" "}
        <ul className="list-disc">
          <li>
            Hem doğum öncesi hem doğum sonrası güvenli bağlanmayı desteklemek
            için yapılabilecekler,
          </li>
          <li>Bağlanmanın temellerinin ne zaman oluştuğu,</li>
          <li>Bağlanmayı artırmak için nasıl bir yol izlenmesi gerektiği,</li>
          <li>Anne sütünün neden önemli ve mucizevi bir besin olduğu,</li>
          <li>
            Emzirme sürecinde nelere dikkat etmek gerektiği ile ilgili bilgi
            sahibi olup farkındalık kazanmaları beklenmektedir.
          </li>
        </ul>
        <p>
          Öğrenilen bilgilerin ebeveynlik süreçlerinde uygulanması günlük
          yaşantı sürecinde sıcak anne-bebek ilişkisini destekleyici olacaktır.
        </p>
        <p>
          Eğitim Çocuk Gelişim Uzmanı ve Aile Danışmanı Beyza Üstal ile
          gerçekleştirilecektir.
        </p>
        <h2 className="font-bold ">Kimler için Uygun?</h2>
        <p  className="my-5" >
          Eğitimize hamile anne adayları, yeni doğum yapan anneler, emziren
          anneler, ebeveynler ve mesleki gelişimini desteklemek isteyen
          uzmanlar, sağlık bölümü öğrencisi herkes davetlidir!
        </p>
        <hr />
          <h2 className="font-bold ">Eğitim Tarihi</h2>
        <p>
          <strong>Tarih:</strong> 26 Kasım 2023 Pazar
          <br />
          <strong>Saat:</strong> 20:00
          <br />
          <strong>Yer:</strong> Online
        </p>
        <p>
          <strong>Eğitime Kayıt Formu:</strong> <a href="link">link</a>
        </p>

        <hr />
        <h2 className="font-bold">Eğitmen Bilgileri</h2>
        <p className="my-5">
        Çocuk Gelişim Uzmanı ve Aile Danışmanı Beyza Üstal, İstanbul Medipol Üniversitesi-Çocuk Gelişimi Bölümünden 2018 yılında onur belgesi ile mezun oldu. Akabinde İstanbul Medeniyet Üniversitesi Eğitim Bilimleri Enstitüsünde Aile Danışmanlığı ve Eğitimi Alanında Yüksek Lisans eğitimimi onur belgesiyle tamamladı. Ardından İstanbul Üniversitesinde Pedagojik formasyon eğitim süreçlerimi tamamladı. 
        </p>
        <p className="my-5">

          Mesleğinin gerektirdiği çeşitli çalışma alanlarında uygulamalarını
          gerçekleştirdi ve ilgili eğitimlere katıldı. Eğitim ve sağlık
          sektöründe çalışarak mesleğini devam ettirdi. Bir devlet okulunda 3
          yıl çalışarak, çocukların gelişim takiplerini ve veli görüşme
          süreçlerini yürüttü. Akabinde 2020 yılı itibari ile bir bir sivil
          toplum kuruluşunda Çocuk Gelişim Uzmanı olarak çalışmaya başladı ve
          hali hazırda çalışmalarına burada devam etmektedir.{" "}
        </p>
        <p className="my-5">

          Uzmanlık alanları daha çok normal gelişim gösteren veya gelişimsel
          risk taşıyan bebekler ve çocuklar üzerine. Bu alanda ailelerle, çocuk
          odaklı gelişimsel ve pedagojik danışmanlık süreçlerini yürütmektedir.
          Gelişim Testleri, Oyun Terapisi ve Çocuk Resim analizi gibi
          çalışmaları da danışmanlık sürecinde kullanıyor. Aynı zamanda anne
          bebek grupları ile grup oturumları düzenliyor ve eğitim süreçlerini
          yürütüyor. Uzmanlık alanıyla ilgili seminerler ve eğitimler de
          konuşmacı olarak yer almaktadır.
        </p>
      </div>

      <Footer />
    </>
  );
};

export default page;
