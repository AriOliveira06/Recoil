import { useRecoilState } from "recoil";
import { tasksState } from "../atoms/taskAtoms";

function TaskItem({ task }) {
  const [tasks, setTasks] = useRecoilState(tasksState);

  function toggleTask() {
    setTasks(tasks.map(t =>
      t.id === task.id ? { ...t, done: !t.done } : t
    ));
  }

  function removeTask() {
    setTasks(tasks.filter(t => t.id !== task.id));
  }

  return (
    <li>
      <span
        onClick={toggleTask}
        style={{
          textDecoration: task.done ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {task.text}
      </span>

      <button onClick={removeTask}>X</button>
    </li>
  );
}

export default TaskItem;