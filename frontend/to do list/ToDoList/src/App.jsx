import { useState, useEffect } from "react";
const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  const [dateStart, setDateStart] = useState("");
  const [finished, setFinished] = useState(false);
  const [editId, setEditId] = useState(null);

  const getTasks = async () => {
    const res = await fetch(`${API_URL}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = async () => {
    if (!name.trim() || !dateStart) return;

    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, date_start: dateStart }),
      });

      const newTask = await res.json();
      getTasks();
      resetForm();
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };
  const resetForm = () => {
    setName("");
    setDateStart("");
    setFinished(false);
    setEditId(null);
  };

  const editTask = (task) => {
    setEditId(task.id);
    setName(task.name);
    setDateStart(task.date_start);
    setFinished(task.finished);
  };

 const saveEdit = async () => {
  try {
    const res = await fetch(`${API_URL}/tasks/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, date_start: dateStart, finished }),
    });
   

    getTasks(); 
    resetForm();
  } catch (err) {
    console.error("Error updating:", err);
  }
};


 const deleteTask = async (id) => {
  if (!confirm("Are you sure you want to delete this task?")) return;
  try {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: "DELETE",
    });
    getTasks();
  } catch (err) {
    console.error("Error deleting:", err);
  }
};


  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${month}/${day}/${year}`;
  };

  return (
    <div style={{ margin: "30px", fontFamily: "Arial" }}>
      <h1>To Do List</h1>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="To Do..."
        className="input"
      />

      <input
        type="date"
        value={dateStart}
        onChange={(e) => setDateStart(e.target.value)}
      />
      {editId ? (
        <button className="button-edit" onClick={saveEdit}>
          save
        </button>
      ) : (
        <button
          className="button-edit"
          onClick={addTask}
          style={{ marginLeft: "10px" }}
        >
          +
        </button>
      )}

      {editId && (
        <button
          className="button-edit"
          onClick={resetForm}
          style={{ marginLeft: "10px" }}
        >
          cancel
        </button>
      )}

      <table className="todo-table">
        <thead>
          <tr>
            <th style={{ marginLeft: "20px" }}>Status</th>
            <th>Name</th>
            <th>Date</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>
                <input
                  type="checkbox"
                  checked={task.finished}
                  onChange={() => {
                    setTasks(
                      tasks.map((t) =>
                        t.id === task.id ? { ...t, finished: !t.finished } : t
                      )
                    );
                  }}
                />
                {""}
                {task.finished ? "  done" : "pending"}
              </td>
              <td>{task.name}</td>
              <td>{formatDate(task.date_start)}</td>

              <td>
                <button onClick={() => editTask(task)} className="button-edit">
                  edit
                </button>
              </td>
              <td>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="button-delete"
                >
                  delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
