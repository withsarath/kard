import express from "express";
import { createNote, deleteNote, getAllNotes, getNoteById, updateNote } from "../controllers/noteController.js";

const noteRouter = express.Router();

noteRouter.get("/", getAllNotes);
noteRouter.post("/", createNote);
noteRouter.get("/:id", getNoteById);
noteRouter.put("/:id", updateNote);
noteRouter.delete("/:id", deleteNote);

export default noteRouter;