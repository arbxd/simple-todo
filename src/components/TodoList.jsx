function TodoList({ tasks, deleteTask }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index} onClick={() => deleteTask(index)}>
          {task}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;