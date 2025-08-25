import { View, Text, FlatList, Image, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

const FetchData = () => {
  const styles=StyleSheet.create({
    item:{
      flexDirection:"row",
      gap:10,
      paddingBottom:40,
      textAlign:"center"
    }
  })
  interface FoodItem{
    idMeal:string,
    strMeal:string,
    strMealThumb:string
  }
  const [foods,setFood]=useState<FoodItem[]>([]);
  useEffect(()=>{
    const fetchFood=async()=>{
      const res=await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood");
      const data=await res.json();
      console.log(data.meals);
      setFood(data.meals);

    }
    try{
      fetchFood();
    }catch(err){
      console.log(err);
    }
  },[])
  return (
    <View>
      <Text>FetchData</Text>
      <FlatList data={foods} keyExtractor={(item)=>item.idMeal} renderItem={({item})=><View style={styles.item}>
        <Image source={{uri:item.strMealThumb}} style={{width:100,height:100}} />
        <Text>{item.strMeal}</Text></View>} />
    </View>
  )
}

export default FetchData