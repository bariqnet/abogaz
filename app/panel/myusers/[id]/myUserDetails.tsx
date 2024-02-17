import React from 'react'
import { FaEllipsisV, FaSearch } from 'react-icons/fa'

const MyUserDetails = () => {
  return (

    <main className="drawer-content">
    <div className="flex flex-col  w-screen sm:w-full p-10">

<div className='flex flex-row w-full   justify-between  my-10 ' >
    <div>
    <h2 className="card-title">
                    <a className="link-hover link text-4xl">Danışanlarım</a>
                </h2>
    </div>


                <div className="flex-none ">
                <label className="input  shadow-sm flex items-center gap-2">
                    <div className='text-primary'><FaSearch ></FaSearch> </div>
<input type="text" className="grow" placeholder="Arama" />
</label>							</div>
</div>

        <section className="card col-span-12 overflow-hidden bg-base-100 shadow-sm xl:col-span-12">
        
            <div className="overflow-x-auto">
                <table className="table ">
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
                            <td><a href='#' className='link-primary   underline'> Detaylar</a> </td>

                            <td><a href='#'> <FaEllipsisV></FaEllipsisV> </a></td>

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
                            <td><a href='#' className='link-primary   underline'> Detaylar</a> </td>

                            <td><a href='#'> <FaEllipsisV></FaEllipsisV> </a></td>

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
                            <td><a href='#' className='link-primary   underline'> Detaylar</a> </td>

                            <td><a href='#'> <FaEllipsisV></FaEllipsisV> </a></td>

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
                            <td><a href='#' className='link-primary   underline'> Detaylar</a> </td>

                            <td><a href='#'> <FaEllipsisV></FaEllipsisV> </a></td>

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
                            <td><a href='#' className='link-primary   underline'> Detaylar</a> </td>

                            <td><a href='#'> <FaEllipsisV></FaEllipsisV> </a></td>

                        </tr>
                    </tbody>
                </table>
            </div>
        </section>


    </div>
</main>  )
}

export default MyUserDetails