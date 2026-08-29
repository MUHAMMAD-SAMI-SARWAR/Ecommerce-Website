import React, { createContext, useState } from 'react'

export const CartContext = createContext()

const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([])

  const addtoCart = (product) => {

    setCart((prevCart) => {

      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {

        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )

      }

      return [
        ...prevCart,
        {
          ...product,
          quantity: 1
        }
      ]

    })

  }


  const increaseQuantity = (id) => {

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }


  const decreaseQuantity = (id) => {

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    )

  }


  const removeFromCart = (id) => {

    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    )

  }


  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )


  return (

    <CartContext.Provider
      value={{
        cart,
        addtoCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        totalPrice
      }}
    >

      {children}

    </CartContext.Provider>

  )

}

export default CartProvider