import { useEffect, useState } from 'react';
import axios from 'axios';
import type { Todo } from '../types/todo';
import TodoItem from './TodoItem';
import TodoInput from './TodoInput';

export default function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([]);

    const fetchTodos = async () => {
        try {
            const response = await axios.get<Todo[]>('http://localhost:5000/api/todos');
            setTodos(response.data);
            console.log("Fetched todos:", response.data);
        } catch (error) {
            console.error("Error fetching todos:", error);
        }
    };

    // Load initial data
    useEffect(() => {
        fetchTodos();
    }, []); // Refetch when the number of todos changes

    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center tracking-tight">Task Manager</h1>
            
            <TodoInput onAdd={fetchTodos} />

            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-24">Title</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Task Description</th>
                            <th scope="col" className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-32">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {todos.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                    No tasks available. Add your first task above!
                                </td>
                            </tr>
                        ) : (
                            todos.map((todo) => (
                                <TodoItem key={todo.id} todo={todo} onUpdate={fetchTodos} />
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}