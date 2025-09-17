const express = require('express');
const fspromises = require('fs').promises;
const app = express();
app.use(express.json());
const cors = require('cors');
const corsOptions = require('./corsoption');
const path = require('path');

const PORT = 8000;

// cors
app.use(cors(corsOptions));

// Get all users
app.get('/users', async (req, res) => {
    try {
        const data = await fspromises.readFile(path.join(__dirname, 'sample.json'), 'utf-8');
        res.json(JSON.parse(data));
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to read users" });
    }
});

// Delete user
app.delete('/users/:id', async (req, res) => {
    try {
        let id = Number(req.params.id);

        let users = await fspromises.readFile(path.join(__dirname, 'sample.json'), 'utf-8');
        users = JSON.parse(users);

        let filteredUsers = users.filter(user => user.id !== id);

        await fspromises.writeFile(
            path.join(__dirname, 'sample.json'),
            JSON.stringify(filteredUsers, null, 2)
        );

        res.json(filteredUsers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Something went wrong" });
    }
});

// Add new user
app.post('/users', async (req, res) => {
    try {
        let { name, age, city } = req.body;
        if (!name || !age || !city) {
            return res.status(400).send({ message: "All fields required" });
        }

        let users = await fspromises.readFile(path.join(__dirname, 'sample.json'), 'utf-8');
        users = JSON.parse(users);

        let id = Date.now();
        users.push({ id, name, age, city });

        await fspromises.writeFile(
            path.join(__dirname, 'sample.json'),
            JSON.stringify(users, null, 2)
        );

        return res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to add user" });
    }
});

// Update user
app.patch('/users/:id', async (req, res) => {
    try {
        let id = Number(req.params.id);
        let { name, age, city } = req.body;

        if (!name || !age || !city) {
            return res.status(400).send({ message: "All fields required" });
        }

        let users = await fspromises.readFile(path.join(__dirname, 'sample.json'), 'utf-8');
        users = JSON.parse(users);

        let index = users.findIndex((user) => user.id === id);
        if (index === -1) {
            return res.status(404).send({ message: "User not found" });
        }

        // Update user data
        users[index] = { id, name, age, city };

        await fspromises.writeFile(
            path.join(__dirname, 'sample.json'),
            JSON.stringify(users, null, 2)
        );

        return res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to update user" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
