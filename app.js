"use strict";

const STORAGE_KEY = "trainingslog-v1";
const HISTORY_FILTERS_KEY = "fittimo-history-filters-v1";
const WORKOUT_CATEGORIES = ["Brust & Schulter", "Rücken & Bauch", "Arme"];

const elements = {
  notice: document.querySelector("#app-notice"),
  tabs: [...document.querySelectorAll("nav.tabs > .tab")],
  views: [...document.querySelectorAll(".view")],
  newWorkout: document.querySelector("#new-workout"),
  workoutLanding: document.querySelector("#workout-landing"),
  workoutSession: document.querySelector("#workout-session"),
  workoutDateLabel: document.querySelector("#workout-date-label"),
  workoutCategoryTitle: document.querySelector("#workout-category-title"),
  workoutCategoryPicker: document.querySelector("#workout-category-picker"),
  workoutMachineStep: document.querySelector("#workout-machine-step"),
  machineChoices: document.querySelector("#machine-choices"),
  emptyMachineChoices: document.querySelector("#empty-machine-choices"),
  finishWorkout: document.querySelector("#finish-workout"),
  workoutExercises: document.querySelector("#workout-exercises"),
  nutritionDay: document.querySelector("#nutrition-day"),
  nutritionDayDate: document.querySelector("#nutrition-day-date"),
  nutritionSick: document.querySelector("#nutrition-sick"),
  historyList: document.querySelector("#history-list"),
  emptyHistory: document.querySelector("#empty-history"),
  machineForm: document.querySelector("#machine-form"),
  machineFormTitle: document.querySelector("#machine-form-title"),
  machinePhoto: document.querySelector("#machine-photo"),
  photoPreviewWrap: document.querySelector("#photo-preview-wrap"),
  machinePhotoPreview: document.querySelector("#machine-photo-preview"),
  removeMachinePhoto: document.querySelector("#remove-machine-photo"),
  machineSubmit: document.querySelector("#machine-submit"),
  cancelMachineEdit: document.querySelector("#cancel-machine-edit"),
  machineList: document.querySelector("#machine-list"),
  emptyMachines: document.querySelector("#empty-machines"),
  historyType: document.querySelector("#history-type"),
  historyCategory: document.querySelector("#history-category"),
  historyLimit: document.querySelector("#history-limit"),
  nutritionGoalsForm: document.querySelector("#nutrition-goals-form"),
  calorieGoal: document.querySelector("#calorie-goal"),
  proteinGoal: document.querySelector("#protein-goal"),
  goalSaveStatus: document.querySelector("#goal-save-status"),
  nutritionSummary: document.querySelector("#nutrition-summary"),
  foodForm: document.querySelector("#food-form"),
  foodFormTitle: document.querySelector("#food-form-title"),
  foodName: document.querySelector("#food-name"),
  foodCalories: document.querySelector("#food-calories"),
  foodProtein: document.querySelector("#food-protein"),
  foodSubmit: document.querySelector("#food-submit"),
  cancelFoodEdit: document.querySelector("#cancel-food-edit"),
  foodList: document.querySelector("#food-list"),
  emptyFood: document.querySelector("#empty-food"),
  historyDialog: document.querySelector("#history-detail-dialog"),
  detailDate: document.querySelector("#detail-date"),
  detailTitle: document.querySelector("#detail-title"),
  detailTabs: document.querySelector("#detail-tabs"),
  detailNutrition: document.querySelector("#detail-nutrition"),
  detailTraining: document.querySelector("#detail-training"),
  closeHistoryDetail: document.querySelector("#close-history-detail"),
};

function showNotice(message) {
  elements.notice.textContent = message;
  elements.notice.classList.add("is-visible");
}

function hideNotice() {
  elements.notice.textContent = "";
  elements.notice.classList.remove("is-visible");
}

function restoreHistoryFilters() {
  try {
    const raw = localStorage.getItem(HISTORY_FILTERS_KEY);
    if (raw === null) {
      return null;
    }

    const filters = JSON.parse(raw);
    const isAllowedValue = (select, value) =>
      [...select.options].some((option) => option.value === value);
    if (!filters || typeof filters !== "object"
      || !isAllowedValue(elements.historyType, filters.type)
      || !isAllowedValue(elements.historyCategory, filters.category)
      || !isAllowedValue(elements.historyLimit, filters.limit)) {
      throw new Error("Die gespeicherten Verlaufsfilter sind ungültig.");
    }

    elements.historyType.value = filters.type;
    elements.historyCategory.value = filters.category;
    elements.historyLimit.value = filters.limit;
    return null;
  } catch (error) {
    return `Verlaufsfilter konnten nicht geladen werden: ${error.message}`;
  }
}

function saveHistoryFilters() {
  try {
    localStorage.setItem(HISTORY_FILTERS_KEY, JSON.stringify({
      type: elements.historyType.value,
      category: elements.historyCategory.value,
      limit: elements.historyLimit.value,
    }));
    renderHistory();
  } catch (error) {
    showNotice(`Verlaufsfilter konnten nicht gespeichert werden: ${error.message}`);
  }
}

function isOptionalNumber(value) {
  return value === null || Number.isFinite(value);
}

function isValidState(value) {
  return value !== null
    && typeof value === "object"
    && Array.isArray(value.machines)
    && Array.isArray(value.workouts)
    && value.machines.every((machine) =>
      typeof machine.id === "string"
      && typeof machine.name === "string"
      && (machine.muscleGroup === undefined || typeof machine.muscleGroup === "string")
      && (machine.photoId === undefined || machine.photoId === null || typeof machine.photoId === "string")
      && Number.isFinite(machine.minReps)
      && Number.isFinite(machine.maxReps)
      && Number.isFinite(machine.increment))
    && value.workouts.every((workout) =>
      typeof workout.id === "string"
      && typeof workout.date === "string"
      && (workout.category === undefined || WORKOUT_CATEGORIES.includes(workout.category))
      && Array.isArray(workout.exercises)
      && workout.exercises.every((exercise) =>
        typeof exercise.machineId === "string"
        && (exercise.machineSnapshot === undefined || (
          typeof exercise.machineSnapshot.name === "string"
          && typeof exercise.machineSnapshot.muscleGroup === "string"
          && (exercise.machineSnapshot.photoId === null || typeof exercise.machineSnapshot.photoId === "string")
          && Number.isFinite(exercise.machineSnapshot.minReps)
          && Number.isFinite(exercise.machineSnapshot.maxReps)
          && Number.isFinite(exercise.machineSnapshot.increment)))
        && Array.isArray(exercise.sets)
        && exercise.sets.every((set) =>
          isOptionalNumber(set.weight)
          && (set.reps === null || Number.isInteger(set.reps)))))
    && (value.activeWorkoutId === null || typeof value.activeWorkoutId === "string")
    && (value.foodEntries === undefined || (
      Array.isArray(value.foodEntries)
      && value.foodEntries.every((entry) =>
        typeof entry.id === "string"
        && typeof entry.date === "string"
        && typeof entry.name === "string"
        && Number.isFinite(entry.calories)
        && Number.isFinite(entry.protein))))
    && (value.nutritionDays === undefined || (
      Array.isArray(value.nutritionDays)
      && value.nutritionDays.every((day) =>
        typeof day.date === "string"
        && typeof day.sick === "boolean"
        && (day.forgotten === undefined || typeof day.forgotten === "boolean")
        && typeof day.goals === "object"
        && isOptionalNumber(day.goals.calories)
        && isOptionalNumber(day.goals.protein))))
    && (value.goals === undefined || (
      typeof value.goals === "object"
      && isOptionalNumber(value.goals.calories)
      && isOptionalNumber(value.goals.protein)))
    && (value.photos === undefined || (
      typeof value.photos === "object"
      && Object.values(value.photos).every((photo) => typeof photo === "string" && photo.startsWith("data:image/"))));
}

