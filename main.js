// Sistema de melodías y estadísticas
const melodies = [
    {
        id: 1,
        name: "Guren no Yumiya",
        anime: "Attack on Titan",
        type: "Opening",
        cover: "🎭",
        stats: {
            popularidad: { value: 95, min: 0, max: 100, icon: "🔥", desc: "Nivel de popularidad entre fans" },
            energia: { value: 92, min: 0, max: 100, icon: "⚡", desc: "Intensidad y fuerza musical" },
            emocion: { value: 88, min: 0, max: 100, icon: "💖", desc: "Capacidad de generar emociones" },
            originalidad: { value: 85, min: 0, max: 100, icon: "🎨", desc: "Innovación y estilo único" },
            letras: { value: 90, min: 0, max: 100, icon: "📝", desc: "Calidad y significado de las letras" },
            impacto: { value: 94, min: 0, max: 100, icon: "💥", desc: "Influencia en la cultura anime" }
        }
    },
    {
        id: 2,
        name: "Unravel",
        anime: "Tokyo Ghoul",
        type: "Opening",
        cover: "👁️",
        stats: {
            popularidad: { value: 93, min: 0, max: 100, icon: "🔥", desc: "Nivel de popularidad entre fans" },
            energia: { value: 87, min: 0, max: 100, icon: "⚡", desc: "Intensidad y fuerza musical" },
            emocion: { value: 96, min: 0, max: 100, icon: "💖", desc: "Capacidad de generar emociones" },
            originalidad: { value: 91, min: 0, max: 100, icon: "🎨", desc: "Innovación y estilo único" },
            letras: { value: 94, min: 0, max: 100, icon: "📝", desc: "Calidad y significado de las letras" },
            impacto: { value: 89, min: 0, max: 100, icon: "💥", desc: "Influencia en la cultura anime" }
        }
    },
    {
        id: 3,
        name: "Silhouette",
        anime: "Naruto Shippuden",
        type: "Opening",
        cover: "🍥",
        stats: {
            popularidad: { value: 89, min: 0, max: 100, icon: "🔥", desc: "Nivel de popularidad entre fans" },
            energia: { value: 94, min: 0, max: 100, icon: "⚡", desc: "Intensidad y fuerza musical" },
            emocion: { value: 86, min: 0, max: 100, icon: "💖", desc: "Capacidad de generar emociones" },
            originalidad: { value: 82, min: 0, max: 100, icon: "🎨", desc: "Innovación y estilo único" },
            letras: { value: 88, min: 0, max: 100, icon: "📝", desc: "Calidad y significado de las letras" },
            impacto: { value: 91, min: 0, max: 100, icon: "💥", desc: "Influencia en la cultura anime" }
        }
    },
    {
        id: 4,
        name: "Gurenge",
        anime: "Demon Slayer",
        type: "Opening",
        cover: "⚔️",
        stats: {
            popularidad: { value: 97, min: 0, max: 100, icon: "🔥", desc: "Nivel de popularidad entre fans" },
            energia: { value: 90, min: 0, max: 100, icon: "⚡", desc: "Intensidad y fuerza musical" },
            emocion: { value: 92, min: 0, max: 100, icon: "💖", desc: "Capacidad de generar emociones" },
            originalidad: { value: 88, min: 0, max: 100, icon: "🎨", desc: "Innovación y estilo único" },
            letras: { value: 91, min: 0, max: 100, icon: "📝", desc: "Calidad y significado de las letras" },
            impacto: { value: 95, min: 0, max: 100, icon: "💥", desc: "Influencia en la cultura anime" }
        }
    }
];

// Sistema de logros
const achievements = [
    { id: 1, name: "Primeros Pasos", desc: "Modifica tu primera estadística", icon: "👣", unlocked: false, progress: 0, target: 1 },
    { id: 2, name: "Experimento Musical", desc: "Modifica 10 estadísticas", icon: "🔬", unlocked: false, progress: 0, target: 10 },
    { id: 3, name: "Maestro del Balance", desc: "Alcanza el nivel 5", icon: "⚖️", unlocked: false, progress: 0, target: 5 },
    { id: 4, name: "Perfeccionista", desc: "Lleva una estadística a 100", icon: "🎯", unlocked: false, progress: 0, target: 1 },
    { id: 5, name: "Explorador Musical", desc: "Revisa todas las melodías", icon: "🧭", unlocked: false, progress: 0, target: 4 },
    { id: 6, name: "Coleccionista", desc: "Guarda cambios 5 veces", icon: "💾", unlocked: false, progress: 0, target: 5 }
];

