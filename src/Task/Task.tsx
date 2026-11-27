import type {MouseEventHandler} from "react";


interface Props {
    task: string;
    onRemove: MouseEventHandler;
}

const Task = (props: Props) => {
    const {task,onRemove} = props;
    return (
        <div className="task">
           <p>{task}</p>
            <button onClick={onRemove}>🗑️</button>
        </div>

    )
}

export default Task;