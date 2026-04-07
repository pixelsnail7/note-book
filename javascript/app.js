// main app element {variable}
const app = document.getElementById('app');

// components {object}
import { Display } from "./components/display.mjs";
import { PageBtns } from "./components/pagebtns.mjs";

// main app container {function}
function appContainer() {
    return (
        `
        ${Display().template}
        <div id="bottomTools">
            ${PageBtns().template}
        </div>
        `
    )
}

// app render function {function}
function appRender() {
    app.innerHTML = appContainer();
}
// initial render {call}
appRender();

// App functionality
Display().render()
PageBtns().init();
Display().init();