const appState = {
  currentScreen: 1,
  totalScreens: 6,
  weather: null,
  selectedWeather: null,
  selectedDay: null,
  selectedMonth: null,
  selectedDate: null,
  mood: null,
  lessonReady: null,
  dayGoing: null,
};

const state = appState;

const weatherConfig = Object.freeze({
  sunny: { label: "Sonnig", adjective: "sonnig", image: "assets/weather-scenes/sunny.png" },
  cloudy: { label: "Bewölkt", adjective: "bewölkt", image: "assets/weather-scenes/cloudy.png" },
  rainy: { label: "Regnerisch", adjective: "regnerisch", image: "assets/weather-scenes/rainy.png" },
  windy: { label: "Windig", adjective: "windig", image: "assets/weather-scenes/windy.png" },
  cold: { label: "Kalt", adjective: "kalt", image: "assets/weather-scenes/cold.png" },
  warm: { label: "Warm", adjective: "warm", image: "assets/weather-scenes/warm.png" },
  hot: { label: "Heiß", adjective: "heiß", image: "assets/weather-scenes/hot.png" },
  snowy: { label: "Verschneit", adjective: "verschneit", image: "assets/weather-scenes/snowy.png" },
});

const weatherKeys = ["sunny", "cloudy", "rainy", "windy", "cold", "warm", "hot", "snowy"];
const dayLabels = { Monday: "Montag", Tuesday: "Dienstag", Wednesday: "Mittwoch", Thursday: "Donnerstag", Friday: "Freitag", Saturday: "Samstag", Sunday: "Sonntag" };
const monthLabels = { December: "Dezember", January: "Januar", February: "Februar", March: "März", April: "April", May: "Mai", June: "Juni", July: "Juli", August: "August", September: "September", October: "Oktober", November: "November" };
const moodLabels = { Great: "Sehr gut", Happy: "Gut", Excited: "Aufgeregt", Sleepy: "Schläfrig", Okay: "Ganz okay", Tired: "Müde", Sad: "Traurig", Bored: "Gelangweilt" };
const moodSentences = { Great: "Mir geht es sehr gut.", Happy: "Mir geht es gut.", Excited: "Ich bin aufgeregt.", Sleepy: "Ich bin schläfrig.", Okay: "Mir geht es ganz okay.", Tired: "Ich bin müde.", Sad: "Ich bin traurig.", Bored: "Ich bin gelangweilt." };
const dayGoingSentences = { great: "Es ist ein toller Tag!", good: "Es ist ein guter Tag!", busy: "Es ist ein stressiger Tag!", relaxing: "Es ist ein entspannter Tag!" };

const weatherOptions = document.querySelectorAll(".weather-option");
const dayOptions = document.querySelectorAll(".day-option");
const monthOptions = document.querySelectorAll(".month-option");
const weatherScreen = document.querySelector("#weather-screen");
const dayScreen = document.querySelector("#day-screen");
const monthScreen = document.querySelector("#month-screen");
const dateScreen = document.querySelector("#date-screen");
const summaryScreen = document.querySelector("#summary-screen");
const moodScreen = document.querySelector("#mood-screen");
const weatherNext = document.querySelector("#weather-next");
const weatherBack = document.querySelector("#weather-back");
const dayNext = document.querySelector("#day-next");
const monthNext = document.querySelector("#month-next");
const dateNext = document.querySelector("#date-next");
const dayBack = document.querySelector("#day-back");
const monthBack = document.querySelector("#month-back");
const dateBack = document.querySelector("#date-back");
const summaryBack = document.querySelector("#summary-back");
const dayGoingNext = document.querySelector("#day-going-next");
const startAgain = document.querySelector("#start-again");
const moodDone = document.querySelector("#mood-done");
const calendarMonth = document.querySelector("#calendar-month");
const dateGrid = document.querySelector("#date-grid");
const datePreview = document.querySelector("#date-preview");
const previewMonth = document.querySelector("#preview-month");
const previewNumber = document.querySelector("#preview-number");
const previewSuffix = document.querySelector("#preview-suffix");
const dayGoingOptions = document.querySelectorAll(".day-going-option");
const dayGoingContent = document.querySelector(".day-going-content");
const finalSummary = document.querySelector("#final-summary");
const summaryDay = document.querySelector("#summary-day");
const summaryMonth = document.querySelector("#summary-month");
const summaryNumber = document.querySelector("#summary-number");
const summarySuffix = document.querySelector("#summary-suffix");
const summaryWeatherArt = document.querySelector("#summary-weather-art");
const summaryWeatherLabel = document.querySelector("#summary-weather-label");
const summaryDayGoing = document.querySelector("#summary-day-going");
const spokenDateHelper = document.querySelector("#spoken-date-helper");
const moodOptions = document.querySelectorAll(".mood-option");
const readinessOptions = document.querySelectorAll(".readiness-option");
const progress = document.querySelector("#progress");
const progressCount = document.querySelector("#progress-count");
const progressDots = document.querySelectorAll(".progress-dots i");
const moodHelper = document.querySelector("#mood-helper");
const weatherHelper = document.querySelector("#weather-helper");
const dayHelper = document.querySelector("#day-helper");
const monthHelper = document.querySelector("#month-helper");
const dateHelper = document.querySelector("#date-helper");

