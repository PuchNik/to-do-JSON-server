import type { Todo } from "../types/todo";

export const getTodos = async (): Promise<Todo[]> => {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos"
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const resultTodos: Todo[] = await response.json();
        return resultTodos;
    } catch (error) {
        console.error("Failed to fetch todos:", error);
        throw error;
    }
};
