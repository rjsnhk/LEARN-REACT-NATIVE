import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

const BgColorChange = () => {
  const [bgColor, setBgColor] = useState("white");
  const colors = ["blue", "green", "yellow"];
  return (
    <View>
      <Text>BgColor Change</Text>
      <View  style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 20, backgroundColor: bgColor }}>
        {colors.map(color => (
          <TouchableOpacity
            key={color}
            style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: color,
            }}
            onPress={() => setBgColor(color)}
          />
        ))}
      </View>
    </View>
  )
}

export default BgColorChange