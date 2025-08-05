import { Router } from "express";
import Note from "../models/note.js";

const noterouter = Router();

noterouter.get("/", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

noterouter.post("/", async (req, res) => {
  const newNote = new Note({ content: req.body.content });
  await newNote.save();
  res.json(newNote);
});

export default noterouter;

