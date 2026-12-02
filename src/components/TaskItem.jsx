export default function TaskItem({tache, onToggle}) {
    return (
        <div className="d-flex justify-content-between border rounded-4 p-3 bg-white">

            <div className="d-flex align-items-center gap-2">

                <input
                    type="checkbox"
                    checked={tache.isdone}
                    onChange={() => onToggle(tache.id)}
                />

                <p className={tache.isdone ? "text-decoration-line-through text-muted mb-0" : "mb-0"}>
                    {tache.titre}
                </p>

            </div>

            <div className="d-flex">
                <span className="badge rounded-pill px-2 py-2">
                    {tache.priorite}
                </span>
            </div>

        </div>
    )
}