function machineSnapshot(machine) {
  return {
    name: machine.name,
    muscleGroup: machine.muscleGroup ?? "",
    minReps: machine.minReps,
    maxReps: machine.maxReps,
    increment: machine.increment,
    photoId: machine.photoId ?? null,
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    return {
      machines: [],
      workouts: [],
      activeWorkoutId: null,
      foodEntries: [],
      nutritionDays: [],
      goals: { calories: null, protein: null },
      photos: {},
    };
  }

  const parsed = JSON.parse(raw);
  if (!isValidState(parsed)) {
    throw new Error("Die gespeicherten Trainingsdaten haben ein unerwartetes Format.");
  }

  parsed.photos ??= {};
  parsed.foodEntries ??= [];
  parsed.nutritionDays ??= [];
  for (const day of parsed.nutritionDays) {
    day.forgotten ??= false;
  }
  parsed.goals ??= { calories: null, protein: null };
  parsed.goals.calories ??= null;
  parsed.goals.protein ??= null;
  for (const machine of parsed.machines) {
    machine.muscleGroup ??= "";
    machine.photoId ??= null;
  }
  for (const workout of parsed.workouts) {
    for (const exercise of workout.exercises) {
      if (!exercise.machineSnapshot) {
        const machine = parsed.machines.find((item) => item.id === exercise.machineId);
        if (machine) {
          exercise.machineSnapshot = machineSnapshot(machine);
        }
      }
    }
  }
  const knownNutritionDates = new Set(parsed.nutritionDays.map((day) => day.date));
  for (const entry of parsed.foodEntries) {
    if (!knownNutritionDates.has(entry.date)) {
      parsed.nutritionDays.push({
        date: entry.date,
        goals: { ...parsed.goals },
        sick: false,
        forgotten: false,
      });
      knownNutritionDates.add(entry.date);
    }
  }
  return parsed;
}

let state;
try {
  state = loadState();
} catch (error) {
  showNotice(`Trainingsdaten konnten nicht geladen werden: ${error.message}`);
  for (const control of document.querySelectorAll("button, input, select")) {
    control.disabled = true;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    hideNotice();
    return true;
  } catch (error) {
    showNotice(`Änderung konnte nicht gespeichert werden: ${error.message}`);
    return false;
  }
}

function activeWorkout() {
  return state.workouts.find((workout) => workout.id === state.activeWorkoutId) ?? null;
}

function makeId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function todayString() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function nextDateString(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + 1);
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function formatDate(dateString) {
  if (!dateString) {
    return "Datum fehlt";
  }
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${dateString}T12:00:00`));
}

function formatWorkoutDate(dateString) {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${dateString}T12:00:00`));
}

function formatNumber(number) {
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }).format(number);
}

function profileForExercise(exercise, preferSnapshot = false) {
  if (preferSnapshot && exercise.machineSnapshot) {
    return exercise.machineSnapshot;
  }
  return state.machines.find((machine) => machine.id === exercise.machineId)
    ?? exercise.machineSnapshot
    ?? null;
}

function latestWorkoutForMachine(machineId, currentWorkout) {
  return state.workouts
    .filter((workout) => workout.id !== currentWorkout.id)
    .filter((workout) => workout.date < currentWorkout.date
      || (workout.date === currentWorkout.date && workout.createdAt < currentWorkout.createdAt))
    .filter((workout) => workout.exercises.some((exercise) => exercise.machineId === machineId))
    .sort((a, b) => b.date.localeCompare(a.date)
      || (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))[0] ?? null;
}

function trainingNumber(workout) {
  if (!WORKOUT_CATEGORIES.includes(workout.category)) {
    return 0;
  }
  const categoryWorkouts = state.workouts
    .filter((entry) => entry.category === workout.category)
    .sort((a, b) => a.date.localeCompare(b.date)
      || (a.createdAt ?? "").localeCompare(b.createdAt ?? ""));
  return categoryWorkouts.findIndex((entry) => entry.id === workout.id) + 1;
}

function suggestionFor(machine, previousExercise, setIndex) {
  const previousSet = previousExercise?.sets[setIndex];
  if (!previousSet || previousSet.weight === null || previousSet.reps === null) {
    return null;
  }

  if (previousSet.reps >= machine.maxReps) {
    const nextWeight = previousSet.weight + machine.increment;
    return {
      weight: nextWeight,
      reps: machine.minReps,
      text: `Vorschlag: ${formatNumber(nextWeight)} kg · ${machine.minReps} Wdh.`,
    };
  }

  const nextReps = Math.min(machine.maxReps, Math.max(machine.minReps, previousSet.reps + 1));
  return {
    weight: previousSet.weight,
    reps: nextReps,
    text: `Vorschlag: ${formatNumber(previousSet.weight)} kg · ${nextReps} Wdh.`,
  };
}

function photoFor(photoId) {
  return photoId ? state.photos[photoId] ?? "" : "";
}

function createMachinePhoto(dataUrl) {
  const photoId = makeId();
  state.photos[photoId] = dataUrl;
  return photoId;
}

function cleanupUnusedPhotos() {
  const usedPhotoIds = new Set();
  for (const machine of state.machines) {
    if (machine.photoId) {
      usedPhotoIds.add(machine.photoId);
    }
  }
  for (const workout of state.workouts) {
    for (const exercise of workout.exercises) {
      if (exercise.machineSnapshot?.photoId) {
        usedPhotoIds.add(exercise.machineSnapshot.photoId);
      }
    }
  }
  for (const photoId of Object.keys(state.photos)) {
    if (!usedPhotoIds.has(photoId)) {
      delete state.photos[photoId];
    }
  }
}

