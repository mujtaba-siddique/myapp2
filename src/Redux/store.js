// Redux/store.js
import { configureStore } from '@reduxjs/toolkit';
// import { FormData } from '../Api/Slice';

const store = configureStore({
  reducer: {
    // form: FormData
  }
});

export default store;
