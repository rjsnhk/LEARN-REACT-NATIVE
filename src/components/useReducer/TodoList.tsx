import { View, Text, TextInput, Button, FlatList } from 'react-native'
import React, { useReducer, useState } from 'react'

const TodoList = () => {
  const initialValue=[];
  const [input,setInput]=useState('')
  const styles=Style
  const reducer=(state,action)=>{
    switch(action.type){
      case 'add': return [...state,input];
      case 'remove': return state.filter((item)=>item!==input);
      default : throw new Error("not case type");
    }
  }
  const[state,dispatch]=useReducer(reducer,initialValue)
  return (
    <View>
      <Text>TodoList</Text>
      <TextInput value={input} placeholder='Enter Your Todo' onChangeText={setInput} />
      <FlatList data={state} keyExtractor={(item)=>item} renderItem={({item})=><Text>{item}</Text>} />
      <Button title='Add Task' onPress={()=>dispatch({type:'add'})} />
      <Button title='Remove Task' onPress={()=>dispatch({type:'remove'})} />
    </View>
  )
}

export default TodoList