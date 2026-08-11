// First, select the HTML elements JavaScript needs to read or change.
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-id");
const button = document.querySelector("#load-button");
const status = document.querySelector("#status");
const card = document.querySelector("#todo-card");
const title = document.querySelector("#todo-title");
const number = document.querySelector("#todo-number");
const completed = document.querySelector("#todo-completed");
const userId = document.querySelector("#todo-user");

// This function runs when the form is submitted.
async function loadTodo(todoId) {
    button.disabled = true;
    card.hidden = true;
    status.textContent = "1. Sending the HTTP request...";

    try {
        // fetch returns a Promise for an HTTP Response object.
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/todos/${todoId}`
        );

        status.textContent = "2. Response received. Reading its JSON body...";

        // HTTP error responses do not automatically enter catch, so test the status.
        if (!response.ok) {
            throw new Error(`The server responded with status ${response.status}.`);
        }

        // json() returns a second Promise for a JavaScript object.
        const todo = await response.json();

        title.textContent = todo.title;
        number.textContent = todo.id;
        userId.textContent = todo.userId;
        completed.textContent = todo.completed ? "Yes" : "No";
        card.hidden = false;
        status.textContent = `3. Done. Loaded: "${todo.title}"`;
    } catch (error) {
        status.textContent = `Request failed: ${error.message}`;
        status.classList.add("error");
    } finally {
        // finally runs whether the request succeeds or fails.
        button.disabled = false;
    }
}

form.addEventListener("submit", function (event) {
    // Stop the browser from reloading the page when the form is submitted.
    event.preventDefault();
    status.classList.remove("error");

    const todoId = Number(input.value);

    if (!Number.isInteger(todoId) || todoId < 1 || todoId > 200) {
        card.hidden = true;
        status.textContent = "Enter a whole number from 1 to 200.";
        status.classList.add("error");
        return;
    }

    loadTodo(todoId);
});