const form = document.getElementById('studentForm');
const studentsList = document.getElementById('studentsList');
const refreshBtn = document.getElementById('refreshBtn');
const updateBtn = document.getElementById('updateBtn');


const apiBase = '/students';


async function fetchStudents() {
const res = await fetch(apiBase);
const data = await res.json();
renderStudents(data);
}


function renderStudents(students) {
studentsList.innerHTML = '';
if (!students.length) {
studentsList.innerHTML = '<li>No students found</li>';
return;
}
students.forEach(s => {
const li = document.createElement('li');
li.innerHTML = `
<div>
<strong>${s.name}</strong> (Id: ${s.id}) — CGPA: ${s.cgpa}
</div>
<div class="student-actions">
<button data-id="${s.id}" class="view">View</button>
<button data-id="${s.id}" class="edit">Edit</button>
<button data-id="${s.id}" class="delete">Delete</button>
</div>
`;
studentsList.appendChild(li);
});
}



updateBtn.addEventListener('click', async () => {
const id = Number(document.getElementById('id').value);
const name = document.getElementById('name').value.trim();
const cgpa = document.getElementById('cgpa').value.trim();
if (!id) return alert('Enter id to update');
try {
const res = await fetch(`${apiBase}/${id}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ name, cgpa })
});
const data = await res.json();
if (!res.ok) throw new Error(data.message || 'Failed');
alert('Student updated');
form.reset();
fetchStudents();
} catch (err) {
alert('Error: ' + err.message);
}
});




studentsList.addEventListener('click', async (e) => {
const id = e.target.dataset.id;
if (!id) return;


if (e.target.classList.contains('view')) {
// Viewing the single student
try {
const res = await fetch(`${apiBase}/${id}`);
const data = await res.json();
if (!res.ok) throw new Error(data.message || 'Failed');
alert(JSON.stringify(data, null, 2));
} catch (err) {
alert('Error: ' + err.message);
}
}


if (e.target.classList.contains('edit')) {
// used for editing
try {
const res = await fetch(`${apiBase}/${id}`);
const data = await res.json();
if (!res.ok) throw new Error(data.message || 'Failed');
document.getElementById('id').value = data.id;
document.getElementById('name').value = data.name;
document.getElementById('cgpa').value = data.cgpa;
} catch (err) {
alert('Error: ' + err.message);
}
}


if (e.target.classList.contains('delete')) {
if (!confirm('Delete this student?')) return;
try {
const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
const data = await res.json();
if (!res.ok) throw new Error(data.message || 'Failed');
alert('Deleted');
fetchStudents();
} catch (err) {
alert('Error: ' + err.message);
}
}
});


fetchStudents();