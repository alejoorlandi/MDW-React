import CardAlumno from "./CardAlumno.tsx";
import { useEffect, useState } from "react";
import type { User } from "../types/users.ts";
import { fetchData } from "../services/apiUsers.ts";

function Alumnos() {
  useEffect(() => {
    fetchData().then((data) => setUsers(data));
  }, []);
  const [users, setUsers] = useState<User[]>([]);

  return (
    <>
      <div className="alumnos">
        {users && users.map((user) => <CardAlumno key={user.id} user={user} />)}
      </div>
    </>
  );
}

export default Alumnos;
