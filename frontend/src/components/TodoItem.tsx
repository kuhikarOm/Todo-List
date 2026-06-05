import axios from 'axios';
import type { Todo } from '../types/todo';
import { useState } from 'react';

interface TodoItemProps {
    todo: Todo;
    onUpdate: () => void;
}

export default function TodoItem({ todo, onUpdate }: TodoItemProps) {

    const [isEditing, setisEditing] = useState(false);
    const [editTitle, seteditTitle] = useState(todo.title)
    const [editDescription, seteditDescription] = useState(todo.description)



    const deleteTodo = async () => {
        try {
            await axios.delete(`http://localhost:5000/api/todos/${todo.id}`);
            onUpdate();
        } catch (error) {
            console.error("Failed to delete todo:", error);
        }
    };



    const updateTodo = async () => {
        const newTitle = prompt("Enter new title:", todo.title);
        const newDescription = prompt("Enter new description:", todo.description);


        if (newTitle === null && newDescription === null) {
            return;
        }



        const updatedTitle = editTitle.trim() || todo.title;
        const updatedDescription = editDescription.trim() || todo.description;



        try {
            await axios.put(`http://localhost:5000/api/todos/${todo.id}`, {
                title: updatedTitle,
                description: updatedDescription
            });
            onUpdate();
        } catch (error) {
            console.error("Failed to update todo:", error);
        }
    };


    return (
        <tr className="border-b hover:bg-gray-50 transition-colors">

            <td className='px-6 py-4 font-medium  text-gray-800'>
                {todo.title}
            </td>

            <td className='px-6 py-4 font-medium text-gray-800'>
                {todo.description}
            </td>

            <td className="flex gap-2 px-6 py-4 text-center">
                <button
                    onClick={updateTodo}
                    className="px-3 py-1 bg-green-500 text-white rounded shadow hover:bg-blue-500 transition-colors text-xl">
                    🖊️
                </button>

                <button
                    onClick={deleteTodo}
                    className="px-3 py-1 bg-red-500 text-white rounded shadow hover:bg-red-700 transition-colors text-xl">
                    🗑️
                </button>
            </td>
        </tr>
    );
}