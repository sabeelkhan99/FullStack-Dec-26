import React from 'react'

function ProductLayout({children}: {children: React.ReactNode}) {
  return (
      <div className='w-[80%] mx-auto'>
          {children}
    </div>
  )
}

export default ProductLayout