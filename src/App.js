import { useEffect, useState } from "react";
import "./App.css";
import { MdDelete } from "react-icons/md";
import { FaCheck } from "react-icons/fa";

function App() {
    const [isComplete, setIsCompele] = useState(false);
    const [addTodos, setAddtodos] = useState([]);
    const [newTitle, setNewtitle] = useState("");
    const [newDescripttion, setNewDescripttion] = useState([]);

    const handleAddtodo = () =>{
        let newTodoItems = {
            title: newTitle,
            description: newDescripttion,
        }

        let updateTodosArr = [...addTodos];
        updateTodosArr.push(newTodoItems);
        setAddtodos(updateTodosArr);
        localStorage.setItem('todoList', JSON.stringify(updateTodosArr));
    }

    useEffect(() => {
        let saveTodo = JSON.parse(localStorage.getItem('todoList'));
        if(saveTodo) {
            setAddtodos(saveTodo);
        }
    }, [])

    return (
        <div className="App">
            <h1>My todos</h1>

            <div className="todo-wrapper">
                <div className="todo-input">
                    <div className="todo-input-item">
                        <label>Title</label>
                        <input 
                            type="text" 
                            value={newTitle}
                            onChange={(e) => setNewtitle(e.target.value)}
                            placeholder="What's the task title?" 
                        />
                    </div>
                    <div className="todo-input-item">
                        <label>Description</label>
                        <input 
                            type="text" 
                            value={newDescripttion}
                            onChange={(e) => setNewDescripttion(e.target.value)}
                            placeholder="What's the task description?" 
                        />
                    </div>
                    <div className="todo-input-item">
                        <button type="button" onClick={handleAddtodo} className="btn-primary">Add</button>
                    </div>
                </div>

                <div className="btn-area">
                    <button 
                        className={`secondaryBtn ${isComplete === false && 'active'}`} 
                        onClick={() => setIsCompele(false)}
                    >
                        Todo

                    </button>
                    <button 
                        className={`secondaryBtn ${isComplete === true && 'active'}`}
                        onClick={() => setIsCompele(true)}
                    >
                        Completed
                    </button>
                </div>
                <div className="todo-list">
                    {addTodos.map((item, index) => {
                        return (
                            <div className="todo-list-item" key={index}>
                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>

                                </div>
                                <div>
                                    <MdDelete className="icon" />
                                    <FaCheck className="check-icon"/>
                                </div>
                            </div>

                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default App;