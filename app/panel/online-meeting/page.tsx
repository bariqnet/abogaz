import React from 'react'

const Page = () => {
  return (
    <main className="drawer-content bg-primary">
 
 <div className='flex flex-col items-center justify-center h-full space-y-10'>

  <h2 className='card-title text-white text-4xl'>Create your Room</h2>
  <label className="input input-bordered flex items-center gap-2">
  <input type="text" className="grow" value={'cuboid.com/eureka'} disabled placeholder="cuboid.com/eureka" />
  <span className="btn btn-link">Copy link</span>
</label>
  <a href='#' className='btn btn-info bg-cyan-400 btn-wide'>Create Room</a>
 </div>
  </main>  )
}

export default Page