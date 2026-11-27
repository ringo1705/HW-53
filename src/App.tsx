import { useState } from 'react'
import Task from "./Task/Task.tsx";

interface TaskType {
  task: string;
  id: string;
}

const App = () =>  {
  const [tasks, setTasks] = useState<TaskType[]>([
    {task: "Go for a walk", id: crypto.randomUUID()},
    {task: "Buy groceries", id: crypto.randomUUID()},
    {task: "Clean the room", id: crypto.randomUUID()},
    {task: "Watch a movie", id: crypto.randomUUID()}
  ])

  return (
      tasks.map(todo => {
        return (
            <Task
                key={todo.id}
                task={todo.task}>
            </Task>
        )
      })
  )
}

export default App
