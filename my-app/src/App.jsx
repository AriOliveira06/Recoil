import './App.css'
import TaskList from './components/TaskList'
import Filter from './components/Filter'
import TaskInput from './components/TaskInput'

function App() {
  return (
   <div>
      <h1>To-Do List (Recoil)</h1>

      <TaskInput />
      <Filter />
      <TaskList />
   </div>
  )
}

export default App