function renderMachineChoices(workout) {
  for (const machine of state.machines) {
    const alreadyAdded = workout.exercises.some((exercise) => exercise.machineId === machine.id);
    const choice = document.createElement("button");
    choice.className = "machine-choice";
    choice.type = "button";
    choice.disabled = alreadyAdded;
    choice.setAttribute("aria-label", alreadyAdded
      ? `${machine.name}, bereits hinzugefügt`
      : `${machine.name} hinzufügen`);
    const photo = photoFor(machine.photoId);
    if (photo) {
      const image = document.createElement("img");
      image.src = photo;
      image.alt = "";
      choice.append(image);
    } else {
      const placeholder = document.createElement("span");
      placeholder.className = "machine-choice-placeholder";
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.textContent = machine.name.slice(0, 1).toUpperCase();
      choice.append(placeholder);
    }
    const name = document.createElement("span");
    name.className = "machine-choice-name";
    name.textContent = machine.name;
    const muscleGroup = document.createElement("span");
    muscleGroup.className = "machine-choice-group";
    muscleGroup.textContent = machine.muscleGroup ?? "";
    const status = document.createElement("span");
    status.className = "machine-choice-status";
    status.textContent = alreadyAdded ? "Hinzugefügt" : "＋";
    choice.append(name, muscleGroup, status);
    choice.addEventListener("click", () => addMachineToWorkout(machine.id));
    elements.machineChoices.append(choice);
  }
}

function renderWorkout() {
  const workout = activeWorkout();
  elements.workoutLanding.classList.toggle("is-hidden", Boolean(workout));
  elements.workoutSession.classList.toggle("is-hidden", !workout);
  elements.machineChoices.replaceChildren();
  elements.workoutExercises.replaceChildren();

  if (!workout) {
    elements.emptyMachineChoices.classList.add("is-hidden");
    return;
  }

  elements.workoutDateLabel.textContent = formatWorkoutDate(workout.date);
  const hasCategory = WORKOUT_CATEGORIES.includes(workout.category);
  elements.workoutCategoryPicker.classList.toggle("is-hidden", hasCategory);
  elements.workoutMachineStep.classList.toggle("is-hidden", !hasCategory);
  elements.workoutCategoryTitle.textContent = hasCategory
    ? `${workout.category} · Training ${trainingNumber(workout)}`
    : "Trainingstag auswählen";

  for (const button of elements.workoutCategoryPicker.querySelectorAll(".category-choice")) {
    button.classList.toggle("is-selected", button.dataset.category === workout.category);
  }

  if (!hasCategory) {
    elements.emptyMachineChoices.classList.add("is-hidden");
    return;
  }

  renderMachineChoices(workout);
  for (const exercise of workout.exercises) {
    const machine = profileForExercise(exercise);
    if (!machine) {
      continue;
    }
    const previousWorkout = latestWorkoutForMachine(exercise.machineId, workout);
    const previousExercise = previousWorkout?.exercises.find((entry) => entry.machineId === exercise.machineId) ?? null;
    const card = document.createElement("article");
    card.className = "exercise-card";
    card.innerHTML = `
      <div class="exercise-heading">
        <div class="exercise-title-wrap">
          <div class="machine-thumbnail-wrap"></div>
          <div>
            <h3></h3>
            <div class="machine-settings"></div>
          </div>
        </div>
        <button class="icon-button remove-exercise" type="button" aria-label="Maschine aus diesem Training entfernen" title="Aus Training entfernen">×</button>
      </div>
      <div class="exercise-motivation">
        <div class="next-target"></div>
        <button class="button button-secondary previous-workout-toggle" type="button">Letztes Training</button>
      </div>
      <div class="previous-workout is-hidden"></div>
      <div class="sets-wrap">
        <div class="set-head">
          <span>Satz</span><span>Gewicht (kg)</span><span>Wdh.</span><span class="suggestion-heading">Nächstes Mal</span><span></span>
        </div>
        <div class="set-rows"></div>
        <button class="add-set" type="button">＋ Satz hinzufügen</button>
      </div>`;
    card.querySelector("h3").textContent = machine.name;
    card.querySelector(".machine-settings").textContent =
      `${machine.muscleGroup ? `${machine.muscleGroup} · ` : ""}Bereich ${machine.minReps}–${machine.maxReps} Wdh. · Gewichtssprung ${formatNumber(machine.increment)} kg`;
    const firstSuggestion = suggestionFor(machine, previousExercise, 0);
    card.querySelector(".next-target").textContent = firstSuggestion
      ? `Nächstes Ziel: ${formatNumber(firstSuggestion.weight)} kg × ${firstSuggestion.reps} Wdh.`
      : "Noch kein vorheriges Training";
    const previousPanel = card.querySelector(".previous-workout");
    if (previousWorkout && previousExercise) {
      const previousSets = previousExercise.sets
        .filter((set) => set.weight !== null && set.reps !== null)
        .map((set) => `${formatNumber(set.weight)} kg × ${set.reps} Wdh.`);
      previousPanel.textContent = previousSets.length
        ? `${previousWorkout.category ? `${previousWorkout.category} · ` : ""}${formatWorkoutDate(previousWorkout.date)} · ${previousSets.join(" · ")}`
        : `${formatWorkoutDate(previousWorkout.date)} · Keine Sätze eingetragen`;
    } else {
      previousPanel.textContent = "Für diese Maschine gibt es noch kein früheres Training.";
    }
    card.querySelector(".previous-workout-toggle").addEventListener("click", (event) => {
      const isExpanded = !previousPanel.classList.contains("is-hidden");
      previousPanel.classList.toggle("is-hidden", isExpanded);
      event.currentTarget.textContent = isExpanded ? "Letztes Training" : "Letztes Training ausblenden";
    });
    const photo = photoFor(machine.photoId);
    if (photo) {
      const image = document.createElement("img");
      image.className = "machine-thumbnail";
      image.src = photo;
      image.alt = `Bild: ${machine.name}`;
      card.querySelector(".machine-thumbnail-wrap").append(image);
    }

    const rows = card.querySelector(".set-rows");
    exercise.sets.forEach((set, index) => {
      const suggestion = suggestionFor(machine, previousExercise, index);
      const row = document.createElement("div");
      row.className = "set-row";
      row.innerHTML = `
        <span class="set-number">${index + 1}</span>
        <input type="number" min="0" max="10000" step="0.1" inputmode="decimal" aria-label="Gewicht in Kilogramm, Satz ${index + 1}">
        <input type="number" min="0" max="1000" step="1" inputmode="numeric" aria-label="Wiederholungen, Satz ${index + 1}">
        <span class="suggestion"></span>
        <button class="icon-button remove-set" type="button" aria-label="Satz ${index + 1} entfernen" title="Satz entfernen">×</button>`;
      const inputs = row.querySelectorAll("input");
      inputs[0].value = set.weight ?? "";
      inputs[1].value = set.reps ?? "";
      row.querySelector(".suggestion").textContent = suggestion?.text ?? "Noch kein Vorschlag";
      row.dataset.setIndex = String(index);
      rows.append(row);
    });

    card.querySelector(".remove-exercise").addEventListener("click", () => {
      workout.exercises = workout.exercises.filter((entry) => entry !== exercise);
      saveState();
      render();
    });

    rows.addEventListener("input", (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement)) {
        return;
      }
      if (!input.validity.valid) {
        showNotice("Bitte gib für diesen Satz einen gültigen Wert ein.");
        return;
      }
      const row = input.closest(".set-row");
      const set = exercise.sets[Number(row.dataset.setIndex)];
      const value = input.value === "" ? null : Number(input.value);
      if (input.getAttribute("aria-label").startsWith("Gewicht")) {
        set.weight = value;
      } else {
        set.reps = value === null ? null : Math.trunc(value);
      }
      saveState();
    });

    rows.addEventListener("click", (event) => {
      const button = event.target.closest(".remove-set");
      if (!button) {
        return;
      }
      const row = button.closest(".set-row");
      exercise.sets.splice(Number(row.dataset.setIndex), 1);
      saveState();
      render();
    });

    card.querySelector(".add-set").addEventListener("click", () => {
      const suggestion = suggestionFor(machine, previousExercise, exercise.sets.length);
      exercise.sets.push({
        weight: suggestion?.weight ?? null,
        reps: suggestion?.reps ?? null,
      });
      saveState();
      render();
    });
    elements.workoutExercises.append(card);
  }

  elements.emptyMachineChoices.classList.toggle("is-hidden", state.machines.length > 0);
}

