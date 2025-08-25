import { View, Text, FlatList, Image } from 'react-native'
import React from 'react'
interface ProductItem {
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
const Product = ({item}: {item: ProductItem}) => {
  return (
    <View>
      <Text>{item.title}</Text>
      <Text>{item.price}</Text>
      <Text>{item.description}</Text>
      <Text>{item.category}</Text>
      <Image source={{uri:item.image}} style={{width:100,height:100}} />
      <Text>{item.rating.rate}</Text>
      <Text>{item.rating.count}</Text>  
    </View>
  )
}

export default Product