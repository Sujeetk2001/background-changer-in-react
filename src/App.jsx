import React, { useState } from 'react'

const App = () => {

const [color,setColor]=useState("")

  return (
    <div className='h-screen' style={{backgroundColor: color}}>
      <h1 className='text-center pt-30 font-bold text-6xl'>Background Color Changer</h1>
      <div className='flex justify-center gap-10 fixed bottom-12 bg-gray-600 w-full rounded-xl py-2'>
        <button onClick={()=>setColor("#e7000b")} className='bg-red-600 text-white py-2 px-5 rounded-full cursor-pointer'>Red</button>
       <button onClick={()=>setColor("#d08700")} className='bg-yellow-600 text-white py-2 px-5 rounded-full cursor-pointer'>Yellow</button>
       <button onClick={()=>setColor("#e60076")} className='bg-pink-600 text-white py-2 px-5 rounded-full cursor-pointer'>Pink</button>
       <button onClick={()=>setColor("#155dfc")} className='bg-blue-600 text-white py-2 px-5 rounded-full cursor-pointer'>Blue</button>
       <button onClick={()=>setColor("#f54a00")} className='bg-orange-600 text-white py-2 px-5 rounded-full cursor-pointer'>Orange</button>
       <button onClick={()=>setColor("#00a63e")} className='bg-green-600 text-white py-2 px-5 rounded-full cursor-pointer'>Green</button>
       <button onClick={()=>setColor("#9810fa")} className='bg-purple-600 text-white py-2 px-5 rounded-full cursor-pointer'>Purple</button>
       <button onClick={()=>setColor("#7b3306")} className='bg-amber-900 text-white py-2 px-5 rounded-full cursor-pointer'>Brown</button>
      </div>
    </div>
  )
}

export default App
