const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');


const app = express()
const PORT = 5000
const DATA_PATH = path.join(__dirname, 'todos.json');

app.use(cors());
app.use(express.json());



// Read Data
const readData = async () => {
    try {
        const data = await fs.readFile(DATA_PATH);
        return JSON.parse(data)
    } catch (err) {
        throw err;
    }
};


// Write Data
const writeData = async (data) => {
    await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2))
};



// GET
app.get('/api/todos', async (req, res) => {
    const todos = await readData();
    res.json(todos);
});

// GET by ID
app.get('/api/todos/:id', async (req, res) => {
    const { id } = req.params;
    const todos = await readData();
    const todo = todos.find(todo => todo.id === parseInt(id));
    if (todo) {
        res.json(todo);
    } else {
        res.status(404).json({ message: 'Todo not found' });
    }
});






// POST
app.post('/api/todos', async (req, res) => {
    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required' });
    }
    const todos = await readData();
    const newTodo = {
        id: Date.now(),
        title,
        description,
        completed: false,
    };
    todos.push(newTodo);
    await writeData(todos);
    res.status(201).json(newTodo);
});



// PUT
app.put('/api/todos/:id', async (req, res) => {

    try {
        const { id } = req.params;
        const { title, description, completed } = req.body;
        const todos = await readData();

        const todoIndex = todos.findIndex(todo => todo.id === parseInt(id, 10));


        if (todoIndex !== -1) {
            // if (title !== undefined) {
            //     todos[todoIndex].title = title;
            // }
            // if (description !== undefined) {
            //     todos[todoIndex].description = description;
            // }

            // await writeData(todos);
            // res.json(todos[todoIndex]);


            todos[todoIndex] = {
                ...todos[todoIndex], ...req.body
            }
        }

    } catch (err) {

        res.status(404).json({ message: 'Todo not found' });
    }




});





// DELETE
app.delete('/api/todos/:id', async (req, res) => {
    const { id } = req.params;

    const todos = await readData();
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(id));
    if (todoIndex === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    todos.splice(todoIndex, 1);
    await writeData(todos);
    res.json({ message: 'Todo deleted' });
}
);



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}/api/todos`);
});













