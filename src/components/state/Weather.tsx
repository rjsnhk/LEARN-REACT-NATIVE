import { View, Text, TextInput, Button, StyleSheet } from 'react-native'
import React, { useState } from 'react'
const style=StyleSheet.create({
  input:{
    borderWidth:1,
    borderColor:'#000',
    padding:10,
    marginVertical:10
  }
})
const Weather = () => {
  const wData={
    LPU:"20 Rainy",
    Odisha:"25 Sunny",
    Goa:"22 Good"
  }
  const [city,setCity]=useState('');
  const[weather,setWeather]=useState('');
  
  const handleClick=()=>{
   setWeather(wData[city as keyof typeof wData] || "No data available")
  }
  return (
    <View>
      <Text>Weather</Text>
      <TextInput style={style.input} placeholder='enter city name' value={city} onChangeText={setCity}/>
      <Text>{weather}</Text>
      <Button title='Get Weather' onPress={handleClick}/>
    </View>
  )
}

export default Weather