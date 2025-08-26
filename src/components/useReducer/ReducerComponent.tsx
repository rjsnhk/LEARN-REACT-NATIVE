import { View, Text, Button } from 'react-native'
import React, { useReducer } from 'react'

const ReducerComponent = () => {
  interface State{
    count:number
  }
  const initialValue:State={count:0};
  const reducer=(state:State,action:{type:string})=>{
    switch(action.type){
      case 'increase': return {count:state.count+1};
      case 'decrease': return {count:state.count-1};
      default: throw new Error("unhandle action type");
    }
  }
  const [state,dispatch]=useReducer(reducer,initialValue);
  return (
    <View>
      <Text>ReducerComponent</Text>
      <Text>{state.count}</Text>
      <Button title='Increment' onPress={()=>dispatch({type:"increase"})} />
        <Button title='Decrement' onPress={()=>dispatch({type:"decrease"})} />
    </View>
  )
}

export default ReducerComponent


// step 1 = create like usestate having const [state,dispatch]=useReducer(reducer,initialValue);
// step 2 create initial state
// step 3 create reducer function having 2 parameter state,action  //logic likh kese state change hoga
// step 4 use state.count //like in initial value what property i give that
// step 5 use dispatch function in press button   onPress={()=>dispatch({type:"increase"})}