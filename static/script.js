const el = document.getElementById('chart-data');
const labels = JSON.parse(el.dataset.labels);
const passengersData = JSON.parse(el.dataset.passengers);
const loadsData = JSON.parse(el.dataset.loads);

new Chart(document.getElementById('passengersChart'), {
    type: 'bar',
    data: {
        labels: labels,
        datasets: [{
            label: 'Пассажиров в день',
            data: passengersData,
            backgroundColor: 'rgba(96, 165, 250, 0.6)',
            borderColor: 'rgba(96, 165, 250, 1)',
            borderWidth: 1
        }]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: '#94a3b8' } } }, scales: { y: { ticks: { color: '#94a3b8' } }, x: { ticks: { color: '#94a3b8' } } } }
});

new Chart(document.getElementById('loadChart'), {
    type: 'doughnut',
    data: {
        labels: labels,
        datasets: [{
            label: 'Загрузка %',
            data: loadsData,
            backgroundColor: [
                'rgba(96, 165, 250, 0.6)',
                'rgba(16, 185, 129, 0.6)',
                'rgba(245, 158, 11, 0.6)',
                'rgba(239, 68, 68, 0.6)',
                'rgba(168, 85, 247, 0.6)'
            ]
        }]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: '#94a3b8' } } } }
});
