import { LocalMemory } from "./arow/memory.mjs";

export class Note {
    write(note = "", noteId = "note1") {
        const memory = new LocalMemory(noteId);
        memory.save(note);
    }

    read(noteId = "note1") {
        const memory = new LocalMemory(noteId);
        return memory.data; // already loaded in constructor
    }
}