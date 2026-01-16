import {configureStore} from '@reduxjs/toolkit'
import inventoryReducer from '../Slices/InventorySlice' 
export const store = configureStore({
  reducer: {
    inventory: inventoryReducer,
  },
})