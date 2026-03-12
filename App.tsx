import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface Task {
  id: string;
  title: string;
}

const App = () => {
  const [task, setTask] = useState<string>('');
  const [pending, setPending] = useState<Task[]>([]);
  const [completed, setCompleted] = useState<Task[]>([]);
  const [deleted, setDeleted] = useState<Task[]>([]);
  const [page, setPage] = useState<'pending' | 'completed' | 'deleted'>('pending');

  // Add task
  const addTask = () => {
    if (task.trim() === '') return;
    const newTask: Task = { id: Date.now().toString(), title: task };
    setPending([...pending, newTask]);
    setTask('');
  };

  // Complete task
  const completeTask = (item: Task) => {
    setPending(pending.filter(t => t.id !== item.id));
    setCompleted([...completed, item]);
  };

  // Delete task (move to deleted)
  const deleteTask = (item: Task) => {
    setPending(pending.filter(t => t.id !== item.id));
    setDeleted([...deleted, item]);
  };

  // Permanently delete
  const permanentDelete = (item: Task) => {
    setDeleted(deleted.filter(t => t.id !== item.id));
  };

  const renderTask = ({ item }: { item: Task }) => (
    <View style={styles.taskBox}>
      {page === 'pending' && (
        <View style={styles.rowBetween}>
          <Text style={styles.taskText}>{item.title}</Text>
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.completeBtn}
              onPress={() => completeTask(item)}
            >
              <Text style={styles.btnText}>✔</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteTask(item)}
            >
              <Text style={styles.deleteIconText}>❌</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {page === 'completed' && (
        <Text style={styles.completedText}>✔ {item.title}</Text>
      )}

      {page === 'deleted' && (
        <View style={styles.rowBetween}>
          <Text style={styles.taskText}>{item.title}</Text>
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => permanentDelete(item)}
          >
            <Text style={styles.deleteIconText}>❌</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  let dataToShow: Task[] = [];
  if (page === 'pending') dataToShow = pending;
  if (page === 'completed') dataToShow = completed;
  if (page === 'deleted') dataToShow = deleted;

  return (
    <View style={styles.container}>

      {/* Gradient Title */}
      <LinearGradient
        colors={['#4c669f', '#3b5998', '#192f6a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBox}
      >
        <Text style={styles.titleText}>TASK MANAGER</Text>
      </LinearGradient>

      {/* Input for pending page */}
      {page === 'pending' && (
        <View style={styles.inputRow}>
          <TextInput
            placeholder="Enter Task"
            value={task}
            onChangeText={setTask}
            style={styles.input}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addTask}>
            <Text style={styles.btnText}>ADD</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setPage('pending')}>
          <Text style={styles.tab}>Pending</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setPage('completed')}>
          <Text style={styles.tab}>Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setPage('deleted')}>
          <Text style={styles.tab}>Deleted</Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={dataToShow}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#948d9244'
  },

  // Gradient title styles
  gradientBox: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center'
  },
  titleText: {
    color: 'white',
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  inputRow: {
    flexDirection: 'row',
    marginBottom: 20
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8
  },
  addBtn: {
    backgroundColor: '#4c7797',
    padding: 10,
    marginLeft: 10,
    borderRadius: 8
  },

  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20
  },
  tab: {
    fontSize: 20,
    fontWeight: 'bold'
  },

  taskBox: {
    backgroundColor: 'rgba(150, 161, 168, 0.2)',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10
  },
  taskText: {
    fontSize: 25
  },
  row: {
    flexDirection: 'row'
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  completeBtn: {
    backgroundColor: 'green',
    padding: 8,
    borderRadius: 6,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },

  deleteBtn: {
    padding: 0,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteIconText: {
    fontSize: 20,
    color: '#e01212'
  },

  completedText: {
    fontSize: 20,
    color: 'black',
    fontWeight: 'bold'
  },

  btnText: {
    color: 'pastel',
    fontSize: 20,
    fontWeight: 'bold'
  }
});

export default App;