import { useState } from "react";

function TodoInput({ addTask }) {
  const [input, setInput] = useState("");

  function handleAdd() {
    addTask(input);
    setInput("");
  }

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default TodoInput;