// Estado global
let currentMelodyIndex = 0;
let totalModifications = 0;
let totalChanges = 0;
let currentLevel = 1;
let currentXP = 0;
const xpPerLevel = 100;

// Elementos del DOM
const statsGrid = document.getElementById('statsGrid');
const currentMelodyName = document.getElementById('currentMelodyName');
const currentMelodyAnime = document.getElementById('currentMelodyAnime');
const currentType = document.getElementById('currentType');
const currentLevelEl = document.getElementById('currentLevel');
const levelProgress = document.getElementById('levelProgress');
const nextLevel = document.getElementById('nextLevel');
const totalScore = document.getElementById('totalScore');
const averageScore = document.getElementById('averageScore');
const rating = document.getElementById('rating');
const totalStats = document.getElementById('totalStats');
const totalChangesEl = document.getElementById('totalChanges');
const totalModificationsEl = document.getElementById('totalModifications');
const achievementsGrid = document.getElementById('achievementsGrid');
const comparisonChart = document.getElementById('comparisonChart');
const prevMelodyBtn = document.getElementById('prevMelody');
const nextMelodyBtn = document.getElementById('nextMelody');
const resetBtn = document.getElementById('resetBtn');
const saveBtn = document.getElementById('saveBtn');
const saveModal = document.getElementById('saveModal');
const closeModal = document.getElementById('closeModal');
const melodyIndicators = document.querySelectorAll('.indicator');
const currentMelodyDisplay = document.getElementById('currentMelodyDisplay');

// Función para renderizar estadísticas
function renderStats() {
    const currentMelody = melodies[currentMelodyIndex];
    statsGrid.innerHTML = '';
    
    Object.entries(currentMelody.stats).forEach(([key, stat]) => {
        const percentage = ((stat.value - stat.min) / (stat.max - stat.min)) * 100;
        
        const statElement = document.createElement('div');
        statElement.className = 'stat-item';
        statElement.innerHTML = `
            <div class="stat-header">
                <div class="stat-icon">${stat.icon}</div>
                <div class="stat-info">
                    <div class="stat-name">${key.charAt(0).toUpperCase() + key.slice(1)}</div>
                    <div class="stat-description">${stat.desc}</div>
                </div>
            </div>
            <div class="stat-controls">
                <span class="stat-value">${stat.value}</span>
                <div class="control-buttons">
                    <button class="control-btn decrease-btn" data-stat="${key}">-</button>
                    <button class="control-btn increase-btn" data-stat="${key}">+</button>
                </div>
            </div>
            <div class="stat-range">
                <div class="range-fill" style="width: ${percentage}%"></div>
            </div>
        `;
        
        statsGrid.appendChild(statElement);
    });
    
    // Agregar event listeners a los botones
    attachStatEventListeners();
    updateSummaryStats();
    updateHeaderStats();
    updateLevelProgress();
    updateAchievements();
    updateComparisonChart();
}

// Función para adjuntar event listeners a los botones de estadísticas
function attachStatEventListeners() {
    const decreaseBtns = document.querySelectorAll('.decrease-btn');
    const increaseBtns = document.querySelectorAll('.increase-btn');
    
    decreaseBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const statName = btn.dataset.stat;
            modifyStat(statName, -1);
        });
    });
    
    increaseBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const statName = btn.dataset.stat;
            modifyStat(statName, 1);
        });
    });
}

// Función para modificar estadísticas
function modifyStat(statName, change) {
    const currentMelody = melodies[currentMelodyIndex];
    const stat = currentMelody.stats[statName];
    
    const newValue = stat.value + change;
    
    // Validar límites
    if (newValue >= stat.min && newValue <= stat.max) {
        stat.value = newValue;
        totalModifications++;
        totalChanges++;
        
        // Ganar XP por modificación
        gainXP(5);
        
        // Actualizar interfaz
        renderStats();
        updateAchievementProgress('modifications', 1);
        
        // Efecto visual
        showModificationEffect(statName, change);
    }
}

// Función para mostrar efecto de modificación
function showModificationEffect(statName, change) {
    const statElements = document.querySelectorAll('.stat-item');
    statElements.forEach(element => {
        const statValue = element.querySelector('.stat-value');
        if (statValue.textContent === melodies[currentMelodyIndex].stats[statName].value.toString()) {
            element.style.animation = 'pulse 0.3s ease';
            setTimeout(() => {
                element.style.animation = '';
            }, 300);
            
            // Efecto de número
            statValue.style.color = change > 0 ? '#06d6a0' : '#ff6b6b';
            setTimeout(() => {
                statValue.style.color = '';
            }, 500);
        }
    });
}