function updateProgress(screenNumber) {
  progressCount.textContent = `${screenNumber} / ${appState.totalScreens}`;
  progress.setAttribute("aria-label", `Schritt ${screenNumber} von ${appState.totalScreens}`);
  progressDots.forEach((dot, index) => {
    dot.classList.toggle("active", index === screenNumber - 1);
  });
}

function showScreen(nextScreen, previousScreen, screenNumber) {
  previousScreen.classList.remove("screen--active");
  previousScreen.classList.add("screen--leaving");
  previousScreen.setAttribute("aria-hidden", "true");
  previousScreen.inert = true;

  nextScreen.classList.add("screen--active");
  nextScreen.removeAttribute("aria-hidden");
  nextScreen.inert = false;
  appState.currentScreen = screenNumber;
  updateProgress(screenNumber);

  window.setTimeout(() => previousScreen.classList.remove("screen--leaving"), 480);
}

function getDaysInMonth(month) {
  if (month === "February") return 28;
  if (["April", "June", "September", "November"].includes(month)) return 30;
  return 31;
}

function getOrdinal(number) {
  const remainder100 = number % 100;
  if (remainder100 >= 11 && remainder100 <= 13) return `${number}th`;

  const suffixes = { 1: "st", 2: "nd", 3: "rd" };
  return `${number}${suffixes[number % 10] || "th"}`;
}

function getGermanOrdinalWord(number) {
  const words = ["", "erste", "zweite", "dritte", "vierte", "fünfte", "sechste", "siebte", "achte", "neunte", "zehnte", "elfte", "zwölfte", "dreizehnte", "vierzehnte", "fünfzehnte", "sechzehnte", "siebzehnte", "achtzehnte", "neunzehnte", "zwanzigste", "einundzwanzigste", "zweiundzwanzigste", "dreiundzwanzigste", "vierundzwanzigste", "fünfundzwanzigste", "sechsundzwanzigste", "siebenundzwanzigste", "achtundzwanzigste", "neunundzwanzigste", "dreißigste", "einunddreißigste"];
  return words[number] || "";
}

function updateDatePreview() {
  const hasSelectedDate = appState.selectedDate !== null;
  datePreview.hidden = !hasSelectedDate;

  if (!hasSelectedDate) {
    dateHelper.textContent = "Heute ist der ...";
    return;
  }

  previewMonth.textContent = monthLabels[appState.selectedMonth];
  previewNumber.textContent = appState.selectedDate;
  previewSuffix.textContent = ".";
  const spokenDate = `Heute ist der ${getGermanOrdinalWord(appState.selectedDate)} ${monthLabels[appState.selectedMonth]}.`;
  dateHelper.textContent = spokenDate;
  datePreview.setAttribute("aria-label", spokenDate);
}

function selectDate(date, button) {
  appState.selectedDate = date;
  dateGrid.querySelectorAll(".date-option").forEach((option) => {
    const isSelected = option === button;
    option.classList.toggle("selected", isSelected);
    option.setAttribute("aria-pressed", String(isSelected));
  });
  updateDatePreview();
  dateNext.hidden = false;
}

function renderDateGrid() {
  const daysInMonth = getDaysInMonth(appState.selectedMonth);
  calendarMonth.textContent = monthLabels[appState.selectedMonth];
  dateGrid.replaceChildren();

  for (let date = 1; date <= daysInMonth; date += 1) {
    const button = document.createElement("button");
    const isSelected = date === appState.selectedDate;
    button.type = "button";
    button.className = `date-option${isSelected ? " selected" : ""}`;
    button.textContent = date;
    button.setAttribute("aria-label", `${date}. ${monthLabels[appState.selectedMonth]}`);
    button.setAttribute("aria-pressed", String(isSelected));
    button.addEventListener("click", () => selectDate(date, button));
    dateGrid.append(button);
  }

  updateDatePreview();
  dateNext.hidden = appState.selectedDate === null;
}

