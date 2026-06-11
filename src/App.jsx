
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import { useSelector } from 'react-redux';
import './style/style.css';
function App() {

  const todos = useSelector(
    (state) => state.todos.todos
  )

  const completedTodos = todos.filter(
    (todo) => todo.completed
  )

  return (
    <>
      <div className='main'>
        <h1>Todo App</h1>
        <AddTodo/>
        <hr></hr>
        <TodoList/>
        <hr></hr>
        <h3>Total Todos : {todos.length}</h3>
        <h3>Completed Todos : {completedTodos.length}</h3>
      </div>
    </>
  )
}

export default App
