import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AllLearning from './AllLearning'
import Task2 from '../components/basics/Task2';
import Task4 from '../components/basics/Task4';
import Task5 from '../components/props/Task5';

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  heading: {
    fontSize: 32, // Bigger font size for heading
    fontWeight: 'bold', // Bold text
    marginBottom: 15,   // Spacing below the heading
  },
});
const index = () => {

  return (
    <View style={styles.container}>

      {/* <Text style={styles.heading}>Tasks</Text> */}
      <AllLearning />
      {/* <Task2 /> */}
      {/* <Task4 /> */}

      {/* <Task5 /> */}
      
    </View>
  )
}



export default index