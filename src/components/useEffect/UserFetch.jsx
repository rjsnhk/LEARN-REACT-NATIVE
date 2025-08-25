import { View, Text, FlatList, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { StyleSheet } from 'react-native';
import axios from 'axios'
const url="https://randomuser.me/api/?results=10";
const UserFetch = () => {
  const[user,setUser]=useState([]);
  const style=StyleSheet.create({
    item:{
      flexDirection:"row",
      marginBottom:30,
      textAlign:"center",
      fontSize:10,

    },
    header:{
      fontSize:50,
      fontWeight:50
    },
    image:{
      borderRadius:10,
      height:100,
      width:100
    }
  })
  useEffect(()=>{
      const fetchUser=async()=>{
        const data=await axios.get(url);
        console.log(data.data.results);
        setUser(data.data.results);
  
      }
      try{
        fetchUser();
      }catch(err){
        console.log(err);
      }
    },[])
  return (
    <View>
      <Text style={style.header}>UserData</Text>
      <FlatList data={user} keyExtractor={(item)=>item.email}  renderItem={({item})=><View style={style.item}>
        <Image source={{uri:item.picture.medium}} style={style.image} />
        <Text>{item.name.title} {item.name.first} {item.name.last}</Text>
        <Text>{item.email}</Text>
      </View>}/>
      
    </View>
  )
}

export default UserFetch