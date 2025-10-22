const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Note = require('../models/Note');

exports.createNote = async (req, res) => {
    const { title, content } = req.body;
    console.log(req.user.id, 'requessssst')
    try {
        const note = new Note({ user: req.user.id, title, content });
        await note.save();
        return res.status(201).json(note);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

exports.getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json({ notes });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

exports.updateNote = async (req, res) => {
    const { title, content } = req.body;

    try {
        let note = await Note.findById(req.params.id);

        if (!note) return res.status(404).json({ message: 'Note not found' });
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        note.title = title || note.title;
        note.content = content || note.content;

        await note.save();
        res.json(note);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) return res.status(404).json({ message: 'Note not found' });
        if (note.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await note.deleteOne();
        res.json({ message: 'Note deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};