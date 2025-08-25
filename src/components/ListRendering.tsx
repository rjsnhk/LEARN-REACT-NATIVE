import { View, Text, FlatList } from 'react-native'
import React from 'react'

const ListRendering = () => {
  const fruits = ['Apple', 'Banana', 'Cherry'];
  const ArrayOfObj=[
    {id:1,name:"Rajesh"},
    {id:2,name:"Bikash"},{
      id:3,name:"Dipti"
    },{
      id:4,name:"Arshad"
    }]
  return (
    <View>
      <Text>ListRendering</Text>
      {/* <FlatList data={fruits} renderItem={(element)=>console.log(element)} /> */}
      {/* <FlatList data={fruits} renderItem={({item})=>console.log(item)} /> */}
      {/* <FlatList data={fruits} renderItem={({item})=><Text>{item}</Text>} /> */}
      {/* <FlatList data={fruits} keyExtractor={(item) => item} renderItem={({item})=><Text>{item}</Text>} /> */}
      <FlatList data={ArrayOfObj} keyExtractor={(item) => item.id.toString()} renderItem={({item})=><Text>{item.name}</Text>} />


    </View>
  )
}

export default ListRendering