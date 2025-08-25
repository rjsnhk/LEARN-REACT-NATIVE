import { View, Text, Image } from 'react-native'
import React from 'react'

const ImageComponent = () => {
  return (
    <View>
      <Text>This is ImageComponent</Text>
      <Image source={require('../assets/download.jpeg')} style={{width: 100, height: 100}} />

      <Image source={{uri:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29ufGVufDB8fDB8fHww"}} style={{width: 100, height: 100}} />
    </View>
  )
}

export default ImageComponent