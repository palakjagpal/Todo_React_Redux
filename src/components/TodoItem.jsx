import { useDispatch } from "react-redux";
import { deleteTodo, toggleTodo } from "../features/totdos/TodoSlice";

//{todo}: This component accepts a "prop" (property) called todo. This expects an object containing the details of a single task (e.g., { id: 1, task: "Buy groceries", completed: false }).
//dispatch: We initialize the dispatcher so we can use it inside our event handlers below

//checked={todo.completed}: This makes the checkbox "controlled" by your Redux state. If todo.completed is true, the box is checked. If false, it's unchecked.

//onChange={...}: When the user clicks the checkbox, this fires an arrow function that dispatches the toggleTodo action, passing along the specific todo.id. Redux catches this and flips the boolean state.

//This displays the actual text of the task ({todo.task}).

//It uses inline conditional styling with a ternary operator (? :). If the task is completed, it applies a strikethrough effect to the text. If not, it applies no text decoration.

//onClick={...}: When the user clicks this button, it dispatches the deleteTodo action, again passing the todo.id. Your Redux slice will catch this ID, filter the task out of the array, and React will automatically remove this component from the screen.
function TodoItem({todo}){

    const dispatch = useDispatch();
    return(
        <>
            <div  className="todos">
                <ul className="ul1">
                    <li>
                        <input type="checkbox" checked={
                            todo.completed
                        }  onChange={
                            () => dispatch(toggleTodo(todo.id))
                        }></input>

                        <span style={
                            {
                                textDecoration : todo.completed ? "line-through" : "none",
                            }
                        }>{todo.task}</span>

                        <button onClick={
                            () => {
                                dispatch(deleteTodo(todo.id))
                            }
                        }>
                            Delete
                        </button>

                    </li>
                </ul>
            </div>
        </>
    )
}

export default TodoItem;