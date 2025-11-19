import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { Task } from '../types';

interface Props {
  tasks: Task[];
  onBack: () => void;
}

const Dashboard: React.FC<Props> = ({ tasks, onBack }) => {
  const screenWidth = Dimensions.get('window').width;

  // Calcular estatísticas
  const stats = {
    Pendente: tasks.filter(t => t.status === 'Pendente').length,
    'Em Andamento': tasks.filter(t => t.status === 'Em Andamento').length,
    Concluída: tasks.filter(t => t.status === 'Concluída').length,
  };

  const chartData = [
    { name: 'Pendente', population: stats.Pendente, color: '#ff9999', legendFontColor: '#7F7F7F' },
    { name: 'Em Andamento', population: stats['Em Andamento'], color: '#ffff99', legendFontColor: '#7F7F7F' },
    { name: 'Concluída', population: stats.Concluída, color: '#99ff99', legendFontColor: '#7F7F7F' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard de Produtividade</Text>
      <Text>Total de Tarefas: {tasks.length}</Text>
      <PieChart
        data={chartData}
        width={screenWidth - 40}
        height={220}
        chartConfig={{
          backgroundColor: '#e26a00',
          backgroundGradientFrom: '#fb8c00',
          backgroundGradientTo: '#ffa726',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          style: { borderRadius: 16 },
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
      />
      <Button title="Voltar" onPress={onBack} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Dashboard;