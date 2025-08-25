import { View, Text, Button } from 'react-native'
import React, { useState } from 'react'

const Toggler = () => {
  const [state,setState]=useState(false);
  const handleToggle=()=>{
    setState(prev=>!prev);
  }
  return (
    <View>
      <Text>{state?"On":"OFF"}</Text>
      <Button title="Toggle" onPress={handleToggle} />
    </View>
  )
}

export default Toggler