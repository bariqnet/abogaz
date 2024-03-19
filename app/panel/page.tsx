import { FaEnvelopeOpen, FaEnvelopeOpenText } from "react-icons/fa";


export default function Home() {
  return (
    <main className="drawer-content">
    <div className="grid grid-cols-12 grid-rows-[min-content] gap-y-12 p-4 lg:gap-x-12 lg:p-10">
  
	
      <section className="stats stats-vertical col-span-12 w-full shadow-sm xl:stats-horizontal">
        <div className="stat">
          <div className="stat-title">Toplam Danışan Sayısı</div>
          <div className="stat-value">200</div>
          <div className="stat-desc">21% more than last month</div>
        </div>

        <div className="stat">
          <div className="stat-title">Yeni Danışanlar</div>
          <div className="stat-value">5</div>
          <div className="stat-desc">21% more than last month</div>
        </div>

        <div className="stat">
          <div className="stat-title">Uyarılar</div>
          <div className="stat-desc">İrem Danışanın Ödevi eklemedi</div>
        </div>

        <div className="stat">
          <div className="stat-title">Hatırlatıcı</div>
          {/* <div className="stat-value">89,400</div>
          <div className="stat-desc">21% more than last month</div> */}
        </div>
      </section>
  <section className="card col-span-12 overflow-hidden  shadow-sm xl:col-span-12">
				
				<div className="overflow-x-auto   ">

					<div className="flex flex-row w-full   justify-between  space-x-5   " >
					<table  className="   table  bg-base-100">
						<thead>
							<tr>
								<th> Ad</th>
								<th>Soyadı</th>
								<th>E-Posta</th>
								<th>Değerlendirme Notları</th>
								<th></th>

							</tr>
							</thead>
						<tbody>
						<tr>
								<td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
<span>SY</span>
</div>
</div> İrem Nur</div></td>
								<td>Erenel</td>
								<td>
								eiremnur28@gmail.com
								</td>
								<td><a href='/panel/myusers/irem' className='link-primary   underline'> Detaylar</a> </td>


							</tr><tr>
								<td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
<span>SY</span>
</div>
</div> İrem Nur</div></td>
								<td>Erenel</td>
								<td>
								eiremnur28@gmail.com
								</td>
								<td><a href='/panel/myusers/irem' className='link-primary   underline'> Detaylar</a> </td>


							</tr><tr>
								<td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
<span>SY</span>
</div>
</div> İrem Nur</div></td>
								<td>Erenel</td>
								<td>
								eiremnur28@gmail.com
								</td>
								<td><a href='/panel/myusers/irem' className='link-primary   underline'> Detaylar</a> </td>


							</tr><tr>
								<td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
<span>SY</span>
</div>
</div> İrem Nur</div></td>
								<td>Erenel</td>
								<td>
								eiremnur28@gmail.com
								</td>
								<td><a href='/panel/myusers/irem' className='link-primary   underline'> Detaylar</a> </td>


							</tr><tr>
								<td> <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-8">
<span>SY</span>
</div>
</div> İrem Nur</div></td>
								<td>Erenel</td>
								<td>
								eiremnur28@gmail.com
								</td>
								<td><a href='/panel/myusers/irem' className='link-primary   underline'> Detaylar</a> </td>


							</tr>
						</tbody>
					</table>
					<div className="w-1/3 ">
<div className="card-bordered w-full px-5 py-5  border-gray-200 bg-base-100 rounded-3xl h-fit">
                  <div className="card-title">
                    <h2 className="text-2xl">Eşleşen Danışanlar</h2>
                  </div>
                  <div className="card-body px-0">
        
				  <div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-12">
<span>SY</span>
</div>
</div>
<div className="flex flex-col ">
	<div className="font-bold text-sm">İrem Nur Erenel</div>
<div className="text-xs">Marketing Manager</div>

</div> 
<div className="btn btn-secondary btn-link btn-sm">                            <img src="/admin/icons/envlopIcon.svg"></img>
</div>
</div>
<div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-12">
<span>SY</span>
</div>
</div>
<div className="flex flex-col ">
	<div className="font-bold text-sm">İrem Nur Erenel</div>
<div className="text-xs">Marketing Manager</div>

</div> 
<div className="btn btn-secondary btn-link btn-sm">                            <img src="/admin/icons/envlopIcon.svg"></img>
</div>
</div>
<div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-12">
<span>SY</span>
</div>
</div>
<div className="flex flex-col ">
	<div className="font-bold text-sm">İrem Nur Erenel</div>
<div className="text-xs">Marketing Manager</div>

</div> 
<div className="btn btn-secondary btn-link btn-sm">                            <img src="/admin/icons/envlopIcon.svg"></img>
</div>
</div>
<div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-12">
<span>SY</span>
</div>
</div>
<div className="flex flex-col ">
	<div className="font-bold text-sm">İrem Nur Erenel</div>
<div className="text-xs">Marketing Manager</div>

</div> 
<div className="btn btn-secondary btn-link btn-sm">                            <img src="/admin/icons/envlopIcon.svg"></img>
</div>
</div>
<div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-12">
<span>SY</span>
</div>
</div>
<div className="flex flex-col ">
	<div className="font-bold text-sm">İrem Nur Erenel</div>
<div className="text-xs">Marketing Manager</div>

</div> 
<div className="btn btn-secondary btn-link btn-sm">                            <img src="/admin/icons/envlopIcon.svg"></img>
</div>
</div>
<div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-12">
<span>SY</span>
</div>
</div>
<div className="flex flex-col ">
	<div className="font-bold text-sm">İrem Nur Erenel</div>
<div className="text-xs">Marketing Manager</div>

</div> 
<div className="btn btn-secondary btn-link btn-sm">                            <img src="/admin/icons/envlopIcon.svg"></img>
</div>
</div>
<div className='flex flex-row items-center '> <div className="mx-2 avatar placeholder">
<div className="bg-secondary text-primary rounded-md w-12">
<span>SY</span>
</div>
</div>
<div className="flex flex-col ">
	<div className="font-bold text-sm">İrem Nur Erenel</div>
<div className="text-xs">Marketing Manager</div>

</div> 
<div className="btn btn-secondary btn-link btn-sm">                            <img src="/admin/icons/envlopIcon.svg"></img>
</div>
</div>

                
           
                
                  </div>
                </div>
                </div>
					</div>
				</div>
			</section>

    </div>
  </main>
  );
}
