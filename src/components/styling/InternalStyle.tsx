import { View, Text, StyleSheet } from 'react-native'
import React from 'react'


const style=StyleSheet.create({
  internal:{
    marginTop: 20,
    fontSize: 32,
    color: 'brown',
    backgroundColor: '#e99090ff',
    padding: 10,
    borderRadius: 5,
  }
})
const InternalStyle = () => {
  return (
    <View>
      <Text style={style.internal}>InternalStyle</Text>



    </View>
  )
}

export default InternalStyle