import { configureStore } from '@reduxjs/toolkit'
import { slice } from './fetures/slice'
import sliceReducer from  './fetures/slice'
import authReducer from './fetures/authSlice'

export default configureStore({
  reducer: {
    slice : sliceReducer,
    auth: authReducer,
  }
})