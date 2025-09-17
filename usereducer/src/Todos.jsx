import React from 'react'

import { useReducer } from 'react'
const initialState = [];

const TODOS_ACTIONS = {
    ADD_TASK:"ADD_TASK",
    DELETE_TASK:"DELETE_TASK"
}


function reducer(state,action){
    switch (action.type){
        case TODOS_ACTIONS.ADD_TASK:
            return [...state,{id:state.length+1,name:action.payload}];
            
        case TODOS_ACTIONS.DELETE_TASK:
            return state.filter((task)=> task.id!==action.payload)

        default:
            return state
    }

}

function init(initialState){
    const data = [...initialState,{id:1,"name":"Reading"}];
    return data;
}
const Todos = () => {
    const [todos,dispatch] = useReducer(reducer,initialState,init);
    const handlechange = (e)=>{
        if(e.key ==="Enter"){
            dispatch({type:TODOS_ACTIONS.ADD_TASK,payload:e.target.value});

        }
    }
    
  return (
    <>
    <h3>Task List {todos.length}</h3>
    <label htmlFor="task">Enter Task</label>
    <input type="text"  id="task"  onKeyDown={(e)=>handlechange(e)}/>
    <ul>
        {todos.map((todo)=>(
            <li key={todo.id}>{todo.id}:{todo.name}<button onClick={()=>dispatch({type:TODOS_ACTIONS.DELETE_TASK,payload:todo.id})}>Delete</button></li>

        ))}
    </ul>
    
    
    </>
  )
}

export default Todos
