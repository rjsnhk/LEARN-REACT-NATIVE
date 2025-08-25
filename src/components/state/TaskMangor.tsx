import { View, Text, StyleSheet, TextInput, Button, FlatList } from 'react-native';
import React, { useState } from 'react';

const TaskMangor = () => {
  const [task, setTask] = useState<string[]>([]);
  const [input, setInput] = useState('');

  const handleClick = () => {
    if (input.trim().length > 0) {
      setTask([...task, input]);
      setInput('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TaskMangor</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Task"
        value={input}
        onChangeText={setInput}
        returnKeyType="done"
      />

      <Button title="Add Task" onPress={handleClick} />

      <FlatList
        data={task}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text>{item}</Text>
            <Button title="❌" onPress={() => setTask(task.filter(t => t !== item))} />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 5,
  },
});

export default TaskMangor;