function nutritionDayFor(date) {
  return state.nutritionDays.find((day) => day.date === date) ?? null;
}

function nutritionEntriesFor(date) {
  return state.foodEntries.filter((entry) => entry.date === date);
}

function nutritionTotals(entries) {
  return entries.reduce((sum, entry) => ({
    calories: sum.calories + entry.calories,
    protein: sum.protein + entry.protein,
  }), { calories: 0, protein: 0 });
}

function appendNutritionProgress(container, day, entries) {
  const totals = nutritionTotals(entries);
  const metrics = [
    { label: "Kalorien", value: totals.calories, goal: day.goals.calories, unit: "kcal" },
    { label: "Protein", value: totals.protein, goal: day.goals.protein, unit: "g" },
  ];
  const metricList = document.createElement("div");
  metricList.className = "nutrition-metrics";
  for (const metric of metrics) {
    const exceeded = metric.goal !== null && metric.value > metric.goal;
    const goalMet = metric.goal !== null && metric.value >= metric.goal;
    const item = document.createElement("div");
    item.className = "nutrition-metric";
    if (metric.label === "Kalorien" && exceeded) {
      item.classList.add("nutrition-metric-over-goal");
    } else if (metric.label === "Protein" && goalMet) {
      item.classList.add("nutrition-metric-goal-met");
    }
    const label = document.createElement("span");
    label.className = "nutrition-metric-label";
    label.textContent = metric.label;
    const value = document.createElement("strong");
    value.className = "nutrition-metric-value";
    value.textContent = `${formatNumber(metric.value)} / ${metric.goal === null ? "–" : formatNumber(metric.goal)} ${metric.unit}`;
    item.append(label, value);

    if (metric.goal !== null) {
      const progress = document.createElement("progress");
      progress.max = metric.goal;
      progress.value = Math.min(metric.goal, metric.value);
      progress.setAttribute("aria-label", `${metric.label}: ${formatNumber(metric.value)} von ${formatNumber(metric.goal)} ${metric.unit}`);
      item.append(progress);
    }
    if (metric.label === "Kalorien" && exceeded) {
      const overage = document.createElement("span");
      overage.className = "nutrition-over-goal";
      overage.textContent = `${formatNumber(metric.value - metric.goal)} kcal über Ziel`;
      item.append(overage);
    }
    metricList.append(item);
  }
  container.append(metricList);
  if (day.sick) {
    const sick = document.createElement("span");
    sick.className = "sick-badge";
    sick.textContent = "Krank";
    container.append(sick);
  }
  if (day.forgotten) {
    const forgotten = document.createElement("span");
    forgotten.className = "forgotten-badge";
    forgotten.textContent = "Vergessen";
    container.append(forgotten);
  }
}

function appendFoodEntries(container, entries) {
  if (entries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "detail-empty";
    empty.textContent = "Keine Mahlzeiten eingetragen.";
    container.append(empty);
    return;
  }
  const list = document.createElement("div");
  list.className = "detail-food-list";
  for (const entry of entries) {
    const row = document.createElement("div");
    row.className = "detail-food-row";
    const name = document.createElement("strong");
    name.textContent = entry.name;
    const totals = document.createElement("span");
    totals.textContent = `${formatNumber(entry.calories)} kcal · ${formatNumber(entry.protein)} g Protein`;
    row.append(name, totals);
    list.append(row);
  }
  container.append(list);
}

function workoutTitle(workout) {
  if (!WORKOUT_CATEGORIES.includes(workout.category)) {
    return "Training";
  }
  return `${workout.category} · Training ${trainingNumber(workout)}`;
}

