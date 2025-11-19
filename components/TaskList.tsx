import React from 'react';
import { View, Text, FlatList, Button, StyleSheet, Alert } from 'react-native';
import { Task } from '../types';

interface Props {
  tasks: Task[];
  onUpdateStatus: (id: string, status: Task['status']) => void;
  onDelete: (id: string) => void;
}

const TaskList: React.FC<Props> = ({ tasks, onUpdateStatus, onDelete }) => {
  const renderTask = ({ item }: { item: Task }) => (
    <View style={styles.task}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>Status: {item.status}</Text>
      <View style={styles.buttons}>
        <Button title="Pendente" onPress={() => onUpdateStatus(item.id, 'Pendente')} />
        <Button title="Em Andamento" onPress={() => onUpdateStatus(item.id, 'Em Andamento')} />
        <Button title="Concluída" onPress={() => onUpdateStatus(item.id, 'Concluída')} />
        <Button title="Excluir" onPress={() => onDelete(item.id)} color="red" />
      </View>
    </View>
  );

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={renderTask}
      ListEmptyComponent={<Text>Nenhuma tarefa adicionada ainda.</Text>}
    />
  );
};

const styles = StyleSheet.create({
  task: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
});

export default TaskList;