import { View, Text, Image, Button } from 'react-native'
import React from 'react'
const value=200000;
const size=200;
const Task2 = () => {
  return (
    <View>
      <Text>Task2</Text>
      <Text style={{ fontSize: 24, fontWeight: 'bold', backgroundColor: 'black', color:'white',width:100, marginBottom: 10,padding:1 }}>${value}</Text>
      <Image source={require("../assets/photo-1494976388531-d1058494cdd8.jpeg")} style={{ width: size, height: size }} />
      <Text style={{ fontSize: 24, fontWeight: 'bold'}}>Car Name</Text>
      <Text>Rating: {4.5}</Text>
      <Text>Lorem ipsum dolor sit amet.</Text>
      <Button title="Add to Cart" color='black' onPress={() => {console.log(`Add to Cart clicked ${value}`);}} />

    </View>
  )
}

export default Task2