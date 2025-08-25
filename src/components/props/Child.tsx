import { View, Text } from 'react-native'
import React from 'react'
interface childInt{
  name:string,
  age:number

}
const Child = ({name,age}:childInt) => {
  return (
    <View>
      <Text>Child</Text>
      <Text>Child name is {name}</Text>
      <Text>Age is {age}</Text>
    </View>
  )
}

export default Child