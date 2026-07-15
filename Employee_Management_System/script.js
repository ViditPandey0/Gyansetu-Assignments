let employees = JSON.parse(localStorage.getItem("employees")) || [];


const form = document.getElementById("employeeForm");
const tableBody = document.getElementById("employeeTable");

const searchInput = document.getElementById("searchInput");
const filterDepartment = document.getElementById("filterDepartment");

const totalEmployees = document.getElementById("totalEmployees");
const totalDepartments = document.getElementById("totalDepartments");
const averageSalary = document.getElementById("averageSalary");


// Save Local Storage

function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
}


// Dashboard Update


function updateDashboard() {

    totalEmployees.textContent = employees.length;

    const departments = [...new Set(employees.map(emp => emp.department))];

    totalDepartments.textContent = departments.length;

    if (employees.length === 0) {

        averageSalary.textContent = "₹0";
        return;
    }

    const total = employees.reduce((sum, emp) => {
        return sum + Number(emp.salary);
    }, 0);

    averageSalary.textContent =
        "₹" + Math.round(total / employees.length);
}

// Render Table


function renderTable(data = employees) {

    tableBody.innerHTML = "";

    data.forEach((employee) => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.email}</td>
            <td>${employee.department}</td>
            <td>${employee.position}</td>
            <td>₹${employee.salary}</td>

            <td>

                <button
                    class="deleteBtn"
                    onclick="deleteEmployee(${employee.id})">

                    Delete

                </button>

            </td>

        `;

        tableBody.appendChild(row);

    });

    updateDashboard();

}


// Add Employee


form.addEventListener("submit", function (e) {

    e.preventDefault();

    const employee = {

        id: Date.now(),

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        department: document.getElementById("department").value,

        position: document.getElementById("position").value,

        salary: document.getElementById("salary").value

    };

    employees.push(employee);

    saveEmployees();

    renderTable();

    form.reset();

});


// Delete Employee


function deleteEmployee(id) {

    if (!confirm("Delete this employee?"))
        return;

    employees = employees.filter(emp => emp.id !== id);

    saveEmployees();

    renderTable();

}


// Search


searchInput.addEventListener("keyup", filterEmployees);

filterDepartment.addEventListener("change", filterEmployees);

function filterEmployees() {

    const keyword = searchInput.value.toLowerCase();

    const department = filterDepartment.value;

    const filtered = employees.filter(emp => {

        const matchName =
            emp.name.toLowerCase().includes(keyword);

        const matchDepartment =
            department === "All" ||
            emp.department === department;

        return matchName && matchDepartment;

    });

    renderTable(filtered);

}


// Initial Load


renderTable();