function renderHistory() {
  elements.historyList.replaceChildren();
  const days = new Map();
  const ensureDay = (date) => {
    if (!days.has(date)) {
      days.set(date, { date, workouts: [], nutrition: nutritionDayFor(date) });
    }
    return days.get(date);
  };
  for (const workout of state.workouts) {
    ensureDay(workout.date).workouts.push(workout);
  }
  for (const day of state.nutritionDays) {
    ensureDay(day.date).nutrition = day;
  }

  const selectedType = elements.historyType.value;
  const selectedCategory = elements.historyCategory.value;
  const limit = elements.historyLimit.value;
  const filtered = [...days.values()]
    .filter((day) => {
      const hasTraining = day.workouts.length > 0;
      const hasNutrition = Boolean(day.nutrition);
      if (selectedType === "training" && !hasTraining) {
        return false;
      }
      if (selectedType === "nutrition" && !hasNutrition) {
        return false;
      }
      if (selectedCategory !== "all"
        && !day.workouts.some((workout) => workout.category === selectedCategory)) {
        return false;
      }
      return hasTraining || hasNutrition;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
  const visibleDays = limit === "all" ? filtered : filtered.slice(0, Number(limit));

  for (const day of visibleDays) {
    const card = document.createElement("button");
    card.className = "history-card history-day-card";
    card.type = "button";
    card.setAttribute("aria-label", `Details für ${formatDate(day.date)} öffnen`);
    const header = document.createElement("span");
    header.className = "history-header";
    const date = document.createElement("strong");
    date.className = "history-date";
    date.textContent = formatDate(day.date);
    header.append(date);
    card.append(header);

    if (day.nutrition) {
      const preview = document.createElement("span");
      preview.className = "history-nutrition-preview";
      appendNutritionProgress(preview, day.nutrition, nutritionEntriesFor(day.date));
      card.append(preview);
    }

    if (day.workouts.length > 0) {
      const trainingPreview = document.createElement("span");
      trainingPreview.className = "history-training-preview";
      for (const workout of day.workouts) {
        const label = document.createElement("span");
        label.className = "history-training-label";
        label.textContent = workoutTitle(workout);
        trainingPreview.append(label);
      }
      card.append(trainingPreview);
    }

    card.addEventListener("click", () => openHistoryDetail(day));
    elements.historyList.append(card);
  }
  elements.emptyHistory.classList.toggle("is-hidden", visibleDays.length > 0);
}

function appendTrainingDetails(container, workouts) {
  if (workouts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "detail-empty";
    empty.textContent = "An diesem Tag wurde kein Training eingetragen.";
    container.append(empty);
    return;
  }
  for (const workout of workouts) {
    const section = document.createElement("section");
    section.className = "detail-workout";
    const title = document.createElement("h3");
    title.textContent = workoutTitle(workout);
    section.append(title);
    for (const exercise of workout.exercises) {
      const profile = profileForExercise(exercise, true);
      const machine = document.createElement("div");
      machine.className = "detail-machine";
      const name = document.createElement("strong");
      name.textContent = profile?.name ?? "Unbekannte Maschine";
      const sets = document.createElement("p");
      const completedSets = exercise.sets
        .filter((set) => set.weight !== null && set.reps !== null)
        .map((set) => `${formatNumber(set.weight)} kg × ${set.reps} Wdh.`);
      sets.textContent = completedSets.length > 0 ? completedSets.join(" · ") : "Keine Sätze eingetragen";
      machine.append(name, sets);
      section.append(machine);
    }
    if (workout.exercises.length === 0) {
      const empty = document.createElement("p");
      empty.className = "detail-empty";
      empty.textContent = "Keine Maschinen eingetragen.";
      section.append(empty);
    }
    container.append(section);
  }
}

function openHistoryDetail(day) {
  elements.detailDate.textContent = formatDate(day.date);
  elements.detailTitle.textContent = day.workouts.length && day.nutrition
    ? "Training & Ernährung"
    : day.workouts.length
      ? "Training"
      : "Ernährung";
  elements.detailNutrition.replaceChildren();
  elements.detailTraining.replaceChildren();

  const hasNutrition = Boolean(day.nutrition);
  const hasTraining = day.workouts.length > 0;
  const nutritionTab = elements.detailTabs.querySelector('[data-detail-tab="nutrition"]');
  const trainingTab = elements.detailTabs.querySelector('[data-detail-tab="training"]');
  nutritionTab.classList.toggle("is-hidden", !hasNutrition);
  trainingTab.classList.toggle("is-hidden", !hasTraining);
  elements.detailNutrition.classList.toggle("is-hidden", !hasNutrition);
  elements.detailTraining.classList.toggle("is-hidden", hasNutrition || !hasTraining);
  nutritionTab.classList.toggle("is-active", hasNutrition);
  trainingTab.classList.toggle("is-active", !hasNutrition && hasTraining);

  if (hasNutrition) {
    const progress = document.createElement("div");
    progress.className = "panel nutrition-summary";
    appendNutritionProgress(progress, day.nutrition, nutritionEntriesFor(day.date));
    elements.detailNutrition.append(progress);
    appendFoodEntries(elements.detailNutrition, nutritionEntriesFor(day.date));
  }
  if (hasTraining) {
    appendTrainingDetails(elements.detailTraining, day.workouts);
  }
  elements.historyDialog.showModal();
}

function resetMachineForm() {
  elements.machineForm.reset();
  elements.machineFormTitle.textContent = "Maschine hinzufügen";
  elements.machineSubmit.textContent = "Maschine speichern";
  elements.cancelMachineEdit.classList.add("is-hidden");
  elements.photoPreviewWrap.classList.add("is-hidden");
  elements.machinePhotoPreview.removeAttribute("src");
  elements.machinePhoto.disabled = false;
  elements.removeMachinePhoto.classList.remove("is-hidden");
  editingMachineId = null;
  machinePhotoTouched = false;
  pendingMachinePhoto = null;
  const submitButton = elements.machineForm.querySelector('button[type="submit"]');
  submitButton.disabled = false;
}

let editingMachineId = null;
let machinePhotoTouched = false;
let pendingMachinePhoto = null;

function editMachine(machine) {
  editingMachineId = machine.id;
  machinePhotoTouched = false;
  pendingMachinePhoto = null;
  elements.machineForm.elements.name.value = machine.name;
  elements.machineForm.elements.muscleGroup.value = machine.muscleGroup ?? "";
  elements.machineForm.elements.minReps.value = machine.minReps;
  elements.machineForm.elements.maxReps.value = machine.maxReps;
  elements.machineForm.elements.increment.value = machine.increment;
  elements.machineFormTitle.textContent = "Maschine bearbeiten";
  elements.machineSubmit.textContent = "Änderungen speichern";
  elements.cancelMachineEdit.classList.remove("is-hidden");
  elements.machinePhoto.value = "";
  elements.removeMachinePhoto.classList.remove("is-hidden");
  const photo = photoFor(machine.photoId);
  elements.photoPreviewWrap.classList.toggle("is-hidden", !photo);
  if (photo) {
    elements.machinePhotoPreview.src = photo;
  } else {
    elements.machinePhotoPreview.removeAttribute("src");
  }
  elements.machineForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderMachines() {
  elements.machineList.replaceChildren();
  for (const machine of state.machines) {
    const card = document.createElement("article");
    card.className = "machine-card";
    const photo = photoFor(machine.photoId);
    if (photo) {
      const image = document.createElement("img");
      image.className = "machine-card-image";
      image.src = photo;
      image.alt = `Bild: ${machine.name}`;
      card.append(image);
    }

    const header = document.createElement("div");
    header.className = "machine-card-header";
    const name = document.createElement("h3");
    name.textContent = machine.name;
    const actions = document.createElement("div");
    actions.className = "machine-actions";
    const edit = document.createElement("button");
    edit.className = "button button-secondary";
    edit.type = "button";
    edit.textContent = "Bearbeiten";
    edit.addEventListener("click", () => editMachine(machine));
    const remove = document.createElement("button");
    remove.className = "button button-danger";
    remove.type = "button";
    remove.textContent = "Entfernen";
    remove.addEventListener("click", () => {
      if (!window.confirm(`„${machine.name}“ aus deiner Maschinenliste entfernen? Alte Trainingseinträge bleiben erhalten.`)) {
        return;
      }
      const previousMachines = state.machines;
      const previousPhotos = { ...state.photos };
      state.machines = state.machines.filter((item) => item.id !== machine.id);
      cleanupUnusedPhotos();
      if (editingMachineId === machine.id) {
        resetMachineForm();
      }
      if (!saveState()) {
        state.machines = previousMachines;
        state.photos = previousPhotos;
        return;
      }
      render();
    });
    actions.append(edit, remove);
    header.append(name, actions);
    const detail = document.createElement("p");
    detail.className = "machine-detail";
    detail.textContent =
      `${machine.muscleGroup ? `${machine.muscleGroup} · ` : ""}${machine.minReps}–${machine.maxReps} Wiederholungen · Gewichtssprung ${formatNumber(machine.increment)} kg`;
    card.append(header, detail);
    elements.machineList.append(card);
  }
  elements.emptyMachines.classList.toggle("is-hidden", state.machines.length > 0);
}

function cancelFoodEdit() {
  editingFoodId = null;
  elements.foodForm.reset();
  elements.foodFormTitle.textContent = "Essen eintragen";
  elements.foodSubmit.textContent = "Eintrag hinzufügen";
  elements.cancelFoodEdit.classList.add("is-hidden");
}

let editingFoodId = null;
let selectedNutritionDate = null;
let nutritionRolloverTimer = null;

function renderNutrition() {
  const nutritionDay = nutritionDayFor(selectedNutritionDate);
  if (!nutritionDay) {
    elements.nutritionDayDate.textContent = formatDate(selectedNutritionDate);
    elements.nutritionSick.checked = false;
    elements.nutritionSick.disabled = true;
    for (const control of elements.foodForm.elements) {
      control.disabled = true;
    }
    elements.foodList.replaceChildren();
    elements.emptyFood.classList.remove("is-hidden");
    elements.emptyFood.querySelector("h3").textContent = "Ernährungstag konnte nicht gespeichert werden";
    return;
  }

  elements.nutritionSick.disabled = false;
  for (const control of elements.foodForm.elements) {
    control.disabled = false;
  }
  elements.emptyFood.querySelector("h3").textContent = "Noch keine Mahlzeiten";
  elements.nutritionDayDate.textContent = formatDate(nutritionDay.date);
  elements.nutritionSick.checked = nutritionDay.sick;
  elements.nutritionSummary.replaceChildren();
  appendNutritionProgress(elements.nutritionSummary, nutritionDay, nutritionEntriesFor(nutritionDay.date));

  elements.foodList.replaceChildren();
  const entries = nutritionEntriesFor(nutritionDay.date);
  for (const entry of entries) {
    const card = document.createElement("article");
    card.className = "food-card";
    const description = document.createElement("div");
    description.className = "food-description";
    const name = document.createElement("h3");
    name.textContent = entry.name;
    const nutrition = document.createElement("p");
    nutrition.textContent = `${formatNumber(entry.calories)} kcal · ${formatNumber(entry.protein)} g Protein`;
    description.append(name, nutrition);
    const actions = document.createElement("div");
    actions.className = "food-actions";
    const edit = document.createElement("button");
    edit.className = "button button-secondary";
    edit.type = "button";
    edit.textContent = "Bearbeiten";
    edit.addEventListener("click", () => {
      editingFoodId = entry.id;
      elements.foodName.value = entry.name;
      elements.foodCalories.value = entry.calories;
      elements.foodProtein.value = entry.protein;
      elements.foodFormTitle.textContent = "Eintrag bearbeiten";
      elements.foodSubmit.textContent = "Änderungen speichern";
      elements.cancelFoodEdit.classList.remove("is-hidden");
      elements.foodForm.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    const remove = document.createElement("button");
    remove.className = "button button-danger";
    remove.type = "button";
    remove.textContent = "Entfernen";
    remove.addEventListener("click", () => {
      const previousEntries = state.foodEntries;
      state.foodEntries = state.foodEntries.filter((item) => item.id !== entry.id);
      if (editingFoodId === entry.id) {
        cancelFoodEdit();
      }
      if (!saveState()) {
        state.foodEntries = previousEntries;
        return;
      }
      render();
    });
    actions.append(edit, remove);
    card.append(description, actions);
    elements.foodList.append(card);
  }
  elements.emptyFood.classList.toggle("is-hidden", entries.length > 0);
}

function ensureCurrentNutritionDay() {
  const date = todayString();
  const previousDate = selectedNutritionDate;
  selectedNutritionDate = date;
  const updates = [];
  for (const day of state.nutritionDays) {
    if (day.date >= date) {
      continue;
    }
    const hasEntries = state.foodEntries.some((entry) => entry.date === day.date);
    const forgotten = !hasEntries;
    if (day.forgotten !== forgotten) {
      updates.push({ day, previous: day.forgotten, forgotten });
    }
  }

  const pastDays = state.nutritionDays
    .filter((day) => day.date < date)
    .sort((a, b) => a.date.localeCompare(b.date));
  const additions = [];
  if (pastDays.length > 0) {
    let lastDate = pastDays[pastDays.length - 1].date;
    let lastGoals = pastDays[pastDays.length - 1].goals;
    while (nextDateString(lastDate) < date) {
      const missedDate = nextDateString(lastDate);
      if (!nutritionDayFor(missedDate)) {
        const missedDay = {
          date: missedDate,
          goals: { ...lastGoals },
          sick: false,
          forgotten: true,
        };
        additions.push(missedDay);
        lastGoals = missedDay.goals;
      } else {
        lastGoals = nutritionDayFor(missedDate).goals;
      }
      lastDate = missedDate;
    }
  }
  if (!nutritionDayFor(date)) {
    additions.push({
      date,
      goals: { ...state.goals },
      sick: false,
      forgotten: false,
    });
  }

  const needsSave = updates.length > 0 || additions.length > 0;
  for (const update of updates) {
    update.day.forgotten = update.forgotten;
  }
  state.nutritionDays.push(...additions);
  if (needsSave && !saveState()) {
    for (const update of updates) {
      update.day.forgotten = update.previous;
    }
    state.nutritionDays.splice(state.nutritionDays.length - additions.length, additions.length);
    return previousDate !== date;
  }

  const needsRender = previousDate !== date || needsSave;
  if (previousDate !== date) {
    cancelFoodEdit();
  }
  return needsRender;
}

function syncCurrentNutritionDay() {
  if (!state) {
    return;
  }
  if (ensureCurrentNutritionDay()) {
    renderNutrition();
    renderHistory();
  }
}

function scheduleNutritionDayRollover() {
  clearTimeout(nutritionRolloverTimer);
  if (!state) {
    return;
  }
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  nutritionRolloverTimer = window.setTimeout(() => {
    syncCurrentNutritionDay();
    scheduleNutritionDayRollover();
  }, Math.max(1, nextMidnight.getTime() - now.getTime() + 50));
}

function render() {
  if (!state) {
    return;
  }
  renderWorkout();
  renderHistory();
  renderMachines();
  renderNutrition();
  elements.calorieGoal.value = state.goals.calories ?? "";
  elements.proteinGoal.value = state.goals.protein ?? "";
}

function addMachineToWorkout(machineId) {
  const workout = activeWorkout();
  const machine = state.machines.find((item) => item.id === machineId);
  if (!workout || !machine || !WORKOUT_CATEGORIES.includes(workout.category)) {
    return;
  }
  if (workout.exercises.some((exercise) => exercise.machineId === machine.id)) {
    return;
  }
  const exercise = {
    machineId: machine.id,
    machineSnapshot: machineSnapshot(machine),
    sets: [],
  };
  workout.exercises.push(exercise);
  if (!saveState()) {
    workout.exercises.pop();
    return;
  }
  render();
}

elements.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const viewName = tab.dataset.view;
    elements.tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    elements.views.forEach((view) => view.classList.toggle("is-hidden", view.id !== `${viewName}-view`));
  });
});

for (const filter of [elements.historyType, elements.historyCategory, elements.historyLimit]) {
  filter.addEventListener("change", saveHistoryFilters);
}

elements.detailTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-detail-tab]");
  if (!button || button.classList.contains("is-hidden")) {
    return;
  }
  const selectedTab = button.dataset.detailTab;
  for (const tab of elements.detailTabs.querySelectorAll("[data-detail-tab]")) {
    tab.classList.toggle("is-active", tab === button);
  }
  elements.detailNutrition.classList.toggle("is-hidden", selectedTab !== "nutrition");
  elements.detailTraining.classList.toggle("is-hidden", selectedTab !== "training");
});

