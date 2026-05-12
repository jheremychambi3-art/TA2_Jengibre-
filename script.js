// script.js

// Utilidad para limpiar números y convertirlos (ej. "$125,728,000" o "183.8%" -> 125728000)
function parseNumber(str) {
    if (!str || str === "-" || str === "+N/D") return 0;
    return parseFloat(str.replace(/[\$,%]/g, '').trim());
}

// Configuración global de Chart.js
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#6B7280';
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(11, 32, 93, 0.9)';
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 8;

const colors = {
    primary: '#0B205D',
    secondary: '#D32F2F',
    peru: '#D32F2F', // Rojo Perú
    china: '#F59E0B', // Naranja
    brasil: '#10B981', // Verde
    usa: '#3B82F6', // Azul claro
    india: '#8B5CF6', // Morado
    gray: '#9CA3AF',
    lightBlue: '#93C5FD'
};

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Gráfico de Área (Evolución Perú)
    const dataG5 = dashboardData["G5-Area (Evolucion Peru)"];
    const labelsEvolucion = [];
    const expMundo = [];
    const expUSA = [];
    
    for (let i = 2; i <= 7; i++) {
        labelsEvolucion.push(dataG5[i][1]);
        expMundo.push(parseNumber(dataG5[i][2]));
        expUSA.push(parseNumber(dataG5[i][3]));
    }

    window.dashboardCharts = {};
    
    window.dashboardCharts.chart1 = new Chart(document.getElementById('chartEvolucionArea'), {
        type: 'line',
        data: {
            labels: labelsEvolucion,
            datasets: [
                {
                    label: 'Exportaciones Totales (Mundo)',
                    data: expMundo,
                    borderColor: colors.primary,
                    backgroundColor: 'rgba(11, 32, 93, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Exportaciones a EE.UU.',
                    data: expUSA,
                    borderColor: colors.peru,
                    backgroundColor: 'rgba(211, 47, 47, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: { y: { beginAtZero: true, ticks: { callback: value => '$' + (value/1000000) + 'M' } } }
        }
    });

    // 2. Gráfico de Columnas (Importaciones Totales USA)
    const dataG1 = dashboardData["G1-Columnas (Imp.Totales)"];
    const labelsImpTotales = [];
    const valImpTotales = [];
    
    for (let i = 2; i <= 7; i++) {
        labelsImpTotales.push(dataG1[i][1]);
        valImpTotales.push(parseNumber(dataG1[i][3]));
    }

    window.dashboardCharts.chart2 = new Chart(document.getElementById('chartImportacionesUSA'), {
        type: 'bar',
        data: {
            labels: labelsImpTotales,
            datasets: [{
                label: 'Importaciones Totales EE.UU. (USD)',
                data: valImpTotales,
                backgroundColor: colors.primary,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, ticks: { callback: value => '$' + (value/1000000) + 'M' } } }
        }
    });

    // 3. Gráfico de Barras (Proveedores a USA 2023)
    const dataG2 = dashboardData["G2-Barras (Proveedores)"];
    const labelsProv = [];
    const valProv = [];
    
    for (let i = 2; i <= 8; i++) {
        labelsProv.push(dataG2[i][1]);
        valProv.push(parseNumber(dataG2[i][3]));
    }

    window.dashboardCharts.chart3 = new Chart(document.getElementById('chartProveedores'), {
        type: 'bar',
        data: {
            labels: labelsProv,
            datasets: [{
                label: 'Valor FOB 2023 (USD)',
                data: valProv,
                backgroundColor: [colors.peru, colors.china, colors.brasil, colors.india, colors.lightBlue, colors.lightBlue, colors.gray],
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y', // Horizontal
            responsive: true,
            maintainAspectRatio: false,
            scales: { x: { ticks: { callback: value => '$' + (value/1000000) + 'M' } } },
            plugins: { legend: { display: false } }
        }
    });

    // 4. Gráfico Circular (Destinos Exportación)
    const dataG3 = dashboardData["G3-Circular (Destinos Peru)"];
    const labelsDestinos = [];
    const valDestinos = [];
    
    for (let i = 2; i <= 8; i++) {
        labelsDestinos.push(dataG3[i][1]);
        valDestinos.push(parseNumber(dataG3[i][2]));
    }

    window.dashboardCharts.chart4 = new Chart(document.getElementById('chartDestinos'), {
        type: 'doughnut',
        data: {
            labels: labelsDestinos,
            datasets: [{
                data: valDestinos,
                backgroundColor: [colors.usa, colors.primary, '#FBBF24', colors.peru, colors.brasil, colors.china, colors.gray],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'right' }
            },
            cutout: '60%'
        }
    });

    // 5. Gráfico de Líneas (Precios FOB)
    const dataG6 = dashboardData["G6-Lineas (Precios FOB)"];
    const labelsPrecios = [];
    const pPeru = [], pChina = [], pBrasil = [], pUSA = [], pIndia = [];
    
    for (let i = 2; i <= 7; i++) {
        labelsPrecios.push(dataG6[i][1]);
        pPeru.push(parseNumber(dataG6[i][2]));
        pChina.push(parseNumber(dataG6[i][3]));
        pBrasil.push(parseNumber(dataG6[i][4]));
        pUSA.push(parseNumber(dataG6[i][5]));
        pIndia.push(parseNumber(dataG6[i][6]));
    }

    window.dashboardCharts.chart5 = new Chart(document.getElementById('chartPreciosFOB'), {
        type: 'line',
        data: {
            labels: labelsPrecios,
            datasets: [
                { label: 'Perú', data: pPeru, borderColor: colors.peru, borderWidth: 3, tension: 0.1 },
                { label: 'China', data: pChina, borderColor: colors.china, borderWidth: 2, tension: 0.1, borderDash: [5, 5] },
                { label: 'Brasil', data: pBrasil, borderColor: colors.brasil, borderWidth: 2, tension: 0.1, borderDash: [5, 5] },
                { label: 'Promedio USA', data: pUSA, borderColor: colors.primary, borderWidth: 3, tension: 0.1 },
                { label: 'India', data: pIndia, borderColor: colors.india, borderWidth: 2, tension: 0.1, borderDash: [5, 5] }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: { y: { beginAtZero: false, ticks: { callback: value => '$' + value } } }
        }
    });

    // 6. Gráfico de Radar (Competitividad)
    const dataG4 = dashboardData["G4-Radar (Competitividad)"];
    const labelsRadar = [];
    const radPeru = [], radChina = [], radBrasil = [];
    
    for (let i = 2; i <= 9; i++) {
        labelsRadar.push(dataG4[i][1]);
        radPeru.push(parseNumber(dataG4[i][2]));
        radChina.push(parseNumber(dataG4[i][3]));
        radBrasil.push(parseNumber(dataG4[i][4]));
    }

    window.dashboardCharts.chart6 = new Chart(document.getElementById('chartCompetitividad'), {
        type: 'radar',
        data: {
            labels: labelsRadar,
            datasets: [
                {
                    label: 'Perú',
                    data: radPeru,
                    backgroundColor: 'rgba(211, 47, 47, 0.2)',
                    borderColor: colors.peru,
                    pointBackgroundColor: colors.peru,
                    borderWidth: 2
                },
                {
                    label: 'China',
                    data: radChina,
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                    borderColor: colors.china,
                    pointBackgroundColor: colors.china,
                    borderWidth: 2
                },
                {
                    label: 'Brasil',
                    data: radBrasil,
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderColor: colors.brasil,
                    pointBackgroundColor: colors.brasil,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
                    suggestedMin: 0,
                    suggestedMax: 10,
                    ticks: { stepSize: 2 }
                }
            }
        }
    });

    // -----------------------------------------
    // LÓGICA DE PESTAÑAS (TABS)
    // -----------------------------------------
    const navItems = document.querySelectorAll('#sidebar-nav-list li');
    const tabContents = document.querySelectorAll('.tab-content');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Solo actuar si tiene data-target
            if (!item.dataset.target) return;
            
            e.preventDefault();
            
            // Quitar clase active de todos los links
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Agregar active al clickeado
            item.classList.add('active');
            
            // Ocultar todos los tabs
            tabContents.forEach(tab => tab.classList.remove('active'));
            
            // Mostrar el target
            const targetId = item.dataset.target;
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.classList.add('active');
            }
        });
    });

    // -----------------------------------------
    // RENDERIZAR INTERPRETACIONES
    // -----------------------------------------
    if (dashboardData["7-Interpretaciones"]) {
        const interpData = dashboardData["7-Interpretaciones"];
        
        // Mapeo: Gráfico -> id del div
        // Gráfico 1 (índice 2), G2 (3), G3 (4), G4 (5), G5 (6), G6 (7)
        const idMap = {
            "Gráfico 1": "interp-g1",
            "Gráfico 2": "interp-g2",
            "Gráfico 3": "interp-g3",
            "Gráfico 4": "interp-g4",
            "Gráfico 5": "interp-g5",
            "Gráfico 6": "interp-g6"
        };
        
        for (let i = 2; i <= 7; i++) {
            if (!interpData[i]) continue;
            
            const grafName = interpData[i][0].replace("", "á"); // Por si hay problema de encoding
            const interpText = interpData[i][3];
            const indicatorText = interpData[i][4];
            
            let targetId = null;
            if (grafName.includes("1")) targetId = idMap["Gráfico 1"];
            if (grafName.includes("2")) targetId = idMap["Gráfico 2"];
            if (grafName.includes("3")) targetId = idMap["Gráfico 3"];
            if (grafName.includes("4")) targetId = idMap["Gráfico 4"];
            if (grafName.includes("5")) targetId = idMap["Gráfico 5"];
            if (grafName.includes("6")) targetId = idMap["Gráfico 6"];
            
            if (targetId) {
                const div = document.getElementById(targetId);
                if (div) {
                    // Dar formato al texto. Convertir saltos de linea en br
                    // Y poner negrita en "DECISIÓN:"
                    let formattedText = interpText.replace(/\n/g, '<br>');
                    // Limpiar emojis de ✅ y arreglar el encoding de DECISIÓN
                    formattedText = formattedText.replace(/✅/g, '');
                    formattedText = formattedText.replace(/\?\s*DECISI.?N:/g, '<br><br><strong>DECISIÓN:</strong>');
                    
                    let html = `<p>${formattedText}</p>`;
                    if (indicatorText && indicatorText.trim() !== '') {
                        let indFormatted = indicatorText.replace(/\n/g, '<br>').replace(/✅/g, '');
                        html += `<div style="margin-top: 8px; font-size: 0.85em; color: var(--text-muted);"><strong>Métricas:</strong> ${indFormatted}</div>`;
                    }
                    div.innerHTML = html;
                }
            }
        }
    }

    // -----------------------------------------
    // MODO OSCURO (DARK MODE)
    // -----------------------------------------
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const body = document.documentElement;
            const isDark = body.getAttribute('data-theme') === 'dark';
            
            if (isDark) {
                body.removeAttribute('data-theme');
                themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            } else {
                body.setAttribute('data-theme', 'dark');
                themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            }
            
            // Actualizar el color de texto por defecto de ChartJS si es necesario
            Chart.defaults.color = isDark ? '#6B7280' : '#94A3B8';
            Object.values(Chart.instances).forEach(chart => chart.update());
        });
    }

    // -----------------------------------------
    // EXPORTAR REPORTE (PDF/Imprimir)
    // -----------------------------------------
    const exportBtn = document.getElementById('export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // -----------------------------------------
    // FILTRO DE AÑOS
    // -----------------------------------------
    const yearFilter = document.getElementById('year-filter');
    if (yearFilter) {
        yearFilter.addEventListener('change', (e) => {
            const year = e.target.value;
            filterDashboardByYear(year);
        });
    }

    function filterDashboardByYear(year) {
        // Encontrar el índice del año seleccionado en dataG5
        let targetIndex = -1;
        if (year === 'all') {
            targetIndex = 7; // El último índice para mostrar todo (hasta 2024)
        } else {
            for (let i = 2; i <= 7; i++) {
                if (dataG5[i][1] === year) {
                    targetIndex = i;
                    break;
                }
            }
        }
        
        if (targetIndex !== -1) {
            // Actualizar KPIs si se seleccionó un año específico (o el último año si es 'all')
            const kpiYear = year === 'all' ? '2024' : year;
            
            document.getElementById('kpi-title-1').innerText = `Total Exportado (${kpiYear})`;
            document.getElementById('kpi-val-1').innerText = dataG5[targetIndex][2];
            
            const trend1 = dataG5[targetIndex][6];
            const t1El = document.getElementById('kpi-trend-1');
            if (trend1 !== "-") {
                const isPos = trend1.includes('-');
                t1El.className = `kpi-trend ${isPos ? 'negative' : 'positive'}`;
                t1El.innerHTML = `<i class="fa-solid fa-arrow-trend-${isPos ? 'down' : 'up'}"></i> ${trend1} vs anterior`;
            } else {
                t1El.innerHTML = '';
            }

            document.getElementById('kpi-title-2').innerText = `Volumen Total (${kpiYear})`;
            document.getElementById('kpi-val-2').innerText = dataG5[targetIndex][4] + " Ton";
            
            document.getElementById('kpi-title-3').innerText = `Precio FOB Promedio (${kpiYear})`;
            document.getElementById('kpi-val-3').innerText = dataG5[targetIndex][5] + " / Kg";

            // Actualizar datos de los gráficos (mostramos la tendencia HASTA el año seleccionado)
            // Para "all" o "2024", lengthToUse = 6 (todos los datos). Para "2023", lengthToUse = 5.
            const lengthToUse = targetIndex - 1; 
            
            // Chart 1
            window.dashboardCharts.chart1.data.labels = labelsEvolucion.slice(0, lengthToUse);
            window.dashboardCharts.chart1.data.datasets[0].data = expMundo.slice(0, lengthToUse);
            window.dashboardCharts.chart1.data.datasets[1].data = expUSA.slice(0, lengthToUse);
            window.dashboardCharts.chart1.update();
            
            // Chart 2
            window.dashboardCharts.chart2.data.labels = labelsImpTotales.slice(0, lengthToUse);
            window.dashboardCharts.chart2.data.datasets[0].data = valImpTotales.slice(0, lengthToUse);
            window.dashboardCharts.chart2.update();

            // Chart 5
            window.dashboardCharts.chart5.data.labels = labelsPrecios.slice(0, lengthToUse);
            window.dashboardCharts.chart5.data.datasets[0].data = pPeru.slice(0, lengthToUse);
            window.dashboardCharts.chart5.data.datasets[1].data = pChina.slice(0, lengthToUse);
            window.dashboardCharts.chart5.data.datasets[2].data = pBrasil.slice(0, lengthToUse);
            window.dashboardCharts.chart5.data.datasets[3].data = pUSA.slice(0, lengthToUse);
            window.dashboardCharts.chart5.data.datasets[4].data = pIndia.slice(0, lengthToUse);
            window.dashboardCharts.chart5.update();
        }
    }

});
