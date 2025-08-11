/*
 * script.js
 *
 * Controla a lógica para o plano de treino interativo. Define os treinos
 * semanais, manipula o DOM para exibir o vídeo e as informações do exercício,
 * e permite navegação entre os exercícios. Os IDs de vídeo são fornecidos
 * como placeholders e podem ser atualizados pelo usuário conforme desejado.
 */

// Definição dos treinos e exercícios. Cada treino contém uma lista de
// exercícios com informações sobre nome, séries/repetições, foco e
// identificador de vídeo do YouTube. Para alterar um vídeo, substitua
// "SBAdm-3s6C0" pelo ID desejado.
const workouts = {
  treinoA: {
    title: 'Treino A – Peito, Pernas e Costas',
    exercises: [
      {
        name: 'Supino reto com barra',
        series: '4×8–10 repetições',
        focus: 'Peitoral, tríceps e ombros',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Agachamento livre ou no smith',
        series: '4×10–12 repetições',
        focus: 'Quadríceps e glúteos',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Remada curvada com barra',
        series: '4×8–10 repetições',
        focus: 'Costas e bíceps',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Crucifixo inclinado com halteres',
        series: '3×12 repetições',
        focus: 'Peitoral superior',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Rosca direta com barra',
        series: '3×10–12 repetições',
        focus: 'Bíceps',
        videoId: 'SBAdm-3s6C0',
      },
    ],
  },
  treinoB: {
    title: 'Treino B – Ombros, Posterior e Core',
    exercises: [
      {
        name: 'Desenvolvimento com halteres',
        series: '3×10–12 repetições',
        focus: 'Ombros',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Levantamento terra romeno',
        series: '3×10–12 repetições',
        focus: 'Posterior de coxa, glúteos e lombar',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Tríceps na polia ou banco',
        series: '3×12–15 repetições',
        focus: 'Tríceps',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Elevação lateral (ombros)',
        series: '3×12–15 repetições',
        focus: 'Ombros laterais',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Abdominal infra na barra ou banco',
        series: '3×até a falha técnica',
        focus: 'Abdômen inferior',
        videoId: 'SBAdm-3s6C0',
      },
    ],
  },
  treinoC: {
    title: 'Treino C – Revisão Geral',
    exercises: [
      {
        name: 'Supino reto com barra (repetição)',
        series: '4×8–10 repetições',
        focus: 'Peitoral, tríceps e ombros',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Agachamento livre (repetição)',
        series: '4×10–12 repetições',
        focus: 'Quadríceps e glúteos',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Remada curvada (repetição)',
        series: '4×8–10 repetições',
        focus: 'Costas e bíceps',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'Elevação lateral',
        series: '3×12–15 repetições',
        focus: 'Ombros laterais',
        videoId: 'SBAdm-3s6C0',
      },
      {
        name: 'HIIT (finalizador cardio)',
        series: '8× 30 seg corrida rápida + 1 min caminhada',
        focus: 'Resistência cardiovascular',
        videoId: 'SBAdm-3s6C0',
      },
    ],
  },
};

// Mapeamento dos dias da semana para os treinos. Pode ser ajustado conforme a
// rotina de cada pessoa. Aqui, os treinos ocorrem na segunda, quarta e sexta.
const schedule = {
  'Segunda-feira': 'treinoA',
  'Quarta-feira': 'treinoB',
  'Sexta-feira': 'treinoC',
};

// Variáveis de estado da aplicação
let currentWorkoutKey = null;
let currentExerciseIndex = 0;

// Elementos de interface
const overviewSection = document.getElementById('overview');
const weekGrid = document.querySelector('.week-grid');
const workoutSection = document.getElementById('workout');
const workoutTitleEl = document.getElementById('workout-title');
const videoEl = document.getElementById('workout-video');
const nameEl = document.getElementById('exercise-name');
const seriesEl = document.getElementById('exercise-series');
const focusEl = document.getElementById('exercise-focus');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const finishBtn = document.getElementById('finish-btn');
const exerciseListEl = document.getElementById('exercise-list');

// Cria os cards da semana com base no schedule
function buildWeekGrid() {
  Object.keys(schedule).forEach((day) => {
    const workoutKey = schedule[day];
    const workout = workouts[workoutKey];
    const card = document.createElement('div');
    card.className = 'day-card';
    card.innerHTML = `
      <h3>${day}</h3>
      <p>${workout.title}</p>
      <button class="start-btn" data-day="${day}">Iniciar Treino</button>
    `;
    weekGrid.appendChild(card);
  });
}

// Inicializa a página de overview
function init() {
  buildWeekGrid();
  // Adiciona listeners aos botões de start
  weekGrid.addEventListener('click', (e) => {
    if (e.target.matches('.start-btn')) {
      const day = e.target.getAttribute('data-day');
      startWorkout(day);
    }
  });
  // Listeners para navegação
  prevBtn.addEventListener('click', () => changeExercise(-1));
  nextBtn.addEventListener('click', () => changeExercise(1));
  finishBtn.addEventListener('click', finishWorkout);
}

// Inicia um treino para o dia selecionado
function startWorkout(day) {
  currentWorkoutKey = schedule[day];
  currentExerciseIndex = 0;
  const workout = workouts[currentWorkoutKey];
  workoutTitleEl.textContent = `${day} — ${workout.title}`;
  overviewSection.classList.add('hidden');
  workoutSection.classList.remove('hidden');
  buildExerciseList();
  showExercise();
}

// Constrói a lista de chips de exercícios para navegação rápida
function buildExerciseList() {
  exerciseListEl.innerHTML = '';
  const exercises = workouts[currentWorkoutKey].exercises;
  exercises.forEach((ex, index) => {
    const chip = document.createElement('div');
    chip.className = 'exercise-chip';
    chip.textContent = ex.name;
    chip.addEventListener('click', () => {
      currentExerciseIndex = index;
      showExercise();
    });
    exerciseListEl.appendChild(chip);
  });
}

// Exibe o exercício atual no player e nas informações
function showExercise() {
  const workout = workouts[currentWorkoutKey];
  const exercise = workout.exercises[currentExerciseIndex];
  // Atualiza vídeo
  videoEl.src = `https://www.youtube.com/embed/${exercise.videoId}`;
  // Atualiza textos
  nameEl.textContent = exercise.name;
  seriesEl.textContent = exercise.series;
  focusEl.textContent = exercise.focus;
  // Atualiza botões
  prevBtn.disabled = currentExerciseIndex === 0;
  nextBtn.disabled = currentExerciseIndex === workout.exercises.length - 1;
  // Atualiza lista de chips
  const chips = exerciseListEl.querySelectorAll('.exercise-chip');
  chips.forEach((chip, idx) => {
    chip.classList.toggle('active', idx === currentExerciseIndex);
  });
}

// Alterar exercício pelo índice (passo = -1 para anterior, +1 para próximo)
function changeExercise(step) {
  const workout = workouts[currentWorkoutKey];
  const newIndex = currentExerciseIndex + step;
  if (newIndex >= 0 && newIndex < workout.exercises.length) {
    currentExerciseIndex = newIndex;
    showExercise();
  }
}

// Finaliza o treino, retorna à página inicial
function finishWorkout() {
  workoutSection.classList.add('hidden');
  overviewSection.classList.remove('hidden');
  // Limpar o player para parar o vídeo
  videoEl.src = '';
  // Resetar estado
  currentWorkoutKey = null;
  currentExerciseIndex = 0;
}

// Executa a inicialização após carregar o DOM
document.addEventListener('DOMContentLoaded', init);