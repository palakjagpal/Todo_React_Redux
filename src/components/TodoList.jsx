//useSelector: This hook is the counterpart to useDispatch. While dispatch sends updates to the store, useSelector reads data from the store.

//(state) => state.todos.todos: This arrow function acts as a map to find the exact piece of data you want.
//The first todos is the name of the slice you created in configureStore (or in the slice's name property).
//The second todos is the actual array inside that slice's initialState.

//<TodoItem ... />: For every task in the array, it renders the TodoItem component you built previously. todo={todo}: This passes the data for that specific task down into the TodoItem as a prop so it knows what text to display and what ID to use.

import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

function TodoList(){

    const todo = useSelector(
        (state) => state.todos.todos
    );

    if(todo.length === 0){
        return <p>No Todos Available</p>
    }

    return(
        <>
            <div className="todo">
                <ul className="ul2">
                    {
                        todo.map(
                            (todo) => (
                                <TodoItem key={todo.id} todo={todo}/>
                            )
                        )
                    }
                </ul>
            </div>
        </>
    )
}

export default TodoList;