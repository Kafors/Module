// FizzBuzz 
document.getElementById("fizzBtn").addEventListener("click", () => {
    try {
        const n = Number(document.getElementById("fizzInput").value);
        const res = fizzBuzz(n);
        document.getElementById("fizzResult").textContent = res.join(", ");
    } catch (e) {
        alert(e.message);
    }
});

// Student 
document.getElementById("studentBtn").addEventListener("click", () => {
    try {
        const name = document.getElementById("nameInput").value;
        const grades = document.getElementById("gradesInput").value
            .split(",")
            .map(x => Number(x.trim()));

        const res = createStudent(name, grades);

        document.getElementById("studentResult").textContent =
            JSON.stringify(res, null, 2);
    } catch (e) {
        alert(e.message);
    }
});

//  Palindrome
document.getElementById("palBtn").addEventListener("click", () => {
    try {
        const text = document.getElementById("palInput").value;
        const res = isPalindrome(text);
        document.getElementById("palResult").textContent = res;
    } catch (e) {
        alert(e.message);
    }
});

//  Tasks
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (!text) return alert("Введіть текст");

    const li = document.createElement("li");
    li.textContent = text;
    taskList.appendChild(li);

    taskInput.value = "";
});

taskList.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        e.target.remove();
    }
});

//ТЕСТИ для console 
console.log("=== TESTS ===");

console.log(fizzBuzz(5));
console.log(createStudent("Іван", [80, 65, 90]));
console.log(isPalindrome("A man a plan a canal Panama"));