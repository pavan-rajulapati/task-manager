const { prisma } = require("../lib/prisma");


exports.createTask = async (req, res) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({ error: "Title is required" });
        }

        const task = await prisma.task.create({
            data: {
                title
            },
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: { createdAt: "desc" },
        });

        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { title, description, isCompleted } = req.body;

        const task = await prisma.task.update({
            where: { id },
            data: {
                ...(title && { title }),
                ...(description && { description }),
                ...(typeof isCompleted === "boolean" && { isCompleted }),
            },
        });

        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        await prisma.task.delete({
            where: { id },
        });

        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};