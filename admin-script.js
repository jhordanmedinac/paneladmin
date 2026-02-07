document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSidebar();
    initCharts();
    initFilters();
    initModals();
    initTables();
    hideLoadingScreen();
});

// Función para ocultar la pantalla de carga
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Esperar 2 segundos para mostrar la animación
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        
        // Remover del DOM después de la transición
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.querySelector('.page-title');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            this.classList.add('active');
            const sectionId = this.getAttribute('data-section');
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
                const sectionTitle = this.querySelector('span').textContent;
                pageTitle.textContent = sectionTitle;
            }
            if (window.innerWidth <= 1024) {
                document.querySelector('.admin-sidebar').classList.remove('active');
            }
        });
    });
}

function initSidebar() {
    const sidebar = document.querySelector('.admin-sidebar');
    const menuMobile = document.getElementById('menuMobile');
    const sidebarToggle = document.getElementById('sidebarToggle');

    if (menuMobile) {
        menuMobile.addEventListener('click', () => sidebar.classList.toggle('active'));
    }

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
    }

    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(e.target) && !menuMobile.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

function initCharts() {
    // Gráfico de Distribución por Rol (actualizado)
    const rolesChartCtx = document.getElementById('rolesChart');
    if (rolesChartCtx) {
        new Chart(rolesChartCtx, {
            type: 'bar',
            data: {
                labels: ['Aspirantes', 'Alumnos BIRED', 'Alumnos EMGRA', 'Rescatistas'],
                datasets: [{
                    label: 'Cantidad',
                    data: [156, 234, 189, 289],
                    backgroundColor: ['#FDB750', '#5670BC', '#2E3A7C', '#000033'],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart',
                    delay: (context) => {
                        let delay = 0;
                        if (context.type === 'data' && context.mode === 'default') {
                            delay = context.dataIndex * 300;
                        }
                        return delay;
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                if (label === 'Aspirantes') {
                                    return 'Aspirantes: ' + context.parsed.y + ' (En espera de entrevista)';
                                } else if (label === 'Alumnos BIRED') {
                                    return 'Alumnos BIRED: ' + context.parsed.y + ' (~3 años)';
                                } else if (label === 'Alumnos EMGRA') {
                                    return 'Alumnos EMGRA: ' + context.parsed.y + ' (Estado Mayor General)';
                                } else {
                                    return 'Rescatistas: ' + context.parsed.y + ' (Certificados)';
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        grid: { color: '#f0f0f0' },
                        ticks: { color: '#666' }
                    },
                    x: { 
                        grid: { display: false },
                        ticks: { color: '#666', font: { size: 11 } }
                    }
                }
            }
        });
    }

    // Gráfico de Profesiones
    const professionChartCtx = document.getElementById('professionChart');
    if (professionChartCtx) {
        new Chart(professionChartCtx, {
            type: 'bar',
            data: {
                labels: ['Médico/Enfermero', 'Ingeniero Industrial', 'Administrador de Empresas', 
                         'Ingeniero Civil', 'Bombero/Paramédico', 'Técnico en Emergencias',
                         'Ingeniero Sistemas', 'Contador', 'Abogado',
                         'Arquitecto', 'Psicólogo', 'Técnico Mecánico',
                         'Comunicador', 'Educador', 'Sin Profesión'],
                datasets: [{
                    label: 'Cantidad',
                    data: [187, 145, 132, 98, 156, 124, 89, 67, 54, 43, 38, 45, 32, 28, 109],
                    backgroundColor: '#000033',
                    borderRadius: 4
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart',
                    delay: (context) => {
                        let delay = 0;
                        if (context.type === 'data' && context.mode === 'default') {
                            delay = context.dataIndex * 100;
                        }
                        return delay;
                    }
                },
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: { 
                        grid: { display: false },
                        ticks: { color: '#666' }
                    },
                    y: { 
                        grid: { display: false },
                        ticks: { color: '#666', font: { size: 11 } }
                    }
                }
            }
        });
    }

    // Gráfico de Rango de Edades
    const ageChartCtx = document.getElementById('ageChart');
    if (ageChartCtx) {
        new Chart(ageChartCtx, {
            type: 'bar',
            data: {
                labels: ['18-20 años', '21-25 años', '26-30 años', '31-35 años', 
                         '36-40 años', '41-45 años', '46-50 años', '51-55 años', 
                         '56-60 años', 'Más de 60'],
                datasets: [{
                    label: 'Cantidad',
                    data: [87, 245, 298, 189, 156, 103, 78, 54, 32, 15],
                    backgroundColor: ['#5670BC', '#5670BC', '#000033', '#000033', '#2E3A7C', '#2E3A7C', '#42559C', '#42559C', '#667eea', '#667eea'],
                    borderRadius: 4
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1800,
                    easing: 'easeOutQuart',
                    delay: (context) => {
                        let delay = 0;
                        if (context.type === 'data' && context.mode === 'default') {
                            delay = context.dataIndex * 120;
                        }
                        return delay;
                    }
                },
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: { 
                        grid: { display: false },
                        ticks: { color: '#666' }
                    },
                    y: { 
                        grid: { display: false },
                        ticks: { color: '#666', font: { size: 11 } }
                    }
                }
            }
        });
    }

    // Gráfico Mensual (sin cambios)
    const monthlyChartCtx = document.getElementById('monthlyChart');
    if (monthlyChartCtx) {
        new Chart(monthlyChartCtx, {
            type: 'line',
            data: {
                labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                         'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
                datasets: [{
                    label: 'Postulantes',
                    data: [85, 92, 78, 105, 118, 125, 132, 128, 115, 108, 95, 89],
                    borderColor: '#000033',
                    backgroundColor: 'rgba(0, 9, 60, 0.05)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#000033',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2500,
                    easing: 'easeInOutQuart',
                    delay: (context) => {
                        let delay = 0;
                        if (context.type === 'data' && context.mode === 'default') {
                            delay = context.dataIndex * 150;
                        }
                        return delay;
                    }
                },
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        grid: { color: '#f0f0f0' },
                        ticks: { color: '#666' }
                    },
                    x: { 
                        grid: { display: false },
                        ticks: { color: '#666' }
                    }
                }
            }
        });
    }

    // Gráfico de Estado General (3 estados)
    const statusChartCtx = document.getElementById('statusChart');
    if (statusChartCtx) {
        new Chart(statusChartCtx, {
            type: 'doughnut',
            data: {
                labels: ['Activo', 'Suspendido', 'Baja'],
                datasets: [{
                    data: [890, 243, 124],
                    backgroundColor: ['#000033', '#FDB750', '#E74C3C'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 2000,
                    easing: 'easeInOutQuart'
                },
                plugins: {
                    legend: { 
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true,
                            font: { size: 12 }
                        }
                    }
                },
                cutout: '65%'
            }
        });
    }

    // Gráfico por Departamento
    const departmentChartCtx = document.getElementById('departmentChart');
    if (departmentChartCtx) {
        new Chart(departmentChartCtx, {
            type: 'bar',
            data: {
                labels: ['Lima', 'Cusco', 'La Libertad', 'Arequipa', 'Piura', 'Junín', 'Lambayeque', 'Puno', 'Ica', 'Otros'],
                datasets: [{
                    label: 'Postulantes',
                    data: [485, 145, 132, 118, 89, 76, 65, 54, 43, 50],
                    backgroundColor: ['#000033', '#1A1F5C', '#2E3A7C', '#42559C', '#5670BC', '#667eea', '#764ba2', '#8b5fa2', '#a06fa2', '#b57fa2'],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart',
                    delay: (context) => {
                        let delay = 0;
                        if (context.type === 'data' && context.mode === 'default') {
                            delay = context.dataIndex * 200;
                        }
                        return delay;
                    }
                },
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        grid: { color: '#f0f0f0' },
                        ticks: { color: '#666' }
                    },
                    x: { 
                        grid: { display: false },
                        ticks: { color: '#666', font: { size: 11 } }
                    }
                }
            }
        });
    }
}

function initFilters() {
    const filterInputs = document.querySelectorAll('.filter-search input, .filter-select');
    filterInputs.forEach(input => {
        input.addEventListener('input', filterTable);
    });
}

function filterTable() {
    console.log('Filtering table...');
    // Aquí se implementaría la lógica de filtrado real
}

function initTables() {
    const actionButtons = document.querySelectorAll('.btn-view, .btn-edit, .btn-delete, .btn-promote, .btn-calendar, .btn-certificate');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            let action = 'Acción';
            if (this.classList.contains('btn-view')) action = 'Ver';
            else if (this.classList.contains('btn-edit')) action = 'Editar';
            else if (this.classList.contains('btn-delete')) action = 'Eliminar';
            else if (this.classList.contains('btn-promote')) action = 'Promover';
            else if (this.classList.contains('btn-calendar')) action = 'Agendar';
            else if (this.classList.contains('btn-certificate')) action = 'Certificaciones';
            
            console.log(action + ' usuario');
            // Aquí se implementaría la lógica real de cada acción
        });
    });
}

