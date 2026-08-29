import React, { useContext } from 'react'
import { CartContext } from "../context/CartContext";

const Cart = () => {

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice
  } = useContext(CartContext)

  return (

    <div className="w-full px-4 sm:px-6 md:px-8 py-6 sm:py-8">

      {/* Heading */}
      <h1 className="
        text-2xl
        sm:text-3xl
        font-bold
        text-center
        mb-6
        sm:mb-8
      ">
        My Cart 🛒
      </h1>


      {/* Empty Cart */}
      {cart.length === 0 ? (

        <div className="
          flex
          flex-col
          items-center
          justify-center
          min-h-[250px]
          text-center
        ">
          <span className="text-5xl mb-4">
            🛒
          </span>

          <h2 className="
            text-lg
            sm:text-xl
            text-gray-500
          ">
            Your cart is empty
          </h2>
        </div>

      ) : (

        <div className="w-full">


          <div className="hidden md:block overflow-x-auto">

            <table className="w-full border-collapse">

              <thead>

                <tr className="bg-black text-white">

                  <th className="p-3 lg:p-4 border">
                    Product
                  </th>

                  <th className="p-3 lg:p-4 border">
                    Price
                  </th>

                  <th className="p-3 lg:p-4 border">
                    Quantity
                  </th>

                  <th className="p-3 lg:p-4 border">
                    Remove
                  </th>

                </tr>

              </thead>


              <tbody>

                {cart.map((product) => (

                  <tr
                    key={product.id}
                    className="text-center hover:bg-gray-50"
                  >

                    {/* Product */}

                    <td className="p-3 lg:p-4 border">

                      <div className="
                        flex
                        items-center
                        gap-4
                      ">

                        <img
                          src={product.image || product.thumbnail}
                          alt={product.title}
                          className="
                            h-16
                            w-16
                            lg:h-20
                            lg:w-20
                            object-contain
                            shrink-0
                          "
                        />

                        <span className="
                          font-medium
                          text-sm
                          lg:text-base
                          text-left
                        ">
                          {product.title}
                        </span>

                      </div>

                    </td>


                    {/* Price */}

                    <td className="p-4 border whitespace-nowrap">

                      ${product.price}

                    </td>


                    {/* Quantity */}

                    <td className="p-4 border">

                      <div className="
                        flex
                        justify-center
                        items-center
                        gap-3
                      ">

                        <button
                          onClick={() =>
                            decreaseQuantity(product.id)
                          }
                          className="
                            bg-gray-300
                            hover:bg-gray-400
                            px-3
                            py-1
                            rounded
                            cursor-pointer
                            active:scale-90
                          "
                        >
                          -
                        </button>

                        <span className="font-bold min-w-[20px]">
                          {product.quantity}
                        </span>

                        <button
                          onClick={() =>
                            increaseQuantity(product.id)
                          }
                          className="
                            bg-blue-400
                            hover:bg-blue-500
                            text-white
                            px-3
                            py-1
                            rounded
                            cursor-pointer
                            active:scale-90
                          "
                        >
                          +
                        </button>

                      </div>

                    </td>


                    {/* Remove */}

                    <td className="p-4 border">

                      <button
                        onClick={() =>
                          removeFromCart(product.id)
                        }
                        className="
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          px-3
                          py-1
                          rounded
                          cursor-pointer
                          active:scale-90
                        "
                      >
                        🗑
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>


          <div className="
            md:hidden
            flex
            flex-col
            gap-4
          ">

            {cart.map((product) => (

              <div
                key={product.id}
                className="
                  w-full
                  bg-white
                  border
                  border-gray-200
                  rounded-xl
                  shadow-sm
                  p-4
                "
              >

                {/* Product Info */}

                <div className="
                  flex
                  items-center
                  gap-4
                ">

                  <img
                    src={product.image || product.thumbnail}
                    alt={product.title}
                    className="
                      h-20
                      w-20
                      sm:h-24
                      sm:w-24
                      object-contain
                      shrink-0
                    "
                  />

                  <div className="min-w-0">

                    <h3 className="
                      font-semibold
                      text-sm
                      sm:text-base
                      line-clamp-3
                    ">
                      {product.title}
                    </h3>

                    <p className="
                      font-bold
                      text-blue-500
                      mt-2
                    ">
                      ${product.price}
                    </p>

                  </div>

                </div>


                {/* Bottom Controls */}

                <div className="
                  flex
                  justify-between
                  items-center
                  mt-4
                  pt-3
                  border-t
                ">

                  {/* Quantity */}

                  <div className="
                    flex
                    items-center
                    gap-3
                  ">

                    <button
                      onClick={() =>
                        decreaseQuantity(product.id)
                      }
                      className="
                        bg-gray-300
                        hover:bg-gray-400
                        px-3
                        py-1
                        rounded
                        cursor-pointer
                        active:scale-90
                      "
                    >
                      -
                    </button>

                    <span className="font-bold">
                      {product.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(product.id)
                      }
                      className="
                        bg-blue-400
                        hover:bg-blue-500
                        text-white
                        px-3
                        py-1
                        rounded
                        cursor-pointer
                        active:scale-90
                      "
                    >
                      +
                    </button>

                  </div>


                  {/* Remove */}

                  <button
                    onClick={() =>
                      removeFromCart(product.id)
                    }
                    className="
                      bg-red-500
                      hover:bg-red-600
                      text-white
                      px-3
                      py-1
                      rounded
                      cursor-pointer
                      active:scale-90
                    "
                  >
                    🗑
                  </button>

                </div>

              </div>

            ))}

          </div>



          <div className="
            flex
            justify-end
            mt-6
            sm:mt-8
            border-t
            pt-5
          ">

            <h2 className="
              text-xl
              sm:text-2xl
              font-bold
            ">
              Total: ${totalPrice.toFixed(2)}
            </h2>

          </div>

        </div>

      )}

    </div>

  )
}

export default Cart
