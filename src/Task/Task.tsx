interface Props {
    task: string;
}

const Task = (props: Props) => {
    const {task} = props;
    return (
        <div className="task">
           <p>{task}</p>
            <button>🗑️</button>
        </div>

    )
}

export default Task;