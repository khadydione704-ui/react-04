
import { useState } from "react";
import TaskForm from "./components/TaskForm";
import Filter from "./components/Filter";
import TaskList from "./components/TaskList";

function App() {

  const [tache, setTache] = useState([
    { id: 1, titre: "Configurer le localStorage", priorite: "Haute", isdone: false },
    { id: 2, titre: "Reviser React", priorite: "Moyenne", isdone: true },
    { id: 3, titre: "Faire Python", priorite: "Basse", isdone: false },
    { id: 4, titre: "Apprendre JS", priorite: "Moyenne", isdone: true }
  ]);

  function changerStatut(id) {
    setTache(tache.map((t) =>
      t.id === id ? { ...t, isdone: !t.isdone } : t
    ));
  }

  return (
    <div className="bg-light container card shadow-sm">
      <h1 className="text-center mb-4">Gestionnaire de Taches</h1>

      <TaskForm />
      <Filter />

      <TaskList tasks={tache} onToggle={changerStatut} />

    </div>
  );
}

export default App;
