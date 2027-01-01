"use strict";

const BRAND_PROFILE_KEY = "fittimo-app-profile";
const HISTORY_FILTERS_KEY = "fittimo-history-filters-v1";
const CURRENT_VIEW_KEY = "fittimo-current-view";
const MACHINE_EXPORT_FORMAT = "fittimo-machines";
const MACHINE_EXPORT_VERSION = 1;
const MUSCLE_GROUPS = ["Brachiales", "Bizeps", "Trizeps", "Brust", "Bauch", "Schulter", "Rücken", "Beine"];
const DEFAULT_WORKOUT_SPLITS = [
  { id: "split-chest-shoulders", name: "Brust & Schulter", muscleGroups: ["Brust", "Schulter"] },
  { id: "split-back-abs", name: "Rücken & Bauch", muscleGroups: ["Rücken", "Bauch"] },
  { id: "split-arms", name: "Arme", muscleGroups: ["Brachiales", "Bizeps", "Trizeps"] },
];
const DAILY_MOTIVATION = [
  { text: "It's you vs. you. Day for day." },
  { text: "Im Leben geht es nicht darum, wie viel du austeilen kannst. Im Leben geht es darum, wie viel du einstecken kannst und trotzdem weitermachst.", author: "Rocky Balboa" },
];

const elements = {
  authScreen: document.querySelector("#auth-screen"),
  authBrand: document.querySelector("#auth-brand"),
  authTitle: document.querySelector("#auth-title"),
  authDescription: document.querySelector("#auth-description"),
  appMain: document.querySelector("#app-main"),
  appManifest: document.querySelector("#app-manifest"),
  appFavicon: document.querySelector("#app-favicon"),
  brandName: document.querySelector("#brand-name"),
  accountEmail: document.querySelector("#account-email"),
  loginForm: document.querySelector("#login-form"),
  loginEmail: document.querySelector("#login-email"),
  loginPassword: document.querySelector("#login-password"),
  loginSubmit: document.querySelector("#login-submit"),
  forgotPassword: document.querySelector("#forgot-password"),
  passwordRecoveryForm: document.querySelector("#password-recovery-form"),
  newPassword: document.querySelector("#new-password"),
  newPasswordConfirm: document.querySelector("#new-password-confirm"),
  passwordRecoverySubmit: document.querySelector("#password-recovery-submit"),
  passwordRecoveryStatus: document.querySelector("#password-recovery-status"),
  authStatus: document.querySelector("#auth-status"),
  authRetry: document.querySelector("#auth-retry"),
  logoutButton: document.querySelector("#logout-button"),
  retrySync: document.querySelector("#retry-sync"),
  notice: document.querySelector("#app-notice"),
  homeLink: document.querySelector("#home-link"),
  homeGreeting: document.querySelector("#home-greeting"),
  homeDate: document.querySelector("#home-date"),
  dailyMotivation: document.querySelector("#daily-motivation"),
  motivationAttribution: document.querySelector("#motivation-attribution"),
  homeTodoList: document.querySelector("#home-todo-list"),
  todoProgress: document.querySelector("#todo-progress"),
  emptyHomeTodos: document.querySelector("#empty-home-todos"),
  completedTodosSection: document.querySelector("#completed-todos-section"),
  toggleCompletedTodos: document.querySelector("#toggle-completed-todos"),
  completedTodoList: document.querySelector("#completed-todo-list"),
  tabs: [...document.querySelectorAll("nav.tabs > .tab")],
  views: [...document.querySelectorAll(".view")],
  newWorkout: document.querySelector("#new-workout"),
  workoutLanding: document.querySelector("#workout-landing"),
  workoutSession: document.querySelector("#workout-session"),
  workoutDateLabel: document.querySelector("#workout-date-label"),
  workoutCategoryTitle: document.querySelector("#workout-category-title"),
  workoutCategoryPicker: document.querySelector("#workout-category-picker"),
  workoutWarmup: document.querySelector("#workout-warmup"),
  workoutMachineStep: document.querySelector("#workout-machine-step"),
  machineChoices: document.querySelector("#machine-choices"),
  emptyMachineChoices: document.querySelector("#empty-machine-choices"),
  toggleAllMachines: document.querySelector("#toggle-all-machines"),
  deleteHistoryWorkout: document.querySelector("#delete-history-workout"),
  finishWorkout: document.querySelector("#finish-workout"),
  workoutExercises: document.querySelector("#workout-exercises"),
  nutritionDay: document.querySelector("#nutrition-day"),
  nutritionDayDate: document.querySelector("#nutrition-day-date"),
  backToHistory: document.querySelector("#back-to-history"),
  nutritionSick: document.querySelector("#nutrition-sick"),
  historyList: document.querySelector("#history-list"),
  emptyHistory: document.querySelector("#empty-history"),
  historyNutritionAverage: document.querySelector("#history-nutrition-average"),
  historyNutritionAverageContent: document.querySelector("#history-nutrition-average-content"),
  historyNutritionAverageDays: document.querySelector("#history-nutrition-average-days"),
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
  exportMachines: document.querySelector("#export-machines"),
  importMachines: document.querySelector("#import-machines"),
  machineImportFile: document.querySelector("#machine-import-file"),
  historyType: document.querySelector("#history-type"),
  historyCategory: document.querySelector("#history-category"),
  historyLimit: document.querySelector("#history-limit"),
  nutritionGoalsForm: document.querySelector("#nutrition-goals-form"),
  todoForm: document.querySelector("#todo-form"),
  todoTitle: document.querySelector("#todo-title"),
  todoAdminList: document.querySelector("#todo-admin-list"),
  emptyAdminTodos: document.querySelector("#empty-admin-todos"),
  calorieGoal: document.querySelector("#calorie-goal"),
  proteinGoal: document.querySelector("#protein-goal"),
  goalSaveStatus: document.querySelector("#goal-save-status"),
  nutritionSummary: document.querySelector("#nutrition-summary"),
  foodForm: document.querySelector("#food-form"),
  foodFormTitle: document.querySelector("#food-form-title"),
  foodName: document.querySelector("#food-name"),
  foodOrderField: document.querySelector("#food-order-field"),
  foodOrder: document.querySelector("#food-order"),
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
  historyEditActions: document.querySelector("#history-edit-actions"),
  detailNutrition: document.querySelector("#detail-nutrition"),
  detailTraining: document.querySelector("#detail-training"),
  detailTodos: document.querySelector("#detail-todos"),
  todoCheckupTab: document.querySelector('[data-detail-tab="todos"]'),
  closeHistoryDetail: document.querySelector("#close-history-detail"),
  historyWorkoutDateField: document.querySelector("#history-workout-date-field"),
  historyWorkoutDate: document.querySelector("#history-workout-date"),
  workoutSplitForm: document.querySelector("#workout-split-form"),
  workoutSplitFormTitle: document.querySelector("#workout-split-form-title"),
  workoutSplitName: document.querySelector("#workout-split-name"),
  workoutSplitMuscleGroups: [...document.querySelectorAll("#workout-split-muscle-groups input")],
  workoutSplitSubmit: document.querySelector("#workout-split-submit"),
  cancelWorkoutSplitEdit: document.querySelector("#cancel-workout-split-edit"),
  workoutSplitList: document.querySelector("#workout-split-list"),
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

function renderHistoryCategoryOptions() {
  const selectedCategory = elements.historyCategory.value;
  const options = [new Option("Alle Muskelgruppen", "all")];
  const values = new Set(["all"]);
  for (const split of state.workoutSplits) {
    if (!values.has(split.id)) {
      options.push(new Option(split.name, split.id));
      values.add(split.id);
    }
  }
  for (const workout of state.workouts) {
    if (!workout.category || values.has(workout.category)) {
      continue;
    }
    options.push(new Option(workoutSplitName(workout), workout.category));
    values.add(workout.category);
  }
  elements.historyCategory.replaceChildren(...options);
  elements.historyCategory.value = values.has(selectedCategory) ? selectedCategory : "all";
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
      && (machine.seatHeight === undefined || typeof machine.seatHeight === "string")
      && (machine.seatAdjustment === undefined || typeof machine.seatAdjustment === "string")
      && (machine.photoId === undefined || machine.photoId === null || typeof machine.photoId === "string")
      && Number.isFinite(machine.minReps)
      && Number.isFinite(machine.maxReps)
      && Number.isFinite(machine.increment))
    && value.workouts.every((workout) =>
      typeof workout.id === "string"
      && typeof workout.date === "string"
      && (workout.category === undefined || typeof workout.category === "string")
      && (workout.splitName === undefined || typeof workout.splitName === "string")
      && (workout.warmup === undefined || typeof workout.warmup === "boolean")
      && (workout.muscleGroups === undefined || (
        Array.isArray(workout.muscleGroups)
        && workout.muscleGroups.every((group) => typeof group === "string")))
      && Array.isArray(workout.exercises)
      && workout.exercises.every((exercise) =>
        typeof exercise.machineId === "string"
        && (exercise.unilateral === undefined || typeof exercise.unilateral === "boolean")
        && (exercise.machineSnapshot === undefined || (
          typeof exercise.machineSnapshot.name === "string"
          && typeof exercise.machineSnapshot.muscleGroup === "string"
          && (exercise.machineSnapshot.seatHeight === undefined || typeof exercise.machineSnapshot.seatHeight === "string")
          && (exercise.machineSnapshot.seatAdjustment === undefined || typeof exercise.machineSnapshot.seatAdjustment === "string")
          && (exercise.machineSnapshot.photoId === null || typeof exercise.machineSnapshot.photoId === "string")
          && Number.isFinite(exercise.machineSnapshot.minReps)
          && Number.isFinite(exercise.machineSnapshot.maxReps)
          && Number.isFinite(exercise.machineSnapshot.increment)))
        && Array.isArray(exercise.sets)
        && exercise.sets.every((set) =>
          isOptionalNumber(set.weight)
          && (set.weightLeft === undefined || isOptionalNumber(set.weightLeft))
          && (set.weightRight === undefined || isOptionalNumber(set.weightRight))
          && (set.reps === null || set.reps === undefined || Number.isInteger(set.reps))
          && (set.repsLeft === undefined || set.repsLeft === null || Number.isInteger(set.repsLeft))
          && (set.repsRight === undefined || set.repsRight === null || Number.isInteger(set.repsRight)))))
    && (value.activeWorkoutId === null || typeof value.activeWorkoutId === "string")
    && (value.foodEntries === undefined || (
      Array.isArray(value.foodEntries)
      && value.foodEntries.every((entry) =>
        typeof entry.id === "string"
        && typeof entry.date === "string"
        && typeof entry.name === "string"
        && (entry.mealOrder === undefined || (Number.isInteger(entry.mealOrder) && entry.mealOrder > 0))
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
    && (value.todos === undefined || (
      Array.isArray(value.todos)
      && value.todos.every((todo) =>
        typeof todo.id === "string"
        && typeof todo.title === "string")))
    && (value.workoutSplits === undefined || (
      Array.isArray(value.workoutSplits)
      && value.workoutSplits.every((split) =>
        typeof split.id === "string"
        && typeof split.name === "string"
        && Array.isArray(split.muscleGroups)
        && split.muscleGroups.every((group) => MUSCLE_GROUPS.includes(group)))))
    && (value.todoDays === undefined || (
      Array.isArray(value.todoDays)
      && value.todoDays.every((day) =>
        typeof day.date === "string"
        && Array.isArray(day.items)
        && day.items.every((item) =>
          typeof item.id === "string"
          && typeof item.title === "string"
          && typeof item.completed === "boolean"))))
    && (value.photos === undefined || (
      typeof value.photos === "object"
      && Object.values(value.photos).every((photo) => typeof photo === "string" && photo.startsWith("data:image/"))));
}

function machineSnapshot(machine) {
  return {
    name: machine.name,
    muscleGroup: machine.muscleGroup ?? "",
    seatHeight: machine.seatHeight ?? "",
    seatAdjustment: machine.seatAdjustment ?? "",
    minReps: machine.minReps,
    maxReps: machine.maxReps,
    increment: machine.increment,
    photoId: machine.photoId ?? null,
  };
}

function emptyState() {
  return {
    machines: [],
    workouts: [],
    workoutSplits: DEFAULT_WORKOUT_SPLITS.map((split) => ({
      ...split,
      muscleGroups: [...split.muscleGroups],
    })),
    activeWorkoutId: null,
    foodEntries: [],
    nutritionDays: [],
    goals: { calories: null, protein: null },
    todos: [],
    todoDays: [],
    photos: {},
  };
}

function loadState(raw) {
  const parsed = JSON.parse(raw);
  if (!isValidState(parsed)) {
    throw new Error("Die gespeicherten Trainingsdaten haben ein unerwartetes Format.");
  }

  parsed.photos ??= {};
  parsed.foodEntries ??= [];
  const entriesByDate = new Map();
  for (const entry of parsed.foodEntries) {
    if (!entriesByDate.has(entry.date)) {
      entriesByDate.set(entry.date, []);
    }
    entriesByDate.get(entry.date).push(entry);
  }
  for (const entries of entriesByDate.values()) {
    entries.sort((a, b) => {
      const orderA = Number.isInteger(a.mealOrder) && a.mealOrder > 0 ? a.mealOrder : Infinity;
      const orderB = Number.isInteger(b.mealOrder) && b.mealOrder > 0 ? b.mealOrder : Infinity;
      return orderA - orderB;
    });
    entries.forEach((entry, index) => {
      entry.mealOrder = index + 1;
    });
  }
  parsed.nutritionDays ??= [];
  parsed.workoutSplits ??= DEFAULT_WORKOUT_SPLITS.map((split) => ({
    ...split,
    muscleGroups: [...split.muscleGroups],
  }));
  parsed.todos ??= [];
  parsed.todoDays ??= [];
  for (const day of parsed.nutritionDays) {
    day.forgotten ??= false;
  }
  parsed.goals ??= { calories: null, protein: null };
  parsed.goals.calories ??= null;
  parsed.goals.protein ??= null;
  for (const machine of parsed.machines) {
    machine.muscleGroup ??= "";
    machine.seatHeight ??= "";
    machine.seatAdjustment ??= "";
    machine.photoId ??= null;
  }
  for (const workout of parsed.workouts) {
    workout.warmup ??= false;
    for (const exercise of workout.exercises) {
      if (!exercise.machineSnapshot) {
        const machine = parsed.machines.find((item) => item.id === exercise.machineId);
        if (machine) {
          exercise.machineSnapshot = machineSnapshot(machine);
        }
      } else {
        exercise.machineSnapshot.seatHeight ??= "";
        exercise.machineSnapshot.seatAdjustment ??= "";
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

let state = null;
let supabaseClient = null;
let activeUserId = null;
let activeDisplayName = "Timo";
let persistedState = null;
let saveQueue = Promise.resolve();
let activationPromise = null;
let passwordRecoveryPending = false;
let showAllWorkoutMachines = false;
let editingWorkoutSplitId = null;

function cloneState(value) {
  return JSON.parse(JSON.stringify(value));
}

function stateRecords(snapshot) {
  const records = new Map([
    ["goals", snapshot.goals],
    ["machine-order", snapshot.machines.map((machine) => machine.id)],
    ["workout-order", snapshot.workouts.map((workout) => workout.id)],
    ["todo-order", snapshot.todos.map((todo) => todo.id)],
    ["workout-splits", snapshot.workoutSplits],
  ]);
  if (snapshot.activeWorkoutId !== null) {
    records.set("active-workout", snapshot.activeWorkoutId);
  }
  const collections = [
    ["machine:", snapshot.machines, (item) => item.id],
    ["workout:", snapshot.workouts, (item) => item.id],
    ["food-entry:", snapshot.foodEntries, (item) => item.id],
    ["nutrition-day:", snapshot.nutritionDays, (item) => item.date],
    ["todo:", snapshot.todos, (item) => item.id],
    ["todo-day:", snapshot.todoDays, (item) => item.date],
  ];
  for (const [prefix, items, getId] of collections) {
    for (const item of items ?? []) {
      records.set(`${prefix}${getId(item)}`, item);
    }
  }
  for (const [id, photo] of Object.entries(snapshot.photos ?? {})) {
    records.set(`photo:${id}`, photo);
  }
  return records;
}

function stateFromRows(rows) {
  const result = emptyState();
  result.photos = Object.create(null);
  const orders = {};
  for (const row of rows) {
    if (row.key === "goals") {
      result.goals = row.value;
    } else if (row.key === "workout-splits") {
      result.workoutSplits = row.value;
    } else if (row.key === "active-workout") {
      result.activeWorkoutId = row.value;
    } else if (row.key === "machine-order") {
      orders.machines = row.value;
    } else if (row.key === "workout-order") {
      orders.workouts = row.value;
    } else if (row.key === "todo-order") {
      orders.todos = row.value;
    } else if (row.key.startsWith("machine:")) {
      result.machines.push(row.value);
    } else if (row.key.startsWith("workout:")) {
      result.workouts.push(row.value);
    } else if (row.key.startsWith("food-entry:")) {
      result.foodEntries.push(row.value);
    } else if (row.key.startsWith("nutrition-day:")) {
      result.nutritionDays.push(row.value);
    } else if (row.key.startsWith("todo:")) {
      result.todos.push(row.value);
    } else if (row.key.startsWith("todo-day:")) {
      result.todoDays.push(row.value);
    } else if (row.key.startsWith("photo:")) {
      result.photos[row.key.slice("photo:".length)] = row.value;
    } else {
      throw new Error(`Unbekannter Datensatz „${row.key}“. Bitte aktualisiere die App.`);
    }
  }
  for (const [collection, order] of Object.entries(orders)) {
    if (!Array.isArray(order) || order.some((id) => typeof id !== "string")) {
      throw new Error(`Die Reihenfolge der ${collection} ist ungültig.`);
    }
    const positions = new Map(order.map((id, index) => [id, index]));
    result[collection].sort((a, b) =>
      (positions.get(a.id) ?? Number.MAX_SAFE_INTEGER)
      - (positions.get(b.id) ?? Number.MAX_SAFE_INTEGER));
  }
  return result;
}

async function persistStateSnapshot(snapshot, userId, force = false) {
  if (!supabaseClient || activeUserId !== userId) {
    throw new Error("Die Anmeldung hat sich geändert. Bitte lade die App neu.");
  }
  const nextRecords = stateRecords(snapshot);
  const previousRecords = persistedState ? stateRecords(persistedState) : new Map();
  const changedRows = [...nextRecords]
    .filter(([key, value]) => force
      || !previousRecords.has(key)
      || JSON.stringify(value) !== JSON.stringify(previousRecords.get(key)))
    .map(([key, value]) => ({ key, value }));
  const deletedKeys = [...previousRecords.keys()].filter((key) => !nextRecords.has(key));
  if (changedRows.length === 0 && deletedKeys.length === 0) {
    return;
  }

  const { error } = await supabaseClient.rpc("save_fittimo_state", {
    p_rows: changedRows,
    p_delete_keys: deletedKeys,
  });
  if (error) {
    throw error;
  }

  persistedState = cloneState(snapshot);
}

function saveState() {
  if (!state || !activeUserId || !supabaseClient) {
    showNotice("Du bist nicht angemeldet. Änderungen konnten nicht gespeichert werden.");
    return false;
  }

  const snapshot = cloneState(state);
  const userId = activeUserId;
  saveQueue = saveQueue.then(async () => {
    try {
      await persistStateSnapshot(snapshot, userId);
      if (activeUserId === userId && JSON.stringify(state) === JSON.stringify(snapshot)) {
        hideNotice();
        elements.retrySync.classList.add("is-hidden");
      }
    } catch (error) {
      showNotice(`Änderung konnte nicht synchronisiert werden: ${error.message}`);
      elements.retrySync.classList.remove("is-hidden");
    }
  });
  return true;
}

function setAuthStatus(message, isError = true, showRetry = isError && Boolean(message)) {
  elements.authStatus.textContent = message;
  elements.authStatus.classList.toggle("is-error", isError);
  elements.authRetry.classList.toggle("is-hidden", !showRetry);
}

function setPasswordRecoveryStatus(message, isError = true) {
  elements.passwordRecoveryStatus.textContent = message;
  elements.passwordRecoveryStatus.classList.toggle("is-error", isError);
}

function showPasswordRecoveryForm(email = "") {
  elements.loginForm.classList.add("is-hidden");
  elements.passwordRecoveryForm.classList.remove("is-hidden");
  elements.authTitle.textContent = "Neues Passwort festlegen";
  elements.authDescription.textContent = "Lege ein neues Passwort für dein Konto fest.";
  elements.loginEmail.value = email || elements.loginEmail.value;
  elements.newPassword.value = "";
  elements.newPasswordConfirm.value = "";
  setPasswordRecoveryStatus("");
}

function showLoginForm() {
  elements.loginForm.classList.remove("is-hidden");
  elements.passwordRecoveryForm.classList.add("is-hidden");
  elements.authTitle.textContent = "Anmelden";
  elements.authDescription.textContent = "Melde dich mit dem Konto an, das für dich eingerichtet wurde.";
}

function resetAccountEditingState() {
  editingMachineId = null;
  editingWorkoutSplitId = null;
  machinePhotoTouched = false;
  pendingMachinePhoto = null;
  editingFoodId = null;
  selectedNutritionDate = todayString();
  historyNutritionEditDate = null;
  historyEditingWorkoutId = null;
  historyEditingDate = null;
  historyEditingNewWorkout = false;
  clearTimeout(nutritionRolloverTimer);
}

function showSignedOutScreen(message = "", isError = true, showRetry = isError && Boolean(message)) {
  resetAccountEditingState();
  state = null;
  activeUserId = null;
  persistedState = null;
  elements.appMain.classList.add("is-hidden");
  elements.authScreen.classList.remove("is-hidden");
  showLoginForm();
  elements.accountEmail.textContent = "Anmeldung erforderlich";
  elements.logoutButton.classList.add("is-hidden");
  elements.retrySync.classList.add("is-hidden");
  setAuthStatus(message, isError, showRetry);
}

function isPasswordRecoveryCallback() {
  const query = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.slice(1));
  return query.get("type") === "recovery"
    || hash.get("type") === "recovery"
    || query.has("code");
}

function passwordRecoveryCallbackError() {
  const query = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.slice(1));
  const errorCode = query.get("error_code") ?? hash.get("error_code");
  if (errorCode === "otp_expired" || errorCode === "otp_invalid") {
    return "Der Passwort-Link ist abgelaufen oder wurde bereits verwendet. Fordere einen neuen Link an und öffne die neueste E-Mail.";
  }
  if (query.has("error") || hash.has("error")) {
    return "Der Passwort-Link konnte nicht bestätigt werden. Fordere einen neuen Link an.";
  }
  return null;
}

function updateBranding(displayName, saveProfile) {
  const isLeon = displayName.toLocaleLowerCase("de-DE") === "leon";
  const profile = isLeon ? "leon" : "timo";
  const appName = isLeon ? "Fitleon" : "Fittimo";
  activeDisplayName = displayName;
  document.title = appName;
  elements.brandName.textContent = displayName;
  elements.authBrand.textContent = appName.toLocaleUpperCase("de-DE");
  elements.homeLink.setAttribute("aria-label", `${appName} Startseite`);
  elements.appManifest.href = isLeon ? "./manifest-leon.webmanifest" : "./manifest.webmanifest";
  elements.appFavicon.href = isLeon ? "./icon-leon.svg" : "./icon.svg";

  if (saveProfile) {
    try {
      localStorage.setItem(BRAND_PROFILE_KEY, profile);
    } catch (error) {
      showNotice(`App-Profil konnte nicht gespeichert werden: ${error.message}`);
    }
  }
}

function displayNameForUser(user) {
  const metadataName = user.user_metadata?.display_name;
  const emailName = user.email?.split("@")[0];
  const name = typeof metadataName === "string" && metadataName.trim()
    ? metadataName.trim()
    : emailName || "Timo";
  if (name.toLocaleLowerCase("de-DE") === "leon") {
    return "Leon";
  }
  if (name.toLocaleLowerCase("de-DE") === "timo") {
    return "Timo";
  }
  return name;
}

function restoreBranding() {
  try {
    updateBranding(localStorage.getItem(BRAND_PROFILE_KEY) === "leon" ? "Leon" : "Timo", false);
  } catch (error) {
    console.error("Gespeichertes App-Profil konnte nicht geladen werden.", error);
  }
}

async function loadAccountState(user) {
  const { data: rows, error } = await supabaseClient
    .from("user_state")
    .select("key,value")
    .eq("user_id", user.id);
  if (error) {
    throw error;
  }

  activeUserId = user.id;
  persistedState = null;

  if (rows.length > 0) {
    state = loadState(JSON.stringify(stateFromRows(rows)));
    persistedState = cloneState(state);
    return;
  }

  state = emptyState();
  await persistStateSnapshot(cloneState(state), user.id, true);
}

async function activateUser(user) {
  if (activeUserId === user.id && state) {
    return;
  }
  if (activationPromise) {
    return activationPromise;
  }

  activationPromise = (async () => {
    setAuthStatus("Daten werden geladen …", false);
    elements.loginSubmit.disabled = true;
    await loadAccountState(user);
    updateBranding(displayNameForUser(user), true);
    if (state.activeWorkoutId && !state.workouts.some((workout) => workout.id === state.activeWorkoutId)) {
      state.activeWorkoutId = null;
      saveState();
    }
    renderHistoryCategoryOptions();
    resetAccountEditingState();
    elements.authScreen.classList.add("is-hidden");
    elements.appMain.classList.remove("is-hidden");
    elements.accountEmail.textContent = activeDisplayName;
    elements.logoutButton.classList.remove("is-hidden");
    elements.loginSubmit.disabled = false;

    const historyFilterError = restoreHistoryFilters();
    ensureCurrentNutritionDay();
    if (state.todos.length) {
      const existingTodoDay = todoDayFor(todayString());
      const previousCount = existingTodoDay?.items.length ?? 0;
      const todayTodos = ensureTodoDay(todayString());
      if (!existingTodoDay || todayTodos.items.length !== previousCount) {
        saveState();
      }
    }
    if (nutritionDayFor(todayString())) {
      saveState();
    }
    render();
    if (historyFilterError) {
      showNotice(historyFilterError);
    }
    showView(currentView);
    scheduleNutritionDayRollover();
    setAuthStatus("");
  })().catch((error) => {
    showSignedOutScreen(`Konto konnte nicht geladen werden: ${error.message}`);
    throw error;
  }).finally(() => {
    activationPromise = null;
    elements.loginSubmit.disabled = false;
  });
  return activationPromise;
}

function initializeAuthentication() {
  const recoveryCallbackError = passwordRecoveryCallbackError();
  passwordRecoveryPending = isPasswordRecoveryCallback();
  if (passwordRecoveryPending) {
    showPasswordRecoveryForm();
  } else if (recoveryCallbackError) {
    setAuthStatus(recoveryCallbackError, true, false);
  }

  const config = window.FITTIMO_SUPABASE_CONFIG;
  if (!window.supabase?.createClient || !config?.url || !config?.publishableKey) {
    setAuthStatus("Die Anmeldung benötigt eine Internetverbindung und eine gültige Supabase-Konfiguration.");
    return;
  }

  supabaseClient = window.supabase.createClient(config.url, config.publishableKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  });

  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      passwordRecoveryPending = true;
      showPasswordRecoveryForm(session?.user?.email ?? "");
      return;
    }
    if (event === "SIGNED_OUT") {
      passwordRecoveryPending = false;
      showSignedOutScreen(recoveryCallbackError ?? "", true, false);
      return;
    }
    if (event === "SIGNED_IN" && session?.user && !passwordRecoveryPending) {
      void activateUser(session.user).catch((error) => {
        console.error("Angemeldetes Konto konnte nicht initialisiert werden.", error);
      });
    }
  });

  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
      throw error;
    }
    if (passwordRecoveryPending) {
      return;
    }
    if (data.session?.user) {
      return activateUser(data.session.user);
    }
    showSignedOutScreen(recoveryCallbackError ?? "", true, false);
  }).catch((error) => {
    const message = recoveryCallbackError
      ?? `Anmeldestatus konnte nicht geladen werden: ${error.message}`;
    showSignedOutScreen(message, true, !recoveryCallbackError);
  });
}

