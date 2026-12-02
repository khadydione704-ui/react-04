import { useState } from "react";
export default function Filter(){
    return(
        <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex gap-2">
                <button type="button" className="btn btn-light rounded-pill">Toutes</button>
                <button type="button" className="btn btn-light rounded-pill">Actives</button>
                <button type="button" className="btn btn-light rounded-pill">Terminer</button>
            </div>
            <span className="small">3 Taches restantes</span>
        </div>
    )
}