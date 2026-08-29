import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from "../context/CartContext";

const Product = (props) => {

  let { addtoCart } = useContext(CartContext)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="w-full">

      {/* Categories Header */}
      <div className="
        flex flex-col sm:flex-row
        justify-evenly items-center
        gap-4 sm:gap-0
        text-white bg-black
        font-bold
        mt-8
        px-4 sm:px-6
        py-5 sm:py-6
        text-xl sm:text-2xl md:text-3xl
        text-center
      ">
        <h1 className="cursor-pointer hover:text-blue-400 transition-colors">
          Trending Now
        </h1>

        <h1 className="cursor-pointer hover:text-blue-400 transition-colors">
          Best Sellers
        </h1>

        <h1 className="cursor-pointer hover:text-blue-400 transition-colors">
          Latest Arrival
        </h1>
      </div>


      {/* Products */}
      <div className="
        mt-6
        px-3 sm:px-5 md:px-8
        grid
        grid-cols-1
        xs:grid-cols-2
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        gap-5 sm:gap-6 lg:gap-7
        justify-items-center
      ">

        {loading ? (
          <h1 className="
            text-xl sm:text-2xl
            font-bold
            mt-5
            col-span-full
          ">
            Loading...
          </h1>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              className="
                w-full
                max-w-[280px]
                h-[360px]
                shadow-[0_2px_35px_rgba(0,0,0,0.1)]
                rounded-2xl
                overflow-hidden
                p-3
                text-center
                flex flex-col
                bg-white
                hover:shadow-[0_5px_35px_rgba(0,0,0,0.18)]
                transition-shadow
                duration-200
              "
            >

              {/* Product Image */}
              <img
                className="
                  h-[150px]
                  w-[150px]
                  sm:h-[160px]
                  sm:w-[160px]
                  object-contain
                  mx-auto
                  shrink-0
                "
                src={product.image}
                alt={product.title}
              />

              {/* Product Title */}
              <b className="
                pt-3
                text-sm sm:text-base
                line-clamp-3
                leading-5
              ">
                {product.title}
              </b>

              {/* Price */}
              <p className="
                font-medium
                text-sm sm:text-base
                mt-2
              ">
                Price: ${product.price}
              </p>

              {/* Add To Cart */}
              <button
                onClick={() => addtoCart(product)}
                className="
                  bg-blue-400
                  hover:bg-blue-500
                  text-white
                  w-full
                  py-2
                  rounded-md
                  mt-auto
                  cursor-pointer
                  active:scale-95
                  transition-all
                  duration-150
                "
              >
                Add to Cart
              </button>

            </div>
          ))
        )}

        {/* Explore Button */}
        {!loading && (
          <div className="
            col-span-full
            flex
            justify-center
            w-full
            mt-2
            mb-5
          ">
            <Link to="/collections">
              <button className="
                bg-[#fefae0]
                border-2
                border-black
                text-black
                font-medium
                text-sm
                px-5
                py-3
                rounded-2xl
                cursor-pointer
                hover:bg-[#faedcd]
                transition-colors
                duration-150
                ease-in-out
                active:scale-95
              ">
                Explore Our Collections
              </button>
            </Link>
          </div>
        )}

      </div>

      <div className="mt-16"></div>

    </div>
  )
}

export default Product
