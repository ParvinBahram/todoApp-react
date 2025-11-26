import {  useState, useReducer } from "react";
const initialState = [];

function reducer(state, {type, payload}){
    switch (type) {
        case "add" :
            return [...state, {
                id: Date.now(),
                text: payload ,
                completed: false
            }];
        case "toggle":
            return state.map((todo)=> todo.id === payload ? {...todo, completed: !todo.completed } : todo) 
        case "delete" :
            return state.filter((todo) => todo.id !== payload) ;
        case "clearCompleted" :
            return state.filter((todo) => todo.completed === false)
        case "clearAll" :
            return [];   
        default:
        return state ;
    }
}

export default function TodoList(){
    const[todos, dispatch]= useReducer(reducer, initialState);
    const [text, setText] = useState("")

    const handleAdd = ()=>{
        if(text.trim() !==""){
            dispatch({type:"add", payload: text})
        }
        setText("")
    }

    return(
        <div className="my-5 w-max mx-auto px-2 shadow-2xl py-5">
            <h3 className="text-center mb-2 font-bold">Todo App</h3>
            <input type="text" value={text} className="rounded mb-2 shadow-2xl bg-gray-200 focus:outline-0 p-1" 
             onKeyDown={(e)=> e.key === "Enter" ? handleAdd() : ""}
             onChange={(e)=> setText(e.target.value)} placeholder=" new todo" />
            <button className="rounded bg-green-500 p-1 ml-4" onClick={handleAdd}>Add</button>
            <ul className="mb-5 ">
            {todos.map((todo)=>(
                <li className="mb-1 text-left ml-2 cursor-pointer text-lg" key={todo.id} >
                <button className="text-xs mr-2 text-red-500" onClick={()=> dispatch({type:"delete" , payload:todo.id})}>🗑</button>
                <span className={todo.completed ? "line-through" : "no-underline" } onClick={()=> dispatch({type:"toggle", payload:todo.id})}>{todo.text}</span>
            </li>
            ))}
            </ul>
            <button className=" rounded shadow-lg text-red-600 p-1" onClick={()=> dispatch({type:"clearAll"})}>Clear All</button>
            <button className=" rounded shadow-lg text-orange-600 p-1 ml-5" onClick={()=> dispatch({type:"clearCompleted"})}>Clear Completed</button>

        </div>
    );
}