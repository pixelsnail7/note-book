// main app element {variable}
const app = document.getElementById('app');

// components {object}

// main app container {function}
function appContainer() {
    return (
        `
        `
    )
}

// app render function {function}
function appRender() {
    app.innerHTML = appContainer();
}
// initial render {call}
appRender();