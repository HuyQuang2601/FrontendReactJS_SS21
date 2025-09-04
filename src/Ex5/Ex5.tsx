import React from 'react'

export default function Ex5() {
  return (
    <div className="relative bg-sky-200 p-6 rounded-md w-[300px] h-[200px]">
  <p className="text-sky-800 font-medium">Relative parent</p>
  <div className="absolute bottom-2 left-2 bg-sky-500 text-white px-3 py-1 rounded-md">
    Absolute child
  </div>
</div>

  )
}