elements.closeHistoryDetail.addEventListener("click", () => elements.historyDialog.close());

elements.historyDialog.addEventListener("click", (event) => {
  if (event.target === elements.historyDialog) {
    elements.historyDialog.close();
  }
});

elements.newWorkout.addEventListener("click", () => {
  if (activeWorkout()) {
    return;
  }
  const workout = {
    id: makeId(),
    date: todayString(),
    createdAt: new Date().toISOString(),
    exercises: [],
  };
  state.workouts.push(workout);
  state.activeWorkoutId = workout.id;
  if (!saveState()) {
    state.workouts.pop();
    state.activeWorkoutId = null;
    return;
  }
  render();
});

elements.nutritionSick.addEventListener("change", () => {
  syncCurrentNutritionDay();
  const day = nutritionDayFor(selectedNutritionDate);
  if (!day) {
    return;
  }
  const previousSickStatus = day.sick;
  day.sick = elements.nutritionSick.checked;
  if (!saveState()) {
    day.sick = previousSickStatus;
    elements.nutritionSick.checked = previousSickStatus;
    return;
  }
  renderHistory();
});

elements.workoutCategoryPicker.addEventListener("click", (event) => {
  const button = event.target.closest(".category-choice");
  if (!button || !WORKOUT_CATEGORIES.includes(button.dataset.category)) {
    return;
  }
  const workout = activeWorkout();
  if (!workout) {
    return;
  }
  const previousCategory = workout.category;
  workout.category = button.dataset.category;
  if (!saveState()) {
    workout.category = previousCategory;
    return;
  }
  render();
});

