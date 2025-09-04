import React from 'react'

export default function Ex2() {
  return (
    <div>
      <div className='flex gap-3 place-content-start'>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">01</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
    </div>
    <br />
    <div className='flex gap-3 place-content-end'>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">01</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
    </div>
    <br />
    <div className='flex gap-3 place-content-center'>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">01</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
    </div>
    <br />
    <div className='flex gap-3 flex justify-between'>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">01</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
    </div>

    <br />
    <div className='flex gap-3 flex justify-around'>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">01</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
    </div> 
      <br />
    <div className='flex gap-3 flex justify-evenly'>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">01</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
      <div className="w-[40px] h-[40px] bg-blue-500 rounded text-center">02</div>
    </div>
    </div>
  )
}
