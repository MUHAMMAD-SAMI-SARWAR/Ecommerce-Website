import React, { useEffect, useState, useContext } from 'react'

import { CartContext } from '../context/CartContext'

const Women = () => {

  const { addtoCart } = useContext(CartContext)

  const [product, setProduct] = useState([])

  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    
    Promise.all([
      fetch('https://dummyjson.com/products/category/womens-dresses'),
      fetch('https://dummyjson.com/products/category/womens-shoes'),
      fetch('https://dummyjson.com/products/category/womens-bags'),
      fetch('https://dummyjson.com/products/category/womens-jewellery')
    ])
    .then((responses)=>
      Promise.all(
        responses.map((res)=>res.json())
      )
    )
    .then(
      (data)=>{
        let womenProducts=[
          ...data[0].products,
          ...data[1].products,
          ...data[2].products,
          ...data[3].products
        ]
        console.log(womenProducts);
        
        
        setProduct(womenProducts)
        setLoading(false)
      }
    )
  },[])
  return (
    <div>
      {
        loading ?
        (
          <div className='text-2xl font-bold text-center mt-10'>
            Loading...
          </div>
        ) :
        (
          <div className='mt-10 mx-3.5'>
            <h2 className='text-3xl font-bold text-center mb-8'>Women Collection</h2>
            <div className='flex gap-9 flex-wrap justify-center items-center'>
              {
                product.map((product)=>(
                  <div 
                    key={product.id}
                    className='h-[350px] w-[250px] shadow-[0_2px_35px_rgba(0,0,0,0.1)] rounded-2xl overflow-hidden p-2.5 text-center flex flex-col'
                    >
                      <img 
                        className='h-[150px] w-[150px] object-contain mx-auto shrink-0'
                        src={product.thumbnail}
                        alt={product.title} />
                      
                      <b className='pt-2.5 line-clamp-3'>{product.title}</b>

                      <p className='font-medium mt-1'>Price: {product.price}$</p>

                      <button
                        onClick={() => addtoCart(product)}
                        className='bg-blue-400 text-white p-1 rounded-[5px] mt-auto cursor-pointer active:scale-90 hover:bg-blue-500 transition-colors'
                      >
                        Add to Cart
                      </button>
                    
                  </div>
                ))
              }
            </div>
          </div>
        )
      }
      <div className='mt-[80px]'></div>
    </div>
  )
}

export default Women
