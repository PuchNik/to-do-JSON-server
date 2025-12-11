import styles from "./TodoItem.module.css";

interface TodoItemProps {
    title: string;
}

export const TodoItem = ({ title }: TodoItemProps) => {
    return <li className={styles.itemContainer}>{title}</li>;
};
