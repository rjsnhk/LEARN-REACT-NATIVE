import { View, Text } from 'react-native'
import React from 'react'

const InlineStyle = () => {
  return (
    <View>
      <Text>InlineStyle</Text>
      <View style={{width: 300, height: 100, backgroundColor: 'orange'}}></View>
      <View style={{width: 300, height: 100, backgroundColor: 'white'}}></View>
      <View style={{width: 300, height: 100, backgroundColor: 'green'}}></View>

    </View>
  )
}

export default InlineStyle