elements.finishWorkout.addEventListener("click", () => {
  const workout = activeWorkout();
  if (!workout) {
    return;
  }
  if (workout.exercises.length === 0
    && !window.confirm("Dieser Trainingstag enthält noch keine Maschinen. Möchtest du ihn verwerfen?")) {
    return;
  }
  const previousActiveWorkoutId = state.activeWorkoutId;
  const workoutIndex = state.workouts.findIndex((entry) => entry.id === workout.id);
  if (workout.exercises.length === 0) {
    state.workouts = state.workouts.filter((entry) => entry.id !== workout.id);
  }
  state.activeWorkoutId = null;
  if (!saveState()) {
    state.activeWorkoutId = previousActiveWorkoutId;
    if (workout.exercises.length === 0) {
      state.workouts.splice(workoutIndex, 0, workout);
    }
    return;
  }
  render();
});

elements.machinePhoto.addEventListener("change", async () => {
  const file = elements.machinePhoto.files[0];
  if (!file) {
    return;
  }
  if (!file.type.startsWith("image/") || file.size > 20_000_000) {
    showNotice("Bitte wähle ein Bild unter 20 MB aus.");
    elements.machinePhoto.value = "";
    return;
  }

  elements.machineSubmit.disabled = true;
  try {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    try {
      image.src = objectUrl;
      await image.decode();
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
    const scale = Math.min(1, 480 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Bildverarbeitung wird von diesem Browser nicht unterstützt.");
    }
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    let dataUrl = canvas.toDataURL("image/jpeg", 0.68);
    while (dataUrl.length > 120_000 && canvas.width > 240) {
      const nextWidth = Math.max(240, Math.round(canvas.width * 0.75));
      const nextHeight = Math.max(1, Math.round(canvas.height * (nextWidth / canvas.width)));
      const smallerCanvas = document.createElement("canvas");
      smallerCanvas.width = nextWidth;
      smallerCanvas.height = nextHeight;
      const smallerContext = smallerCanvas.getContext("2d");
      if (!smallerContext) {
        throw new Error("Bildverarbeitung wird von diesem Browser nicht unterstützt.");
      }
      smallerContext.drawImage(canvas, 0, 0, nextWidth, nextHeight);
      canvas.width = nextWidth;
      canvas.height = nextHeight;
      context.drawImage(smallerCanvas, 0, 0);
      dataUrl = canvas.toDataURL("image/jpeg", 0.55);
    }
    if (dataUrl.length > 120_000) {
      throw new Error("Das Bild lässt sich nicht klein genug speichern. Bitte wähle ein anderes Bild.");
    }
    pendingMachinePhoto = dataUrl;
    machinePhotoTouched = true;
    elements.machinePhotoPreview.src = dataUrl;
    elements.photoPreviewWrap.classList.remove("is-hidden");
    hideNotice();
  } catch (error) {
    elements.machinePhoto.value = "";
    showNotice(`Das Maschinenbild konnte nicht verarbeitet werden: ${error.message}`);
  } finally {
    elements.machineSubmit.disabled = false;
  }
});

elements.removeMachinePhoto.addEventListener("click", () => {
  pendingMachinePhoto = null;
  machinePhotoTouched = true;
  elements.machinePhoto.value = "";
  elements.machinePhotoPreview.removeAttribute("src");
  elements.photoPreviewWrap.classList.add("is-hidden");
});

elements.cancelMachineEdit.addEventListener("click", resetMachineForm);

elements.machineForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(elements.machineForm);
  const name = String(formData.get("name") ?? "").trim();
  const muscleGroup = String(formData.get("muscleGroup") ?? "").trim();
  const minReps = Number(formData.get("minReps"));
  const maxReps = Number(formData.get("maxReps"));
  const increment = Number(formData.get("increment"));

  if (!name || !muscleGroup || !Number.isInteger(minReps) || !Number.isInteger(maxReps)
    || minReps < 1 || maxReps < minReps || !Number.isFinite(increment) || increment <= 0) {
    showNotice("Bitte gib Name, Muskelgruppe, einen gültigen Wiederholungsbereich und einen Gewichtssprung größer als 0 ein.");
    return;
  }

  const existing = editingMachineId
    ? state.machines.find((machine) => machine.id === editingMachineId)
    : null;
  const oldPhotoId = existing?.photoId ?? null;
  let photoId = oldPhotoId;
  if (machinePhotoTouched) {
    photoId = pendingMachinePhoto ? createMachinePhoto(pendingMachinePhoto) : null;
  } else if (!existing && pendingMachinePhoto) {
    photoId = createMachinePhoto(pendingMachinePhoto);
  }

  const machine = {
    id: existing?.id ?? makeId(),
    name,
    muscleGroup,
    minReps,
    maxReps,
    increment,
    photoId,
  };
  if (existing) {
    const oldMachine = { ...existing };
    const oldPhotos = { ...state.photos };
    Object.assign(existing, machine);
    cleanupUnusedPhotos();
    if (!saveState()) {
      Object.assign(existing, oldMachine);
      state.photos = oldPhotos;
      return;
    }
  } else {
    state.machines.push(machine);
    if (!saveState()) {
      state.machines.pop();
      if (photoId) {
        delete state.photos[photoId];
      }
      return;
    }
  }
  resetMachineForm();
  render();
});

