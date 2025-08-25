import { View, Text, Button, Pressable } from 'react-native'
import React from 'react'

const ButtonComponent = () => {
  return (
    <View>
      <Text>ButtonComponent</Text>
      <Button title="Click Here" />
      <Button title="Click Here" color="red"></Button>


    <Button title='Click Here To console' onPress={() => console.log('Button Clicked')}></Button>
    <Button title='Click Here To warn' color='crimson' onPress={() => console.warn('Button Clicked')} />


      {/* pressable */}
      <Pressable onPress={() => console.log('ON PRESS Clicked')}>
        <Text style={{color: 'blue'}}>ONPress Here</Text>
      </Pressable>

      <Pressable onPressIn={() => console.log('ON PRESS IN Clicked')}>
        <Text style={{color: 'green'}}>ONPress IN Here</Text>
      </Pressable>

      <Pressable onPressOut={() => console.log('ON PRESS OUT Clicked')}>
        <Text style={{color: 'red'}}>ONPress OUT Here</Text>
      </Pressable>

      <Pressable onLongPress={() => console.log('ON LONG PRESS Clicked')}>
        <Text style={{color: 'orange'}}>ON LONG PRESS Here</Text>
      </Pressable>

    </View>
  )
}

export default ButtonComponent