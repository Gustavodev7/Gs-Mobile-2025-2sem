Integrantes
RM550311 - GUSTAVO NEGRI
RM98756 - LUCAS BONOMI
RM550339 - GUILHERME BOLINA


# DataWork: Dashboard Pessoal de Produtividade

## 📋 Sobre o Projeto

Este aplicativo foi desenvolvido como parte do desafio **DataWork: Inteligência Analítica no Mundo Corporativo**. O objetivo é transformar dados em estratégias corporativas através de um dashboard inteligente que permite aos usuários gerenciar suas tarefas e visualizar sua produtividade.

### Conceito

O **Dashboard Pessoal de Produtividade** permite que os usuários:
- Cadastrem tarefas com diferentes status (Pendente, Em Andamento, Concluída)
- Acompanhem o progresso de suas atividades
- Visualizem estatísticas de produtividade através de gráficos interativos
- Mantenham seus dados salvos localmente no dispositivo

## 🎯 Funcionalidades

### 1. Gerenciamento de Tarefas
- ✅ Adicionar novas tarefas
- ✅ Atualizar status das tarefas (Pendente → Em Andamento → Concluída)
- ✅ Excluir tarefas
- ✅ Visualizar lista completa de tarefas

### 2. Dashboard de Produtividade
- 📊 Gráfico de pizza mostrando distribuição de tarefas por status
- 📈 Estatísticas em tempo real
- 🎨 Interface visual intuitiva com cores diferenciadas por status

### 3. Persistência de Dados
- 💾 Todos os dados são salvos localmente usando AsyncStorage
- 🔄 Dados carregados automaticamente ao abrir o app
- 📱 Funciona offline

## 🛠️ Tecnologias Utilizadas

- **React Native**: Framework para desenvolvimento mobile
- **TypeScript**: Tipagem estática para maior segurança no código
- **Expo**: Plataforma para desenvolvimento e build
- **AsyncStorage**: Persistência local de dados
- **react-native-chart-kit**: Biblioteca para visualização de gráficos
- **react-native-svg**: Suporte para gráficos vetoriais

## 📦 Instalação e Configuração

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Expo CLI (instalado globalmente)
- Expo Go app no celular (para testar) ou emulador Android/iOS

### Passo a Passo

1. **Clone o repositório**
```bash
git clone <URL_DO_REPOSITORIO>
cd DataWorkApp
```

2. **Instale as dependências**
```bash
npm install
```

3. **Inicie o projeto**
```bash
npm start
```
ou
```bash
expo start
```

4. **Execute no dispositivo**
   - Escaneie o QR Code com o app Expo Go (Android) ou Camera (iOS)
   - Ou pressione `a` para Android emulator
   - Ou pressione `i` para iOS simulator

## 📱 Como Usar

### Tela Principal - Lista de Tarefas
1. Visualize todas as suas tarefas cadastradas
2. Clique nos botões de status para atualizar o estado de cada tarefa
3. Use o botão "Excluir" para remover tarefas
4. Clique em "Adicionar Tarefa" para criar uma nova tarefa
5. Clique em "Ver Dashboard" para visualizar suas estatísticas

### Tela de Adicionar Tarefa
1. Digite o título da tarefa no campo de texto
2. Clique em "Adicionar" para salvar
3. Clique em "Cancelar" para voltar sem salvar

### Dashboard de Produtividade
1. Visualize o gráfico de pizza com a distribuição de tarefas
2. Veja o total de tarefas cadastradas
3. Cores do gráfico:
   - 🔴 Vermelho: Tarefas Pendentes
   - 🟡 Amarelo: Tarefas Em Andamento
   - 🟢 Verde: Tarefas Concluídas
4. Clique em "Voltar" para retornar à lista de tarefas

## 📊 Estrutura do Projeto

```
DataWorkApp/
├── components/
│   ├── AddTask.tsx       # Componente para adicionar tarefas
│   ├── TaskList.tsx      # Componente de lista de tarefas
│   └── Dashboard.tsx     # Componente de dashboard com gráficos
├── App.tsx               # Componente principal da aplicação
├── types.ts              # Definições de tipos TypeScript
├── package.json          # Dependências e scripts
├── app.json              # Configurações do Expo
└── README.md             # Este arquivo

```

## 🎨 Interface

O aplicativo possui uma interface limpa e intuitiva com:
- Fundo cinza claro (#f5f5f5) para melhor legibilidade
- Cards brancos para cada tarefa
- Botões coloridos para ações rápidas
- Gráficos visuais para análise de dados

## 💡 Conceito DataWork Aplicado

Este aplicativo demonstra o conceito de **DataWork** através de:

1. **Coleta de Dados**: Registro de tarefas e seus status
2. **Análise de Dados**: Processamento das informações para gerar estatísticas
3. **Visualização**: Dashboard com gráficos para insights rápidos
4. **Tomada de Decisão**: Usuário pode identificar gargalos e melhorar produtividade
5. **Engajamento**: Interface gamificada incentiva o acompanhamento constante

## 🔧 Scripts Disponíveis

```bash
npm start          # Inicia o servidor de desenvolvimento
npm run android    # Abre no emulador Android
npm run ios        # Abre no simulador iOS
npm run web        # Abre no navegador web
npm run lint       # Executa o linter
```

## 📝 Requisitos Atendidos

✅ Desenvolvido em React Native  
✅ Utiliza AsyncStorage para persistência local  
✅ Tema DataWork aplicado de forma criativa  
✅ Interface funcional e intuitiva  
✅ Código organizado e componentizado  
✅ TypeScript para maior segurança  
✅ README.md completo com instruções  

## 🚀 Melhorias Futuras

- [ ] Adicionar filtros por status
- [ ] Implementar categorias de tarefas
- [ ] Adicionar notificações de lembretes
- [ ] Exportar relatórios em PDF
- [ ] Modo escuro
- [ ] Sincronização em nuvem (opcional)

