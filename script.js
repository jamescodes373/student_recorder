// DOM elements
const input = document.getElementById('studentNameInput');
const addBtn = document.getElementById('addBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const studentList = document.getElementById('studentList');
const emptyMessage = document.getElementById('emptyMessage');

// Key for localStorage
const STORAGE_KEY = 'studentNames';

// Load saved names from localStorage
let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Render the list on page load
renderList();

// Add a new student
addBtn.addEventListener('click', () => {
    const name = input.value.trim();
    if (name === '') {
        alert('Please enter a name.');
        return;
    }

    students.push(name);
    saveToStorage();
    renderList();
    input.value = '';       // clear input
    input.focus();          // ready for next entry
});

// Allow pressing Enter to add
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// Delete a single student
function deleteStudent(index) {
    students.splice(index, 1);
    saveToStorage();
    renderList();
    input.focus();
}

// Clear all students
clearAllBtn.addEventListener('click', () => {
    if (students.length === 0) return;
    if (confirm('Are you sure you want to delete all names?')) {
        students = [];
        saveToStorage();
        renderList();
        input.focus();
    }
});

// Save current array to localStorage
function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Render the list based on the 'students' array
function renderList() {
    // Clear current list
    studentList.innerHTML = '';

    if (students.length === 0) {
        emptyMessage.classList.remove('hidden');
        return;
    }

    emptyMessage.classList.add('hidden');

    // Create a list item for each student
    students.forEach((name, index) => {
        const li = document.createElement('li');
        li.className = 'student-item';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'student-name';
        nameSpan.textContent = name;

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.textContent = 'Delete';
        // Use closure to capture the correct index
        delBtn.addEventListener('click', () => deleteStudent(index));

        li.appendChild(nameSpan);
        li.appendChild(delBtn);
        studentList.appendChild(li);
    });
}