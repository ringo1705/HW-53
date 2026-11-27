import {type ChangeEvent, useState} from 'react'
import Task from "./Task/Task.tsx";
import AddTaskForm from "./AddTaskForm/AddTaskForm.tsx";

interface TaskType {
    task: string;
    id: string;
}

const App = () => {
    const [tasks, setTasks] = useState<TaskType[]>([
        {task: "Go for a walk", id: crypto.randomUUID()},
        {task: "Buy groceries", id: crypto.randomUUID()},
        {task: "Clean the room", id: crypto.randomUUID()},
        {task: "Watch a movie", id: crypto.randomUUID()}
    ])

    const [currentTask, setCurrentTask] = useState("")

    const changeTask = (event: ChangeEvent<HTMLInputElement>) => {
        setCurrentTask(event.target.value)
    }

    const addTask = () => {
        const tasksCopy = [...tasks];
        const newTask = {task: currentTask, id: crypto.randomUUID()};

        tasksCopy.push(newTask);
        setTasks(tasksCopy);
        setCurrentTask("");
    }

    const removeTask = (id: string) => {
        const index = tasks.findIndex(task => task.id === id);
        if (index === -1) {
            return;
        }

        const copyTasks = [...tasks];
        copyTasks.splice(index, 1);

        setTasks(copyTasks);
    }


    return (
        <>
            <AddTaskForm onChangeTask={e => changeTask(e)}
                         currentTask={currentTask}
                         onAddTask={addTask}>

            </AddTaskForm>
            {tasks.map(todo => {
                return (
                    <Task
                        key={todo.id}
                        task={todo.task}
                        onRemove={() => removeTask(todo.id)}>

                    </Task>
                )
            })}
        </>

    )
}

export default App