// Función para ganar experiencia
function gainXP(amount) {
    currentXP += amount;
    
    // Subir de nivel
    if (currentXP >= xpPerLevel) {
        currentLevel++;
        currentXP = currentXP - xpPerLevel;
        showLevelUpAnimation();
        updateAchievementProgress('level', 1);
    }
    
    updateLevelProgress();
}

// Función para mostrar animación de subida de nivel
function showLevelUpAnimation() {
    currentLevelEl.style.animation = 'bounce 0.6s ease';
    setTimeout(() => {
        currentLevelEl.style.animation = '';
    }, 600);
    
    // Mostrar notificación
    showNotification(`🎉 ¡Subiste al nivel ${currentLevel}!`);
}

// Función para actualizar progreso de nivel
function updateLevelProgress() {
    const progressPercentage = (currentXP / xpPerLevel) * 100;
    levelProgress.style.width = `${progressPercentage}%`;
    currentLevelEl.textContent = currentLevel;
    nextLevel.textContent = `Nivel ${currentLevel + 1}`;
}

// Función para actualizar estadísticas resumen
function updateSummaryStats() {
    const currentMelody = melodies[currentMelodyIndex];
    const stats = Object.values(currentMelody.stats);
    
    const total = stats.reduce((sum, stat) => sum + stat.value, 0);
    const average = Math.round(total / stats.length);
    
    totalScore.textContent = total;
    averageScore.textContent = average;
    
    // Calificar según el promedio
    let ratingText = '';
    let ratingColor = '';
    
    if (average >= 90) {
        ratingText = 'Legendaria';
        ratingColor = '#ffd93d';
    } else if (average >= 80) {
        ratingText = 'Excelente';
        ratingColor = '#06d6a0';
    } else if (average >= 70) {
        ratingText = 'Buena';
        ratingColor = '#4ecdc4';
    } else if (average >= 60) {
        ratingText = 'Regular';
        ratingColor = '#ff9e64';
    } else {
        ratingText = 'Básica';
        ratingColor = '#ff6b6b';
    }
    
    rating.textContent = ratingText;
    rating.style.color = ratingColor;
}

// Función para actualizar estadísticas del header
function updateHeaderStats() {
    const currentMelody = melodies[currentMelodyIndex];
    const statCount = Object.keys(currentMelody.stats).length;
    
    totalStats.textContent = statCount;
    totalChangesEl.textContent = totalChanges;
    totalModificationsEl.textContent = totalModifications;
}

