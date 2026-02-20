function loadData() {

    fetch("/statements")
    .then(res => res.json())
    .then(data => {

        const table = document.getElementById("tableBody");
        table.innerHTML = "";

        data.forEach(row => {

            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${row.statement_id}</td>
                <td>${row.institution_name}</td>
                <td>${row.extraction_logic}</td>
                <td>${row.match_threshold}</td>
                <td>${row.logic_version}</td>
                <td>
                    <select onchange="updateStatus(${row.statement_id}, this.value)">
                        <option ${row.status=="ACTIVE"?"selected":""}>ACTIVE</option>
                        <option ${row.status=="UNDER_REVIEW"?"selected":""}>UNDER_REVIEW</option>
                        <option ${row.status=="DISABLED"?"selected":""}>DISABLED</option>
                    </select>
                </td>
            `;

            table.appendChild(tr);
        });
    });
}

function updateStatus(id, status) {

    fetch(`/update-status/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
    });
}

loadData();