function initModals() {
    const modalCloseButtons = document.querySelectorAll('.modal-close');
    modalCloseButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.closest('.modal-overlay').id;
            closeModal(modalId);
        });
    });

    const modalOverlays = document.querySelectorAll('.modal-overlay');
    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });

    const modalForms = document.querySelectorAll('.modal-form');
    modalForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const modalId = this.closest('.modal-overlay').id;
            handleFormSubmit(modalId);
        });
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function openModal(modalId) {
    showModal(modalId);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function showAddEventModal() {
    showModal('addEventModal');
}

function handleFormSubmit(modalId) {
    console.log('Form submitted from modal:', modalId);
    closeModal(modalId);
    alert('Datos guardados correctamente');
}

let originalPhoto = 'perfil/admin.jpeg';

function previewPhoto(event) {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 2 * 1024 * 1024) {
            alert('El archivo es muy grande. Por favor selecciona una imagen menor a 2MB.');
            event.target.value = '';
            return;
        }
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!validTypes.includes(file.type)) {
            alert('Por favor selecciona una imagen válida (JPG, JPEG o PNG).');
            event.target.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('profilePreview');
            const sidebarImg = document.querySelector('.profile-avatar img');
            const topbarImg = document.querySelector('.admin-avatar img');
            if (preview) preview.src = e.target.result;
            if (sidebarImg) sidebarImg.src = e.target.result;
            if (topbarImg) topbarImg.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function restoreOriginalPhoto() {
    const preview = document.getElementById('profilePreview');
    const sidebarImg = document.querySelector('.profile-avatar img');
    const topbarImg = document.querySelector('.admin-avatar img');
    const photoInput = document.getElementById('photoUpload');
    if (preview) preview.src = originalPhoto;
    if (sidebarImg) sidebarImg.src = originalPhoto;
    if (topbarImg) topbarImg.src = originalPhoto;
    if (photoInput) photoInput.value = '';
}

function openProfileModal() {
    const currentPhoto = document.querySelector('.profile-avatar img');
    if (currentPhoto) {
        originalPhoto = currentPhoto.src;
    }
    openModal('profileModal');
}

document.addEventListener('DOMContentLoaded', function() {
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const preview = document.getElementById('profilePreview');
            if (preview) {
                originalPhoto = preview.src;
            }
            alert('Perfil actualizado correctamente');
            closeModal('profileModal');
        });
    }
});