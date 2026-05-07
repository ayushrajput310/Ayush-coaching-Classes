
const Employees = [
    { name: "Ayush" },
    { name: "Rahul" },
    { name: "Priya" },
    { name: "Neha" },
    { name: "Amit" }
];

if (!localStorage.getItem("employees")) {
    localStorage.setItem("employees", JSON.stringify(staticEmployees));
}

const festivals = ["Holi", "Diwali", "Eid", "Christmas", "Navratri","New Year"];

const btnContainer = document.getElementById("festivalButtons");

festivals.forEach(festival => {
    let btn = document.createElement("button");
    btn.innerText = festival;

    btn.onclick = () => showData(festival);

    btnContainer.appendChild(btn);
});

function showData(festival) {
    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    let data = JSON.parse(localStorage.getItem("employees")) || [];

    data.forEach(emp => {
        let row = `
            <tr>
                <td>${emp.name}</td>
                <td>${festival}</td>
                <td>Happy ${festival}, ${emp.name} </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}