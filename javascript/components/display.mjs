import { Note } from "../notes.mjs";
import { state } from "../global.mjs";

export function Display() {
    const note = new Note();

    return {
        template: `<div id="display" contenteditable="true"></div>`,

        render: function(text = "") {
            const display = document.getElementById('display');
            if (!display) return;
            display.innerText = text;
        },

        init: function() {
            const display = document.getElementById('display');
            if (!display) return;

            display.addEventListener('input', function(e) {
                note.write(e.target.textContent, `note${state.currentPage}`);
            });
        }
    }
}