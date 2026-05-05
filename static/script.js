document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // ICONS
    // =========================
    lucide.createIcons();

    // =========================
    // SIDEBAR TOGGLE
    // =========================
    window.toggleSidebar = function () {
        document.getElementById("sidebar").classList.toggle("collapsed");
    };

    

    // =========================
    // CHARTS
    // =========================

    // LINE CHART
    if (document.getElementById("lineChart")) {
        new Chart(document.getElementById("lineChart"), {
            type: 'line',
            data: {
                labels: ["","","","","","",""],
                datasets: [{
                    data: [90,110,110,108,106,109,105],
                    backgroundColor: "rgba(0,200,255,.45)",
                    fill: true,
                    tension: .4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { display: false }, y: { display: false } }
            }
        });
    }

    // PIE CHART
    if (document.getElementById("pieChart")) {
        new Chart(document.getElementById("pieChart"), {
            type: 'pie',
            data: {
                labels: ["Office","Guest","IoT","Management"],
                datasets: [{ data: [45,17,3,35] }]
            }
        });
    }

    // REAL-TIME LINE CHART
    if (document.getElementById("insightLineChart")) {
        new Chart(document.getElementById("insightLineChart"), {
            type: 'line',
            data: {
                labels: ["00:00","03:00","06:00","09:00","12:00","15:00","18:00","21:00","23:59"],
                datasets: [{
                    label: "Download (MB/s)",
                    data: [50,40,60,120,150,135,170,90,60],
                    borderColor: "#8b5cf6",
                    tension: 0.4,
                    fill: false,
                    pointBackgroundColor: "#8b5cf6"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }

    // BAR CHART
    if (document.getElementById("barChart")) {
        new Chart(document.getElementById("barChart"), {
            type: 'bar',
            data: {
                labels: ["MacBook Pro","Dell Laptop","iPhone 14 Pro","iPad Air","Security Camera"],
                datasets: [{
                    label: "Data (GB)",
                    data: [60,45,20,15,8],
                    backgroundColor: "#8b5cf6"
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }

    // =========================
    // SELECT ALL CHECKBOX
    // =========================
    const selectAll = document.getElementById('selectAll');
    const checkboxes = document.querySelectorAll('.row-check');

    if (selectAll) {
        selectAll.addEventListener('change', function () {
            checkboxes.forEach(cb => cb.checked = this.checked);
        });
    }

    // =========================
    // RULES TABLE SEARCH
    // =========================
    const rulesSearchInput = document.querySelector('.rules-top input');
    const tableRows = document.querySelectorAll('.rules-table tbody tr');

    if (rulesSearchInput) {

        rulesSearchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                const value = this.value.toLowerCase();

                tableRows.forEach(row => {
                    const text = row.innerText.toLowerCase();
                    row.style.display = text.includes(value) ? "" : "none";
                });
            }
        });

        rulesSearchInput.addEventListener('input', function () {
            if (this.value === "") {
                tableRows.forEach(row => row.style.display = "");
            }
        });
    }

    // =========================
    // DEVICE TABLE SEARCH (Enter + Reset)
    // =========================
    const deviceSearchInput = document.getElementById("searchInput");
    const deviceRows = document.querySelectorAll("#deviceTable tbody tr");

    if (deviceSearchInput) {

        // FILTER only when Enter is pressed
        deviceSearchInput.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                let value = this.value.toLowerCase();

                deviceRows.forEach(row => {
                    let text = row.innerText.toLowerCase();
                    row.style.display = text.includes(value) ? "" : "none";
                });
            }
        });

        // RESET when input is cleared
        deviceSearchInput.addEventListener("input", function () {
            if (this.value.trim() === "") {
                deviceRows.forEach(row => {
                    row.style.display = "";
                });
            }
        });
    }

});