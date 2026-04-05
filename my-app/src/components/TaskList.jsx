import { useRecoilValue } from "recoil";
import { filteredTasksState } from "../selectors/taskSelectors";
import TaskItem from "./TaskItem";

function TaskList() {
  const tasks = useRecoilValue(filteredTasksState);

  return (
    <ul>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;