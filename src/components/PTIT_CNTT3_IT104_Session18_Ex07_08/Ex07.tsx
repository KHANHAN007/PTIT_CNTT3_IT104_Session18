import React, { useEffect } from 'react';

type Task = {
  id: string;
  name: string;
};

type InitialState = {
  tasks: Task[];
  name: string;
  error: string;
};

type Action =
  | { type: "INIT"; payload: Task[] }
  | { type: "SET_NAME"; payload: string }
  | { type: "ADD" }
  | { type: "DELETE"; payload: string };

const Local_Key = "tasksEx07";

const initialState: InitialState = { tasks: [], name: "", error: "" };

const reducer = (state: InitialState, action: Action): InitialState => {
  switch (action.type) {
    case "INIT":
      return { ...state, tasks: action.payload };
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "ADD": {
      const name = state.name.trim();
      if (!name) {
        return { ...state, error: "Tên công việc không được để trống" };
      }
      if (state.tasks.some(t => t.name.toLowerCase() === name.toLowerCase())) {
        return { ...state, error: "Tên công việc đã tồn tại" };
      }
      const newTask: Task = { id: Date.now().toString(36), name };
      return {
        ...state,
        tasks: [...state.tasks, newTask],
        name: "",
        error: "",
      };
    }
    case "DELETE": {
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.payload),
      };
    }
    default:
      return state;
  }
};

function Ex07() {
  const [state, dispatch] = React.useReducer(reducer, initialState);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(Local_Key) || "[]";
      const parsed: Task[] = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        dispatch({ type: "INIT", payload: parsed });
      }
    } catch { }
  }, []);
  useEffect(() => {
    localStorage.setItem(Local_Key, JSON.stringify(state.tasks));
  }, [state.tasks]);

  const addTask = () => dispatch({ type: "ADD" });

  const deleteTask = (id: string) => {
    if (window.confirm("Bạn có chắc muốn xóa công việc này?")) {
      dispatch({ type: "DELETE", payload: id });
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={state.name}
        onChange={e =>
          dispatch({ type: "SET_NAME", payload: e.target.value })
        }
        onKeyDown={e => {
          if (e.key === "Enter") addTask();
        }}
      />
      {state.error && (
        <div style={{ color: "#dc2626", fontSize: 13, margin: "6px 2px 0" }}>
          {state.error}
        </div>
      )}
      <button onClick={addTask}>Thêm</button>
      <ul>
        {state.tasks.map(task => (
          <li key={task.id}>
            {task.name}
            <button onClick={() => deleteTask(task.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Ex07;
