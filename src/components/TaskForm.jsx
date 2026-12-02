import { useState } from "react"
export default function TaskForm() {
    const [titre, setTitre] = useState("");
    const [priorite, setPriorite] = useState("Moyenne");

    return (
        <div>
            <form className="d-flex mt-1 mb-3 gap-2 p-2">
                <input type="text" placeholder="Ajouter une nouvelle tache" className="form-control" value={titre} onChange={(e) => { setTitre(e.target.value) }} />
                <select className="form-select" value={priorite} onChange={(e) => { setPriorite(e.target.value) }}>
                    <option value="Haute">Haute</option>
                    <option value="Moyenne">Moyenne</option>
                    <option value="Basse">Basse</option>
                </select>
                <button type="submit" className="btn btn-primary">Ajouter</button>
            </form>
        </div>
    )

}