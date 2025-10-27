import { useState } from "react";
import type { User } from "../types/users.ts";
import "../styles/cardAlumno.css";

function CardAlumno({ user }: { user: User }) {
  const [present, setPresent] = useState(false);
  return (
    <>
      <div className="alumno-card">
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <p className={present ? "presente" : "ausente"}>
          {present ? "Presente" : "Ausente"}
        </p>
        <button
          onClick={() => {
            setPresent(!present);
          }}
        >
          {present ? "Marcar Ausente" : "Marcar Presente"}
        </button>
      </div>
    </>
  );
}

export default CardAlumno;
