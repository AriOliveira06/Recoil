import { useState } from "react";
import { useSetRecoilState } from "recoil";
import { tasksState } from "../atoms/taskAtoms";

function TaskInput() {
    const [input, setinput] = useState("")
    const setTasks = useSetRecoilState(tasksState)

    function handleAdd() {
        if (!input.trim()) return

        setTasks(prev => [
            ...prev, 
            { id: Date.now(), text: input, done: false}
        ])

        setinput("")
    }

    return (
        <div className="input-area">
            <input value={input}
            onChange={(e) => setinput(e.target.value)}
            placeholder="Digite uma tarefa..." />
            <button onClick={handleAdd}>Adicionar</button>
        </div>
    )
}

export default TaskInput