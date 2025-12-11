import styles from "./TodoList.module.css";
import { useEffect, useState } from "react";
import type { Todo } from "../../types/todo";
import { getTodos } from "../../api/todosApi";
import { TodoItem } from "../TodoItem/TodoItem";
import { Loader } from "../Loader/Loader";

export const TodoList = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                setIsLoading(true);
                const fetchedTodos = await getTodos();
                setTodos(fetchedTodos);
            } catch (error) {
                setError(
                    error instanceof Error ? error.message : "Unknown error"
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchTodos();
    }, []);

    return (
        <div>
            {isLoading ? (
                <Loader />
            ) : error ? (
                <p>Error: {error}</p>
            ) : (
                <>
                    <div className={styles.title}>Список задач</div>
                    <ul>
                        {todos.map(({ id, title }) => (
                            <TodoItem key={id} title={title} />
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
};
