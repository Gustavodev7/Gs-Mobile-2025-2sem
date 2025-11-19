export interface Task {
  id: string;
  title: string;
  status: 'Pendente' | 'Em Andamento' | 'Concluída';
}