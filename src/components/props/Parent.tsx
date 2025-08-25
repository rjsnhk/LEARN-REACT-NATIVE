import { View, Text } from 'react-native'
import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
    <View>
      <Text>Parent</Text>
      <Child name={"bikash"} age={30} />
    </View>
  )
}

export default Parent