import React, { useState } from 'react'
import axios from 'axios';
import 'react-toastify/dist/ReactToastify.css';

interface TodoInputProps {
    onAdd: () => void;
}

const TodoInput = ({onAdd}: TodoInputProps) => {

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')



    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim() || !description.trim())
            return;


        try {
            await axios.post('http://localhost:5000/api/todos', { title, description });
            setTitle('');
            setDescription('');
            onAdd(); 
        } catch (error) {
            console.error("Error Wwhile adding task:", error);
        }
    };



    return (
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            <input
                type="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter title..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 text-slate-800"
            />

            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter description..."
                rows={4}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 text-slate-800 resize-none"
            />

            <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
            >
                Add Todo
            </button>
        </form>
    );
}

export default TodoInput
