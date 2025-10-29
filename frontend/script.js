const form = document.getElementById("employeeForm");
const table = document.getElementById("employeeTable");

const API = "http://localhost:3000/employees";

async function loadEmployees() {
  const res = await fetch(API);
  const data = await res.json();
  table.innerHTML = `<tr><th>Name</th><th>Email</th><th>Position</th><th>Salary</th></tr>`;
  data.forEach(emp => {
    table.innerHTML += `<tr><td>${emp.name}</td><td>${emp.email}</td><td>${emp.position}</td><td>${emp.salary}</td></tr>`;
  });
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  const employee = {
    name: name.value,
    email: email.value,
    position: position.value,
    salary: salary.value
  };
  await fetch(API, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(employee)
  });
  loadEmployees();
});
loadEmployees();
