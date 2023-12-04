import Image from "next/image";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";

export default function Home() {
  return (
    <>

     <Navbar /> 
      <Hero />

      <div className="bg-gray-50 text-black">
        <div className="container mx-auto flex py-20 items-center ">
          <div className="  w-full flex flex-col space-y-5">
            <h2 className="font-bold text-5xl leading-tight">
              Sen de mi bu cümleleri kuruyorsun?
            </h2>
            <p className="text-3xl leading-snug">
              Şimdi bu soruların cevabını WellZone ile birlikte bulma vakti!
            </p>
            <div className="flex justify-start space-x-2 ">
              <button className="btn btn-outline btn-primary capitalize">
                WellZone Öneri Kitini İncele!
              </button>
              <button className="btn btn-primary  capitalize ">
                Online Seans Al
              </button>
            </div>
          </div>
          <div className="w-full">
            <img className="w-full" src="v.png" />
          </div>
        </div>
      </div>

      <div className="container mx-auto  py-20 items-start  flex flex-col    ">
        <h2 className="font-bold text-2xl leading-tight  ">
          Features WellZone&apos;da Uzmanlarla Görüşmek Bir Başka!
        </h2>
        <p className="text-xl leading-snug ">
          İster kendin ister çocuğun için online danışmanlık alabilirsin
        </p>

        <div className="flex flex-col sm:flex-row   sm:space-x-5  text-sm my-10">
          <div className="flex flex-col space-y-5 justify-center items-center text-center">
            <img src="Progress steps/f1.svg" />
            <h2 className="font-bold ">Değerlendirmeye gir</h2>
            <p className="text-xs">
              Danışmanlık almak istediğin uzmanlık alanını seç, ister çocuğun
              ister kendin için değerlendirmeyi doldur, ihtiyaçlarını yakından
              tanı.
            </p>
          </div>
          <div className="flex flex-col space-y-5 justify-center items-center text-center ">
            {" "}
            <img src="Progress steps/f2.svg" />
            <h2 className="font-bold  ">Sana en uygun uzman ile eşleş</h2>
            <p className="text-xs">
              Değerlendirme sorularına verdiğin yanıtlara göre sana ve
              ihtiyaçlarına en uygun uzmanı bulabilirsin.
            </p>
          </div>
          <div className="flex flex-col space-y-5 justify-center items-center text-center">
            {" "}
            <img src="Progress steps/f3.svg" />
            <h2 className="font-bold ">Online görüşmeye başla</h2>
            <p className="text-xs">
              En önemli şey senin rahatın. Ücretsiz ön görüşme ile uzmanın ile
              tanışabilirsin. Sonrasında ise ister online görüşme ile ister
              mesaj yoluyla uzmanlarla görüşme planlayabilirsin.
            </p>
          </div>
          <div className="flex flex-col space-y-5 justify-center items-center text-center">
            {" "}
            <img src="Progress steps/f4.svg" />
            <h2 className="font-bold ">
              {" "}
              Seans sonrası kişiselleştirilmiş öneri al
            </h2>
            <p className="text-xs">
              Değişim süreci kolay bir süreç değil, bu nedenle WellZone seans
              sonrası da yanında. Ücretsiz olarak seansta keşfedilen
              ihtiyaçlarına uygun kişiselleştirilmiş önerilerle de bu süreci
              kolaylaştırıyoruz.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 text-black">
        <div className="container mx-auto  flex py-20 items-center text-center ">
          <div className="w-full flex flex-col space-y-10 justify-center items-center ">
            <h2 className="font-bold text-2xl leading-tight  ">
              Features Wellzone Öneri Kiti İle Tanıştın Mı?
            </h2>

            <div className="flex flex-col sm:flex-row sm:space-x-24  ">
              <div className="flex  flex-col items-center ">
                <img className="w-24  py-10" src="k1.svg" />
                <h2 className=" font-semibold text-xl">
                &quot;Çocuğum için onunla hangi aktiviteleri yapmayalım?&quot;
                </h2>
              </div>

              <div className="flex flex-col items-center ">
                <img className="w-24  py-10" src="k2.svg" />
                <h2 className=" font-semibold text-xl">
                  {" "}
                  &quot;Ebeveyn olarak kendim için de bir şeyler yapmak istiyorum!&quot;
                </h2>
              </div>
              <div className="flex flex-col items-center ">
                <img className="w-24  py-10" src="k3.svg" />
                <h2 className=" font-semibold text-xl">
                &quot;Keşke beni tanıyan birisi olsa ve bu süreçte yanımda olsa!&quot;
                </h2>
              </div>
            </div>

            <p className="text-md p-5 text-gray-400">
              Benzer cümleler kurduğunu tahmin edebiliyoruz. <br />
              İster kendin ister 0-6 yaş aralığındaki çocuğun için hazırlanan
              &quot;öneri kiti&quot; haftalık aktivite ve önerilerle ihtiyacın olan her
              zaman yanında. Üstelik bu pakette sorularını direkt olarak uzmana
              sorup anında yanıt alabiliyorsun. Sağlıkta ve iyi olma halinde
              sürdürülebilirliği önemsiyorsan bu paket tam sana göre.
            </p>

            <button className="btn btn-primary capitalize w-fit">
              WellZone Öneri Kitini İncele
            </button>
          </div>
        </div>
      </div>

      <div  className="text-black" style={{ backgroundColor: "#EEE1FD" }}>
        <div className="container mx-auto  py-20 items-center  flex flex-col  text-center   ">
          <h2 className="font-bold text-2xl leading-tight  ">
            Uzmanlık Alanlarımız{" "}
          </h2>
          <p className="text-xl leading-snug ">
            Hangi uzmana danışacağını bulmak WellZone ile çok kolay!{" "}
          </p>

          <div className="flex flex-col sm:flex-row   space-x-5  text-sm my-10">
            <div className="flex flex-col space-y-5 justify-center items-center text-center">
              <img src="Progress steps/f1.svg" />
              <h2 className="font-bold ">Değerlendirmeye gir</h2>
              <p className="text-xs">
                Danışmanlık almak istediğin uzmanlık alanını seç, ister çocuğun
                ister kendin için değerlendirmeyi doldur, ihtiyaçlarını yakından
                tanı.
              </p>
            </div>
            <div className="flex flex-col space-y-5 justify-center items-center text-center ">
              {" "}
              <img src="Progress steps/f2.svg" />
              <h2 className="font-bold  ">Sana en uygun uzman ile eşleş</h2>
              <p className="text-xs">
                Değerlendirme sorularına verdiğin yanıtlara göre sana ve
                ihtiyaçlarına en uygun uzmanı bulabilirsin.
              </p>
            </div>
            <div className="flex flex-col space-y-5 justify-center items-center text-center">
              {" "}
              <img src="Progress steps/f3.svg" />
              <h2 className="font-bold ">Online görüşmeye başla</h2>
              <p className="text-xs">
                En önemli şey senin rahatın. Ücretsiz ön görüşme ile uzmanın ile
                tanışabilirsin. Sonrasında ise ister online görüşme ile ister
                mesaj yoluyla uzmanlarla görüşme planlayabilirsin.
              </p>
            </div>
            <div className="flex flex-col space-y-5 justify-center items-center text-center">
              {" "}
              <img src="Progress steps/f4.svg" />
              <h2 className="font-bold ">
                {" "}
                Seans sonrası kişiselleştirilmiş öneri al
              </h2>
              <p className="text-xs">
                Değişim süreci kolay bir süreç değil, bu nedenle WellZone seans
                sonrası da yanında. Ücretsiz olarak seansta keşfedilen
                ihtiyaçlarına uygun kişiselleştirilmiş önerilerle de bu süreci
                kolaylaştırıyoruz.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto  flex py-20 items-center text-start ">
        <div className="w-full flex flex-col space-y-10  items-center">
          <h2 className="font-bold text-2xl leading-tight  ">
            Online Eğitimler{" "}
          </h2>

          <div className="flex flex-col sm:flex-row space-y-5 sm:space-x-5   ">
          <div className="card w-96 bg-base-100 shadow-lg">
              <figure className="p-5">
                <img src="e4.svg" alt="Shoes" />
              </figure>
              <div className="card-body">
                <h2 className="card-title">
                  Çocuğum Sağlıklı Gelişim Gösteriyor Mu?
                </h2>
                <p className="text-xs">
                  Çocuğunuzun gelişimini köşe taşı takibi ile öğrenin…
                </p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary w-full ">Kayıt Ol</button>
                </div>
              </div>
            </div>
            <div className="card w-96 bg-base-100 shadow-lg">
              <figure className="p-5">
                <img src="e3.svg" alt="Shoes" />
              </figure>
              <div className="card-body">
                <h2 className="card-title">
                Ben Yeterli Bir Ebeveyn Miyim?
                </h2>
                <p className="text-xs">
                Ebeveynlik modelleri, doğru ebeveynlik ipuçları ve daha fazlası…
                </p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary w-full ">Kayıt Ol</button>
                </div>
              </div>
            </div>
            <div className="card w-96 bg-base-100 shadow-lg">
              <figure className="p-5">
                <img src="e2.svg" alt="Shoes" />
              </figure>
              <div className="card-body">
                <h2 className="card-title">
                Ek Gıdaya Geçişe Hazırlık                </h2>
                <p className="text-xs">
                Anne sütünden ek gıdaya geçerken dikkat edilmesi gerekenler ve daha fazlası...                </p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary w-full ">Kayıt Ol</button>
                </div>
              </div>
            </div>
            <div className="card w-96 bg-base-100 shadow-lg">
              <figure className="p-5">
                <img src="e1.svg" alt="Shoes" />
              </figure>
              <div className="card-body">
                <h2 className="card-title">
                Sağlıklı Bir Uyku Rutini Oluşturma                </h2>
                <p className="text-xs">
                Bebeğiniz için ona en uygun uyku rutinini oluşturma ve daha fazlası…                </p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary w-full ">Kayıt Ol</button>
                </div>
              </div>
            </div>
          </div>

       

     
        </div>
      </div>

      <Footer />
    </>
  );
}
