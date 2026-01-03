import { useState } from "react";

function TodoInput({ addTodo }) {
  const [text, setText] = useState("");

  function handleAdd() {
    if (text.trim() === "") return;
    addTodo(text);
    setText("");
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter a todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default TodoInput;