elements.nutritionGoalsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  elements.goalSaveStatus.textContent = "";
  elements.goalSaveStatus.classList.remove("is-error");

  const calorieInput = elements.calorieGoal.value.trim();
  const proteinInput = elements.proteinGoal.value.trim().replace(",", ".");
  const calories = Number(calorieInput);
  const protein = Number(proteinInput);
  if (!/^\d+$/.test(calorieInput) || !Number.isInteger(calories)
    || calories < 1 || calories > 100000
    || !/^\d+(?:\.\d{1,2})?$/.test(proteinInput)
    || !Number.isFinite(protein) || protein < 0.1 || protein > 10000) {
    elements.goalSaveStatus.textContent = "Bitte gültige Ziele eingeben: Kalorien als ganze Zahl, Protein bis 2 Nachkommastellen.";
    elements.goalSaveStatus.classList.add("is-error");
    return;
  }
  const oldGoals = state.goals;
  const todayDay = nutritionDayFor(todayString());
  if (!todayDay) {
    showNotice("Das heutige Tagesziel konnte nicht gefunden werden. Bitte lade die App neu.");
    return;
  }
  const oldTodayGoals = todayDay.goals;
  state.goals = { calories, protein };
  todayDay.goals = { calories, protein };
  if (!saveState()) {
    state.goals = oldGoals;
    todayDay.goals = oldTodayGoals;
    elements.goalSaveStatus.textContent = "Speichern fehlgeschlagen. Bitte versuche es erneut.";
    elements.goalSaveStatus.classList.add("is-error");
    return;
  }
  render();
  elements.goalSaveStatus.textContent = "Tagesziele gespeichert.";
});

for (const input of [elements.calorieGoal, elements.proteinGoal]) {
  input.addEventListener("input", () => {
    elements.goalSaveStatus.textContent = "";
    elements.goalSaveStatus.classList.remove("is-error");
  });
}

elements.foodForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = elements.foodName.value.trim();
  const calories = Number(elements.foodCalories.value);
  const protein = Number(elements.foodProtein.value);
  if (!name || !Number.isInteger(calories) || calories < 0
    || !Number.isFinite(protein) || protein < 0 || !Number.isInteger(protein * 10)) {
    showNotice("Bitte gib einen Namen und gültige Werte für Kalorien und Protein ein.");
    return;
  }
  if (!selectedNutritionDate || !nutritionDayFor(selectedNutritionDate)) {
    showNotice("Der heutige Ernährungstag ist noch nicht gespeichert.");
    return;
  }

  const existing = state.foodEntries.find((entry) => entry.id === editingFoodId);
  if (existing) {
    const previous = { ...existing };
    Object.assign(existing, { name, calories, protein });
    if (!saveState()) {
      Object.assign(existing, previous);
      return;
    }
  } else {
    const entry = {
      id: makeId(),
      date: selectedNutritionDate,
      name,
      calories,
      protein,
    };
    state.foodEntries.push(entry);
    if (!saveState()) {
      state.foodEntries.pop();
      return;
    }
  }
  cancelFoodEdit();
  renderNutrition();
});

elements.cancelFoodEdit.addEventListener("click", cancelFoodEdit);

if (state && state.activeWorkoutId && !state.workouts.some((workout) => workout.id === state.activeWorkoutId)) {
  state.activeWorkoutId = null;
}

if (state) {
  const historyFilterError = restoreHistoryFilters();
  ensureCurrentNutritionDay();
  if (nutritionDayFor(todayString())) {
    saveState();
  }
  render();
  if (historyFilterError) {
    showNotice(historyFilterError);
  }
  scheduleNutritionDayRollover();
}

window.addEventListener("focus", syncCurrentNutritionDay);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    syncCurrentNutritionDay();
    scheduleNutritionDayRollover();
  }
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      showNotice(`Offline-Speicherung der App konnte nicht aktiviert werden: ${error.message}`);
    });
  });
}
