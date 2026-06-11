import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { addTodo } from "../features/totdos/TodoSlice";

function AddTodo(){

    const [task, settask] = useState("");
    const [error,seterror] = useState("");

    //useDispatch: This is a hook from react-redux. It gives you access to the dispatch function, which is the only way to send actions to your Redux store to update the global state (like the todos slice you created earlier).
    const dispatch = useDispatch();

    const TaskSubmission = (e) => {
        e.preventDefault();

        if(task.trim() === ""){
            seterror("Enter a task");
            return;
        }

        seterror("");

        //This is where the component talks to Redux. It takes the current task text, packages it into the addTodo action, and sends it to the Redux store to be added to the global todos array.
        dispatch(addTodo(task));

        settask("");
            
    }

    return(
        <>
            <div className="Addform">
                <form onSubmit={TaskSubmission}>
                    <div className="input">
                        <input type="text" placeholder="Add a Task....." value={task} onChange={
                        (e) => settask(e.target.value)
                    }></input>
                    </div>
                    <div className="btn">
                        <button type="submit">ADD</button>
                    </div>
                    <div className="error">
                        <p>{error}</p>
                    </div>
                </form>
            </div>
        </>
    )
}

export default AddTodo;