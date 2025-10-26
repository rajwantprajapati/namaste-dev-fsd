import express from "express";
import bodyParser from "body-parser";

const app = express()
app.use(bodyParser.json())

const PORT = 5111

app.all("/", (req, res) => {
    res.send("I am up and running")
})

const TODOS = [
    {id: 1, title: "Learn System Design", completed: false},
    {id: 2, title: "Learn Backend Development", completed: false},
    {id: 3, title: "Learn Frontend Development", completed: false},
]

// GET all todos
app.get("/todos", (req, res) => {
    res.json(TODOS)
})

// CREATE a todo
app.post("/todos", (req, res) => {
    const newTodo = req.body
    TODOS.push(newTodo)

    res.status(201).json({message: "Todo created successfully!"})
})

// UPDATE a todo
app.put("/todos/:id", (req, res) => {
    const newTodoData = req.body
    const todoId = parseInt(req.params.id)

    const todoIndex = TODOS.findIndex(todo => todo.id === todoId)

    if (todoIndex !== -1) {
        TODOS[todoIndex] = {
            ...TODOS[todoIndex],
            ...newTodoData
        }
        res.json({message: "Todo updated successfully!"})
    } else {
        res.status(404).json({message: "Todo not found!"})
    }

})

// DELETE a todo
app.delete("/todos/:id", (req, res) => {
    const todoId = parseInt(req.params.id)
    const todoIndex = TODOS.findIndex(todo => todo.id === todoId)

    if (todoIndex !== -1) {
        TODOS.splice(todoIndex, 1)
    }

    res.json({message: "Todo deleted successfully!"})
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})