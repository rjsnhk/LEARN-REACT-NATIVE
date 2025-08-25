import { View, Text } from 'react-native'
import React from 'react'

const NameComponent = ({text} : {text: string}) => {
  return (
    <View>
      <Text>{text}</Text>
    </View>
  )
}

export default NameComponent