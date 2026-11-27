import type {ChangeEventHandler} from "react";

interface Props {
    onChangeTask: ChangeEventHandler<HTMLInputElement>;
}

const AddTaskForm = (props: Props) => {
    const {onChangeTask} = props;
    return (
        <div>
            <input
                type="text"
                placeholder="Add New Task"
                onChange={onChangeTask}
            />
            <button>Add</button>
        </div>

    )
}

export default AddTaskForm;