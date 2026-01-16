import { createSlice, nanoid } from "@reduxjs/toolkit"

const initialState = {
  products: [
    { id: nanoid(), name: "CosmicByte FireStorm", sku: "CB-FS-34", category: "Electronics", price: 900, quantity: 168 },
    { id: nanoid(), name: "Table Cloths", sku: "TC-4x4-101", category: "Home Essential", price: 1200, quantity: 16 },
    {id:nanoid(),name:"MacBook M1", sku:"MB-M1-400", category:"Home Essential",price:150000,quantity:8}
  ]
}

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    reduceStock: (state, action) => { // for the product singularstock (Stock number er jonno )
      const { id, qty } = action.payload
      const product = state.products.find(p => p.id === id)

      if (product && product.quantity >= qty) {
        product.quantity -= qty
      }
    },
    addProduct: (state, action) => {   //add del and update for the whole product stock changing 
      state.products.push({
        id: nanoid(),
        ...action.payload,
      })
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload)
    },
    updateProduct: (state, action) => {
      const { id, ...rest } = action.payload
      const product = state.products.find(p => p.id === id)
      if (product) Object.assign(product, rest)
    },
  },
})

export const { addProduct, deleteProduct, updateProduct,reduceStock } = inventorySlice.actions
export default inventorySlice.reducer