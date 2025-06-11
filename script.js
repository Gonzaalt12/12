document.addEventListener('DOMContentLoaded', () => {
    const chartData = {
        stages: [
            {
                label: 'Inicio: El Nombramiento',
                powerLevels: [20, 80],
                buttonText: 'Ver crecimiento de la ambición...',
                description: 'Basilio es leal pero sin poder. Miguel ostenta toda la autoridad.'
            },
            {
                label: 'La Ambición Crece',
                powerLevels: [50, 65],
                buttonText: 'Ver tras la muerte de Bardas...',
                description: 'Basilio acumula riqueza e influencia. El poder de Miguel disminuye al ceder control.'
            },
            {
                label: 'Post-Asesinato de Bardas',
                powerLevels: [85, 40],
                buttonText: 'Ver la confrontación final...',
                description: 'Con el ejército bajo su mando, el poder de Basilio eclipsa al del emperador.'
            },
            {
                label: 'La Confrontación Final',
                powerLevels: [95, 10],
                buttonText: 'Reiniciar la historia',
                description: 'Basilio, con más aliados y recursos, es intocable. El poder de Miguel es casi nulo.'
            }
        ]
    };
    
    let currentStage = 0;
    const ctx = document.getElementById('powerChart').getContext('2d');
    const updateBtn = document.getElementById('updateChartBtn');
    const stageDescription = document.getElementById('chart-stage');

    const powerChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Poder de Basilio', 'Poder de Miguel'],
            datasets: [{
                label: 'Nivel de Poder Relativo',
                data: chartData.stages[0].powerLevels,
                backgroundColor: [
                    'rgba(78, 42, 132, 0.7)',
                    'rgba(181, 148, 16, 0.7)'
                ],
                borderColor: [
                    'rgba(78, 42, 132, 1)',
                    'rgba(181, 148, 16, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: '#333'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                y: {
                    ticks: {
                        color: '#333',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: chartData.stages[0].label,
                    font: {
                        size: 18,
                        family: "'Cinzel', serif"
                    },
                    color: '#333'
                }
            }
        }
    });

    const updateChart = () => {
        currentStage = (currentStage + 1) % chartData.stages.length;
        const stage = chartData.stages[currentStage];
        
        powerChart.data.datasets[0].data = stage.powerLevels;
        powerChart.options.plugins.title.text = stage.label;
        powerChart.update();

        updateBtn.textContent = stage.buttonText;
        stageDescription.textContent = stage.description;
    };

    updateBtn.addEventListener('click', updateChart);
    stageDescription.textContent = chartData.stages[0].description;
    
    const sections = document.querySelectorAll('.content-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        observer.observe(section);
    });
});