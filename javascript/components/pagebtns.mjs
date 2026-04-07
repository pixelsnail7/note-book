import { state } from "../global.mjs";
import { Display } from "./display.mjs";
import { Note } from "../notes.mjs";

export function PageBtns() {
    let btns = "";
    for (let i = 1; i < 11; i++) {
        btns += `<button class="pagebtn">${i}</button>`;
    }

    const note = new Note();

    return {
        template: `<div id="pagebtns">${btns}</div>`,
        init: function () {
            const pagebtns = document.getElementById('pagebtns');
            pagebtns.addEventListener('click', function (e) {
                // change current page number
                state.currentPage = Number(e.target.textContent);
                
                Display().render(note.read(`note${e.target.textContent}`));
                console.log(state.currentPage);
            });
        }
    }
}