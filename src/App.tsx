import { useState, useEffect } from 'react';

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    const chargerTodos = async () => {
      try {
        const reponse = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
        const data: Todo[] = await reponse.json();
        setTodos(data);
      } catch (erreur) {
        console.error("Erreur :", erreur);
      } finally {
        setChargement(false);
      }
    };

    chargerTodos();
  }, []);

  return (
    <div>
      <h1>Mes Tâches (React + TS)</h1>

      {chargement ? (
        <p>Chargement des tâches...</p>
      ) : (
        <>
          <p>Nombre de tâches : {todos.length}</p>
          <ul>
            {todos.map(todo => (
              <li key={todo.id}>{todo.title}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;