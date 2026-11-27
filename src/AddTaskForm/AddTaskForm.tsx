import type {ChangeEventHandler, MouseEventHandler} from "react";

interface Props {
    onChangeTask: ChangeEventHandler<HTMLInputElement>;
    currentTask: string;
    onAddTask: MouseEventHandler;
}

const AddTaskForm = (props: Props) => {
    const {onChangeTask, currentTask, onAddTask } = props;
    return (
        <div>
            <input
                type="text"
                placeholder="Add New Task"
                value={currentTask}
                onChange={onChangeTask}
            />
            <button onClick={onAddTask}>Add</button>
        </div>

    )
}

export default AddTaskForm;