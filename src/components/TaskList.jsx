import TaskItem from "./TaskItem";

export default function TaskList({tasks, onToggle}) {

    return(
        <div className="d-flex flex-column gap-2">

            {tasks.map((t)=>(
                <TaskItem
                    key={t.id}
                    tache={t}
                    onToggle={onToggle}
                />
            ))}

        </div>
    )
}