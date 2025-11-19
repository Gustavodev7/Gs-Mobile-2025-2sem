import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskList from './components/TaskList';
import AddTask from './components/AddTask';
import Dashboard from './components/Dashboard';
import { Task } from './types';

const STORAGE_KEY = 'tasks';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showAddTask, setShowAddTask] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  // Carregar tarefas do AsyncStorage ao iniciar
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedTasks) {
          setTasks(JSON.parse(storedTasks));
        }
      } catch (error) {
        Alert.alert('Erro', 'Falha ao carregar tarefas.');
      }
    };
    loadTasks();
  }, []);

  // Salvar tarefas no AsyncStorage sempre que mudar
  useEffect(() => {
    const saveTasks = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        Alert.alert('Erro', 'Falha ao salvar tarefas.');
      }
    };
    saveTasks();
  }, [tasks]);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      status: 'Pendente',
    };
    setTasks([...tasks, newTask]);
    setShowAddTask(false);
  };

  const updateTaskStatus = (id: string, status: Task['status']) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, status } : task));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <View style={styles.container}>
      {!showAddTask && !showDashboard && (
        <>
          <TaskList tasks={tasks} onUpdateStatus={updateTaskStatus} onDelete={deleteTask} />
          <Button title="Adicionar Tarefa" onPress={() => setShowAddTask(true)} />
          <Button title="Ver Dashboard" onPress={() => setShowDashboard(true)} />
        </>
      )}
      {showAddTask && <AddTask onAdd={addTask} onCancel={() => setShowAddTask(false)} />}
      {showDashboard && <Dashboard tasks={tasks} onBack={() => setShowDashboard(false)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
});