function renderSummary() {
  const selectedWeather = weatherConfig[state.weather];
  summaryDay.textContent = dayLabels[appState.selectedDay];
  summaryMonth.textContent = monthLabels[appState.selectedMonth];
  summaryNumber.textContent = appState.selectedDate;
  summarySuffix.textContent = ".";
  summaryWeatherLabel.textContent = selectedWeather.label;
  summaryWeatherLabel.classList.toggle("long", selectedWeather.label.length > 10);
  summaryWeatherArt.src = selectedWeather.image;
  summaryWeatherArt.alt = `Wetter: ${selectedWeather.label}`;
  summaryDayGoing.textContent = dayGoingSentences[state.dayGoing];
  spokenDateHelper.textContent = `Heute ist ${dayLabels[appState.selectedDay]}, der ${getGermanOrdinalWord(appState.selectedDate)} ${monthLabels[appState.selectedMonth]}. Heute ist es ${selectedWeather.adjective}. ${dayGoingSentences[state.dayGoing]}`;
}

document.querySelector("#winter-title").textContent = "WINTER";
document.querySelector("#spring-title").textContent = "FRÜHLING";
document.querySelector("#summer-title").textContent = "SOMMER";
document.querySelector("#autumn-title").textContent = "HERBST";

dayOptions.forEach((option) => {
  option.querySelector(".day-orb span").textContent = dayLabels[option.dataset.day];
});

monthOptions.forEach((option) => {
  option.querySelector("span").textContent = monthLabels[option.dataset.month];
});

moodOptions.forEach((option) => {
  option.querySelector(".mood-label").textContent = moodLabels[option.dataset.mood];
});

weatherOptions.forEach((option, index) => {
  option.dataset.weather = weatherKeys[index];
  const weather = weatherConfig[option.dataset.weather];
  const artwork = option.querySelector(".glass-sphere");
  const label = option.querySelector(".weather-label");
  artwork.replaceChildren();
  artwork.style.backgroundImage = `url("${weather.image}")`;
  label.textContent = weather.label;

  option.addEventListener("click", () => {
    state.weather = option.dataset.weather;
    appState.selectedWeather = state.weather;
    weatherHelper.textContent = `Heute ist es ${weather.adjective}.`;

    weatherOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    weatherNext.hidden = false;
  });
});

weatherBack.addEventListener("click", () => showScreen(moodScreen, weatherScreen, 1));
weatherNext.addEventListener("click", () => showScreen(dayScreen, weatherScreen, 3));
dayBack.addEventListener("click", () => showScreen(weatherScreen, dayScreen, 2));
dayNext.addEventListener("click", () => showScreen(monthScreen, dayScreen, 4));
monthBack.addEventListener("click", () => showScreen(dayScreen, monthScreen, 3));
monthNext.addEventListener("click", () => {
  renderDateGrid();
  showScreen(dateScreen, monthScreen, 5);
});
dateBack.addEventListener("click", () => showScreen(monthScreen, dateScreen, 4));
dateNext.addEventListener("click", () => {
  showScreen(summaryScreen, dateScreen, 6);
});
summaryBack.addEventListener("click", () => {
  if (!finalSummary.hidden) {
    finalSummary.hidden = true;
    dayGoingContent.hidden = false;
    startAgain.hidden = true;
    dayGoingNext.hidden = !state.dayGoing;
    summaryScreen.setAttribute("aria-labelledby", "day-going-title");
    return;
  }
  showScreen(dateScreen, summaryScreen, 5);
});

dayGoingOptions.forEach((option) => {
  option.addEventListener("click", () => {
    state.dayGoing = option.dataset.dayGoing;
    dayGoingOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
    dayGoingNext.hidden = false;
  });
});

dayGoingNext.addEventListener("click", () => {
  renderSummary();
  dayGoingContent.hidden = true;
  finalSummary.hidden = false;
  dayGoingNext.hidden = true;
  startAgain.hidden = false;
  summaryScreen.setAttribute("aria-labelledby", "summary-title");
});

startAgain.addEventListener("click", () => {
  Object.assign(state, {
    currentScreen: 1,
    weather: null,
    selectedWeather: null,
    selectedDay: null,
    selectedMonth: null,
    selectedDate: null,
    mood: null,
    lessonReady: null,
    dayGoing: null,
  });
  [weatherOptions, dayOptions, monthOptions, moodOptions, readinessOptions, dayGoingOptions].forEach((options) => {
    options.forEach((option) => {
      option.classList.remove("selected");
      option.setAttribute("aria-pressed", "false");
    });
  });
  weatherNext.hidden = true;
  dayNext.hidden = true;
  monthNext.hidden = true;
  dateNext.hidden = true;
  moodDone.hidden = true;
  dayGoingNext.hidden = true;
  startAgain.hidden = true;
  finalSummary.hidden = true;
  dayGoingContent.hidden = false;
  moodHelper.textContent = "Mir geht es ... / Ich bin ...";
  weatherHelper.textContent = "Heute ist es ...";
  dayHelper.textContent = "Heute ist ...";
  monthHelper.textContent = "Es ist ...";
  dateHelper.textContent = "Heute ist der ...";
  summaryScreen.setAttribute("aria-labelledby", "day-going-title");
  showScreen(moodScreen, summaryScreen, 1);
});

