import React, { useEffect, useState, useContext } from 'react'
import { CartContext } from '../context/CartContext'

const Perfume = () => {
  const { addtoCart } = useContext(CartContext)

  const [perfumes, setPerfumes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('https://dummyjson.com/products/search?q=perfume&limit=0'),
      fetch('https://dummyjson.com/products/search?q=fragrance&limit=0'),
      fetch('https://dummyjson.com/products/search?q=cologne&limit=0')
    ])
      .then((responses) =>
        Promise.all(responses.map((res) => res.json()))
      )
      .then((data) => {
        const allProducts = [
          ...data[0].products,
          ...data[1].products,
          ...data[2].products
        ]

        // Duplicate products remove karne ke liye
        const uniqueProducts = Array.from(
          new Map(allProducts.map((product) => [product.id, product])).values()
        )

        console.log(uniqueProducts)

        setPerfumes(uniqueProducts)
        setLoading(false)
      })
      .catch((error) => {
        console.log(error)
        setLoading(false)
      })
  }, [])

  return (
    <div>
      <div className='mt-10 mx-3.5'>
        {loading ? (
          <h1 className='text-2xl font-bold mt-2.5 text-center'>
            Loading...
          </h1>
        ) : (
          <>
            <h2 className='text-3xl font-bold text-center mb-8'>
              Perfume Collection
            </h2>

            <div className='flex gap-9 flex-wrap justify-center items-center'>
              {perfumes.map((product) => (
                <div
                  key={product.id}
                  className='h-[350px] w-[250px] shadow-[0_2px_35px_rgba(0,0,0,0.1)] rounded-2xl overflow-hidden p-2.5 text-center flex flex-col'
                >
                  <img
                    className='h-[150px] w-[150px] object-contain mx-auto shrink-0'
                    src={product.thumbnail}
                    alt={product.title}
                  />

                  <b className='pt-2.5 line-clamp-3'>
                    {product.title}
                  </b>

                  <p className='font-medium mt-1'>
                    Price: {product.price}$
                  </p>

                  <button
                    onClick={() => addtoCart(product)}
                    className='bg-blue-400 text-white p-1 rounded-[5px] mt-auto cursor-pointer active:scale-90 hover:bg-blue-500 transition-colors'
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className='mt-[80px]'></div>
    </div>
  )
}

export default Perfume
