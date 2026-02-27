"use client"

import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react"

export interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
}

export interface CartItem extends Product {
  quantity: number
}

export interface Customer {
  fullName: string
  citeAvion: string
  phone: string
}

export interface StoreSettings {
  storeName: string
  managerEmail: string
  theme: string
  accentColor: string
  currency: string
}

interface StoreState {
  cart: CartItem[]
  storeSettings: StoreSettings
}

type StoreAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "REMOVE_FROM_CART"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_STATE"; payload: StoreState }

const defaultSettings: StoreSettings = {
  storeName: "FitShop",
  managerEmail: "cherifoabdeldjelil@gmail.com",
  theme: "light",
  accentColor: "#dc2626",
  currency: "FCFA",
}

const initialState: StoreState = {
  cart: [],
  storeSettings: defaultSettings,
}

function storeReducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.cart.find((item) => item.id === action.payload.id)
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        }
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      }
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      }
    case "UPDATE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item,
        ),
      }
    case "CLEAR_CART":
      return { ...state, cart: [] }
    case "LOAD_STATE":
      return action.payload
    default:
      return state
  }
}

interface StoreContextType {
  state: StoreState
  addToCart: (product: Product) => void
  removeFromCart: (id: number) => void
  updateQuantity: (id: number, quantity: number) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, initialState)

  useEffect(() => {
    if (typeof window === "undefined") return

    const saved = localStorage.getItem("fitshop-state")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        dispatch({ type: "LOAD_STATE", payload: parsed })
      } catch (e) {
        console.error("Failed to load state from localStorage")
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return
    localStorage.setItem("fitshop-state", JSON.stringify(state))
  }, [state])

  const addToCart = (product: Product) => dispatch({ type: "ADD_TO_CART", payload: product })
  const removeFromCart = (id: number) => dispatch({ type: "REMOVE_FROM_CART", payload: id })
  const updateQuantity = (id: number, quantity: number) =>
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  const clearCart = () => dispatch({ type: "CLEAR_CART" })

  const cartTotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <StoreContext.Provider
      value={{ state, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}
