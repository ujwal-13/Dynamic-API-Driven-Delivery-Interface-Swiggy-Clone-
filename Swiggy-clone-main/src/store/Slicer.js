import { createSlice, } from '@reduxjs/toolkit'

const counterSlice = createSlice({
    name: 'counter',
    initialState: {
      items:[],
      count:0  
    },
    reducers:{
        addItems: (state, action) =>{
            state.items.push({...action.payload, quantity:1})
            state.count++;  // Another way to keep track of total items in cart speciality is to show the count of same item in the cart
        },
        incrementItems: (state,action) =>{
            const element= state.items.find(item => item.id=== action.payload.id)
            element.quantity++;
            state.count++;
        },
        decrementItems: (state,action) =>{
            const element= state.items.find(item => item.id=== action.payload.id);
            if(element.quantity> 1)
                element.quantity--;
              
            else{
              state.items= state.items.filter(item => item.id !== action.payload.id)
            }
            state.count--;
        }
    }
})

export const {addItems, incrementItems, decrementItems} = counterSlice.actions;
export default counterSlice.reducer;