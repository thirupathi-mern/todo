import { useState, useEffect, useRef } from "react";

function Todo({ user }) {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const loaded = useRef(false);

  useEffect(() => {
    const data = localStorage.getItem(user + "_todos");
    if (data) setTodos(JSON.parse(data));
    loaded.current = true;
  }, [user]);

  useEffect(() => {
    if (!loaded.current) return;
    localStorage.setItem(user + "_todos", JSON.stringify(todos));
  }, [todos, user]);

  const handleAdd = () => {
    if (!task.trim()) return;

    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex].text = task;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, { text: task, done: false }]);
    }

    setTask("");
  };

  const handleEdit = (i) => {
    setTask(todos[i].text);
    setEditIndex(i);
  };

  const handleDelete = (i) => {
    setTodos(todos.filter((_, index) => index !== i));
  };

  const toggleDone = (i) => {
    const updated = [...todos];
    updated[i].done = !updated[i].done;
    setTodos(updated);
  };

  return (
    <div className="container">
      <div className="todo-box">

        <h3>Your Tasks</h3>

        <div className="input-row">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add task..."
          />

          <button onClick={handleAdd}>
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        <div className="list">
          {todos.length === 0 ? (
            <p className="empty">No tasks yet</p>
          ) : (
            todos.map((t, i) => (
              <div key={i} className="item">
                <span
                  onClick={() => toggleDone(i)}
                  className={t.done ? "done" : ""}
                >
                  {t.text}
                </span>

                <div className="actions">
                  <button onClick={() => handleEdit(i)}>Edit</button>
                  <button className="delete" onClick={() => handleDelete(i)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Todo;