function activeWorkout() {
  return state.workouts.find((workout) => workout.id === state.activeWorkoutId)
    ?? state.workouts.find((workout) => workout.id === historyEditingWorkoutId)
    ?? null;
}

function makeId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function todoDayFor(date) {
  return state.todoDays.find((day) => day.date === date) ?? null;
}

function ensureTodoDay(date) {
  let day = todoDayFor(date);
  if (!day) {
    day = {
      date,
      items: state.todos.map((todo) => ({ ...todo, completed: false })),
    };
    state.todoDays.push(day);
  }
  for (const todo of state.todos) {
    if (!day.items.some((item) => item.id === todo.id)) {
      day.items.push({ ...todo, completed: false });
    }
  }
  return day;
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

function previousDateString(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() - 1);
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function renderHome() {
  const date = todayString();
  const [year, month, day] = date.split("-").map(Number);
  const dayIndex = Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
  const weekday = new Intl.DateTimeFormat("de-DE", { weekday: "long" })
    .format(new Date(`${date}T12:00:00`));
  const motivation = DAILY_MOTIVATION[dayIndex % DAILY_MOTIVATION.length];
  elements.homeGreeting.textContent = `Guten Tag, ${activeDisplayName}`;
  elements.homeDate.textContent = `${weekday}, ${formatDate(date)}`;
  elements.dailyMotivation.textContent = motivation.text;
  elements.motivationAttribution.textContent = motivation.author ?? "";
  renderHomeTodos(date);
}

function createTodoListItem(item, completed = false) {
  const row = document.createElement("li");
  row.className = `todo-item${completed ? " is-completed" : ""}`;
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;
  checkbox.disabled = completed;
  checkbox.setAttribute("aria-label", completed ? `Erledigt: ${item.title}` : `${item.title} erledigen`);
  const title = document.createElement("span");
  title.textContent = item.title;
  row.append(checkbox, title);
  return { row, checkbox };
}

function renderHomeTodos(date) {
  const day = todoDayFor(date);
  const activeItems = state.todos.map((todo) => {
    const savedItem = day?.items.find((item) => item.id === todo.id);
    return savedItem ?? { ...todo, completed: false };
  });
  const pendingItems = activeItems.filter((item) => !item.completed);
  const completedItems = activeItems.filter((item) => item.completed);
  elements.homeTodoList.replaceChildren();
  elements.completedTodoList.replaceChildren();
  elements.todoProgress.textContent = `${completedItems.length} von ${activeItems.length} erledigt`;
  elements.emptyHomeTodos.classList.toggle("is-hidden", activeItems.length > 0);
  elements.homeTodoList.classList.toggle("is-hidden", pendingItems.length === 0);
  elements.completedTodosSection.classList.toggle("is-hidden", completedItems.length === 0);
  elements.completedTodoList.classList.add("is-hidden");
  elements.toggleCompletedTodos.setAttribute("aria-expanded", "false");
  elements.toggleCompletedTodos.textContent = "Erledigte To Dos anzeigen";

  for (const item of pendingItems) {
    const { row, checkbox } = createTodoListItem(item);
    checkbox.addEventListener("change", () => {
      const todoDay = ensureTodoDay(date);
      const savedItem = todoDay.items.find((entry) => entry.id === item.id);
      if (!savedItem) {
        return;
      }
      savedItem.completed = true;
      if (!saveState()) {
        savedItem.completed = false;
        return;
      }
      render();
    });
    elements.homeTodoList.append(row);
  }

  for (const item of completedItems) {
    elements.completedTodoList.append(createTodoListItem(item, true).row);
  }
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

function formatCalories(number) {
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(number);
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

function bestPerformanceForMachine(machineId, currentWorkout) {
  let bestSet = null;
  const maxDefined = (first, second) => first === null || first === undefined
    ? second
    : second === null || second === undefined
      ? first
      : Math.max(first, second);

  for (const workout of state.workouts) {
    if (workout.id === currentWorkout.id) {
      continue;
    }
    for (const exercise of workout.exercises) {
      if (exercise.machineId !== machineId) {
        continue;
      }
      for (const set of exercise.sets) {
        const sideWeights = [set.weightLeft, set.weightRight].filter(Number.isFinite);
        const weight = set.weight ?? (sideWeights.length ? Math.max(...sideWeights) : null);
        if (weight === null || weight === undefined) {
          continue;
        }
        const repsLeft = exercise.unilateral
          ? set.repsLeft ?? set.reps
          : set.reps ?? set.repsLeft ?? set.repsRight;
        const repsRight = exercise.unilateral
          ? set.repsRight ?? set.reps
          : set.reps ?? set.repsLeft ?? set.repsRight;
        if ((repsLeft === null || repsLeft === undefined)
            && (repsRight === null || repsRight === undefined)) {
          continue;
        }

        if (!bestSet || weight > bestSet.weight) {
          bestSet = { weight, repsLeft: repsLeft ?? null, repsRight: repsRight ?? null };
        } else if (weight === bestSet.weight) {
          bestSet.repsLeft = maxDefined(bestSet.repsLeft, repsLeft);
          bestSet.repsRight = maxDefined(bestSet.repsRight, repsRight);
        }
      }
    }
  }

  if (bestSet) {
    bestSet.reps = bestSet.repsLeft === null || bestSet.repsRight === null
      ? bestSet.repsLeft ?? bestSet.repsRight
      : Math.min(bestSet.repsLeft, bestSet.repsRight);
  }
  return bestSet;
}

function trainingNumber(workout) {
  if (!workout.category) {
    return 0;
  }
  const categoryWorkouts = state.workouts
    .filter((entry) => entry.category === workout.category)
    .sort((a, b) => a.date.localeCompare(b.date)
      || (a.createdAt ?? "").localeCompare(b.createdAt ?? ""));
  return categoryWorkouts.findIndex((entry) => entry.id === workout.id) + 1;
}

function suggestionFor(machine, previousSet, unilateral = false) {
  if (!previousSet) {
    return null;
  }

  if (unilateral) {
    const repsLeft = previousSet.repsLeft ?? previousSet.reps;
    const repsRight = previousSet.repsRight ?? previousSet.reps;
    if ((repsLeft === null || repsLeft === undefined)
        && (repsRight === null || repsRight === undefined)) {
      return null;
    }
    const previousWeight = previousSet.weight ?? previousSet.weightLeft ?? previousSet.weightRight;
    if (previousWeight === null || previousWeight === undefined) {
      return null;
    }
    const increaseWeight = (repsLeft ?? 0) >= machine.maxReps
      && (repsRight ?? 0) >= machine.maxReps;
    const weight = increaseWeight ? previousWeight + machine.increment : previousWeight;
    const nextReps = (reps) => reps === null || reps === undefined
      ? null
      : reps >= machine.maxReps
        ? machine.minReps
        : Math.min(machine.maxReps, Math.max(machine.minReps, reps + 1));
    const nextRepsLeft = nextReps(repsLeft);
    const nextRepsRight = nextReps(repsRight);
    return {
      weight,
      repsLeft: nextRepsLeft,
      repsRight: nextRepsRight,
      text: `Vorschlag: ${formatNumber(weight)} kg · Links ${nextRepsLeft ?? "–"} / Rechts ${nextRepsRight ?? "–"} Wdh.`,
    };
  }

  const previousReps = previousSet.reps ?? previousSet.repsLeft ?? previousSet.repsRight;
  const previousWeight = previousSet.weight;
  if (previousReps === null || previousReps === undefined
      || previousWeight === null || previousWeight === undefined) {
    return null;
  }
  const nextWeight = previousReps >= machine.maxReps
    ? previousWeight + machine.increment
    : previousWeight;
  const nextReps = previousReps >= machine.maxReps
    ? machine.minReps
    : Math.min(machine.maxReps, Math.max(machine.minReps, previousReps + 1));
  return {
    weight: nextWeight,
    reps: nextReps,
    text: `Vorschlag: ${formatNumber(nextWeight)} kg · ${nextReps} Wdh.`,
  };
}

function formatExerciseSet(set, unilateral = false) {
  if (unilateral) {
    const weight = set.weight ?? set.weightLeft ?? set.weightRight;
    const repsLeft = set.repsLeft ?? set.reps;
    const repsRight = set.repsRight ?? set.reps;
    if (weight === null || weight === undefined
        || ((repsLeft === null || repsLeft === undefined)
        && (repsRight === null || repsRight === undefined))) {
      return null;
    }
    return `${formatNumber(weight)} kg × Links ${repsLeft ?? "–"} / Rechts ${repsRight ?? "–"} Wdh.`;
  }
  const reps = set.reps ?? set.repsLeft ?? set.repsRight;
  if (reps === null || reps === undefined) {
    return null;
  }
  return set.weight === null || set.weight === undefined
    ? null
    : `${formatNumber(set.weight ?? set.weightLeft ?? set.weightRight)} kg × ${reps} Wdh.`;
}

function photoFor(photoId) {
  return photoId ? state.photos[photoId] ?? "" : "";
}

function workoutSplitFor(category) {
  return state.workoutSplits.find((split) => split.id === category || split.name === category) ?? null;
}

function workoutMuscleGroups(workout) {
  if (Array.isArray(workout.muscleGroups)) {
    return workout.muscleGroups;
  }
  const split = workoutSplitFor(workout.category);
  if (split) {
    return split.muscleGroups;
  }
  const legacyGroups = {
    "Brust & Schulter": ["Brust", "Schulter"],
    "Rücken & Bauch": ["Rücken", "Bauch"],
    Arme: ["Brachiales", "Bizeps", "Trizeps"],
  };
  return legacyGroups[workout.category] ?? [];
}

function workoutSplitName(workout) {
  return workoutSplitFor(workout.category)?.name
    ?? workout.splitName
    ?? workout.category
    ?? "Training";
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
  const muscleGroups = workoutMuscleGroups(workout);
  const relevantMachines = state.machines.filter((machine) =>
    muscleGroups.length === 0 || muscleGroups.includes(machine.muscleGroup));
  const machinesToShow = showAllWorkoutMachines ? state.machines : relevantMachines;
  elements.toggleAllMachines.classList.toggle("is-hidden", relevantMachines.length === state.machines.length);
  elements.toggleAllMachines.textContent = showAllWorkoutMachines
    ? "Nur passende Maschinen anzeigen"
    : "Alle Maschinen anzeigen";
  elements.emptyMachineChoices.textContent = state.machines.length === 0
    ? "Füge zuerst im Tab „Admin“ ein Gerät hinzu."
    : "Keine passenden Maschinen. Zeige alle Maschinen an oder passe deinen Split an.";
  elements.emptyMachineChoices.classList.toggle("is-hidden", machinesToShow.length > 0);

  for (const machine of machinesToShow) {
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
  const isEditingHistoryWorkout = Boolean(historyEditingWorkoutId);
  elements.deleteHistoryWorkout.classList.toggle("is-hidden", !isEditingHistoryWorkout || historyEditingNewWorkout);
  elements.workoutLanding.classList.toggle("is-hidden", Boolean(workout));
  elements.workoutSession.classList.toggle("is-hidden", !workout);
  elements.machineChoices.replaceChildren();
  elements.workoutExercises.replaceChildren();

  if (!workout) {
    elements.emptyMachineChoices.classList.add("is-hidden");
    elements.toggleAllMachines.classList.add("is-hidden");
    elements.workoutWarmup.checked = false;
    elements.workoutWarmup.disabled = true;
    return;
  }

  elements.workoutWarmup.disabled = false;
  elements.workoutWarmup.checked = Boolean(workout.warmup);
  elements.workoutDateLabel.textContent = formatWorkoutDate(workout.date);
  elements.historyWorkoutDateField.classList.toggle("is-hidden", !isEditingHistoryWorkout);
  elements.historyWorkoutDate.value = isEditingHistoryWorkout ? workout.date : "";
  elements.finishWorkout.textContent = isEditingHistoryWorkout ? "Zurück zum Verlauf" : "Training beenden";
  const hasCategory = Boolean(workout.category);
  elements.workoutCategoryPicker.classList.toggle("is-hidden", hasCategory && !isEditingHistoryWorkout);
  elements.workoutMachineStep.classList.toggle("is-hidden", !hasCategory);
  elements.workoutCategoryTitle.textContent = hasCategory
    ? `${workoutSplitName(workout)} · Training ${trainingNumber(workout)}${workout.warmup ? " · Aufwärmtraining" : ""}`
    : "Trainingstag auswählen";

  elements.workoutCategoryPicker.replaceChildren();
  const splits = [...state.workoutSplits];
  if (hasCategory && !splits.some((split) => split.id === workout.category || split.name === workout.category)) {
    splits.push({
      id: workout.category,
      name: workoutSplitName(workout),
      muscleGroups: workoutMuscleGroups(workout),
    });
  }
  for (const split of splits) {
    const button = document.createElement("button");
    button.className = "category-choice";
    button.type = "button";
    button.dataset.category = split.id;
    button.textContent = split.name;
    button.classList.toggle("is-selected", split.id === workout.category || split.name === workout.category);
    elements.workoutCategoryPicker.append(button);
  }

  if (!hasCategory) {
    elements.emptyMachineChoices.classList.add("is-hidden");
    return;
  }

  renderMachineChoices(workout);
  for (const [exerciseIndex, exercise] of workout.exercises.entries()) {
    const machine = profileForExercise(exercise);
    if (!machine) {
      continue;
    }
    const previousWorkout = latestWorkoutForMachine(exercise.machineId, workout);
    const previousExercise = previousWorkout?.exercises.find((entry) => entry.machineId === exercise.machineId) ?? null;
    const bestSet = bestPerformanceForMachine(exercise.machineId, workout);
    const card = document.createElement("article");
    card.className = "exercise-card";
    card.innerHTML = `
      <div class="exercise-heading">
        <div class="exercise-title-wrap">
          <div class="machine-thumbnail-wrap"></div>
          <div>
            <label class="exercise-order"><span>Übung</span><select aria-label="Übungsreihenfolge"></select></label>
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
        <label class="sick-toggle unilateral-toggle">
          <input class="unilateral-checkbox" type="checkbox">
          <span>Einarmig</span>
        </label>
        <div class="set-head">
          <span>Satz</span><span>Gewicht (kg)</span><span class="set-heading-reps-left">Wdh.</span><span class="set-heading-reps-right is-hidden">Rechts (Wdh.)</span><span class="suggestion-heading">Nächstes Mal</span><span></span>
        </div>
        <div class="set-rows"></div>
        <button class="add-set" type="button">＋ Satz hinzufügen</button>
      </div>`;
    card.querySelector("h3").textContent = machine.name;
    const orderSelect = card.querySelector(".exercise-order select");
    for (let position = 1; position <= workout.exercises.length; position += 1) {
      const option = document.createElement("option");
      option.value = String(position);
      option.textContent = String(position);
      orderSelect.append(option);
    }
    orderSelect.value = String(exerciseIndex + 1);
    orderSelect.addEventListener("change", () => {
      const [movedExercise] = workout.exercises.splice(exerciseIndex, 1);
      workout.exercises.splice(Number(orderSelect.value) - 1, 0, movedExercise);
      saveState();
      render();
    });
    const machineSettings = [
      machine.muscleGroup,
      machine.seatHeight ? `Sitzhöhe ${machine.seatHeight}` : "",
      machine.seatAdjustment ? `Sitzeinstellung ${machine.seatAdjustment}` : "",
      `Bereich ${machine.minReps}–${machine.maxReps} Wdh.`,
      `Gewichtssprung ${formatNumber(machine.increment)} kg`,
    ].filter(Boolean);
    card.querySelector(".machine-settings").textContent = machineSettings.join(" · ");
    const firstSuggestion = suggestionFor(machine, bestSet, Boolean(exercise.unilateral));
    card.querySelector(".next-target").textContent = firstSuggestion
      ? `Nächstes Ziel ab Bestwert: ${firstSuggestion.text.replace("Vorschlag: ", "")}`
      : "Noch kein vollständiger Bestwert";
    const previousPanel = card.querySelector(".previous-workout");
    if (previousWorkout && previousExercise) {
      const previousExerciseNumber = previousWorkout.exercises.indexOf(previousExercise) + 1;
      const previousSets = previousExercise.sets
        .map((set) => formatExerciseSet(set, previousExercise.unilateral))
        .filter(Boolean);
      previousPanel.textContent = previousSets.length
        ? `Übung ${previousExerciseNumber} · ${previousWorkout.category ? `${workoutSplitName(previousWorkout)} · ` : ""}${formatWorkoutDate(previousWorkout.date)} · ${previousSets.join(" · ")}`
        : `Übung ${previousExerciseNumber} · ${formatWorkoutDate(previousWorkout.date)} · Keine Sätze eingetragen`;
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
    const setsWrap = card.querySelector(".sets-wrap");
    const unilateralCheckbox = card.querySelector(".unilateral-checkbox");
    unilateralCheckbox.checked = Boolean(exercise.unilateral);
    setsWrap.classList.toggle("is-unilateral", Boolean(exercise.unilateral));
    card.querySelector(".set-heading-reps-left").textContent = exercise.unilateral ? "Links (Wdh.)" : "Wdh.";
    card.querySelector(".set-heading-reps-right").classList.toggle("is-hidden", !exercise.unilateral);
    exercise.sets.forEach((set, index) => {
      const suggestion = suggestionFor(machine, bestSet, Boolean(exercise.unilateral));
      const row = document.createElement("div");
      row.className = "set-row";
      const repsInputs = exercise.unilateral
        ? `<input data-set-field="reps-left" type="number" min="0" max="1000" step="1" inputmode="numeric" aria-label="Wiederholungen links, Satz ${index + 1}">
          <input data-set-field="reps-right" type="number" min="0" max="1000" step="1" inputmode="numeric" aria-label="Wiederholungen rechts, Satz ${index + 1}">`
        : `<input data-set-field="reps" type="number" min="0" max="1000" step="1" inputmode="numeric" aria-label="Wiederholungen, Satz ${index + 1}">`;
      row.innerHTML = `
        <span class="set-number">${index + 1}</span>
        <input data-set-field="weight" type="number" min="0" max="10000" step="0.01" inputmode="decimal" aria-label="Gewicht in Kilogramm, Satz ${index + 1}">
        ${repsInputs}
        <span class="suggestion"></span>
        <button class="icon-button remove-set" type="button" aria-label="Satz ${index + 1} entfernen" title="Satz entfernen">×</button>`;
      row.querySelector('[data-set-field="weight"]').value = set.weight ?? set.weightLeft ?? set.weightRight ?? "";
      const repsInput = row.querySelector('[data-set-field="reps"]');
      if (repsInput) {
        repsInput.value = set.reps ?? set.repsLeft ?? set.repsRight ?? "";
      } else {
        row.querySelector('[data-set-field="reps-left"]').value = set.repsLeft ?? set.reps ?? "";
        row.querySelector('[data-set-field="reps-right"]').value = set.repsRight ?? set.reps ?? "";
      }
      row.querySelector(".suggestion").textContent = suggestion?.text ?? "Noch kein Vorschlag";
      row.dataset.setIndex = String(index);
      rows.append(row);
    });

    card.querySelector(".remove-exercise").addEventListener("click", () => {
      workout.exercises = workout.exercises.filter((entry) => entry !== exercise);
      saveState();
      render();
    });

    unilateralCheckbox.addEventListener("change", () => {
      exercise.unilateral = unilateralCheckbox.checked;
      for (const set of exercise.sets) {
        if (exercise.unilateral) {
          set.weight = set.weight ?? set.weightLeft ?? set.weightRight ?? null;
          set.repsLeft = set.repsLeft ?? set.reps ?? null;
          set.repsRight = set.repsRight ?? set.reps ?? null;
          delete set.weightLeft;
          delete set.weightRight;
          delete set.reps;
        } else {
          set.weight = set.weight ?? set.weightLeft ?? set.weightRight ?? null;
          set.reps = set.reps ?? set.repsLeft ?? set.repsRight ?? null;
          delete set.weightLeft;
          delete set.weightRight;
          delete set.repsLeft;
          delete set.repsRight;
        }
      }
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
      if (input.dataset.setField === "weight") {
        set.weight = value;
        delete set.weightLeft;
        delete set.weightRight;
      } else if (input.dataset.setField === "reps-left") {
        set.repsLeft = value === null ? null : Math.trunc(value);
      } else if (input.dataset.setField === "reps-right") {
        set.repsRight = value === null ? null : Math.trunc(value);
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
      const suggestion = suggestionFor(machine, bestSet, Boolean(exercise.unilateral));
      exercise.sets.push({
        weight: suggestion?.weight ?? null,
        ...(exercise.unilateral
          ? {
            repsLeft: suggestion?.repsLeft ?? null,
            repsRight: suggestion?.repsRight ?? null,
          }
          : { reps: suggestion?.reps ?? null }),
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
  return state.foodEntries
    .filter((entry) => entry.date === date)
    .sort((a, b) => b.mealOrder - a.mealOrder);
}

function orderedNutritionEntriesFor(date) {
  return nutritionEntriesFor(date).sort((a, b) => a.mealOrder - b.mealOrder);
}

function renumberNutritionEntries(date, entries = orderedNutritionEntriesFor(date)) {
  entries.forEach((entry, index) => {
    entry.mealOrder = index + 1;
  });
}

function nutritionTotals(entries) {
  return entries.reduce((sum, entry) => ({
    calories: sum.calories + entry.calories,
    protein: sum.protein + entry.protein,
  }), { calories: 0, protein: 0 });
}

function completedNutritionWeeklyAverage() {
  const totals = { calories: 0, protein: 0 };
  const days = [];
  let date = todayString();
  for (let index = 0; index < 7; index += 1) {
    date = previousDateString(date);
    const day = nutritionDayFor(date);
    const entries = nutritionEntriesFor(date);
    if (!day || day.forgotten || entries.length === 0) {
      continue;
    }
    const dayTotals = nutritionTotals(entries);
    totals.calories += dayTotals.calories;
    totals.protein += dayTotals.protein;
    days.push({ date, ...dayTotals });
  }
  return {
    calories: days.length ? totals.calories / days.length : 0,
    protein: days.length ? totals.protein / days.length : 0,
    days,
  };
}

function renderNutritionWeeklyAverage() {
  elements.historyNutritionAverage.classList.remove("is-hidden");
  elements.historyNutritionAverageContent.replaceChildren();
  elements.historyNutritionAverageDays.replaceChildren();
  const average = completedNutritionWeeklyAverage();
  const description = document.createElement("span");
  description.className = "history-nutrition-average-description";
  if (average.days.length === 0) {
    description.textContent = "Noch keine erfassten Ernährungstage in den letzten 7 abgeschlossenen Tagen.";
    elements.historyNutritionAverageContent.append(description);
    return;
  }
  description.textContent = `Berechnet aus ${average.days.length} erfassten Tagen.`;
  const metrics = document.createElement("span");
  metrics.className = "history-nutrition-average-metrics";
  for (const metric of [
    { label: "Kalorien", value: average.calories, unit: "kcal" },
    { label: "Protein", value: average.protein, unit: "g" },
  ]) {
    const item = document.createElement("span");
    const label = document.createElement("span");
    label.textContent = `${metric.label} `;
    const value = document.createElement("strong");
    value.textContent = `${metric.label === "Kalorien" ? formatCalories(metric.value) : formatNumber(metric.value)} ${metric.unit}`;
    item.append(label, value);
    metrics.append(item);
  }
  elements.historyNutritionAverageContent.append(description, metrics);

  for (const day of average.days) {
    const row = document.createElement("div");
    row.className = "history-nutrition-average-day";
    const date = document.createElement("strong");
    date.textContent = formatDate(day.date);
    const values = document.createElement("span");
    values.textContent = `${formatCalories(day.calories)} kcal · ${formatNumber(day.protein)} g Protein`;
    row.append(date, values);
    elements.historyNutritionAverageDays.append(row);
  }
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
    const remaining = metric.goal === null
      ? null
      : Math.round((metric.goal - metric.value) * 100) / 100;
    const remainingLabel = document.createElement("span");
    remainingLabel.className = "nutrition-remaining";
    if (remaining === null) {
      remainingLabel.textContent = "Kein Tagesziel festgelegt";
    } else if (remaining > 0) {
      remainingLabel.textContent = `Noch ${formatNumber(remaining)} ${metric.unit} offen`;
    } else if (remaining === 0) {
      remainingLabel.textContent = "Tagesziel erreicht";
    } else {
      remainingLabel.classList.add("nutrition-over-goal");
      remainingLabel.textContent = `Ziel um ${formatNumber(Math.abs(remaining))} ${metric.unit} überschritten`;
    }
    item.append(remainingLabel);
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
    name.textContent = `${entry.mealOrder}. Mahlzeit${entry.name ? ` · ${entry.name}` : ""}`;
    const totals = document.createElement("span");
    totals.textContent = `${formatNumber(entry.calories)} kcal · ${formatNumber(entry.protein)} g Protein`;
    row.append(name, totals);
    list.append(row);
  }
  container.append(list);
}

function workoutTitle(workout) {
  if (!workout.category) {
    return "Training";
  }
  return `${workoutSplitName(workout)} · Training ${trainingNumber(workout)}${workout.warmup ? " · Aufwärmtraining" : ""}`;
}

function renderHistory() {
  renderHistoryCategoryOptions();
  elements.historyList.replaceChildren();
  const days = new Map();
  const ensureDay = (date) => {
    if (!days.has(date)) {
      days.set(date, {
        date,
        workouts: [],
        nutrition: nutritionDayFor(date),
        todos: todoDayFor(date),
      });
    }
    return days.get(date);
  };
  for (const workout of state.workouts) {
    ensureDay(workout.date).workouts.push(workout);
  }
  for (const day of state.nutritionDays) {
    ensureDay(day.date).nutrition = day;
  }
  for (const day of state.todoDays) {
    ensureDay(day.date).todos = day;
  }

  const selectedType = elements.historyType.value;
  renderNutritionWeeklyAverage();
  const selectedCategory = elements.historyCategory.value;
  const limit = elements.historyLimit.value;
  const filtered = [...days.values()]
    .filter((day) => {
      const hasTraining = day.workouts.length > 0;
      const hasNutrition = Boolean(day.nutrition);
      const hasTodos = Boolean(day.todos?.items.length);
      if (selectedType === "training" && !hasTraining) {
        return false;
      }
      if (selectedType === "nutrition" && !hasNutrition) {
        return false;
      }
      if (selectedType === "todo" && !hasTodos) {
        return false;
      }
      if (selectedCategory !== "all"
        && !day.workouts.some((workout) => workout.category === selectedCategory)) {
        return false;
      }
      return hasTraining || hasNutrition || hasTodos;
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

    if (day.todos?.items.length) {
      const completedCount = day.todos.items.filter((item) => item.completed).length;
      const todoPreview = document.createElement("span");
      todoPreview.className = "history-todo-preview";
      todoPreview.textContent = `To Dos · ${completedCount} von ${day.todos.items.length} erledigt`;
      card.append(todoPreview);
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
    const edit = document.createElement("button");
    edit.className = "button button-secondary history-entry-edit";
    edit.type = "button";
    edit.textContent = "Training bearbeiten";
    edit.addEventListener("click", () => startHistoryWorkoutEdit(workout.date, workout));
    section.append(title, edit);
    for (const [exerciseIndex, exercise] of workout.exercises.entries()) {
      const profile = profileForExercise(exercise, true);
      const machine = document.createElement("div");
      machine.className = "detail-machine";
      const name = document.createElement("strong");
      name.textContent = `${exerciseIndex + 1}. ${profile?.name ?? "Unbekannte Maschine"}`;
      const setup = document.createElement("p");
      setup.textContent = [
        profile?.muscleGroup,
        profile?.seatHeight ? `Sitzhöhe ${profile.seatHeight}` : "",
        profile?.seatAdjustment ? `Sitzeinstellung ${profile.seatAdjustment}` : "",
      ].filter(Boolean).join(" · ");
      const sets = document.createElement("p");
      const completedSets = exercise.sets
        .map((set) => formatExerciseSet(set, exercise.unilateral))
        .filter(Boolean);
      sets.textContent = completedSets.length > 0 ? completedSets.join(" · ") : "Keine Sätze eingetragen";
      machine.append(name);
      if (setup.textContent) {
        machine.append(setup);
      }
      machine.append(sets);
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

function appendTodoDetails(container, day) {
  const list = document.createElement("ul");
  list.className = "todo-list";
  for (const item of day.items) {
    const { row, checkbox } = createTodoListItem(item, item.completed);
    checkbox.disabled = true;
    list.append(row);
  }
  container.append(list);
}

function historyDayFor(date) {
  return {
    date,
    workouts: state.workouts.filter((workout) => workout.date === date),
    nutrition: nutritionDayFor(date),
    todos: todoDayFor(date),
  };
}

function updateHistoryEditActions(selectedTab) {
  for (const action of elements.historyEditActions.children) {
    action.classList.toggle("is-hidden", action.dataset.historyAction !== selectedTab);
  }
}

function startHistoryNutritionEdit(date) {
  if (!nutritionDayFor(date)) {
    const previousDay = state.nutritionDays
      .filter((day) => day.date < date)
      .sort((a, b) => b.date.localeCompare(a.date))[0];
    const nutritionDay = {
      date,
      goals: { ...(previousDay?.goals ?? state.goals) },
      sick: false,
      forgotten: false,
    };
    state.nutritionDays.push(nutritionDay);
    if (!saveState()) {
      state.nutritionDays.pop();
      return;
    }
  }
  historyNutritionEditDate = date;
  selectedNutritionDate = date;
  cancelFoodEdit();
  renderNutrition();
  elements.historyDialog.close();
  showView("nutrition");
}

function startHistoryWorkoutEdit(date, workout = null) {
  if (state.activeWorkoutId) {
    showNotice("Beende zuerst den aktuellen Trainingstag, bevor du einen älteren bearbeitest.");
    return;
  }

  let selectedWorkout = workout;
  let isNewWorkout = false;
  if (!selectedWorkout) {
    selectedWorkout = {
      id: makeId(),
      date,
      createdAt: new Date().toISOString(),
      exercises: [],
    };
    state.workouts.push(selectedWorkout);
    if (!saveState()) {
      state.workouts.pop();
      return;
    }
    isNewWorkout = true;
  }

  historyEditingWorkoutId = selectedWorkout.id;
  historyEditingDate = selectedWorkout.date;
  historyEditingNewWorkout = isNewWorkout;
  elements.historyDialog.close();
  render();
  showView("training");
}

function openHistoryDetail(day) {
  elements.detailDate.textContent = formatDate(day.date);
  const hasNutrition = Boolean(day.nutrition);
  const hasTraining = day.workouts.length > 0;
  const hasTodos = Boolean(day.todos?.items.length);
  elements.detailTitle.textContent = day.workouts.length && day.nutrition
    ? "Training & Ernährung"
    : day.workouts.length
      ? "Training"
      : day.nutrition
        ? "Ernährung"
        : hasTodos
          ? "To Do Check-up"
          : "Tag";
  elements.detailNutrition.replaceChildren();
  elements.detailTraining.replaceChildren();
  elements.detailTodos.replaceChildren();

  const nutritionTab = elements.detailTabs.querySelector('[data-detail-tab="nutrition"]');
  const trainingTab = elements.detailTabs.querySelector('[data-detail-tab="training"]');
  const todoTab = elements.todoCheckupTab;
  elements.historyEditActions.replaceChildren();
  const nutritionEdit = document.createElement("button");
  nutritionEdit.className = "button button-secondary";
  nutritionEdit.dataset.historyAction = "nutrition";
  nutritionEdit.type = "button";
  nutritionEdit.textContent = hasNutrition ? "Ernährung bearbeiten" : "Ernährung ergänzen";
  nutritionEdit.addEventListener("click", () => startHistoryNutritionEdit(day.date));
  const addWorkout = document.createElement("button");
  addWorkout.className = "button button-secondary";
  addWorkout.dataset.historyAction = "training";
  addWorkout.type = "button";
  addWorkout.textContent = "Trainingstag ergänzen";
  addWorkout.addEventListener("click", () => startHistoryWorkoutEdit(day.date));
  elements.historyEditActions.append(nutritionEdit, addWorkout);
  const activeTab = hasNutrition ? "nutrition" : hasTraining ? "training" : hasTodos ? "todos" : "nutrition";
  updateHistoryEditActions(activeTab);
  nutritionTab.classList.toggle("is-active", activeTab === "nutrition");
  trainingTab.classList.toggle("is-active", activeTab === "training");
  todoTab.classList.toggle("is-active", activeTab === "todos");
  elements.detailNutrition.classList.toggle("is-hidden", activeTab !== "nutrition");
  elements.detailTraining.classList.toggle("is-hidden", activeTab !== "training");
  elements.detailTodos.classList.toggle("is-hidden", activeTab !== "todos");

  if (hasNutrition) {
    const progress = document.createElement("div");
    progress.className = "panel nutrition-summary";
    appendNutritionProgress(progress, day.nutrition, nutritionEntriesFor(day.date));
    elements.detailNutrition.append(progress);
    appendFoodEntries(elements.detailNutrition, nutritionEntriesFor(day.date));
  } else {
    const empty = document.createElement("p");
    empty.className = "detail-empty";
    empty.textContent = "Für diesen Tag ist keine Ernährung dokumentiert.";
    elements.detailNutrition.append(empty);
  }
  if (hasTraining) {
    appendTrainingDetails(elements.detailTraining, day.workouts);
  } else {
    const empty = document.createElement("p");
    empty.className = "detail-empty";
    empty.textContent = "Für diesen Tag ist kein Training dokumentiert.";
    elements.detailTraining.append(empty);
  }
  if (hasTodos) {
    appendTodoDetails(elements.detailTodos, day.todos);
  } else {
    const empty = document.createElement("p");
    empty.className = "detail-empty";
    empty.textContent = "Für diesen Tag sind keine To Dos dokumentiert.";
    elements.detailTodos.append(empty);
  }
  elements.historyDialog.showModal();
}

function resetWorkoutSplitForm() {
  elements.workoutSplitForm.reset();
  elements.workoutSplitFormTitle.textContent = "Trainingstag hinzufügen";
  elements.workoutSplitSubmit.textContent = "Trainingstag speichern";
  elements.cancelWorkoutSplitEdit.classList.add("is-hidden");
  editingWorkoutSplitId = null;
}

function renderWorkoutSplits() {
  elements.workoutSplitList.replaceChildren();
  for (const split of state.workoutSplits) {
    const card = document.createElement("article");
    card.className = "workout-split-card";
    const info = document.createElement("div");
    const name = document.createElement("h4");
    name.textContent = split.name;
    const groups = document.createElement("p");
    groups.textContent = split.muscleGroups.join(" · ");
    info.append(name, groups);

    const actions = document.createElement("div");
    actions.className = "machine-actions";
    const edit = document.createElement("button");
    edit.className = "button button-secondary";
    edit.type = "button";
    edit.textContent = "Bearbeiten";
    edit.addEventListener("click", () => {
      editingWorkoutSplitId = split.id;
      elements.workoutSplitName.value = split.name;
      for (const checkbox of elements.workoutSplitMuscleGroups) {
        checkbox.checked = split.muscleGroups.includes(checkbox.value);
      }
      elements.workoutSplitFormTitle.textContent = "Trainingstag bearbeiten";
      elements.workoutSplitSubmit.textContent = "Änderungen speichern";
      elements.cancelWorkoutSplitEdit.classList.remove("is-hidden");
      elements.workoutSplitForm.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    const remove = document.createElement("button");
    remove.className = "button button-danger";
    remove.type = "button";
    remove.textContent = "Entfernen";
    remove.addEventListener("click", () => {
      if (state.workoutSplits.length <= 1) {
        showNotice("Es muss mindestens ein Trainingstag im Split vorhanden sein.");
        return;
      }
      if (!window.confirm(`Trainingstag „${split.name}“ aus deinem Split entfernen? Gespeicherte Trainings bleiben erhalten.`)) {
        return;
      }
      const previousSplits = state.workoutSplits;
      state.workoutSplits = state.workoutSplits.filter((entry) => entry.id !== split.id);
      if (editingWorkoutSplitId === split.id) {
        resetWorkoutSplitForm();
      }
      if (!saveState()) {
        state.workoutSplits = previousSplits;
        return;
      }
      render();
    });
    actions.append(edit, remove);
    card.append(info, actions);
    elements.workoutSplitList.append(card);
  }
}

function resetMachineForm() {
  elements.machineForm.reset();
  for (const option of elements.machineForm.elements.muscleGroup.querySelectorAll("option[data-legacy]")) {
    option.remove();
  }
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
  const muscleGroupSelect = elements.machineForm.elements.muscleGroup;
  for (const option of muscleGroupSelect.querySelectorAll("option[data-legacy]")) {
    option.remove();
  }
  const muscleGroup = machine.muscleGroup ?? "";
  if (muscleGroup && !MUSCLE_GROUPS.includes(muscleGroup)) {
    const option = new Option(`${muscleGroup} (bisherige Angabe)`, muscleGroup);
    option.dataset.legacy = "true";
    muscleGroupSelect.append(option);
  }
  muscleGroupSelect.value = muscleGroup;
  elements.machineForm.elements.seatHeight.value = machine.seatHeight ?? "";
  elements.machineForm.elements.seatAdjustment.value = machine.seatAdjustment ?? "";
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
    detail.textContent = [
      machine.muscleGroup,
      machine.seatHeight ? `Sitzhöhe ${machine.seatHeight}` : "",
      machine.seatAdjustment ? `Sitzeinstellung ${machine.seatAdjustment}` : "",
      `${machine.minReps}–${machine.maxReps} Wiederholungen`,
      `Gewichtssprung ${formatNumber(machine.increment)} kg`,
    ].filter(Boolean).join(" · ");
    card.append(header, detail);
    elements.machineList.append(card);
  }
  elements.emptyMachines.classList.toggle("is-hidden", state.machines.length > 0);
}

function machineExportData() {
  const machines = state.machines.map((machine) => ({ ...machine }));
  const photos = {};
  for (const machine of machines) {
    if (machine.photoId && state.photos[machine.photoId]) {
      photos[machine.photoId] = state.photos[machine.photoId];
    }
  }
  return {
    format: MACHINE_EXPORT_FORMAT,
    version: MACHINE_EXPORT_VERSION,
    machines,
    photos,
  };
}

function validateMachineImport(value) {
  if (!value || typeof value !== "object"
    || value.format !== MACHINE_EXPORT_FORMAT
    || value.version !== MACHINE_EXPORT_VERSION
    || !Array.isArray(value.machines)
    || !value.photos || typeof value.photos !== "object" || Array.isArray(value.photos)) {
    throw new Error("Die Datei ist kein unterstützter Fittimo-Maschinenexport.");
  }

  const ids = new Set();
  for (const machine of value.machines) {
    if (!machine || typeof machine.id !== "string" || !/^[A-Za-z0-9._-]{1,100}$/.test(machine.id)
      || ids.has(machine.id)
      || typeof machine.name !== "string"
      || typeof machine.muscleGroup !== "string"
      || (machine.seatHeight !== undefined && typeof machine.seatHeight !== "string")
      || (machine.seatAdjustment !== undefined && typeof machine.seatAdjustment !== "string")
      || (machine.seatHeight?.length ?? 0) > 60
      || (machine.seatAdjustment?.length ?? 0) > 60
      || machine.name.trim().length === 0
      || machine.name.length > 60
      || machine.muscleGroup.length > 60
      || !Number.isInteger(machine.minReps)
      || !Number.isInteger(machine.maxReps)
      || machine.minReps < 1
      || machine.minReps > 100
      || machine.maxReps < machine.minReps
      || machine.maxReps > 100
      || !Number.isFinite(machine.increment)
      || machine.increment <= 0
      || machine.increment > 500
      || (machine.photoId !== null
        && (typeof machine.photoId !== "string" || !/^[A-Za-z0-9._-]{1,100}$/.test(machine.photoId)))) {
      throw new Error("Die Maschinenliste enthält ungültige oder doppelte Einträge.");
    }
    ids.add(machine.id);
  }

  const photos = {};
  for (const machine of value.machines) {
    if (machine.photoId === null) {
      continue;
    }
    if (!Object.prototype.hasOwnProperty.call(value.photos, machine.photoId)) {
      throw new Error(`Das Bild für „${machine.name}“ fehlt in der Datei.`);
    }
    const photo = value.photos[machine.photoId];
    if (typeof photo !== "string"
      || photo.length > 120_000
      || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(photo)) {
      throw new Error(`Das Bild für „${machine.name}“ ist ungültig oder zu groß.`);
    }
    photos[machine.photoId] = photo;
  }
  return {
    machines: value.machines.map((machine) => ({
      ...machine,
      name: machine.name.trim(),
      seatHeight: machine.seatHeight ?? "",
      seatAdjustment: machine.seatAdjustment ?? "",
    })),
    photos,
  };
}

function machineNameKey(name) {
  return name.trim().toLocaleLowerCase("de-DE");
}

function mergeMachineImports(existingMachines, importedMachines) {
  const machinesById = new Map(existingMachines.map((machine) => [machine.id, machine]));
  for (const machine of importedMachines) {
    const existingByName = [...machinesById.values()]
      .find((existing) => machineNameKey(existing.name) === machineNameKey(machine.name));
    const id = existingByName?.id ?? machine.id;
    machinesById.set(id, { ...machine, id });
  }
  return [...machinesById.values()];
}

function renderTodos() {
  elements.todoAdminList.replaceChildren();
  for (const todo of state.todos) {
    const row = document.createElement("div");
    row.className = "todo-admin-item";
    const title = document.createElement("span");
    title.textContent = todo.title;
    const remove = document.createElement("button");
    remove.className = "button-danger";
    remove.type = "button";
    remove.textContent = "Entfernen";
    remove.addEventListener("click", () => {
      if (!window.confirm(`„${todo.title}“ aus den dauerhaften To Dos entfernen? Frühere Tagesstände bleiben im Verlauf erhalten.`)) {
        return;
      }
      const previousTodos = state.todos;
      const todayTodos = todoDayFor(todayString());
      const previousTodayItems = todayTodos?.items.map((item) => ({ ...item }));
      state.todos = state.todos.filter((item) => item.id !== todo.id);
      if (todayTodos) {
        todayTodos.items = todayTodos.items.filter((item) => item.id !== todo.id);
      }
      if (!saveState()) {
        state.todos = previousTodos;
        if (todayTodos) {
          todayTodos.items = previousTodayItems;
        }
        return;
      }
      render();
    });
    row.append(title, remove);
    elements.todoAdminList.append(row);
  }
  elements.emptyAdminTodos.classList.toggle("is-hidden", state.todos.length > 0);
}

function cancelFoodEdit() {
  editingFoodId = null;
  elements.foodForm.reset();
  elements.foodOrder.disabled = true;
  elements.foodOrderField.classList.add("is-hidden");
  elements.foodFormTitle.textContent = "Essen eintragen";
  elements.foodSubmit.textContent = "Eintrag hinzufügen";
  elements.cancelFoodEdit.classList.add("is-hidden");
}

let editingFoodId = null;
let selectedNutritionDate = null;
let nutritionRolloverTimer = null;
let historyNutritionEditDate = null;
let historyEditingWorkoutId = null;
let historyEditingDate = null;
let historyEditingNewWorkout = false;

function renderNutrition() {
  elements.backToHistory.classList.toggle("is-hidden", !historyNutritionEditDate);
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
  elements.foodOrder.disabled = !editingFoodId;
  elements.emptyFood.querySelector("h3").textContent = "Noch keine Mahlzeiten";
  elements.nutritionDayDate.textContent = formatDate(nutritionDay.date);
  elements.backToHistory.classList.toggle("is-hidden", !historyNutritionEditDate);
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
    name.textContent = `${entry.mealOrder}. Mahlzeit`;
    const mealName = document.createElement("p");
    mealName.className = "food-entry-name";
    mealName.textContent = entry.name;
    const nutrition = document.createElement("p");
    nutrition.textContent = `${formatNumber(entry.calories)} kcal · ${formatNumber(entry.protein)} g Protein`;
    description.append(name);
    if (entry.name) {
      description.append(mealName);
    }
    description.append(nutrition);
    const actions = document.createElement("div");
    actions.className = "food-actions";
    const edit = document.createElement("button");
    edit.className = "button button-secondary";
    edit.type = "button";
    edit.textContent = "Bearbeiten";
    edit.addEventListener("click", () => {
      editingFoodId = entry.id;
      elements.foodName.value = entry.name;
      elements.foodOrder.replaceChildren();
      const dayEntries = orderedNutritionEntriesFor(entry.date);
      for (let position = 1; position <= dayEntries.length; position += 1) {
        const option = document.createElement("option");
        option.value = String(position);
        option.textContent = `${position}. Mahlzeit`;
        elements.foodOrder.append(option);
      }
      elements.foodOrder.max = String(dayEntries.length);
      elements.foodOrder.value = String(entry.mealOrder);
      elements.foodOrder.disabled = false;
      elements.foodOrderField.classList.remove("is-hidden");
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
      const previousEntries = state.foodEntries.map((item) => ({ ...item }));
      state.foodEntries = state.foodEntries.filter((item) => item.id !== entry.id);
      renumberNutritionEntries(entry.date);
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
  const displayDate = historyNutritionEditDate ?? date;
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
    selectedNutritionDate = displayDate;
    return previousDate !== date;
  }

  const needsRender = previousDate !== date || needsSave;
  if (previousDate !== date) {
    if (!historyNutritionEditDate) {
      cancelFoodEdit();
    }
  }
  selectedNutritionDate = displayDate;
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
  const date = todayString();
  if (state.todos.length && !todoDayFor(date)) {
    const newTodoDay = ensureTodoDay(date);
    if (!saveState()) {
      state.todoDays = state.todoDays.filter((day) => day !== newTodoDay);
    }
  }
  renderHome();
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
  renderWorkoutSplits();
  renderMachines();
  renderTodos();
  renderNutrition();
  renderHome();
  elements.calorieGoal.value = state.goals.calories ?? "";
  elements.proteinGoal.value = state.goals.protein ?? "";
}

function initialView() {
  try {
    const savedView = localStorage.getItem(CURRENT_VIEW_KEY);
    return elements.views.some((view) => view.id === `${savedView}-view`) ? savedView : "home";
  } catch (error) {
    showNotice(`Letzte Ansicht konnte nicht geladen werden: ${error.message}`);
    return "home";
  }
}

let currentView = initialView();

function saveCurrentView() {
  try {
    localStorage.setItem(CURRENT_VIEW_KEY, currentView);
  } catch (error) {
    showNotice(`Letzte Ansicht konnte nicht gespeichert werden: ${error.message}`);
  }
}

function showView(viewName) {
  const viewId = `${viewName}-view`;
  if (!elements.views.some((view) => view.id === viewId)) {
    return;
  }
  currentView = viewName;
  saveCurrentView();
  const selectedTab = viewName === "home" ? null : viewName;
  elements.tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === selectedTab));
  elements.views.forEach((view) => view.classList.toggle("is-hidden", view.id !== viewId));
  if (viewName === "home") {
    renderHome();
  }
}

function addMachineToWorkout(machineId) {
  const workout = activeWorkout();
  const machine = state.machines.find((item) => item.id === machineId);
  if (!workout || !machine || !workout.category) {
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

elements.homeLink.addEventListener("click", (event) => {
  event.preventDefault();
  showView("home");
});

for (const navigationButton of elements.tabs) {
  navigationButton.addEventListener("click", () => showView(navigationButton.dataset.view));
}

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
  elements.detailTodos.classList.toggle("is-hidden", selectedTab !== "todos");
  updateHistoryEditActions(selectedTab);
});

elements.toggleCompletedTodos.addEventListener("click", () => {
  const isExpanded = elements.toggleCompletedTodos.getAttribute("aria-expanded") === "true";
  elements.toggleCompletedTodos.setAttribute("aria-expanded", String(!isExpanded));
  elements.completedTodoList.classList.toggle("is-hidden", isExpanded);
  elements.toggleCompletedTodos.textContent = isExpanded
    ? "Erledigte To Dos anzeigen"
    : "Erledigte To Dos ausblenden";
});

elements.todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = elements.todoTitle.value.trim();
  if (!title) {
    showNotice("Bitte gib einen Namen für das To Do ein.");
    return;
  }
  const previousTodos = state.todos;
  const previousTodoDays = state.todoDays.map((day) => ({
    date: day.date,
    items: day.items.map((item) => ({ ...item })),
  }));
  state.todos.push({ id: makeId(), title });
  ensureTodoDay(todayString());
  if (!saveState()) {
    state.todos = previousTodos;
    state.todoDays = previousTodoDays;
    return;
  }
  elements.todoForm.reset();
  render();
});

elements.backToHistory.addEventListener("click", () => {
  const date = historyNutritionEditDate;
  historyNutritionEditDate = null;
  selectedNutritionDate = todayString();
  cancelFoodEdit();
  renderNutrition();
  renderHistory();
  showView("history");
  if (date) {
    openHistoryDetail(historyDayFor(date));
  }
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
    warmup: false,
    exercises: [],
  };
  state.workouts.push(workout);
  state.activeWorkoutId = workout.id;
  showAllWorkoutMachines = false;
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
  const split = state.workoutSplits.find((entry) => entry.id === button?.dataset.category);
  if (!button || !split) {
    return;
  }
  const workout = activeWorkout();
  if (!workout) {
    return;
  }
  const previousCategory = workout.category;
  const previousSplitName = workout.splitName;
  const previousMuscleGroups = workout.muscleGroups;
  workout.category = split.id;
  workout.splitName = split.name;
  workout.muscleGroups = [...split.muscleGroups];
  showAllWorkoutMachines = false;
  if (!saveState()) {
    workout.category = previousCategory;
    workout.splitName = previousSplitName;
    workout.muscleGroups = previousMuscleGroups;
    return;
  }
  render();
});

elements.workoutWarmup.addEventListener("change", () => {
  const workout = activeWorkout();
  if (!workout) {
    return;
  }
  const previousWarmup = workout.warmup;
  workout.warmup = elements.workoutWarmup.checked;
  if (!saveState()) {
    workout.warmup = previousWarmup;
    return;
  }
  renderWorkout();
  renderHistory();
});

elements.toggleAllMachines.addEventListener("click", () => {
  showAllWorkoutMachines = !showAllWorkoutMachines;
  renderWorkout();
});

elements.deleteHistoryWorkout.addEventListener("click", () => {
  const workout = activeWorkout();
  if (!historyEditingWorkoutId || historyEditingNewWorkout || !workout) {
    return;
  }
  if (!window.confirm(`Trainingstag vom ${formatDate(workout.date)} wirklich löschen? Dieser Schritt kann nicht rückgängig gemacht werden.`)) {
    return;
  }

  const workoutIndex = state.workouts.findIndex((entry) => entry.id === workout.id);
  if (workoutIndex < 0) {
    showNotice("Der Trainingstag konnte nicht gefunden werden.");
    return;
  }
  const returnDate = historyEditingDate ?? workout.date;
  state.workouts.splice(workoutIndex, 1);
  if (!saveState()) {
    state.workouts.splice(workoutIndex, 0, workout);
    return;
  }

  historyEditingWorkoutId = null;
  historyEditingDate = null;
  historyEditingNewWorkout = false;
  render();
  showView("history");
  const day = historyDayFor(returnDate);
  if (day.workouts.length || day.nutrition || day.todos?.items.length) {
    openHistoryDetail(day);
  }
});

elements.finishWorkout.addEventListener("click", () => {
  const workout = activeWorkout();
  if (!workout) {
    return;
  }
  if (historyEditingWorkoutId) {
    if (historyEditingNewWorkout && workout.exercises.length === 0) {
      if (!window.confirm("Dieser Trainingstag enthält noch keine Maschinen. Möchtest du ihn verwerfen?")) {
        return;
      }
      const workoutIndex = state.workouts.findIndex((entry) => entry.id === workout.id);
      state.workouts.splice(workoutIndex, 1);
      if (!saveState()) {
        state.workouts.splice(workoutIndex, 0, workout);
        return;
      }
    } else if (!saveState()) {
      return;
    }

    const returnDate = historyEditingDate;
    historyEditingWorkoutId = null;
    historyEditingDate = null;
    historyEditingNewWorkout = false;
    render();
    showView("history");
    openHistoryDetail(historyDayFor(returnDate));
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

elements.historyWorkoutDate.addEventListener("change", () => {
  const workout = activeWorkout();
  const nextDate = elements.historyWorkoutDate.value;
  if (!historyEditingWorkoutId || !workout || !/^\d{4}-\d{2}-\d{2}$/.test(nextDate)) {
    renderWorkout();
    return;
  }
  const previousDate = workout.date;
  workout.date = nextDate;
  if (!saveState()) {
    workout.date = previousDate;
    renderWorkout();
    return;
  }
  historyEditingDate = nextDate;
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

elements.exportMachines.addEventListener("click", () => {
  if (!state || state.machines.length === 0) {
    showNotice("Es gibt noch keine Maschinen zum Exportieren.");
    return;
  }
  const file = new Blob([JSON.stringify(machineExportData(), null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `fittimo-maschinen-${todayString()}.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  hideNotice();
});

elements.importMachines.addEventListener("click", () => elements.machineImportFile.click());

elements.machineImportFile.addEventListener("change", async () => {
  const file = elements.machineImportFile.files[0];
  if (!file) {
    return;
  }
  try {
    if (file.size > 10_000_000) {
      throw new Error("Die Datei ist größer als 10 MB.");
    }
    const imported = validateMachineImport(JSON.parse(await file.text()));
    const existingIds = new Set(state.machines.map((machine) => machine.id));
    const existingNames = new Set(state.machines.map((machine) => machineNameKey(machine.name)));
    const conflicts = imported.machines.filter((machine) =>
      existingIds.has(machine.id) || existingNames.has(machineNameKey(machine.name)));
    if (conflicts.length > 0 && !window.confirm(
      `${conflicts.length} Maschine(n) mit gleicher ID oder gleichem Namen existieren bereits. Sollen sie durch die importierten Angaben ersetzt werden?`,
    )) {
      return;
    }

    const previousMachines = state.machines;
    const previousPhotos = { ...state.photos };
    state.machines = mergeMachineImports(state.machines, imported.machines);
    Object.assign(state.photos, imported.photos);
    cleanupUnusedPhotos();
    if (!saveState()) {
      state.machines = previousMachines;
      state.photos = previousPhotos;
      return;
    }
    render();
    showNotice(`${imported.machines.length} Maschine(n) importiert. Die Synchronisierung läuft.`);
  } catch (error) {
    showNotice(`Maschinenliste konnte nicht importiert werden: ${error.message}`);
  } finally {
    elements.machineImportFile.value = "";
  }
});

elements.workoutSplitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = elements.workoutSplitName.value.trim();
  const muscleGroups = elements.workoutSplitMuscleGroups
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.value);
  const duplicateName = state.workoutSplits.some((split) =>
    split.id !== editingWorkoutSplitId
    && split.name.toLocaleLowerCase("de-DE") === name.toLocaleLowerCase("de-DE"));
  if (!name || muscleGroups.length === 0 || duplicateName) {
    showNotice(duplicateName
      ? "Dieser Name wird bereits für einen Trainingstag verwendet."
      : "Bitte gib einen Namen ein und wähle mindestens eine Muskelgruppe.");
    return;
  }

  const previousSplits = state.workoutSplits;
  const currentSplit = editingWorkoutSplitId
    ? state.workoutSplits.find((split) => split.id === editingWorkoutSplitId)
    : null;
  const updatedSplit = {
    id: currentSplit?.id ?? makeId(),
    name,
    muscleGroups,
  };
  state.workoutSplits = currentSplit
    ? state.workoutSplits.map((split) => split.id === currentSplit.id ? updatedSplit : split)
    : [...state.workoutSplits, updatedSplit];
  if (!saveState()) {
    state.workoutSplits = previousSplits;
    return;
  }
  resetWorkoutSplitForm();
  render();
});

elements.cancelWorkoutSplitEdit.addEventListener("click", resetWorkoutSplitForm);

elements.machineForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(elements.machineForm);
  const name = String(formData.get("name") ?? "").trim();
  const muscleGroup = String(formData.get("muscleGroup") ?? "").trim();
  const seatHeight = String(formData.get("seatHeight") ?? "").trim();
  const seatAdjustment = String(formData.get("seatAdjustment") ?? "").trim();
  const minReps = Number(formData.get("minReps"));
  const maxReps = Number(formData.get("maxReps"));
  const increment = Number(formData.get("increment"));
  const existing = editingMachineId
    ? state.machines.find((machine) => machine.id === editingMachineId)
    : null;

  if (!name
    || (!MUSCLE_GROUPS.includes(muscleGroup) && muscleGroup !== existing?.muscleGroup)
    || seatHeight.length > 60 || seatAdjustment.length > 60
    || !Number.isInteger(minReps) || !Number.isInteger(maxReps)
    || minReps < 1 || maxReps < minReps || !Number.isFinite(increment) || increment <= 0) {
    showNotice("Bitte gib Name, Muskelgruppe, einen gültigen Wiederholungsbereich und einen Gewichtssprung größer als 0 ein.");
    return;
  }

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
    seatHeight,
    seatAdjustment,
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
  if (!Number.isInteger(calories) || calories < 0
    || !Number.isFinite(protein) || protein < 0 || !Number.isInteger(protein * 10)) {
    showNotice("Bitte gib gültige Werte für Kalorien und Protein ein.");
    return;
  }
  if (!selectedNutritionDate || !nutritionDayFor(selectedNutritionDate)) {
    showNotice("Der heutige Ernährungstag ist noch nicht gespeichert.");
    return;
  }

  const existing = state.foodEntries.find((entry) => entry.id === editingFoodId);
  if (existing) {
    const position = Number(elements.foodOrder.value);
    const dayEntries = orderedNutritionEntriesFor(selectedNutritionDate);
    if (!Number.isInteger(position) || position < 1 || position > dayEntries.length) {
      showNotice("Bitte wähle eine gültige Reihenfolge für die Mahlzeit.");
      return;
    }
    const previousEntries = state.foodEntries.map((entry) => ({ ...entry }));
    const oldPosition = dayEntries.findIndex((entry) => entry.id === existing.id);
    dayEntries.splice(oldPosition, 1);
    dayEntries.splice(position - 1, 0, existing);
    renumberNutritionEntries(selectedNutritionDate, dayEntries);
    Object.assign(existing, { name, calories, protein });
    if (!saveState()) {
      state.foodEntries = previousEntries;
      return;
    }
  } else {
    const mealOrder = orderedNutritionEntriesFor(selectedNutritionDate).length + 1;
    const entry = {
      id: makeId(),
      date: selectedNutritionDate,
      name,
      mealOrder,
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

elements.loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient) {
    setAuthStatus("Die Anmeldung ist nicht verfügbar. Prüfe die Internetverbindung und lade die Seite neu.");
    return;
  }
  elements.loginSubmit.disabled = true;
  setAuthStatus("Anmeldung läuft …", false);
  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: elements.loginEmail.value.trim(),
      password: elements.loginPassword.value,
    });
    if (error) {
      throw error;
    }
    elements.loginPassword.value = "";
    if (data.user) {
      await activateUser(data.user);
    }
  } catch (error) {
    setAuthStatus(`Anmeldung fehlgeschlagen: ${error.message}`);
  } finally {
    elements.loginSubmit.disabled = false;
  }
});

elements.forgotPassword.addEventListener("click", async () => {
  const email = elements.loginEmail.value.trim();
  if (!supabaseClient) {
    setAuthStatus("Die Passwortzurücksetzung ist nicht verfügbar. Prüfe die Internetverbindung und lade die Seite neu.");
    return;
  }
  if (!email || !elements.loginEmail.validity.valid) {
    setAuthStatus("Gib zuerst eine gültige E-Mail-Adresse ein.", true, false);
    elements.loginEmail.focus();
    return;
  }

  elements.forgotPassword.disabled = true;
  setAuthStatus("Anfrage wird gesendet …", false);
  try {
    const redirectTo = new URL(window.location.pathname, window.location.origin).toString();
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) {
      throw error;
    }
    setAuthStatus(
      "Falls ein Konto zu dieser Adresse gehört, erhältst du eine E-Mail mit einem Link zum Zurücksetzen. Prüfe auch den Spam-Ordner.",
      false,
    );
  } catch (error) {
    const errorMessage = error.message?.toLocaleLowerCase("en-US") ?? "";
    if (error.status === 429 || errorMessage.includes("email rate limit exceeded")) {
      setAuthStatus(
        "Supabase hat zu viele E-Mails in kurzer Zeit erkannt. Bitte warte mindestens eine Stunde und fordere dann nur einen neuen Link an.",
        true,
        false,
      );
    } else {
      setAuthStatus(`Reset-E-Mail konnte nicht gesendet werden: ${error.message}`);
    }
  } finally {
    elements.forgotPassword.disabled = false;
  }
});

elements.passwordRecoveryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (elements.newPassword.value !== elements.newPasswordConfirm.value) {
    setPasswordRecoveryStatus("Die beiden Passwörter stimmen nicht überein.");
    return;
  }
  if (!supabaseClient) {
    setPasswordRecoveryStatus("Die Passwortzurücksetzung ist nicht verfügbar. Prüfe die Internetverbindung.");
    return;
  }

  elements.passwordRecoverySubmit.disabled = true;
  setPasswordRecoveryStatus("Passwort wird aktualisiert …", false);
  try {
    const { data, error } = await supabaseClient.auth.updateUser({
      password: elements.newPassword.value,
    });
    if (error) {
      throw error;
    }
    if (!data.user) {
      throw new Error("Supabase hat kein Konto für die Aktualisierung zurückgegeben.");
    }

    passwordRecoveryPending = false;
    elements.passwordRecoveryForm.reset();
    try {
      await activateUser(data.user);
      showNotice("Dein Passwort wurde erfolgreich geändert.");
    } catch (activationError) {
      setAuthStatus(`Passwort geändert, aber das Konto konnte nicht geladen werden: ${activationError.message}`);
    }
  } catch (error) {
    setPasswordRecoveryStatus(`Passwort konnte nicht geändert werden: ${error.message}`);
  } finally {
    elements.passwordRecoverySubmit.disabled = false;
  }
});

elements.authRetry.addEventListener("click", async () => {
  if (!supabaseClient) {
    initializeAuthentication();
    return;
  }
  elements.authRetry.disabled = true;
  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
      throw error;
    }
    if (data.session?.user) {
      await activateUser(data.session.user);
    } else {
      setAuthStatus("Bitte melde dich mit deinem Konto an.");
    }
  } catch (error) {
    setAuthStatus(`Erneuter Versuch fehlgeschlagen: ${error.message}`);
  } finally {
    elements.authRetry.disabled = false;
  }
});

elements.retrySync.addEventListener("click", () => {
  elements.retrySync.disabled = true;
  saveState();
  void saveQueue.finally(() => {
    elements.retrySync.disabled = false;
  });
});

elements.logoutButton.addEventListener("click", async () => {
  elements.logoutButton.disabled = true;
  await saveQueue;
  const hasUnsavedChanges = state
    && persistedState
    && JSON.stringify(state) !== JSON.stringify(persistedState);
  if (hasUnsavedChanges && !window.confirm(
    "Einige Änderungen sind noch nicht in der Cloud gespeichert. Trotzdem abmelden?",
  )) {
    elements.logoutButton.disabled = false;
    return;
  }
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      throw error;
    }
    showSignedOutScreen();
  } catch (error) {
    showNotice(`Abmeldung fehlgeschlagen: ${error.message}`);
  } finally {
    elements.logoutButton.disabled = false;
  }
});

restoreBranding();
initializeAuthentication();

window.addEventListener("pagehide", (event) => {
  if (event.persisted) {
    return;
  }
  try {
    localStorage.removeItem(CURRENT_VIEW_KEY);
  } catch (error) {
    console.error("Letzte Ansicht konnte beim Schließen nicht zurückgesetzt werden.", error);
  }
});

window.addEventListener("focus", () => {
  if (state) {
    syncCurrentNutritionDay();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && state) {
    syncCurrentNutritionDay();
    scheduleNutritionDayRollover();
  } else {
    saveCurrentView();
  }
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      showNotice(`Offline-Speicherung der App konnte nicht aktiviert werden: ${error.message}`);
    });
  });
}
