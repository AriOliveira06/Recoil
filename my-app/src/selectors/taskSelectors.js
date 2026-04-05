import { selector } from "recoil";
import { tasksState, filterState } from "../atoms/taskAtoms";

export const filteredTasksState = selector({
  key: "filteredTasksState",
  get: ({ get }) => {
    const tasks = get(tasksState);
    const filter = get(filterState);

    if (filter === "done") return tasks.filter(t => t.done);
    if (filter === "pending") return tasks.filter(t => !t.done);

    return tasks;
  },
});