// Función para actualizar logros
function updateAchievements() {
    achievementsGrid.innerHTML = '';
    
    achievements.forEach(achievement => {
        const progressPercentage = (achievement.progress / achievement.target) * 100;
        const isUnlocked = achievement.progress >= achievement.target;
        
        if (isUnlocked && !achievement.unlocked) {
            achievement.unlocked = true;
            showAchievementUnlocked(achievement);
        }
        
        const achievementEl = document.createElement('div');
        achievementEl.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
        achievementEl.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-name">${achievement.name}</div>
            <div class="achievement-desc">${achievement.desc}</div>
            <div class="achievement-progress">
                <div class="progress-achievement" style="width: ${progressPercentage}%"></div>
            </div>
        `;
        
        achievementsGrid.appendChild(achievementEl);
    });
}

// Función para mostrar logro desbloqueado
function showAchievementUnlocked(achievement) {
    showNotification(`🏆 ¡Logro desbloqueado: ${achievement.name}!`);
}

// Función para actualizar progreso de logros
function updateAchievementProgress(type, amount) {
    achievements.forEach(achievement => {
        switch (type) {
            case 'modifications':
                if (achievement.id === 1 || achievement.id === 2) {
                    achievement.progress += amount;
                }
                break;
            case 'level':
                if (achievement.id === 3) {
                    achievement.progress = Math.max(achievement.progress, currentLevel);
                }
                break;
            case 'maxStat':
                if (achievement.id === 4) {
                    achievement.progress = Math.max(achievement.progress, amount);
                }
                break;
            case 'melodyChange':
                if (achievement.id === 5) {
                    achievement.progress = Math.max(achievement.progress, currentMelodyIndex + 1);
                }
                break;
            case 'save':
                if (achievement.id === 6) {
                    achievement.progress += amount;
                }
                break;
        }
    });
    
    updateAchievements();
}

// Función para actualizar gráfico de comparación
function updateComparisonChart() {
    comparisonChart.innerHTML = '';
    
    const currentMelody = melodies[currentMelodyIndex];
    const stats = Object.entries(currentMelody.stats);
    
    stats.forEach(([name, stat]) => {
        const barHeight = (stat.value / stat.max) * 100;
        const barEl = document.createElement('div');
        barEl.className = 'chart-bar';
        barEl.style.height = `${barHeight}%`;
        barEl.style.background = getStatColor(name);
        barEl.innerHTML = `<div class="chart-label">${name.charAt(0).toUpperCase()}</div>`;
        
        comparisonChart.appendChild(barEl);
    });
}

// Función para obtener color de estadística
function getStatColor(statName) {
    const colors = {
        popularidad: 'var(--gradient-primary)',
        energia: 'var(--gradient-secondary)',
        emocion: 'var(--gradient-accent)',
        originalidad: 'var(--gradient-purple)',
        letras: 'var(--gradient-blue)',
        impacto: 'var(--gradient-orange)'
    };
    
    return colors[statName] || 'var(--gradient-primary)';
}

// Función para cambiar de melodía
function changeMelody(direction) {
    if (direction === 'next') {
        currentMelodyIndex = (currentMelodyIndex + 1) % melodies.length;
    } else {
        currentMelodyIndex = (currentMelodyIndex - 1 + melodies.length) % melodies.length;
    }
    
    updateMelodyDisplay();
    renderStats();
    updateAchievementProgress('melodyChange', 0);
}

// Función para actualizar display de melodía
function updateMelodyDisplay() {
    const currentMelody = melodies[currentMelodyIndex];
    
    currentMelodyName.textContent = currentMelody.name;
    currentMelodyAnime.textContent = `${currentMelody.anime} • ${currentMelody.type}`;
    currentType.textContent = currentMelody.type;
    
    // Actualizar cover
    const coverEl = currentMelodyDisplay.querySelector('.melody-cover');
    coverEl.textContent = currentMelody.cover;
    coverEl.style.background = getRandomGradient();
    
    // Actualizar indicadores
    melodyIndicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentMelodyIndex);
    });
}

// Función para obtener gradiente aleatorio
function getRandomGradient() {
    const gradients = [
        'var(--gradient-primary)',
        'var(--gradient-secondary)',
        'var(--gradient-accent)',
        'var(--gradient-purple)',
        'var(--gradient-blue)',
        'var(--gradient-orange)'
    ];
    
    return gradients[Math.floor(Math.random() * gradients.length)];
}

// Función para reiniciar estadísticas
function resetStats() {
    if (confirm('¿Estás seguro de que quieres reiniciar todas las estadísticas de esta melodía?')) {
        const currentMelody = melodies[currentMelodyIndex];
        
        Object.values(currentMelody.stats).forEach(stat => {
            // Restaurar valores originales (promedio entre min y max)
            stat.value = Math.round((stat.min + stat.max) / 2);
        });
        
        renderStats();
        showNotification('🔄 Estadísticas reiniciadas');
    }
}

// Función para guardar cambios
function saveChanges() {
    // Simular guardado
    setTimeout(() => {
        saveModal.style.display = 'flex';
        updateAchievementProgress('save', 1);
        showNotification('💾 Cambios guardados correctamente');
    }, 500);
}

// Función para mostrar notificación
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--gradient-primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: var(--shadow-hover);
        z-index: 1000;
        font-weight: 600;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Función para inicializar la aplicación
function init() {
    // Configurar event listeners
    prevMelodyBtn.addEventListener('click', () => changeMelody('prev'));
    nextMelodyBtn.addEventListener('click', () => changeMelody('next'));
    resetBtn.addEventListener('click', resetStats);
    saveBtn.addEventListener('click', saveChanges);
    closeModal.addEventListener('click', () => saveModal.style.display = 'none');
    
    // Configurar indicadores de melodía
    melodyIndicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            currentMelodyIndex = parseInt(indicator.dataset.index);
            updateMelodyDisplay();
            renderStats();
        });
    });
    
    // Cerrar modal al hacer clic fuera
    saveModal.addEventListener('click', (e) => {
        if (e.target === saveModal) {
            saveModal.style.display = 'none';
        }
    });
    
    // Inicializar interfaz
    updateMelodyDisplay();
    renderStats();
    
    // Mostrar mensaje de bienvenida
    setTimeout(() => {
        showNotification('🎵 ¡Bienvenido al Sistema de Estadísticas de Melodías Anime!');
    }, 1000);
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);