import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import TextComponent from '../components/basics/TextComponent';
import ViewComponent from '../components/basics/ViewComponent';
import ButtonComponent from '../components/basics/ButtonComponent';
import ImageComponent from '../components/ImageComponent';
import InlineStyle from '../components/styling/InlineStyle';
import InternalStyle from '../components/styling/InternalStyle';
import ExternalStyle from '../components/styling/ExternalStyle';
import ListRendering from '../components/ListRendering';
import Parent from '../components/props/Parent';
import Toggler from '../components/state/Toggler';
import Weather from '../components/state/Weather';
import BgColorChange from '../components/state/BgColorChange';
import TaskMangor from '../components/state/TaskMangor';
import FetchData from '../components/useEffect/FetchData';
import UserFetch from '../components/useEffect/UserFetch';
import ReducerComponent from '../components/useReducer/ReducerComponent';
import TodoList from '../components/useReducer/TodoList';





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
const AllLearning = () => {
  return (
    <View style={styles.container}>

      {/* <Text style={styles.heading}>Text</Text>
      <TextComponent /> */}

      {/* <Text style={styles.heading}>View</Text>
      <ViewComponent /> */}

      {/* <Text style={styles.heading}>Button</Text>
      <ButtonComponent /> */}

      {/* <Text style={styles.heading}>Image</Text>
      <ImageComponent /> */}


      {/* <InlineStyle /> */}

      {/* <InternalStyle /> */}
      {/* <ExternalStyle /> */}

      {/* <ListRendering /> */}

      {/* <Parent /> */}

      {/* <Toggler /> */}

      {/* <Weather /> */}

      {/* <BgColorChange /> */}

      {/* <TaskMangor /> */}

      {/* <FetchData /> */}
      {/* <UserFetch /> */}

      {/* <ReducerComponent /> */}

      <TodoList />

    </View>
  )
}

export default AllLearning