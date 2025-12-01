import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type CartItem = {
    id: number
    name: string
    price: number
    quantity: number
}

type CartStore = {
    item: CartItem | null
    coupon: { id: number; name: string; type: string; value: number } | null
    addItem: (item: CartItem) => void
    removeItem: (id: number) => void
    updateQuantity: (id: number, quantity: number) => void
    clearCart: () => void
    setCoupon: (coupon: { id: number; name: string; type: string; value: number } | null) => void
}

export const useCartStore = create<CartStore>()(
    persist((set) => ({
        item: null,
        coupon: null,
        addItem: (item) =>
            set({item}),
        removeItem: () =>
            set(() => ({ item:null })),
        updateQuantity: (id, quantity) =>
            set((state) => {
                if(!state.item) return state
               return  { item:{...state.item!,quantity} }
            }),
        clearCart: () => set({ item:null, coupon: null }),
        setCoupon: (coupon) => set({ coupon })
    }),
        { name: 'user-cart' }
    )
)