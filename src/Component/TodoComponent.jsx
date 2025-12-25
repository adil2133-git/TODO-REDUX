import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo, removeTodo, editTodo } from "../TODO/TodoSlice";

function TodoComponent() {

    const [text, setText] = useState("")
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("")

    const todos = useSelector((state) => state.todo.todos);
    const dispatch = useDispatch()

    const handleAdd = () => {
        if(text.trim() === "") return;
        dispatch(addTodo({id: Date.now(), text}));
        setText("")
    }

    const handleSave = (id) => {
        if(editText.trim() === "") return;
        dispatch(editTodo({id, text: editText }))
        setEditId(null)
        setEditText("")
    }

    return (
        <div>
            <h2>Todo List</h2>
            <input value={text} onChange={(e) => setText(e.target.value)} />
            <button onClick={handleAdd}>Add</button>

            <ol>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {editId === todo.id ? (
                            <>
                                <input value={editText} onChange={(e) => setEditText(e.target.value)} />
                                <button onClick={() => handleSave(todo.id)}>Save</button>
                            </>
                        ):(
                            <>
                                {todo.text}
                                <button onClick={() => {setEditId(todo.id); setEditText(todo.text)}} >Edit</button>
                            </>
                        )}
                        <button onClick={() => dispatch(removeTodo(todo.id))}>Delete</button>
                    </li>
                ))}
            </ol>
        </div>
    )
}

export default TodoComponent