function updateDoneAvailability() {
  moodDone.hidden = !(state.mood && state.lessonReady);
}

moodOptions.forEach((option) => {
  option.addEventListener("click", () => {
    state.mood = option.dataset.mood;
    moodHelper.textContent = moodSentences[state.mood];

    moodOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    updateDoneAvailability();
  });
});

readinessOptions.forEach((option) => {
  option.addEventListener("click", () => {
    state.lessonReady = option.dataset.ready;

    readinessOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    updateDoneAvailability();
  });
});

moodDone.addEventListener("click", () => showScreen(weatherScreen, moodScreen, 2));

dayOptions.forEach((option) => {
  option.addEventListener("click", () => {
    appState.selectedDay = option.dataset.day;
    dayHelper.textContent = `Heute ist ${dayLabels[appState.selectedDay]}.`;

    dayOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    dayNext.hidden = false;
  });
});

monthOptions.forEach((option) => {
  option.addEventListener("click", () => {
    appState.selectedMonth = option.dataset.month;
    monthHelper.textContent = `Es ist ${monthLabels[appState.selectedMonth]}.`;
    const daysInMonth = getDaysInMonth(appState.selectedMonth);
    if (appState.selectedDate > daysInMonth) {
      appState.selectedDate = null;
      dateNext.hidden = true;
      updateDatePreview();
    }

    monthOptions.forEach((item) => {
      const isSelected = item === option;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    monthNext.hidden = false;
  });
});

// Short, non-interactive fairy-dust trail behind fine pointers.
function initializeMagicCursorTrail() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");
  const layer = document.querySelector("#magic-cursor-layer");
  if (!layer || reducedMotion.matches || coarsePointer.matches) return;

  const colors = ["#ffffff", "#dff6ff", "#c9d7ff", "#dfc9ff", "#ffd6f2"];
  const activeParticles = new Set();
  const maximumParticles = 100;
  let previousPoint = null;
  let pendingPoint = null;
  let animationFrame = 0;
  let lastSpawnTime = 0;

  function createParticle(x, y, forcedType, spread = 0) {
    if (activeParticles.size >= maximumParticles) return;

    const roll = Math.random();
    const type = forcedType || (roll < .75 ? "dot" : roll < .95 ? "spark" : "star");
    const size = type === "dot" ? 2 + Math.random() * 2 : type === "spark" ? 3 + Math.random() * 3 : 7 + Math.random() * 3;
    const particle = document.createElement("i");
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * spread;
    const lifetime = 450 + Math.random() * 300;

    particle.className = `magic-cursor-particle magic-cursor-${type}`;
    particle.style.left = `${x + Math.cos(angle) * radius}px`;
    particle.style.top = `${y + Math.sin(angle) * radius}px`;
    particle.style.setProperty("--magic-size", `${size}px`);
    particle.style.setProperty("--magic-color", colors[Math.floor(Math.random() * colors.length)]);
    particle.style.setProperty("--magic-life", `${lifetime}ms`);
    particle.style.setProperty("--magic-drift-x", `${-5 + Math.random() * 10}px`);
    particle.style.setProperty("--magic-drift-y", `${-5 - Math.random() * 10}px`);
    particle.addEventListener("animationend", () => {
      activeParticles.delete(particle);
      particle.remove();
    }, { once: true });
    activeParticles.add(particle);
    layer.append(particle);
  }

  function drawTrail(time) {
    animationFrame = 0;
    if (!pendingPoint) return;
    if (!previousPoint) {
      previousPoint = pendingPoint;
      return;
    }

    const dx = pendingPoint.x - previousPoint.x;
    const dy = pendingPoint.y - previousPoint.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 5 || time - lastSpawnTime < 28) return;

    const trailDistance = Math.min(distance, 120);
    const startX = pendingPoint.x - (dx / distance) * trailDistance;
    const startY = pendingPoint.y - (dy / distance) * trailDistance;
    const count = Math.min(3, Math.max(1, Math.floor(distance / 22)));
    for (let index = 0; index < count; index += 1) {
      const progress = (index + .35) / (count + .8);
      createParticle(
        startX + (pendingPoint.x - startX) * progress,
        startY + (pendingPoint.y - startY) * progress,
      );
    }

    previousPoint = pendingPoint;
    lastSpawnTime = time;
  }

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    pendingPoint = { x: event.clientX, y: event.clientY };
    if (!animationFrame) animationFrame = requestAnimationFrame(drawTrail);
  }, { passive: true });

  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const amount = 4 + Math.floor(Math.random() * 3);
    for (let index = 0; index < amount; index += 1) {
      createParticle(event.clientX, event.clientY, index === 0 ? "star" : undefined, 10 + Math.random() * 15);
    }
  }, { passive: true });
}

initializeMagicCursorTrail();
