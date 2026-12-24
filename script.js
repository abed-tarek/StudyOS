/* ========================================
   STUDYOS
   MAIN JAVASCRIPT
======================================== */

/* ========================================
   SUBJECTS
======================================== */

const subjects = [
  ["Math", "🌌", "Algebra, calculus & geometry"],

  ["Physics", "⚡", "Mechanics, electricity & waves"],

  ["Chemistry", "🧪", "Organic, inorganic & physical"],

  ["English", "💎", "Reading, writing & language"],

  ["Arabic", "🪶", "نحو، أدب، قراءة وبلاغة"],
];

/* ========================================
   LESSON DATABASE
======================================== */

const lessons = [
  /* ================= PHYSICS ================= */

  [
    "Physics",
    "Chapter 1 — Session 1 (Part 1)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/778bb29e-a38f-420b-808d-328bbe643997",
  ],

  [
    "Physics",
    "Chapter 1 — Session 1 (Part 2)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/fa72c13c-78e8-4939-968a-f006b0599c74",
  ],

  [
    "Physics",
    "Chapter 1 — Session 1 (Part 3)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/500b6ddf-4510-424a-9816-cbaaf9b1a4fc",
  ],

  [
    "Physics",
    "Chapter 1 — Session 1 (Part 4)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/d25bf7e4-ac10-4092-b0c8-b3a4d9c01db1",
  ],

  [
    "Physics",
    "Chapter 1 — Session 2 (Part 1)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/3ead1b7e-7ea9-48ee-9273-af67db708360",
  ],

  [
    "Physics",
    "Chapter 1 — Session 2 (Part 2)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/e2f9c4af-1c2f-4168-b1cd-242614478d13",
  ],

  [
    "Physics",
    "Chapter 1 — Session 2 (Part 3)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/7065196a-1d50-4a91-b579-c034fc639550",
  ],

  [
    "Physics",
    "Chapter 1 — Session 3 (Part 1)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/fa665e63-c91c-4094-b317-2259e20b276e",
  ],

  [
    "Physics",
    "Chapter 1 — Session 3 (Part 2)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/38ecdb9b-9240-44d4-99d3-2e2682cbd4c3",
  ],

  [
    "Physics",
    "Chapter 1 — Session 3 (Part 3)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/a1f03c0b-5c82-433e-8721-84dab6f9f8e5",
  ],

  [
    "Physics",
    "Chapter 1 — Session 4 (Part 1)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/1bb09037-4280-4a18-bb81-70b574ea32c2",
  ],

  [
    "Physics",
    "Chapter 1 — Session 4 (Part 2)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/17a79553-80b0-4dd6-93c9-4d14d2a0263c",
  ],

  [
    "Physics",
    "Chapter 1 — Session 4 (Part 3)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/cd3678dd-26d3-4ff2-942c-9a0863539220",
  ],

  [
    "Physics",
    "Chapter 1 — Session 5 (Part 1)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/98dc9bea-b20c-4f1d-97a1-1d6c7d4a45b5",
  ],

  [
    "Physics",
    "Chapter 1 — Session 5 (Part 2)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/d1266712-8060-42ba-9443-ffe2d753b635",
  ],

  [
    "Physics",
    "Chapter 1 — Session 6 (Part 1)",
    "Video",
    "",
    "https://iframe.mediadelivery.net/embed/159923/0354b97d-56dc-41f3-8473-84f7fec6bd56",
  ],

  /* ================= MATH ================= */

  [
    "Math",
    "Chapter 1 — Session 1 (Part 1)",
    "Video",
    "",
    "https://www.youtube.com/embed/PlBbG5erYHw",
  ],

  [
    "Math",
    "Chapter 1 — Session 1 (Part 2)",
    "Video",
    "",
    "https://www.youtube.com/embed/WA1I5plJFEo",
  ],

  [
    "Math",
    "Chapter 1 — Session 2",
    "Video",
    "",
    "https://player.vimeo.com/video/1223306027?h=cb7151aa05",
  ],

  [
    "Math",
    "Chapter 1 — Session 3",
    "Video",
    "",
    "https://player.vimeo.com/video/1224218470?h=03c3d12e1b&autoplay=0&playsinline=1",
  ],

  [
    "Math",
    "Chapter 1 — Revision",
    "Revision",
    "",
    "https://player.vimeo.com/video/1225023885?h=bb3d4ead29",
  ],

  [
    "Math",
    "Chapter 2 — Session 1 (Part 1)",
    "Video",
    "",
    "https://player.vimeo.com/video/1227713343?h=be0b60db60",
  ],

  [
    "Math",
    "Chapter 2 — Session 1 (Part 2)",
    "Video",
    "",
    "https://player.vimeo.com/video/1228141499?h=b294d1d757",
  ],

  [
    "Math",
    "Chapter 2 — Session 1 (Part 3)",
    "Video",
    "",
    "https://player.vimeo.com/video/1229872487?h=a52cbfcc5d",
  ],

  [
    "Math",
    "Chapter 2 — Session 2",
    "Video",
    "",
    "https://player.vimeo.com/video/1231219787?h=cbcf6ba189",
  ],

  /* ================= TEACHER PORTALS ================= */

  [
    "Arabic",
    "Teacher Portal",
    "Course Library",
    "Mr. Mohamed Salah",
    "https://bassthalk.com/userprofile/courses",
  ],

  [
    "English",
    "Teacher Portal",
    "Course Library",
    "Mr. Ahmed Tarek",
    "https://ahmed-tarek.net/userprofile/courses/platform",
  ],

  [
    "Chemistry",
    "Teacher Portal",
    "Course Library",
    "Mr. Abd Elwahab",
    "https://youchem.up.railway.app/student-dashboard",
  ],
];

const builtInLessons = lessons.slice();

// These local values are read only to migrate data from the previous version.
let savedLessons = [];
let deletedBuiltInLessons = [];
let legacyCompletedTitles = [];
try {
  const storedDeletedLessons = JSON.parse(
    localStorage.getItem("studyos_deleted_builtin_lessons") || "[]",
  );
  if (Array.isArray(storedDeletedLessons)) {
    deletedBuiltInLessons = storedDeletedLessons.filter(
      (lessonKey) => typeof lessonKey === "string",
    );
  }

  const storedLessons = JSON.parse(
    localStorage.getItem("studyos_lessons") || "[]",
  );
  if (Array.isArray(storedLessons)) {
    savedLessons = storedLessons.filter(
      (lesson) => Array.isArray(lesson) && lesson.length >= 5,
    );
    lessons.push(...savedLessons);
  }
  const storedCompleted = JSON.parse(
    localStorage.getItem("studyos_completed") || "[]",
  );
  if (Array.isArray(storedCompleted)) legacyCompletedTitles = storedCompleted;
} catch (error) {
  console.warn("Could not read legacy StudyOS data", error);
}
const legacySavedLessons = savedLessons.slice();

/* ========================================
   STORAGE
======================================== */

let completed = new Set();
let completionRecords = [];
let currentUser = null;
// "loading" until the signed-in account's lessons and tasks have arrived.
let studyDataState = "loading";
let supabaseClient = null;
let databaseRecords = [];
let studyTasks = [];
let weeklyPlanRows = [];
let lessonRows = [];
let ownedLessonIds = new Set();
let lessonOwnershipAvailable = false;
let ownedChapterKeys = new Set();
let lessonChapterRows = [];
let isCatalogEditor = false;
let catalogManagementAvailable = false;
let chapterModalDraft = null;
let lessonIdsByKey = new Map();
let lessonChapterByKey = new Map();
let hiddenLessonIds = new Set();
let archivedLessonKeys = new Set();
let collapsedLessonChapters = new Set();
let initializedLessonChapters = new Set();
let authStateGeneration = 0;
let backendErrorMessage = "";
let authMode = "signin";
let editingLessonId = null;
let tutorConversation = [];
let tutorLoading = false;
let tutorRequestVersion = 0;

let currentVideoUrl = "";

const FOCUS_TIMER_PRESETS = {
  focus: { label: "Focus", minutes: 25 },
  shortBreak: { label: "Short Break", minutes: 5 },
  longBreak: { label: "Long Break", minutes: 15 },
};

let focusTimer = {
  mode: "focus",
  remainingMs: FOCUS_TIMER_PRESETS.focus.minutes * 60 * 1000,
  deadline: null,
  intervalId: null,
  completionHandled: false,
  listenersInitialized: false,
};
let focusAudioContext = null;
let focusNotificationPromptAttempted = false;

/* ========================================
   HELPERS
======================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

const SUPABASE_URL = "https://wskrspqpwbidccbnpfmm.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_1e0H0ux_jFoLE5tqONMmuw_QySBhIg7";
const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function safeLessonUrl(value) {
  try {
    const url = new URL(String(value || ""));
    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password
    ) {
      return "";
    }
    return url.href;
  } catch {
    return "";
  }
}

/* ========================================
   TOAST
======================================== */

function toast(message = "Saved") {
  const element = $("#toast");

  element.textContent = message;

  element.classList.add("show");

  setTimeout(() => {
    element.classList.remove("show");
  }, 1800);
}

function lessonArrayKey(lesson) {
  return JSON.stringify([
    lesson[0] || "",
    lesson[1] || "",
    lesson[2] || "",
    lesson[3] || "",
    lesson[4] || "",
  ]);
}

function lessonRowKey(lesson) {
  return lessonArrayKey([
    lesson.subject,
    lesson.title,
    lesson.lesson_type,
    lesson.teacher,
    lesson.video_url,
  ]);
}

function lessonArrayFromRow(lesson) {
  return [
    lesson.subject,
    lesson.title,
    lesson.lesson_type,
    lesson.teacher || "",
    lesson.video_url || "",
  ];
}

function lessonId(lesson) {
  return lessonIdsByKey.get(lessonArrayKey(lesson)) || null;
}

function normalizeChapterName(value) {
  return String(value || "").trim().replace(/\s+/g, " ");
}

function lessonChapter(lesson) {
  const key = lessonArrayKey(lesson);
  if (lessonChapterByKey.has(key)) {
    return lessonChapterByKey.get(key) || "Uncategorized";
  }
  return (
    normalizeChapterName(String(lesson[1] || "").match(/^Chapter\s+\d+/i)?.[0]) ||
    "Uncategorized"
  );
}

function isLessonHidden(lesson) {
  const id = lessonId(lesson);
  const isBuiltIn = builtInLessons.some(
    (builtInLesson) => lessonArrayKey(builtInLesson) === lessonArrayKey(lesson),
  );
  return (
    archivedLessonKeys.has(catalogIdentityKey(lesson[0], lesson[1], lesson[4])) ||
    (id && hiddenLessonIds.has(id)) ||
    (isBuiltIn && deletedBuiltInLessons.includes(lessonArrayKey(lesson)))
  );
}

function catalogIdentityKey(subject, title, videoUrl) {
  return JSON.stringify([
    String(subject || "").trim().toLocaleLowerCase(),
    String(title || "").trim().replace(/\s+/g, " ").toLocaleLowerCase(),
    String(videoUrl || "").trim(),
  ]);
}

function visibleLessons() {
  return lessons.filter((lesson) => !isLessonHidden(lesson));
}

function setBackendNotice(message = "", kind = "info") {
  backendErrorMessage = kind === "error" ? message : "";
  const notice = $("#backendNotice");
  notice.textContent = message;
  notice.className = `backend-notice ${kind}`;
  notice.hidden = !message;
}

function friendlyBackendError(error) {
  const message = String(error?.message || "");
  if (
    error?.code === "42P01" ||
    error?.code === "PGRST205" ||
    /does not exist|schema cache/i.test(message)
  ) {
    return "StudyOS tables are not set up yet. Run supabase/schema.sql and supabase/seed_lessons.sql in the Supabase SQL Editor.";
  }
  if (/Failed to fetch|NetworkError|fetch/i.test(message)) {
    return "Supabase could not be reached. Check your connection and the Supabase project URL.";
  }
  return message || "The request could not be completed. Please try again.";
}

function isMissingBackendObject(error) {
  return (
    error?.code === "42P01" ||
    error?.code === "42883" ||
    error?.code === "PGRST202" ||
    error?.code === "PGRST205" ||
    /does not exist|not found|schema cache/i.test(String(error?.message || ""))
  );
}

function reportBackendError(action, error) {
  console.error(`${action}:`, error);
  const message = friendlyBackendError(error);
  setBackendNotice(message, "error");
  toast(message);
}

function requireSignedIn() {
  if (currentUser) return true;
  setBackendNotice("Sign in to save and sync your personal study data.");
  openModal("authModal");
  return false;
}

function openModal(id) {
  const modal = $("#" + id);
  if (!modal) return;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  modal.querySelector("input:not([type=hidden]), select, textarea")?.focus();
}

function closeModal(id) {
  const modal = $("#" + id);
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

function updateAuthUI() {
  const signedIn = Boolean(currentUser);
  $("#authUserLabel").textContent = signedIn
    ? currentUser.email || "Signed in"
    : "Signed out";
  $("#authButton").hidden = signedIn;
  $("#signOutButton").hidden = !signedIn;
  $("#authButton").textContent = "Sign in / Sign up";
  updateCatalogManagementControls();
  if (!backendErrorMessage) {
    setBackendNotice(
      signedIn
        ? "Your study data is syncing with Supabase."
        : "Sign in to sync your progress, tasks, and study records across devices.",
    );
  }
}

function updateCatalogManagementControls() {
  const unavailableForSignedInUser =
    Boolean(currentUser) && !catalogManagementAvailable;
  for (const selector of ["#lessonAdd", "#lessonChapterAdd"]) {
    const button = $(selector);
    if (!button) continue;
    button.disabled = unavailableForSignedInUser;
    button.title = unavailableForSignedInUser
      ? "Secure catalog services are not installed yet. Lesson management is temporarily unavailable."
      : "";
  }
}

function setCurrentUser(user) {
  const previousUserId = currentUser?.id || null;
  const nextUserId = user?.id || null;
  currentUser = user;
  if (nextUserId !== previousUserId) {
    authStateGeneration += 1;
    studyDataState = "loading";
    ownedLessonIds = new Set();
    lessonOwnershipAvailable = false;
    ownedChapterKeys = new Set();
    lessonChapterRows = [];
    isCatalogEditor = false;
    catalogManagementAvailable = false;
    lessonRows = [];
    lessonIdsByKey = new Map();
    lessonChapterByKey = new Map();
    hiddenLessonIds = new Set();
    archivedLessonKeys = new Set();
    savedLessons = user ? [] : legacySavedLessons.slice();
    lessons.splice(0, lessons.length, ...builtInLessons, ...savedLessons);
    renderSubjects();
    renderLessons();
  }
}

function captureAuthContext() {
  return {
    generation: authStateGeneration,
    userId: currentUser?.id || null,
  };
}

function isCurrentAuthContext(context) {
  return (
    context.generation === authStateGeneration &&
    context.userId === (currentUser?.id || null)
  );
}

function initSupabase() {
  if (!window.supabase?.createClient) {
    setBackendNotice(
      "Supabase could not load. Check your connection; lesson browsing and theme settings are still available.",
      "error",
    );
    return;
  }

  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
  );

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    setCurrentUser(session?.user || null);
    const authContext = captureAuthContext();
    updateAuthUI();
    window.setTimeout(() => {
      handleAuthStateChange(authContext).catch((error) => {
        if (isCurrentAuthContext(authContext)) {
          reportBackendError("Loading account data", error);
        }
      });
    }, 0);
  });

  const requestGeneration = authStateGeneration;
  loadCurrentUser().catch((error) => {
    if (requestGeneration === authStateGeneration) {
      reportBackendError("Checking sign-in", error);
    }
  });
}

let loadedUserId;
let loadedAuthGeneration;

async function loadCurrentUser() {
  const requestGeneration = authStateGeneration;
  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    if (requestGeneration === authStateGeneration) throw error;
    return;
  }
  if (requestGeneration !== authStateGeneration) return;
  setCurrentUser(data.session?.user || null);
  const authContext = captureAuthContext();
  updateAuthUI();
  await handleAuthStateChange(authContext);
}

async function handleAuthStateChange(authContext = captureAuthContext()) {
  if (!isCurrentAuthContext(authContext)) return;
  updateAuthUI();
  const nextUserId = authContext.userId;
  if (
    nextUserId === loadedUserId &&
    authContext.generation === loadedAuthGeneration
  ) return;
  tutorRequestVersion += 1;
  setTutorBusy(false);
  tutorConversation = [];
  renderTutorConversation();
  $("#tutorStatus").textContent = "Ask a question to get started.";
  loadedUserId = nextUserId;
  loadedAuthGeneration = authContext.generation;

  // Clear account-scoped state before awaiting another account's data.
  completed = new Set();
  completionRecords = [];
  studyDataState = "loading";
  databaseRecords = [];
  studyTasks = [];
  weeklyPlanRows = [];
  lessonRows = [];
  ownedLessonIds = new Set();
  lessonOwnershipAvailable = false;
  ownedChapterKeys = new Set();
  lessonChapterRows = [];
  isCatalogEditor = false;
  catalogManagementAvailable = false;
  lessonIdsByKey = new Map();
  hiddenLessonIds = new Set();
  archivedLessonKeys = new Set();
  savedLessons = currentUser ? [] : legacySavedLessons.slice();
  lessons.splice(0, lessons.length, ...builtInLessons, ...savedLessons);
  renderSubjects();
  renderLessons();
  renderDatabase();
  renderToday();
  renderCalendar();
  updatePlanStats();
  updateCatalogManagementControls();

  if (!currentUser) {
    try {
      const missingFallbackCount = await loadLessonCatalog(authContext);
      if (!isCurrentAuthContext(authContext)) return;
      renderSubjects();
      renderLessons();
      renderDatabase();
      renderToday();
      renderCalendar();
      updatePlanStats();
      setBackendNotice(
        missingFallbackCount
          ? `Shared lesson catalog loaded. ${missingFallbackCount} built-in lesson${missingFallbackCount === 1 ? " is" : "s are"} shown from the local fallback because they are not in Supabase yet.`
          : "Shared lesson catalog loaded. Sign in to save private progress and study data.",
        "info",
      );
    } catch (error) {
      if (!isCurrentAuthContext(authContext)) return;
      renderSubjects();
      renderLessons();
      reportBackendError("Loading the shared lesson library", error);
      loadedUserId = undefined;
      loadedAuthGeneration = undefined;
    }
    return;
  }

  try {
    let lessonOwnershipError = null;
    try {
      if (!(await loadMyLessonIds(authContext))) return;
    } catch (error) {
      if (!isCurrentAuthContext(authContext)) return;
      lessonOwnershipError = error;
      ownedLessonIds = new Set();
    }
    let catalogAccessError = null;
    if (!lessonOwnershipError) {
      try {
        if (!(await loadCatalogAccess(authContext))) return;
      } catch (error) {
        if (!isCurrentAuthContext(authContext)) return;
        catalogAccessError = error;
        isCatalogEditor = false;
        ownedChapterKeys = new Set();
      }
    }

    let missingFallbackCount = await loadLessonCatalog(authContext);
    if (!isCurrentAuthContext(authContext)) return;
    if (!lessonOwnershipError && catalogManagementAvailable) {
      if (!(await migrateLegacyLessons(authContext))) return;
      missingFallbackCount = await loadLessonCatalog(authContext);
      if (!isCurrentAuthContext(authContext)) return;
    }
    renderSubjects();
    renderLessons();
    if (!(await migrateLegacyHiddenLessons(authContext))) return;
    if (!(await loadHiddenLessons(authContext))) return;
    if (!(await migrateLegacyCompletions(authContext))) return;
    if (!(await loadCompletedLessons(authContext))) return;
    if (!(await loadStudyRecords(authContext))) return;
    if (!(await loadTasks(authContext))) return;
    if (!(await loadWeeklyPlan(authContext))) return;
    if (!isCurrentAuthContext(authContext)) return;
    if (!legacyCompletedTitles.length) {
      localStorage.removeItem("studyos_completed");
    }
    if (!deletedBuiltInLessons.length) {
      localStorage.removeItem("studyos_deleted_builtin_lessons");
    }
    if (!lessonOwnershipError && catalogManagementAvailable) {
      localStorage.removeItem("studyos_lessons");
      legacySavedLessons.splice(0);
    }
    studyDataState = "ready";
    renderSubjects();
    renderLessons();
    renderDatabase();
    renderToday();
    renderCalendar();
    updatePlanStats();
    if (lessonOwnershipError) {
      setBackendNotice(
        `Signed in as ${currentUser.email}. Your private study data is synced, but saved-lesson ownership could not be loaded. ${friendlyBackendError(lessonOwnershipError)}`,
        "error",
      );
      loadedUserId = undefined;
      loadedAuthGeneration = undefined;
    } else if (catalogAccessError) {
      setBackendNotice(
        `Signed in as ${currentUser.email}. Personal data is synced, but chapter-management permissions could not be loaded. ${friendlyBackendError(catalogAccessError)}`,
        "error",
      );
    } else if (!catalogManagementAvailable) {
      setBackendNotice(
        `Signed in as ${currentUser.email}. Your private study data is synced. Shared lessons are browseable, but add, edit, archive, and chapter controls stay disabled until the secure catalog migration is installed.`,
        "info",
      );
    } else {
      setBackendNotice(
        missingFallbackCount
          ? `Signed in as ${currentUser.email}. Personal data is synced. ${missingFallbackCount} built-in lesson${missingFallbackCount === 1 ? " is" : "s are"} shown from the local fallback because they are not in Supabase yet.`
          : `Signed in as ${currentUser.email}. Your study data is synced.`,
        "info",
      );
    }
  } catch (error) {
    if (!isCurrentAuthContext(authContext)) return;
    loadedUserId = undefined;
    loadedAuthGeneration = undefined;
    studyDataState = "failed";
    renderUpNext();
    throw error;
  }
}

async function loadMyLessonIds(authContext) {
  if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;

  const { data, error } = await supabaseClient.rpc("my_lesson_ids");
  if (error) {
    if (!isCurrentAuthContext(authContext)) return false;
    const missingRpc =
      error.code === "PGRST202" ||
      error.code === "42883" ||
      /my_lesson_ids.*(not found|does not exist)|schema cache/i.test(
        String(error.message || ""),
      );
    if (missingRpc) {
      throw new Error(
        "The secure lesson-ownership service (my_lesson_ids) is not available. Apply the reviewed database migration before loading signed-in lesson ownership. Lesson owner IDs were not queried directly.",
      );
    }
    throw new Error(
      `Could not load secure lesson ownership IDs: ${friendlyBackendError(error)}`,
    );
  }
  if (!isCurrentAuthContext(authContext)) return false;
  if (!Array.isArray(data)) {
    throw new Error("The secure lesson-ownership service returned an invalid response.");
  }

  const ids = data.map((entry) =>
    typeof entry === "string"
      ? entry
      : entry?.my_lesson_ids ?? entry?.lesson_id,
  );
  if (ids.some((id) => typeof id !== "string" || !id)) {
    throw new Error("The secure lesson-ownership service returned invalid lesson IDs.");
  }

  ownedLessonIds = new Set(ids);
  lessonOwnershipAvailable = true;
  return true;
}

function lessonChapterKey(subject, chapter) {
  return JSON.stringify([
    String(subject || "").trim(),
    normalizeChapterName(chapter).toLocaleLowerCase(),
  ]);
}

async function loadCatalogAccess(authContext) {
  if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;

  const [versionResult, editorResult, chaptersResult] = await Promise.all([
    supabaseClient.rpc("catalog_management_version"),
    supabaseClient.rpc("is_catalog_editor"),
    supabaseClient.rpc("my_lesson_chapters"),
  ]);
  if (!isCurrentAuthContext(authContext)) return false;
  if (
    versionResult.error ||
    editorResult.error ||
    chaptersResult.error
  ) {
    const errors = [versionResult.error, editorResult.error, chaptersResult.error].filter(Boolean);
    if (errors.every(isMissingBackendObject)) {
      catalogManagementAvailable = false;
      isCatalogEditor = false;
      ownedChapterKeys = new Set();
      updateCatalogManagementControls();
      return true;
    }
    throw errors[0];
  }
  if (
    Number(versionResult.data) !== 1 ||
    typeof editorResult.data !== "boolean" ||
    !Array.isArray(chaptersResult.data)
  ) {
    throw new Error("The secure lesson-management service returned invalid data.");
  }

  catalogManagementAvailable = true;
  isCatalogEditor = editorResult.data;
  ownedChapterKeys = new Set(
    chaptersResult.data.map((chapter) =>
      lessonChapterKey(chapter.subject, chapter.name),
    ),
  );
  updateCatalogManagementControls();
  return true;
}

async function migrateLegacyLessons(authContext) {
  for (const lesson of legacySavedLessons) {
    if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;
    const existing = lessonRows.some(
      (row) =>
        ownedLessonIds.has(row.id) &&
        row.subject === lesson[0] &&
        row.title === lesson[1] &&
        (row.video_url || "") === (lesson[4] || ""),
    );
    if (existing) continue;

    const { data, error } = await supabaseClient
      .from("lessons")
      .insert({
        subject: lesson[0],
        chapter: lesson[1].match(/^Chapter\s+\d+/)?.[0] || "",
        title: lesson[1],
        lesson_type: lesson[2],
        teacher: lesson[3] || "",
        video_url: lesson[4] || "",
      })
      .select("id")
      .single();
    if (error) throw error;
    if (!isCurrentAuthContext(authContext)) return false;
    if (!data?.id) throw new Error("The saved lesson was created without returning its ID.");
    ownedLessonIds.add(data.id);
  }
  return isCurrentAuthContext(authContext);
}

function refreshLessonCatalog() {
  lessonIdsByKey = new Map(
    lessonRows.map((row) => [lessonRowKey(row), row.id]),
  );
  lessonChapterByKey = new Map(
    lessonRows.map((row) => [
      lessonRowKey(row),
      normalizeChapterName(row.chapter),
    ]),
  );
  savedLessons = currentUser
    ? lessonRows
        .filter((row) => ownedLessonIds.has(row.id))
        .map(lessonArrayFromRow)
    : legacySavedLessons.slice();

  const databaseKeys = new Set(
    lessonRows.map((row) => catalogIdentityKey(row.subject, row.title, row.video_url)),
  );
  const includedFallbackKeys = new Set();
  const fallbackLessons = builtInLessons.filter((lesson) => {
    const key = catalogIdentityKey(lesson[0], lesson[1], lesson[4]);
    if (databaseKeys.has(key) || includedFallbackKeys.has(key)) return false;
    includedFallbackKeys.add(key);
    return true;
  });

  const catalog = [...fallbackLessons, ...lessonRows.map(lessonArrayFromRow)];
  const includedKeys = new Set([
    ...databaseKeys,
    ...fallbackLessons.map((lesson) => catalogIdentityKey(lesson[0], lesson[1], lesson[4])),
  ]);
  if (!currentUser) {
    for (const lesson of legacySavedLessons) {
      const key = catalogIdentityKey(lesson[0], lesson[1], lesson[4]);
      if (includedKeys.has(key)) continue;
      includedKeys.add(key);
      catalog.push(lesson);
    }
  } else if (!lessonOwnershipAvailable) {
    for (const lesson of legacySavedLessons) {
      const key = catalogIdentityKey(lesson[0], lesson[1], lesson[4]);
      if (includedKeys.has(key)) continue;
      includedKeys.add(key);
      catalog.push(lesson);
    }
  }
  lessons.splice(0, lessons.length, ...catalog);
  return fallbackLessons.length;
}

async function loadLessonCatalog(authContext = captureAuthContext()) {
  if (!isCurrentAuthContext(authContext)) return false;
  const { data, error } = await supabaseClient
    .from("lessons")
    .select("id, subject, chapter, title, lesson_type, teacher, video_url, duration, created_at")
    .order("created_at", { ascending: true });
  if (error) throw error;
  if (!isCurrentAuthContext(authContext)) return false;

  const { data: chapters, error: chapterError } = await supabaseClient
    .from("lesson_chapters")
    .select("subject, name, created_at")
    .order("subject", { ascending: true })
    .order("name", { ascending: true });
  if (chapterError && !isMissingBackendObject(chapterError)) throw chapterError;
  if (!isCurrentAuthContext(authContext)) return false;

  const { data: archivedKeys, error: archiveError } = await supabaseClient.rpc(
    "archived_builtin_lesson_keys",
  );
  if (archiveError && !isMissingBackendObject(archiveError)) throw archiveError;
  if (!isCurrentAuthContext(authContext)) return false;

  lessonRows = data || [];
  lessonChapterRows = chapterError ? [] : chapters || [];
  archivedLessonKeys = new Set(
    (archiveError ? [] : archivedKeys || []).map((row) =>
      catalogIdentityKey(row.subject, row.title, row.video_url),
    ),
  );
  return refreshLessonCatalog();
}

async function migrateLegacyHiddenLessons(authContext) {
  const unresolvedKeys = [];
  for (const key of deletedBuiltInLessons) {
    if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;
    const lesson = lessonRows.find((row) => lessonRowKey(row) === key);
    if (!lesson) {
      unresolvedKeys.push(key);
      continue;
    }
    const { data: existing, error: lookupError } = await supabaseClient
      .from("user_hidden_lessons")
      .select("lesson_id")
      .eq("user_id", authContext.userId)
      .eq("lesson_id", lesson.id)
      .maybeSingle();
    if (lookupError) throw lookupError;
    if (!isCurrentAuthContext(authContext)) return false;
    if (existing) continue;
    const { error } = await supabaseClient.from("user_hidden_lessons").insert({
      user_id: authContext.userId,
      lesson_id: lesson.id,
    });
    if (error) throw error;
    if (!isCurrentAuthContext(authContext)) return false;
  }
  deletedBuiltInLessons = unresolvedKeys;
  if (unresolvedKeys.length) {
    localStorage.setItem(
      "studyos_deleted_builtin_lessons",
      JSON.stringify(unresolvedKeys),
    );
  } else {
    localStorage.removeItem("studyos_deleted_builtin_lessons");
  }
  return isCurrentAuthContext(authContext);
}

async function loadHiddenLessons(authContext) {
  if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;
  const { data, error } = await supabaseClient
    .from("user_hidden_lessons")
    .select("lesson_id")
    .eq("user_id", authContext.userId);
  if (error) throw error;
  if (!isCurrentAuthContext(authContext)) return false;
  hiddenLessonIds = new Set((data || []).map((row) => row.lesson_id));
  return true;
}

async function migrateLegacyCompletions(authContext) {
  const candidatesByTitle = new Map();
  for (const lesson of lessons) {
    if (lesson[2] === "Course Library") continue;
    const title = String(lesson[1] || "");
    if (!candidatesByTitle.has(title)) candidatesByTitle.set(title, []);
    candidatesByTitle.get(title).push({ lesson, id: lessonId(lesson) });
  }

  const progressToMigrate = legacyCompletedTitles
    .map((title) => ({ title, candidates: candidatesByTitle.get(title) || [] }))
    // The old localStorage format kept titles only. A title shared by multiple
    // subjects or videos cannot be attributed safely, so keep it for recovery.
    .filter(({ candidates }) => candidates.length === 1 && candidates[0].id);
  const migratedTitles = new Set();
  for (const { title, candidates } of progressToMigrate) {
    if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;
    const id = candidates[0].id;
    const { data: existing, error: lookupError } = await supabaseClient
      .from("completed_lessons")
      .select("id")
      .eq("user_id", authContext.userId)
      .eq("lesson_id", id)
      .maybeSingle();
    if (lookupError) throw lookupError;
    if (!isCurrentAuthContext(authContext)) return false;
    if (!existing) {
      const { error } = await supabaseClient.from("completed_lessons").insert({
        user_id: authContext.userId,
        lesson_id: id,
      });
      // Another tab may have migrated the same completion concurrently.
      if (error && error.code !== "23505") throw error;
    }
    if (!isCurrentAuthContext(authContext)) return false;
    migratedTitles.add(title);
  }
  // Keep unmatched and ambiguous title-only progress in localStorage instead
  // of guessing or deleting it. It can be migrated once its lesson is clear.
  legacyCompletedTitles = legacyCompletedTitles.filter((title) => !migratedTitles.has(title));
  if (legacyCompletedTitles.length) {
    localStorage.setItem("studyos_completed", JSON.stringify(legacyCompletedTitles));
  } else {
    localStorage.removeItem("studyos_completed");
  }
  return isCurrentAuthContext(authContext);
}

async function loadCompletedLessons(authContext) {
  if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;
  const { data, error } = await supabaseClient
    .from("completed_lessons")
    .select("id, lesson_id, completed_at")
    .eq("user_id", authContext.userId);
  if (error) throw error;
  if (!isCurrentAuthContext(authContext)) return false;
  completionRecords = data || [];
  completed = new Set(completionRecords.map((row) => row.lesson_id));
  renderCurrentStreak();
  return true;
}

async function loadStudyRecords(authContext) {
  if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;
  const { data, error } = await supabaseClient
    .from("study_records")
    .select("*")
    .eq("user_id", authContext.userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  if (!isCurrentAuthContext(authContext)) return false;
  databaseRecords = data || [];
  return true;
}

async function loadTasks(authContext) {
  if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;
  const { data, error } = await supabaseClient
    .from("study_tasks")
    .select("*")
    .eq("user_id", authContext.userId)
    .order("scheduled_date", { ascending: true })
    .order("scheduled_time", { ascending: true });
  if (error) throw error;
  if (!isCurrentAuthContext(authContext)) return false;
  studyTasks = data || [];
  return true;
}

async function loadWeeklyPlan(authContext) {
  if (!isCurrentAuthContext(authContext) || !authContext.userId) return false;
  let { data, error } = await supabaseClient
    .from("weekly_plan")
    .select("*")
    .eq("user_id", authContext.userId);
  if (error) throw error;
  if (!isCurrentAuthContext(authContext)) return false;

  if (!data?.length) {
    const { data: templates, error: templateError } = await supabaseClient
      .from("weekly_plan_templates")
      .select("day_of_week, subject, task, duration");
    if (templateError) throw templateError;
    if (!isCurrentAuthContext(authContext)) return false;
    if (templates?.length) {
      const { error: insertError } = await supabaseClient
        .from("weekly_plan")
        .insert(templates.map((row) => ({ ...row, user_id: authContext.userId })));
      if (insertError && insertError.code !== "23505") throw insertError;
      if (!isCurrentAuthContext(authContext)) return false;
      ({ data, error } = await supabaseClient
        .from("weekly_plan")
        .select("*")
        .eq("user_id", authContext.userId));
      if (error) throw error;
      if (!isCurrentAuthContext(authContext)) return false;
    }
  }
  weeklyPlanRows = data || [];
  return true;
}

function authErrorMessage(error) {
  const message = String(error?.message || "");
  if (/invalid login credentials/i.test(message)) {
    return "Email or password is incorrect.";
  }
  if (/already registered/i.test(message)) {
    return "This email already has an account. Sign in instead.";
  }
  return message || "Authentication failed. Please try again.";
}

function setAuthMode(mode) {
  authMode = mode;
  const signingIn = mode === "signin";
  $("#authDialogTitle").textContent = signingIn ? "Sign in" : "Create account";
  $("#authDialogDescription").textContent = signingIn
    ? "Sign in to sync your study data across devices."
    : "Create an account to keep your personal study data private and synced.";
  $("#authSubmitButton").textContent = signingIn ? "Sign in" : "Sign up";
  $("#authModeToggle").textContent = signingIn
    ? "Create account"
    : "I already have an account";
  $("#authForm").elements.password.autocomplete = signingIn
    ? "current-password"
    : "new-password";
  $("#authFormMessage").textContent = "";
}

function localDateString(date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

function getMonday(date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayFromMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - dayFromMonday);
  return monday;
}

function safeHttpUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function recordPayload(form) {
  const fields = new FormData(form);
  const numberOrNull = (name) => {
    const value = String(fields.get(name) || "").trim();
    return value ? Number(value) : null;
  };
  return {
    subject: String(fields.get("subject") || "").trim(),
    topic: String(fields.get("topic") || "").trim(),
    record_type: String(fields.get("record_type") || "").trim(),
    teacher: String(fields.get("teacher") || "").trim(),
    duration: numberOrNull("duration"),
    content: String(fields.get("content") || "").trim(),
    score: numberOrNull("score"),
    max_score: numberOrNull("max_score"),
    book_page: String(fields.get("book_page") || "").trim(),
    resource_url: String(fields.get("resource_url") || "").trim(),
  };
}

function openRecordForm(record = null) {
  if (!requireSignedIn()) return;
  const form = $("#recordForm");
  form.reset();
  form.elements.id.value = record?.id || "";
  $("#recordDialogTitle").textContent = record ? "Edit record" : "Add a record";
  $("#recordFormMessage").textContent = "";
  if (record) {
    for (const field of [
      "subject",
      "topic",
      "record_type",
      "teacher",
      "duration",
      "content",
      "score",
      "max_score",
      "book_page",
      "resource_url",
    ]) {
      form.elements[field].value = record[field] ?? "";
    }
  }
  openModal("recordModal");
}

async function saveStudyRecord(event) {
  event.preventDefault();
  if (!requireSignedIn()) return;
  const authContext = captureAuthContext();
  const form = event.currentTarget;
  const id = form.elements.id.value;
  const payload = recordPayload(form);
  const submitButton = form.querySelector('[type="submit"]');
  submitButton.disabled = true;
  $("#recordFormMessage").textContent = "Saving…";

  try {
    let savedRecord;
    if (id) {
      const { data, error } = await supabaseClient
        .from("study_records")
        .update(payload)
        .eq("id", id)
        .eq("user_id", authContext.userId)
        .select()
        .single();
      if (error) throw error;
      if (!isCurrentAuthContext(authContext)) return;
      savedRecord = data;
      databaseRecords = databaseRecords.map((record) =>
        record.id === id ? savedRecord : record,
      );
    } else {
      const { data, error } = await supabaseClient
        .from("study_records")
        .insert({ ...payload, user_id: authContext.userId })
        .select()
        .single();
      if (error) throw error;
      if (!isCurrentAuthContext(authContext)) return;
      savedRecord = data;
      databaseRecords.unshift(savedRecord);
    }
    closeModal("recordModal");
    renderDatabase();
    toast(id ? "Record updated" : "Record saved");
  } catch (error) {
    if (!isCurrentAuthContext(authContext)) return;
    $("#recordFormMessage").textContent = friendlyBackendError(error);
    reportBackendError("Saving study record", error);
  } finally {
    submitButton.disabled = false;
  }
}

async function deleteStudyRecord(id) {
  if (!requireSignedIn()) return;
  const authContext = captureAuthContext();
  const recordIndex = databaseRecords.findIndex((record) => record.id === id);
  if (recordIndex < 0) return;
  const record = databaseRecords[recordIndex];
  if (!confirm(`Delete the ${record.record_type} record “${record.topic}”?`))
    return;

  if (!isCurrentAuthContext(authContext)) return;
  const userId = authContext.userId;
  databaseRecords.splice(recordIndex, 1);
  renderDatabase();

  try {
    const { data, error } = await supabaseClient
      .from("study_records")
      .delete()
      .eq("id", id)
      .eq("user_id", userId)
      .select("id")
      .maybeSingle();
    if (error) throw error;
    if (!isCurrentAuthContext(authContext)) return;
    if (!data)
      throw new Error("This record was not found or is no longer available.");
    toast("Record deleted");
  } catch (error) {
    if (isCurrentAuthContext(authContext)) {
      databaseRecords.splice(recordIndex, 0, record);
      renderDatabase();
      reportBackendError("Deleting study record", error);
    }
  }
}

function openTaskForm() {
  if (!requireSignedIn()) return;
  const form = $("#taskForm");
  form.reset();
  form.elements.scheduled_date.value = localDateString(new Date());
  form.elements.status.value = "Planned";
  $("#taskFormMessage").textContent = "";
  openModal("taskModal");
}

async function addTask(event) {
  event.preventDefault();
  if (!requireSignedIn()) return;
  const authContext = captureAuthContext();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const payload = {
    user_id: authContext.userId,
    title: String(fields.get("title") || "").trim(),
    subject: String(fields.get("subject") || "").trim(),
    scheduled_date: String(fields.get("scheduled_date") || ""),
    scheduled_time: String(fields.get("scheduled_time") || "") || null,
    status: String(fields.get("status") || "Planned"),
  };
  const submitButton = form.querySelector('[type="submit"]');
  submitButton.disabled = true;
  $("#taskFormMessage").textContent = "Saving…";
  try {
    const { data, error } = await supabaseClient
      .from("study_tasks")
      .insert(payload)
      .select()
      .single();
    if (error) throw error;
    if (!isCurrentAuthContext(authContext)) return;
    studyTasks.push(data);
    studyTasks.sort((a, b) =>
      `${a.scheduled_date}${a.scheduled_time || ""}`.localeCompare(
        `${b.scheduled_date}${b.scheduled_time || ""}`,
      ),
    );
    closeModal("taskModal");
    renderToday();
    renderCalendar();
    updatePlanStats();
    toast("Task saved");
  } catch (error) {
    if (!isCurrentAuthContext(authContext)) return;
    $("#taskFormMessage").textContent = friendlyBackendError(error);
    reportBackendError("Saving task", error);
  } finally {
    submitButton.disabled = false;
  }
}

async function updateTask(id, changes) {
  if (!requireSignedIn()) {
    renderToday();
    renderCalendar();
    return;
  }
  const authContext = captureAuthContext();
  const previous = studyTasks.find((task) => task.id === id);
  if (!previous) return;
  const previousStatus = previous.status;
  Object.assign(previous, changes);
  renderToday();
  renderCalendar();
  updatePlanStats();
  try {
    const { data, error } = await supabaseClient
      .from("study_tasks")
      .update(changes)
      .eq("id", id)
      .eq("user_id", authContext.userId)
      .select()
      .single();
    if (error) throw error;
    if (!isCurrentAuthContext(authContext)) return;
    Object.assign(previous, data);
    renderToday();
    renderCalendar();
    updatePlanStats();
  } catch (error) {
    if (isCurrentAuthContext(authContext)) {
      previous.status = previousStatus;
      renderToday();
      renderCalendar();
      updatePlanStats();
      reportBackendError("Updating task", error);
    }
  }
}

async function deleteTask(id) {
  if (!requireSignedIn()) return;
  const authContext = captureAuthContext();
  const taskIndex = studyTasks.findIndex((task) => task.id === id);
  if (taskIndex < 0) return;
  const task = studyTasks[taskIndex];
  if (!confirm(`Delete the task “${task.title}”?`)) return;

  if (!isCurrentAuthContext(authContext)) return;
  const userId = authContext.userId;
  studyTasks.splice(taskIndex, 1);
  renderToday();
  renderCalendar();
  updatePlanStats();

  try {
    const { data, error } = await supabaseClient
      .from("study_tasks")
      .delete()
      .eq("id", id)
      .eq("user_id", userId)
      .select("id")
      .maybeSingle();
    if (error) throw error;
    if (!isCurrentAuthContext(authContext)) return;
    if (!data)
      throw new Error("This task was not found or is no longer available.");
    toast("Task deleted");
  } catch (error) {
    if (isCurrentAuthContext(authContext)) {
      studyTasks.splice(taskIndex, 0, task);
      renderToday();
      renderCalendar();
      updatePlanStats();
      reportBackendError("Deleting task", error);
    }
  }
}

/* ========================================
   THEME
======================================== */

function loadTheme() {
  const savedTheme = localStorage.getItem("studyos_theme") || "dark";

  document.documentElement.dataset.theme = savedTheme;

  updateThemeButton();
}

function updateThemeButton() {
  const theme = document.documentElement.dataset.theme;

  const button = $("#themeBtn");

  if (button) {
    button.textContent = theme === "dark" ? "☀️" : "🌙";

    button.title =
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme;

  const next = current === "dark" ? "light" : "dark";

  document.documentElement.dataset.theme = next;

  localStorage.setItem("studyos_theme", next);

  updateThemeButton();
  updateSnow();
  updateNewYear();

  toast(next === "dark" ? "Dark mode enabled 🌙" : "Light mode enabled ☀️");
}

/* ========================================
   FUN EFFECTS (snow & celebration)
======================================== */

const SNOWFALL_SECONDS = 16;
const SNOW_COLUMN_WIDTH = 4;
const snowScenes = new Map();

function effectsEnabled() {
  const saved = localStorage.getItem("studyos_effects");
  if (saved) return saved === "on";
  // Respect the device's "reduce motion" setting until the user chooses.
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function snowColor() {
  // White snow is invisible on the light theme's white chat box.
  return document.documentElement.dataset.theme === "light"
    ? "#b4b9bc"
    : "#f7f7f7";
}

/**
 * Lets snow fall inside `host` and settle on a ledge.
 * `getLedge` returns { left, right, top } in pixels, relative to the host.
 */
function createSnowScene(host, getLedge, getColor) {
  const canvas = document.createElement("canvas");
  canvas.className = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.append(canvas);

  const context = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let ledge = { left: 0, right: 0, top: 0 };
  let heap = [];
  let flakes = [];
  let elapsed = 0;
  let spawnBudget = 0;
  let previousTime = 0;
  let frame = 0;
  let removed = false;

  function newFlake(x, y, extra = {}) {
    const radius = 1 + Math.random() * 1.9;
    return {
      x,
      y,
      radius,
      speed: 26 + radius * 17,
      sway: Math.random() * Math.PI * 2,
      lift: 0,
      ...extra,
    };
  }

  function measure() {
    width = host.clientWidth;
    height = host.clientHeight;
    if (!width || !height) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    ledge = getLedge();
    const columns = Math.max(
      2,
      Math.ceil((ledge.right - ledge.left) / SNOW_COLUMN_WIDTH) + 1,
    );
    const oldHeap = heap;
    heap = Array.from(
      { length: columns },
      (_, i) => oldHeap[Math.floor((i * oldHeap.length) / columns)] || 0,
    );
  }

  function settle(flake) {
    const center = Math.round((flake.x - ledge.left) / SNOW_COLUMN_WIDTH);
    for (let offset = -3; offset <= 3; offset++) {
      const column = center + offset;
      if (column < 0 || column >= heap.length) continue;
      // Keep the pile thin, and rounded off at both ends.
      const edge = Math.min(column, heap.length - 1 - column);
      const limit = Math.min(11, edge * 1.6);
      const growth = flake.radius * 0.75 * (1 - Math.abs(offset) / 4);
      heap[column] = Math.min(limit, heap[column] + growth);
    }
  }

  function update(seconds) {
    elapsed += seconds;
    if (elapsed < SNOWFALL_SECONDS) {
      spawnBudget += seconds * Math.min(32, width / 28);
      while (spawnBudget >= 1) {
        spawnBudget -= 1;
        flakes.push(newFlake(Math.random() * width, -5));
      }
    }

    flakes = flakes.filter((flake) => {
      flake.sway += seconds * 1.6;
      flake.x += Math.sin(flake.sway) * 12 * seconds;
      flake.lift = Math.max(0, flake.lift - 260 * seconds);
      flake.y += (flake.speed - flake.lift) * seconds;

      const overLedge = flake.x >= ledge.left && flake.x <= ledge.right;
      if (overLedge) {
        const column = Math.round((flake.x - ledge.left) / SNOW_COLUMN_WIDTH);
        if (flake.y >= ledge.top - (heap[column] || 0)) {
          settle(flake);
          return false;
        }
      }
      return flake.y < height + 6;
    });
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.fillStyle = getColor();

    context.globalAlpha = 0.95;
    context.beginPath();
    context.moveTo(ledge.left, ledge.top);
    heap.forEach((depth, i) => {
      const x = Math.min(ledge.right, ledge.left + i * SNOW_COLUMN_WIDTH);
      context.lineTo(x, ledge.top - depth);
    });
    context.lineTo(ledge.right, ledge.top);
    context.fill();

    context.globalAlpha = 0.65;
    flakes.forEach((flake) => {
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    });
  }

  function tick(time) {
    frame = 0;
    // The page is hidden: wait for resume().
    if (removed || !host.clientWidth) return;
    const seconds = Math.min(0.05, (time - previousTime) / 1000);
    previousTime = time;
    update(seconds);
    draw();
    if (flakes.length || elapsed < SNOWFALL_SECONDS) {
      frame = requestAnimationFrame(tick);
    }
  }

  function resume() {
    if (removed || frame || !host.clientWidth) return;
    previousTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  const resizeObserver = new ResizeObserver(() => {
    measure();
    resume();
  });
  resizeObserver.observe(host);
  measure();
  resume();

  return {
    resume,
    /** Knocks a little snow off the ledge. */
    shake() {
      if (!host.clientWidth) return;
      heap.forEach((depth, i) => {
        if (depth < 2) return;
        heap[i] = depth * 0.9;
        if (Math.random() < 0.05) {
          flakes.push(
            newFlake(
              ledge.left + i * SNOW_COLUMN_WIDTH,
              ledge.top - depth - 2,
              { lift: 90 + Math.random() * 90 },
            ),
          );
        }
      });
      resume();
    },
    melt() {
      canvas.classList.add("is-melting");
      window.setTimeout(() => this.remove(), 900);
    },
    remove() {
      removed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      canvas.remove();
    },
  };
}

function setSnow(name, wanted, create) {
  const scene = snowScenes.get(name);
  if (wanted && !scene) snowScenes.set(name, create());
  else if (wanted) scene.resume();
  else if (scene) {
    snowScenes.delete(name);
    scene.melt();
  }
}

function updateSnow() {
  const enabled = effectsEnabled();

  const hero = $(".hero-main");
  setSnow("hero", enabled && $("#dashboard").classList.contains("active"), () =>
    createSnowScene(
      hero,
      () => ({ left: 0, right: hero.clientWidth, top: hero.clientHeight }),
      () => "#f7f7f7",
    ),
  );

  // Snow marks a new chat, and melts once the conversation starts.
  const isNewChat = !tutorConversation.length && !tutorLoading;
  const chat = $(".ai-chat-shell");
  setSnow(
    "chat",
    enabled && isNewChat && $("#ai-tutor").classList.contains("active"),
    () =>
      createSnowScene(
        chat,
        () => {
          const box = $("#tutorMessage").getBoundingClientRect();
          const frame = chat.getBoundingClientRect();
          return {
            left: box.left - frame.left + 5,
            right: box.right - frame.left - 5,
            top: box.top - frame.top,
          };
        },
        snowColor,
      ),
  );
}

function celebrate() {
  if (!effectsEnabled()) return;
  $(".celebration-canvas")?.remove();

  const canvas = document.createElement("canvas");
  canvas.className = "celebration-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const width = (canvas.width = window.innerWidth);
  const height = (canvas.height = window.innerHeight);
  const context = canvas.getContext("2d");

  const colors = ["#5bb98c", "#f2b84b", "#4a86d8", "#cf6a80", "#c6c6c6"];
  const pieces = Array.from({ length: 110 }, (_, i) => {
    const fromLeft = i % 2 === 0;
    return {
      x: fromLeft ? 0 : width,
      y: height * 0.85,
      vx: (fromLeft ? 1 : -1) * (0.15 + Math.random() * 0.6) * width,
      vy: -(0.6 + Math.random() * 0.75) * height,
      size: 5 + Math.random() * 6,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 12,
      color: colors[i % colors.length],
    };
  });

  const duration = 2.4;
  const startTime = performance.now();
  let previousTime = startTime;

  function tick(time) {
    if (!canvas.isConnected) return;
    const age = (time - startTime) / 1000;
    const seconds = Math.min(0.05, Math.max(0, time - previousTime) / 1000);
    previousTime = time;
    if (age > duration) {
      canvas.remove();
      return;
    }
    context.clearRect(0, 0, width, height);
    context.globalAlpha = Math.min(1, (duration - age) * 1.6);
    pieces.forEach((piece) => {
      piece.vy += height * 1.15 * seconds;
      piece.vx *= 1 - 0.9 * seconds;
      piece.x += piece.vx * seconds;
      piece.y += piece.vy * seconds;
      piece.angle += piece.spin * seconds;
      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.angle);
      context.fillStyle = piece.color;
      context.fillRect(
        -piece.size / 2,
        -piece.size / 4,
        piece.size,
        piece.size / 2,
      );
      context.restore();
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function updateEffectsButton() {
  $("#effectsBtn").textContent =
    `❄️ Fun effects: ${effectsEnabled() ? "On" : "Off"}`;
}

function toggleEffects() {
  localStorage.setItem("studyos_effects", effectsEnabled() ? "off" : "on");
  updateEffectsButton();
  updateSnow();
  celebrate();
}

/* ========================================
   NEW YEAR LOOK (page snow, leaves, trees, lights, countdown & fireworks)
======================================== */

const NEW_YEAR_COLORS = ["#ef6262", "#f2b84b", "#5bb98c", "#4a90e2", "#b57be0"];
const LEAF_COLORS = ["#3f9a63", "#d9962f", "#c9573f"];
let pageSnow = null;
let newYearTimer = 0;
// The year the countdown was heading for, to notice midnight passing.
let countdownYear = 0;

/** Shows every year from December 1 to January 15. */
function isNewYearSeason(date = new Date()) {
  return (
    date.getMonth() === 11 || (date.getMonth() === 0 && date.getDate() <= 15)
  );
}

function newYearEnabled() {
  return isNewYearSeason() && localStorage.getItem("studyos_new_year") !== "off";
}

function newYearMotionEnabled() {
  // Respect the device's "reduce motion" setting until the user chooses.
  return (
    localStorage.getItem("studyos_new_year") === "on" ||
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Draws one white or gray flake that the page snow can stamp many times. */
function createFlakeImage(color, isCrystal) {
  const size = 48;
  const image = document.createElement("canvas");
  image.width = image.height = size;
  const context = image.getContext("2d");
  context.translate(size / 2, size / 2);
  context.fillStyle = context.strokeStyle = color;

  if (!isCrystal) {
    context.arc(0, 0, size / 2 - 1, 0, Math.PI * 2);
    context.fill();
    return image;
  }

  context.lineWidth = 3;
  context.lineCap = "round";
  for (let arm = 0; arm < 6; arm++) {
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(0, -21);
    context.moveTo(-6, -18);
    context.lineTo(0, -12);
    context.lineTo(6, -18);
    context.stroke();
    context.rotate(Math.PI / 3);
  }
  return image;
}

/** Draws one leaf with a stem and a middle vein. */
function createLeafImage(color) {
  const image = document.createElement("canvas");
  image.width = image.height = 48;
  const context = image.getContext("2d");
  context.translate(24, 24);
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(0, -22);
  context.bezierCurveTo(17, -10, 14, 10, 0, 15);
  context.bezierCurveTo(-14, 10, -17, -10, 0, -22);
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(0, 13);
  context.lineTo(2, 23);
  context.stroke();
  context.strokeStyle = "rgba(255, 255, 255, 0.55)";
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(0, -16);
  context.lineTo(0, 12);
  for (const y of [-7, 1]) {
    context.moveTo(-7, y - 4);
    context.lineTo(0, y + 2);
    context.lineTo(7, y - 4);
  }
  context.stroke();
  return image;
}

/**
 * Endless light snow with a few leaves over the whole window.
 * The pointer brushes it aside.
 */
function createPageSnow() {
  const canvas = document.createElement("canvas");
  canvas.className = "page-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);

  const context = canvas.getContext("2d");
  const videoModal = $("#videoModal");
  const pointer = { x: -999, y: -999 };
  let width = 0;
  let height = 0;
  let flakes = [];
  let images = {};
  let previousTime = performance.now();
  let frame = 0;

  function recolor() {
    // White snow is invisible on the light theme.
    const color =
      document.documentElement.dataset.theme === "light" ? "#8d9fae" : "#ffffff";
    images = {
      dot: createFlakeImage(color, false),
      crystal: createFlakeImage(color, true),
      ...LEAF_COLORS.map(createLeafImage),
    };
  }

  function newLeaf() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 7 + Math.random() * 4,
      image: Math.floor(Math.random() * LEAF_COLORS.length),
      isLeaf: true,
      alpha: 0.85,
      speed: 26 + Math.random() * 18,
      push: 0,
      sway: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 2,
    };
  }

  function newFlake() {
    const isCrystal = Math.random() < 0.18;
    const radius = isCrystal
      ? 5 + Math.random() * 4
      : 1 + Math.random() * 2;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius,
      image: isCrystal ? "crystal" : "dot",
      alpha: isCrystal ? 0.5 : 0.35 + Math.random() * 0.35,
      speed: 22 + Math.random() * 20 + (isCrystal ? 10 : radius * 9),
      push: 0,
      sway: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 1.2,
    };
  }

  function measure() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const wanted = Math.round(
      Math.min(110, Math.max(28, (width * height) / 13000)),
    );
    flakes = flakes.slice(0, wanted);
    while (flakes.length < wanted) {
      // Every seventh one is a leaf.
      flakes.push(flakes.length % 7 === 3 ? newLeaf() : newFlake());
    }
  }

  function movePointer(event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }

  function tick(time) {
    frame = requestAnimationFrame(tick);
    const seconds = Math.min(0.05, Math.max(0, time - previousTime) / 1000);
    previousTime = time;
    // A lesson is covering the page: leave the device's power to the video.
    if (videoModal.classList.contains("show")) return;

    const wind = Math.sin(time / 7000) * 14;
    context.clearRect(0, 0, width, height);
    flakes.forEach((flake) => {
      const distance = flake.x - pointer.x;
      if (Math.hypot(distance, flake.y - pointer.y) < 80) {
        flake.push = distance < 0 ? -110 : 110;
      }
      flake.push *= 1 - 2 * seconds;
      flake.sway += seconds * 1.3;
      flake.angle += flake.spin * seconds;
      flake.x += (wind + Math.sin(flake.sway) * (flake.isLeaf ? 34 : 14) + flake.push) * seconds;
      flake.y += flake.speed * seconds;

      if (flake.y > height + 12) {
        flake.y = -12;
        flake.x = Math.random() * width;
      }
      if (flake.x > width + 12) flake.x = -12;
      else if (flake.x < -12) flake.x = width + 12;

      context.save();
      context.globalAlpha = flake.alpha;
      context.translate(flake.x, flake.y);
      context.rotate(flake.angle);
      // A leaf turns over as it falls.
      if (flake.isLeaf) context.scale(0.45 + 0.55 * Math.abs(Math.cos(flake.sway)), 1);
      context.drawImage(
        images[flake.image],
        -flake.radius,
        -flake.radius,
        flake.radius * 2,
        flake.radius * 2,
      );
      context.restore();
    });
  }

  recolor();
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("pointermove", movePointer, { passive: true });
  frame = requestAnimationFrame(tick);

  return {
    recolor,
    remove() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", movePointer);
      canvas.remove();
    },
  };
}

/** Draws a pine tree standing on (x, ground), as SVG markup. */
function pineTree(x, ground, height, { color, decorated = false }) {
  const trunk = height * 0.1;
  const tiers = 4;
  const crown = height - trunk;
  let branches = "";
  let shade = "";
  let snow = "";
  let ornaments = "";

  // From the lowest tier up, so that each one overlaps the tier below.
  for (let tier = tiers - 1; tier >= 0; tier--) {
    const top = ground - height + (crown * tier * 0.72) / tiers;
    const bottom = ground - height + (crown * (tier + 1.15)) / (tiers + 0.15);
    const half = height * (0.13 + tier * 0.075);
    const dip = height * 0.035;
    const scallops = 4;
    const step = (half * 2) / scallops;

    let edge = "";
    for (let i = 0; i < scallops; i++) {
      const right = x + half - step * i;
      edge += ` Q${right - step / 2} ${bottom + dip} ${right - step} ${bottom}`;
    }
    branches += `<path d="M${x} ${top} L${x + half} ${bottom}${edge} Z"/>`;
    shade += `<path d="M${x} ${top} L${x + half} ${bottom} Q${x + half * 0.5} ${bottom + dip * 1.6} ${x + half * 0.15} ${bottom} Z"/>`;
    snow += `<path d="M${x} ${top} L${x - half} ${bottom} Q${x - half * 0.72} ${bottom - dip * 0.4} ${x - half * 0.5} ${bottom - dip * 2.6} Q${x - half * 0.3} ${bottom - dip * 2.4} ${x} ${top + dip * 2} Z"/>`;

    if (decorated) {
      const balls = tier + 2;
      for (let i = 0; i < balls; i++) {
        const spread = (i / (balls - 1) - 0.5) * 1.5;
        const ball = NEW_YEAR_COLORS[(i * 2 + tier) % NEW_YEAR_COLORS.length];
        ornaments += `<circle cx="${x + half * spread}" cy="${bottom - dip * (1 - Math.abs(spread))}" r="${height * 0.024}" fill="${ball}"/>`;
      }
    }
  }

  let star = "";
  if (decorated) {
    const points = Array.from({ length: 10 }, (_, i) => {
      const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const reach = height * (i % 2 ? 0.028 : 0.066);
      return `${x + Math.cos(angle) * reach},${ground - height + Math.sin(angle) * reach}`;
    });
    star =
      `<circle cx="${x}" cy="${ground - height}" r="${height * 0.11}" fill="#f7c566" opacity=".22"/>` +
      `<polygon points="${points.join(" ")}" fill="#f7c566"/>`;
  }

  return (
    `<rect x="${x - height * 0.035}" y="${ground - trunk * 1.6}" width="${height * 0.07}" height="${trunk * 1.6}" fill="#7a5236"/>` +
    `<g fill="${color}">${branches}</g>` +
    `<g fill="#000" opacity=".16">${shade}</g>` +
    `<g fill="#fff" opacity=".5">${snow}</g>` +
    `<g class="new-year-ornaments">${ornaments}</g>${star}`
  );
}

/** Hangs an evergreen branch with colored bulbs across the top of the page. */
function newYearGarland() {
  const swag = 110;
  const pageWidth = 3960;
  const top = 7;
  const sag = (t) => top + 40 * t * (1 - t);
  const needles = ["", "", ""];
  let holly = "";
  // Three groups, so neighbouring bulbs twinkle at different times.
  const groups = ["", "", ""];
  let bulb = 0;

  for (let x = 0; x < pageWidth; x += swag) {
    for (let i = 0; i < 44; i++) {
      const t = i / 44;
      const side = i % 2 ? 1 : -1;
      const length = 5 + ((i * 7) % 5);
      needles[i % 3] +=
        `M${(x + swag * t).toFixed(1)} ${sag(t).toFixed(1)}l${length} ${side * (4 + (i % 3))}`;
    }
    [0.2, 0.5, 0.8].forEach((t) => {
      const color = NEW_YEAR_COLORS[bulb % NEW_YEAR_COLORS.length];
      const left = x + swag * t;
      const y = sag(t) + 9;
      groups[bulb % 3] +=
        `<circle cx="${left}" cy="${y}" r="10" fill="${color}" opacity=".22"/>` +
        `<ellipse cx="${left}" cy="${y}" rx="4" ry="5.5" fill="${color}"/>`;
      bulb += 1;
    });
    // Holly leaves and berries where two swags meet.
    const leaf = "M0 0Q3 -7 8 -4Q12 -8 15 -3Q19 -3 21 1Q17 3 15 6Q11 4 8 7Q4 5 0 0Z";
    holly +=
      `<g transform="translate(${x} ${top + 2})">` +
      `<path d="${leaf}" fill="#2f8f57" transform="rotate(28)"/>` +
      `<path d="${leaf}" fill="#3ba568" transform="scale(-1 1) rotate(28)"/>` +
      '<circle cx="-3" cy="2" r="3" fill="#e0483e"/><circle cx="3" cy="2" r="3" fill="#ef6262"/><circle cy="6" r="3" fill="#d13b32"/></g>';
  }

  const greens = ["#2f7d4f", "#3f9a63", "#276b43"];
  return (
    `<svg width="${pageWidth}" height="38">` +
    needles
      .map(
        (path, i) =>
          `<path d="${path}" stroke="${greens[i]}" stroke-width="2" stroke-linecap="round" fill="none"/>`,
      )
      .join("") +
    groups.map((bulbs) => `<g class="new-year-bulbs">${bulbs}</g>`).join("") +
    `${holly}</svg>`
  );
}

/** A row of pines on a snowy hill, for the bottom of every page. */
function newYearForest() {
  const greens = ["#2f7d4f", "#276b43", "#38895a"];
  const back = Array.from({ length: 30 }, (_, i) =>
    pineTree(20 + i * 54, 142 + ((i * 5) % 9), 62 + ((i * 37) % 34), {
      color: greens[i % 3],
    }),
  ).join("");
  const front = [130, 370, 620, 800, 980, 1230, 1470]
    .map((x, i) =>
      pineTree(x, 162, i % 2 ? 132 : 104, {
        color: greens[(i + 1) % 3],
        decorated: i % 2 === 1,
      }),
    )
    .join("");
  return (
    '<svg viewBox="0 0 1600 180" preserveAspectRatio="xMidYMax slice">' +
    `<g opacity=".45">${back}</g>` +
    '<path class="new-year-hill" d="M0 150Q200 132 420 148T820 146T1220 148T1600 142V180H0Z"/>' +
    `${front}` +
    '<path class="new-year-hill is-near" d="M0 164Q260 150 520 163T1060 161T1600 158V180H0Z"/></svg>'
  );
}

/** Puts up the garland and the trees, once. */
function renderNewYearDecorations() {
  const lights = $("#newYearLights");
  if (lights.childElementCount) return;

  const tree =
    '<svg viewBox="0 0 120 160">' +
    `${pineTree(60, 156, 138, { color: "#2f7d4f", decorated: true })}</svg>`;
  lights.innerHTML = newYearGarland();
  $(".new-year-card-tree").innerHTML = tree;
  $(".new-year-side-tree").innerHTML = tree;
  $(".new-year-forest").innerHTML = newYearForest();
}

function updateCountdown() {
  // The season can end while the page stays open.
  if (!isNewYearSeason()) {
    updateNewYear();
    return;
  }

  const now = new Date();
  const isCountingDown = now.getMonth() === 11;
  const year = now.getFullYear() + (isCountingDown ? 1 : 0);

  if (isCountingDown) {
    const left = Math.max(
      0,
      Math.ceil((new Date(year, 0, 1).getTime() - now.getTime()) / 1000),
    );
    const twoDigits = (value) => String(Math.floor(value)).padStart(2, "0");
    $("#newYearDays").textContent = Math.floor(left / 86400);
    $("#newYearHours").textContent = twoDigits((left / 3600) % 24);
    $("#newYearMinutes").textContent = twoDigits((left / 60) % 60);
    $("#newYearSeconds").textContent = twoDigits(left % 60);
  }

  const title = isCountingDown
    ? `${year} is almost here`
    : `Happy New Year ${year}! 🎉`;
  if ($("#newYearTitle").textContent !== title) {
    $("#newYearTitle").textContent = title;
    $("#newYearNote").textContent = isCountingDown
      ? "Finish the year with one more lesson."
      : "New year, fresh start. Pick your first lesson.";
    $("#newYearClock").hidden = !isCountingDown;
  }

  // Midnight just passed while the page was open.
  if (countdownYear === year && !isCountingDown && newYearMotionEnabled()) {
    launchFireworks();
  }
  countdownYear = isCountingDown ? year : 0;
}

function updateNewYear() {
  const inSeason = isNewYearSeason();
  const enabled = newYearEnabled();
  const hasMotion = enabled && newYearMotionEnabled();

  document.documentElement.dataset.newYear = !enabled
    ? "off"
    : hasMotion
      ? "on"
      : "still";

  $("#newYearBtn").hidden = !inSeason;
  $("#newYearBtn").setAttribute("aria-pressed", String(enabled));
  $("#newYearBtn").title = enabled
    ? "Turn off the New Year look"
    : "Turn on the New Year look";
  $("#newYearSettingsBtn").hidden = !inSeason;
  $("#newYearSettingsBtn").textContent =
    `🎆 New Year look: ${enabled ? "On" : "Off"}`;

  if (hasMotion && !pageSnow) pageSnow = createPageSnow();
  else if (hasMotion) pageSnow.recolor();
  else {
    pageSnow?.remove();
    pageSnow = null;
  }

  window.clearInterval(newYearTimer);
  countdownYear = 0;
  if (!enabled) return;
  renderNewYearDecorations();
  updateCountdown();
  newYearTimer = window.setInterval(updateCountdown, 1000);
}

function toggleNewYear() {
  const turnOn = !newYearEnabled();
  localStorage.setItem("studyos_new_year", turnOn ? "on" : "off");
  updateNewYear();
  if (turnOn) launchFireworks();
  else $(".celebration-canvas")?.remove();
  toast(turnOn ? "New Year look is on 🎆" : "New Year look is off");
}

function launchFireworks() {
  $(".celebration-canvas")?.remove();

  const canvas = document.createElement("canvas");
  canvas.className = "celebration-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const width = (canvas.width = window.innerWidth);
  const height = (canvas.height = window.innerHeight);
  const context = canvas.getContext("2d");
  const reach = Math.min(width, height);

  const rockets = Array.from({ length: 8 }, (_, i) => ({
    start: i * 0.38,
    // Spread the bursts over the window instead of leaving it to chance.
    x: width * (0.14 + (((i * 3) % 8) / 7) * 0.72),
    top: height * (0.14 + Math.random() * 0.28),
    color: NEW_YEAR_COLORS[i % NEW_YEAR_COLORS.length],
    sparks: null,
  }));

  const climb = 0.7;
  const burn = 1.5;
  const duration = rockets.at(-1).start + climb + burn;
  const startTime = performance.now();
  let previousTime = startTime;

  function burst(rocket) {
    return Array.from({ length: 54 }, (_, i) => {
      const angle = (i / 54) * Math.PI * 2;
      const speed = reach * (i % 3 ? 0.42 : 0.24) * (0.85 + Math.random() * 0.3);
      return {
        x: rocket.x,
        y: rocket.top,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: i % 3 ? rocket.color : "#f2b84b",
      };
    });
  }

  function tick(time) {
    if (!canvas.isConnected) return;
    const now = (time - startTime) / 1000;
    const seconds = Math.min(0.05, Math.max(0, time - previousTime) / 1000);
    previousTime = time;
    if (now > duration) {
      canvas.remove();
      return;
    }

    context.clearRect(0, 0, width, height);
    context.lineCap = "round";
    rockets.forEach((rocket) => {
      const age = now - rocket.start;
      if (age < 0 || age > climb + burn) return;

      if (age < climb) {
        const rise = 1 - (1 - age / climb) ** 2;
        const y = height + (rocket.top - height) * rise;
        context.globalAlpha = 0.9;
        context.strokeStyle = rocket.color;
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(rocket.x, y);
        context.lineTo(rocket.x, y + 26 * (1 - rise) + 4);
        context.stroke();
        return;
      }

      rocket.sparks ??= burst(rocket);
      context.globalAlpha = Math.min(1, (climb + burn - age) * 1.4);
      context.lineWidth = 2.6;
      rocket.sparks.forEach((spark) => {
        spark.vx *= 1 - 1.7 * seconds;
        spark.vy = spark.vy * (1 - 1.7 * seconds) + reach * 0.16 * seconds;
        spark.x += spark.vx * seconds;
        spark.y += spark.vy * seconds;
        context.strokeStyle = spark.color;
        context.beginPath();
        context.moveTo(spark.x, spark.y);
        context.lineTo(spark.x - spark.vx * 0.07, spark.y - spark.vy * 0.07);
        context.stroke();
      });
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ========================================
   SUBJECT PROGRESS
======================================== */

function subjectProgress(subject) {
  const subjectLessons = visibleLessons().filter(
    (lesson) => lesson[0] === subject && lesson[2] !== "Course Library",
  );

  const trackableLessons = subjectLessons.filter((lesson) => lessonId(lesson));
  if (!trackableLessons.length) {
    return 0;
  }

  const completedLessons = trackableLessons.filter((lesson) =>
    completed.has(lessonId(lesson)),
  );

  return Math.round((completedLessons.length / trackableLessons.length) * 100);
}

/* ========================================
   RENDER SUBJECTS
======================================== */

function renderSubjects() {
  const container = $("#subjectCards");

  container.innerHTML = subjects
    .map((subject) => {
      const name = subject[0];
      const icon = subject[1];
      const description = subject[2];

      const progress = subjectProgress(name);

      return `

                <div
                    class="card"
                    data-subject-card="${name}">

                    <div class="subject-icon">
                        ${icon}
                    </div>

                    <h3>
                        ${name}
                    </h3>

                    <p>
                        ${description}
                    </p>

                    <div class="bar">

                        <span
                            style="width:${progress}%">
                        </span>

                    </div>

                    <div class="pct">

                        <span>
                            ${progress}% complete
                        </span>

                        <span>
                            →
                        </span>

                    </div>

                </div>

            `;
    })
    .join("");

  $$("[data-subject-card]").forEach((card) => {
    card.addEventListener("click", () => {
      openLessons(card.dataset.subjectCard);
    });
  });

  renderProgressCards();

  updateProgress();
}

/* ========================================
   PROGRESS CARDS
======================================== */

function renderProgressCards() {
  $("#progressCards").innerHTML = subjects
    .map((subject) => {
      const name = subject[0];
      const icon = subject[1];

      const progress = subjectProgress(name);

      return `

                <div class="card">

                    <div class="subject-icon">
                        ${icon}
                    </div>

                    <h3>
                        ${name}
                    </h3>

                    <p>
                        ${progress}%
                        of listed lessons completed
                    </p>

                    <div class="bar">

                        <span
                            style="width:${progress}%">
                        </span>

                    </div>

                </div>

            `;
    })
    .join("");
}

/* ========================================
   PROGRESS
======================================== */

function updateProgress() {
  const videoLessons = visibleLessons().filter(
    (lesson) => lesson[2] !== "Course Library" && lessonId(lesson),
  );

  const completedLessons = videoLessons.filter((lesson) =>
    completed.has(lessonId(lesson)),
  );

  const total = videoLessons.length;

  const done = completedLessons.length;

  const percentage = total ? Math.round((done / total) * 100) : 0;

  $("#overallProgress").textContent = percentage + "%";

  $("#overallBar").style.width = percentage + "%";

  $("#completedCount").textContent = done;
  $("#yearProgressBar").style.width = percentage + "%";
  $("#yearProgressText").textContent = total
    ? `${percentage}% of listed lessons completed`
    : "Sign in and load the lesson seed to track progress";
  renderCurrentStreak();
  renderUpNext();
}

function renderCurrentStreak() {
  const completedDays = new Set(
    completionRecords.map((record) =>
      localDateString(new Date(record.completed_at)),
    ),
  );
  const today = new Date();
  let cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!completedDays.has(localDateString(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (completedDays.has(localDateString(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  $("#dayStreakValue").textContent = streak;
  $("#progressStreakValue").textContent =
    `${streak} day${streak === 1 ? "" : "s"}`;
}

/* ========================================
   TODAY TABLE
======================================== */

function renderToday() {
  const today = localDateString(new Date());
  const todaysTasks = studyTasks
    .filter((task) => task.scheduled_date === today)
    .sort((a, b) =>
      String(a.scheduled_time || "").localeCompare(
        String(b.scheduled_time || ""),
      ),
    );

  const taskRows = todaysTasks.length
    ? todaysTasks
        .map(
          (task) => `
        <tr>
          <td><input class="check task-check" type="checkbox" data-task-id="${task.id}" ${task.status === "Completed" ? "checked" : ""} aria-label="Mark ${escapeHTML(task.title)} complete"></td>
          <td>${escapeHTML((task.scheduled_time || "").slice(0, 5) || "—")}</td>
          <td><b>${escapeHTML(task.subject)}</b></td>
          <td>${escapeHTML(task.title)}</td>
          <td><span style="color:var(--orange)">● ${escapeHTML(task.status)}</span></td>
        </tr>
      `,
        )
        .join("")
    : `<tr><td colspan="5" class="empty-cell">No tasks scheduled for today.</td></tr>`;

  $("#todayTable").innerHTML = `${taskRows}
    <tr>
      <td>—</td><td>Daily</td><td><b>Questions</b></td>
      <td>Daily questions — all subjects</td>
      <td><span style="color:var(--orange)">● Daily</span></td>
    </tr>`;

  $$(".task-check").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      updateTask(checkbox.dataset.taskId, {
        status: checkbox.checked ? "Completed" : "Planned",
      });
    });
  });

  $("#plannedTodayValue").textContent =
    `${todaysTasks.length} task${todaysTasks.length === 1 ? "" : "s"}`;
  $("#remainingTasksValue").textContent = todaysTasks.filter(
    (task) => task.status !== "Completed",
  ).length;
  renderUpNext();
}

/* ========================================
   UP NEXT
======================================== */

const UP_NEXT_LESSONS = 2;
const UP_NEXT_TASKS = 3;

// Lessons are not always added in the order they are taught, so sort them by
// the numbers in their titles. Revision lessons close their chapter.
function compareLessonTitles(a, b) {
  const isRevision = (title) => /revision/i.test(title);
  const plain = (title) => title.replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  return (
    isRevision(a) - isRevision(b) ||
    plain(a).localeCompare(plain(b), "en", { numeric: true })
  );
}

function subjectLessonsInOrder(subject) {
  const rows = lessonRows.filter(
    (row) =>
      row.subject === subject &&
      row.lesson_type !== "Course Library" &&
      !isLessonHidden(lessonArrayFromRow(row)),
  );
  // A chapter's place is set by the first lesson that was added to it.
  const chapterStart = new Map();
  rows.forEach((row) => {
    const chapter = normalizeChapterName(row.chapter);
    const added = Date.parse(row.created_at) || 0;
    chapterStart.set(chapter, Math.min(chapterStart.get(chapter) ?? added, added));
  });
  return rows.sort((a, b) => {
    const chapterA = normalizeChapterName(a.chapter);
    const chapterB = normalizeChapterName(b.chapter);
    return (
      chapterStart.get(chapterA) - chapterStart.get(chapterB) ||
      chapterA.localeCompare(chapterB, "en", { numeric: true }) ||
      compareLessonTitles(a.title, b.title)
    );
  });
}

// One lesson per subject: the first unfinished one after the lesson completed
// last, or an earlier one that was skipped. The latest studied subject is first.
function nextLessons() {
  const completedAt = new Map(
    completionRecords.map((record) => [
      record.lesson_id,
      Date.parse(record.completed_at) || 0,
    ]),
  );
  return subjects
    .map(([subject]) => {
      const rows = subjectLessonsInOrder(subject);
      let lastIndex = -1;
      let lastStudied = -1;
      rows.forEach((row, index) => {
        if (!completed.has(row.id)) return;
        const time = completedAt.get(row.id) ?? 0;
        if (time >= lastStudied) {
          lastStudied = time;
          lastIndex = index;
        }
      });
      const isUnfinished = (row) => !completed.has(row.id);
      const lesson =
        rows.slice(lastIndex + 1).find(isUnfinished) || rows.find(isUnfinished);
      return { lesson, lastStudied };
    })
    .filter(({ lesson }) => lesson)
    .sort((a, b) => b.lastStudied - a.lastStudied)
    .map(({ lesson }) => lesson);
}

function upNextItem({ subject, title, details, checkbox, play = "" }) {
  return `
    <div class="focus-item ${escapeHTML(subject.toLowerCase())}">
      <i class="dot"></i>
      <div class="up-next-text">
        <strong dir="auto">${escapeHTML(title)}</strong>
        <small>${escapeHTML(details.filter(Boolean).join(" · "))}</small>
      </div>
      ${play}
      ${checkbox}
    </div>`;
}

function renderUpNext() {
  const list = $("#upNextList");

  if (!currentUser) {
    list.innerHTML = `
      <p>Sign in to see your next lesson and today's tasks.</p>
      <button class="icon-btn" id="upNextSignIn" type="button">Sign in</button>`;
    $("#upNextSignIn").addEventListener("click", () => {
      setAuthMode("signin");
      openModal("authModal");
    });
    return;
  }
  if (studyDataState !== "ready") {
    list.innerHTML =
      studyDataState === "failed"
        ? "<p>Your lessons and tasks could not be loaded. Reload the page to try again.</p>"
        : "<p>Loading your lessons and tasks…</p>";
    return;
  }

  const upcoming = nextLessons().slice(0, UP_NEXT_LESSONS);
  const lessonItems = upcoming.map((lesson, index) =>
    upNextItem({
      subject: lesson.subject,
      title: lesson.title,
      details: [
        lesson.subject,
        normalizeChapterName(lesson.chapter),
        lesson.duration ? `${lesson.duration} min` : "",
      ],
      play: safeLessonUrl(lesson.video_url)
        ? `<button class="up-next-play" type="button" data-up-next-index="${index}" title="Play lesson" aria-label="Play ${escapeHTML(lesson.subject)}: ${escapeHTML(lesson.title)}">▶</button>`
        : "",
      checkbox: `<input class="check up-next-lesson" type="checkbox" data-lesson-id="${escapeHTML(lesson.id)}" title="Mark lesson completed" aria-label="Mark ${escapeHTML(lesson.subject)}: ${escapeHTML(lesson.title)} completed">`,
    }),
  );

  const today = localDateString(new Date());
  const todaysTasks = studyTasks.filter((task) => task.scheduled_date === today);
  const openTasks = todaysTasks
    .filter((task) => task.status !== "Completed")
    // Tasks without a time come after the timed ones.
    .sort((a, b) =>
      (a.scheduled_time || "99").localeCompare(b.scheduled_time || "99"),
    );
  const taskItems = openTasks.slice(0, UP_NEXT_TASKS).map((task) =>
    upNextItem({
      subject: task.subject,
      title: task.title,
      details: [
        task.subject,
        (task.scheduled_time || "").slice(0, 5),
        task.status === "Planned" ? "" : task.status,
      ],
      checkbox: `<input class="check up-next-task" type="checkbox" data-task-id="${escapeHTML(task.id)}" title="Mark task completed" aria-label="Mark ${escapeHTML(task.title)} completed">`,
    }),
  );
  const moreTasks = openTasks.length - taskItems.length;
  const lessonsMessage = subjects.some(
    ([subject]) => subjectLessonsInOrder(subject).length,
  )
    ? "You finished every lesson. Great work!"
    : "No lessons to track yet.";
  const tasksMessage = todaysTasks.length
    ? "All of today's tasks are done."
    : "No tasks for today.";

  list.innerHTML = `
    <h4>Next lesson${lessonItems.length > 1 ? "s" : ""}</h4>
    ${lessonItems.join("") || `<p>${lessonsMessage}</p>`}
    <h4>Today's tasks</h4>
    ${taskItems.join("") || `<p>${tasksMessage}</p>`}
    ${moreTasks > 0 ? `<p>+${moreTasks} more in today's plan below</p>` : ""}`;

  list.querySelectorAll(".up-next-play").forEach((button) => {
    button.addEventListener("click", () => {
      const lesson = upcoming[Number(button.dataset.upNextIndex)];
      openVideo(safeLessonUrl(lesson.video_url), lesson.title);
    });
  });
  list.querySelectorAll(".up-next-lesson").forEach((checkbox) => {
    checkbox.addEventListener("change", () =>
      toggleLesson(checkbox.dataset.lessonId, true),
    );
  });
  list.querySelectorAll(".up-next-task").forEach((checkbox) => {
    checkbox.addEventListener("change", () =>
      updateTask(checkbox.dataset.taskId, { status: "Completed" }),
    );
  });
}

/* ========================================
   LESSON THUMBNAILS
======================================== */

// Bunny Stream (mediadelivery.net) serves thumbnails from a separate host for
// each video library, and each library has its own rule about the referrer.
// Lessons from a library that is not listed here show the subject cover.
const BUNNY_LIBRARIES = {
  159923: {
    thumbnailHost: "vz-602afc53-530.b-cdn.net",
    referrerPolicy: "no-referrer",
  },
  799521: {
    thumbnailHost: "vz-54a1c377-a60.b-cdn.net",
    referrerPolicy: "strict-origin-when-cross-origin",
  },
};

const vimeoThumbnails = new Map();
const failedThumbnails = new Set();

function subjectIcon(subject) {
  return subjects.find(([name]) => name === subject)?.[1] || "📚";
}

function isHostOrSubdomain(host, domain) {
  return host === domain || host.endsWith(`.${domain}`);
}

function lessonThumbnail(lessonUrl) {
  let url;
  try {
    url = new URL(normalizeVideoUrl(lessonUrl));
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase();
  const path = url.pathname.split("/").filter(Boolean);

  if (isHostOrSubdomain(host, "youtube.com") && path[0] === "embed" && path[1]) {
    return { src: `https://i.ytimg.com/vi/${path[1]}/hqdefault.jpg` };
  }

  // Path: /embed/LIBRARY_ID/VIDEO_ID or /play/LIBRARY_ID/VIDEO_ID
  if (isHostOrSubdomain(host, "mediadelivery.net") && path[2]) {
    const library = BUNNY_LIBRARIES[path[1]];
    if (!library) return null;
    return {
      src: `https://${library.thumbnailHost}/${path[2]}/thumbnail.jpg`,
      referrerPolicy: library.referrerPolicy,
    };
  }

  // A Vimeo thumbnail address can't be built from the video ID.
  if (isHostOrSubdomain(host, "vimeo.com")) return { vimeoUrl: url.href };

  return null;
}

function loadVimeoThumbnail(vimeoUrl) {
  if (!vimeoThumbnails.has(vimeoUrl)) {
    const endpoint = `https://vimeo.com/api/oembed.json?width=640&url=${encodeURIComponent(vimeoUrl)}`;
    vimeoThumbnails.set(
      vimeoUrl,
      fetch(endpoint)
        .then((response) => (response.ok ? response.json() : null))
        .then((data) => safeLessonUrl(data?.thumbnail_url))
        .catch(() => ""),
    );
  }
  return vimeoThumbnails.get(vimeoUrl);
}

function showThumbnail(thumb, src, referrerPolicy = "") {
  if (!src || failedThumbnails.has(src)) return;

  const image = new Image();
  image.className = "thumb-image";
  image.alt = "";
  image.decoding = "async";
  image.referrerPolicy = referrerPolicy;

  const useCover = () => {
    failedThumbnails.add(src);
    image.remove();
  };
  image.addEventListener("error", useCover);
  image.addEventListener("load", () => {
    // YouTube sends a 120px placeholder when the video no longer exists.
    if (image.naturalWidth <= 120) useCover();
    else thumb.classList.add("has-image");
  });

  image.src = src;
  thumb.prepend(image);
}

function loadLessonThumbnails(container) {
  container.querySelectorAll(".thumb[data-lesson-url]").forEach((thumb) => {
    const thumbnail = lessonThumbnail(thumb.dataset.lessonUrl);
    delete thumb.dataset.lessonUrl;
    if (!thumbnail) return;

    if (thumbnail.vimeoUrl) {
      loadVimeoThumbnail(thumbnail.vimeoUrl).then((src) => {
        if (thumb.isConnected) showThumbnail(thumb, src);
      });
    } else {
      showThumbnail(thumb, thumbnail.src, thumbnail.referrerPolicy);
    }
  });
}

/* ========================================
   LESSON RENDERING
======================================== */

function renderLessons() {
  const search = $("#lessonSearch").value.toLowerCase().trim();
  const filter = $("#subjectFilter").value;
  const filtered = visibleLessons().filter((lesson) => {
    const matchesSubject = filter === "All subjects" || lesson[0] === filter;
    const matchesSearch = `${lesson.join(" ")} ${lessonChapter(lesson)}`
      .toLowerCase()
      .includes(search);
    return matchesSubject && matchesSearch;
  });
  const grid = $("#lessonGrid");

  const groups = new Map();
  filtered.forEach((lesson, lessonIndex) => {
    const chapter = lessonChapter(lesson);
    const key = lessonChapterKey(lesson[0], chapter);
    if (!groups.has(key)) groups.set(key, { key, subject: lesson[0], chapter, entries: [] });
    groups.get(key).entries.push({ lesson, lessonIndex });
  });

  lessonChapterRows.forEach((chapterRow) => {
    const key = lessonChapterKey(chapterRow.subject, chapterRow.name);
    const matchesSubject = filter === "All subjects" || chapterRow.subject === filter;
    const matchesSearch = `${chapterRow.subject} ${chapterRow.name}`.toLowerCase().includes(search);
    if (!groups.has(key) && matchesSubject && matchesSearch) {
      groups.set(key, {
        key,
        subject: chapterRow.subject,
        chapter: chapterRow.name,
        entries: [],
      });
    }
  });

  if (!groups.size) {
    grid.innerHTML = `<p class="lesson-empty">No lessons or chapters found.</p>`;
    return;
  }

  const chapterGroups = Array.from(groups.values());
  grid.innerHTML = chapterGroups
    .map((chapterGroup, chapterIndex) => {
      const { key: chapterKey, subject: chapterSubject, chapter } = chapterGroup;
      const chapterLessons = chapterGroup.entries;
      if (!initializedLessonChapters.has(chapterKey)) {
        initializedLessonChapters.add(chapterKey);
        if (chapterIndex > 0) collapsedLessonChapters.add(chapterKey);
      }
      const contentId = `lesson-chapter-content-${chapterIndex}`;
      const collapsed = collapsedLessonChapters.has(chapterKey);
      const allChapterLessons = lessons.filter(
        (lesson) =>
          lesson[0] === chapterSubject && lessonChapter(lesson) === chapter,
      );
      const chapterIds = allChapterLessons.map((lesson) => lessonId(lesson));
      const canManageChapter = Boolean(currentUser) && chapter !== "Uncategorized" && (
        isCatalogEditor ||
        (ownedChapterKeys.has(chapterKey) && allChapterLessons.every((lesson) => {
          const id = lessonId(lesson);
          return Boolean(id && ownedLessonIds.has(id));
        }))
      );

      const chapterControls = canManageChapter
        ? `<div class="lesson-chapter-actions" aria-label="Manage ${escapeHTML(chapter)} chapter">
            <button class="icon-btn chapter-edit" type="button" data-chapter-index="${chapterIndex}" aria-label="Edit ${escapeHTML(chapterSubject)} ${escapeHTML(chapter)} chapter" title="Edit chapter"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg></button>
            <button class="icon-btn chapter-delete" type="button" data-chapter-index="${chapterIndex}" aria-label="Delete ${escapeHTML(chapterSubject)} ${escapeHTML(chapter)} chapter" title="Delete chapter"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="m6 7 1 13h10l1-13M9 7V4h6v3"/></svg></button>
          </div>`
        : "";

      const lessonCards = chapterLessons
        .map(({ lesson, lessonIndex }) => {
      const subject = escapeHTML(lesson[0]);
      const title = escapeHTML(lesson[1]);
      const type = escapeHTML(lesson[2]);
      const teacher = escapeHTML(lesson[3]);
      const safeUrl = safeLessonUrl(lesson[4]);
      const url = escapeHTML(safeUrl);
      const isPortal = type === "Course Library";
      const currentLessonId = lessonId(lesson);
      const done = currentLessonId ? completed.has(currentLessonId) : false;
      const isOwnedLesson = canEditLesson(currentLessonId);

      return `
        <article class="lesson ${subject.toLowerCase()}">
          <div class="thumb" ${isPortal || !safeUrl ? "" : `data-lesson-url="${url}"`}>
            <span class="thumb-icon" aria-hidden="true">${subjectIcon(lesson[0])}</span>
            <b>${subject} · ${title}</b>
            ${isPortal || !safeUrl ? "" : `<button class="play" data-video="${lessonIndex}" type="button" title="Play lesson" aria-label="Play ${title}">▶</button>`}
          </div>
          <div class="lesson-body">
            <span class="tag">${type}</span>
            <h3>${title}</h3>
            <small>${isPortal ? teacher : `${type} · ${escapeHTML(chapter)}`}</small>
            ${isPortal
              ? `<div class="lesson-card-actions">${safeUrl ? `<button class="primary portal-btn" data-url="${url}" type="button">Open portal ↗</button>` : `<span class="tag">Link unavailable</span>`}</div>`
              : `<label class="lesson-completion"><input class="check lesson-check" type="checkbox" data-lesson-id="${currentLessonId || ""}" ${done ? "checked" : ""}> Completed</label>`}
            <div class="lesson-card-actions">
              ${isOwnedLesson ? `<button class="icon-btn lesson-edit" data-lesson-index="${lessons.indexOf(lesson)}" type="button" aria-label="Edit ${title}" title="Edit lesson"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg></button>` : ""}
              ${currentLessonId
                ? `<button class="lesson-delete" data-lesson-index="${lessons.indexOf(lesson)}" type="button" title="${isOwnedLesson ? "Archive lesson" : "Hide from my library"}" aria-label="${isOwnedLesson ? "Archive" : "Hide"} ${title}${isOwnedLesson ? " for everyone while preserving progress" : " from your library"}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16" /><path d="M10 11v6M14 11v6" /><path d="m6 7 1 13h10l1-13M9 7V4h6v3" /></svg></button>`
                : ""}
            </div>
          </div>
        </article>`;
        })
        .join("");

      return `<section class="lesson-chapter">
        <header class="lesson-chapter-header">
          <button class="lesson-chapter-toggle" type="button" data-chapter-index="${chapterIndex}" aria-expanded="${!collapsed}" aria-controls="${contentId}">
            <span class="lesson-chapter-label">
              <span class="lesson-chapter-title">${escapeHTML(chapter)}</span>
              ${filter === "All subjects" ? `<span class="lesson-chapter-subject">${escapeHTML(chapterSubject)}</span>` : ""}
              <span class="lesson-chapter-count">${chapterLessons.length} ${chapterLessons.length === 1 ? "lesson" : "lessons"}</span>
            </span>
            <svg class="lesson-chapter-chevron" aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="m5.5 7.5 4.5 4.5 4.5-4.5" />
            </svg>
          </button>
          ${chapterControls}
        </header>
        <div class="lesson-chapter-content${collapsed ? "" : " is-expanded"}" id="${contentId}" aria-hidden="${collapsed}" ${collapsed ? "inert" : ""}>
          <div class="lesson-grid lesson-chapter-content-inner">${lessonCards}</div>
        </div>
      </section>`;
    })
    .join("");

  // Collapsed chapters load their thumbnails when they are opened.
  $$(".lesson-chapter-content.is-expanded").forEach(loadLessonThumbnails);

  $$(".play").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.video);
      const lesson = filtered[index];
      const safeUrl = safeLessonUrl(lesson?.[4]);
      if (safeUrl) openVideo(safeUrl, lesson[1]);
    });
  });
  $$(".portal-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const safeUrl = safeLessonUrl(button.dataset.url);
      if (safeUrl) window.open(safeUrl, "_blank", "noopener,noreferrer");
    });
  });
  $$(".lesson-check").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      toggleLesson(checkbox.dataset.lessonId, checkbox.checked);
    });
  });
  $$(".lesson-edit").forEach((button) => {
    button.addEventListener("click", () => {
      const lesson = lessons[Number(button.dataset.lessonIndex)];
      if (lesson) openLessonForm({ lesson });
    });
  });
  $$(".lesson-delete").forEach((button) => {
    button.addEventListener("click", () => {
      const lessonIndex = Number(button.dataset.lessonIndex);
      const lesson = lessons[lessonIndex];
      if (!lesson) return;

      const id = lessonId(lesson);
      const canArchiveForEveryone = canEditLesson(id);
      const confirmation = canArchiveForEveryone
        ? `Archive “${lesson[1]}” from the shared catalog? It will be hidden for everyone, while its lesson ID and completion history are preserved.`
        : `Hide “${lesson[1]}” from your library? This changes only your account.`;
      if (!confirm(confirmation)) return;
      deleteLesson(lesson, canArchiveForEveryone);
    });
  });

  $$(".lesson-chapter-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const chapter = chapterGroups[Number(button.dataset.chapterIndex)];
      const content = document.getElementById(button.getAttribute("aria-controls"));
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      if (content) {
        content.classList.toggle("is-expanded", !isExpanded);
        content.setAttribute("aria-hidden", String(isExpanded));
        content.inert = isExpanded;
        if (!isExpanded) loadLessonThumbnails(content);
      }
      if (chapter?.key) {
        if (isExpanded) collapsedLessonChapters.add(chapter.key);
        else collapsedLessonChapters.delete(chapter.key);
      }
    });
  });
  $$(".chapter-edit").forEach((button) => {
    button.addEventListener("click", () => {
      const chapter = chapterGroups[Number(button.dataset.chapterIndex)];
      if (chapter) openChapterModal({ ...chapter, opener: button });
    });
  });
  $$(".chapter-delete").forEach((button) => {
    button.addEventListener("click", () => {
      const chapter = chapterGroups[Number(button.dataset.chapterIndex)];
      if (chapter) deleteLessonChapter(chapter);
    });
  });

  updateProgress();
}

/* ========================================
   LESSON COMPLETION
======================================== */

async function toggleLesson(id, isCompleted) {
  if (!requireSignedIn()) {
    renderLessons();
    return;
  }
  const authContext = captureAuthContext();
  if (!id) {
    setBackendNotice(
      "Run the lesson seed SQL before saving lesson progress.",
      "error",
    );
    renderLessons();
    return;
  }

  const wasCompleted = completed.has(id);
  if (isCompleted) completed.add(id);
  else completed.delete(id);
  renderLessons();
  renderSubjects();

  try {
    if (isCompleted) {
      const { data, error } = await supabaseClient
        .from("completed_lessons")
        .insert({ user_id: authContext.userId, lesson_id: id })
        .select("id, lesson_id, completed_at")
        .single();
      if (error && error.code !== "23505") throw error;
      if (!isCurrentAuthContext(authContext)) return;
      if (data) completionRecords.push(data);
    } else {
      const { error } = await supabaseClient
        .from("completed_lessons")
        .delete()
        .eq("user_id", authContext.userId)
        .eq("lesson_id", id);
      if (error) throw error;
      if (!isCurrentAuthContext(authContext)) return;
      completionRecords = completionRecords.filter(
        (record) => record.lesson_id !== id,
      );
    }
    renderCurrentStreak();
    renderUpNext();
    toast(isCompleted ? "Lesson completed ✓" : "Lesson reopened");
    if (isCompleted) celebrate();
  } catch (error) {
    if (!isCurrentAuthContext(authContext)) return;
    if (wasCompleted) completed.add(id);
    else completed.delete(id);
    renderLessons();
    renderSubjects();
    reportBackendError("Saving lesson progress", error);
  }
}

async function deleteLesson(lesson, archiveForEveryone) {
  if (!requireSignedIn()) return;
  const authContext = captureAuthContext();
  const id = lessonId(lesson);
  if (!id) {
    setBackendNotice(
      "Run the lesson seed SQL before deleting lessons.",
      "error",
    );
    return;
  }

  try {
    if (archiveForEveryone) {
      if (!canEditLesson(id)) {
        throw new Error("You do not have permission to archive this lesson.");
      }
      const { data, error } = await supabaseClient.rpc("archive_lesson", {
        p_lesson_id: id,
      });
      if (error) throw error;
      if (!isCurrentAuthContext(authContext)) return;
      if (!data?.ok) throw new Error("The database did not confirm lesson archiving.");
      const row = lessonRows.find((lessonRow) => lessonRow.id === id);
      if (row) {
        archivedLessonKeys.add(
          catalogIdentityKey(row.subject, row.title, row.video_url),
        );
      }
      lessonRows = lessonRows.filter((row) => row.id !== id);
      refreshLessonCatalog();
    } else {
      const { error } = await supabaseClient
        .from("user_hidden_lessons")
        .insert({
          user_id: authContext.userId,
          lesson_id: id,
        });
      if (error && error.code !== "23505") throw error;
      if (!isCurrentAuthContext(authContext)) return;
      hiddenLessonIds.add(id);
    }
    renderLessons();
    renderSubjects();
    if (archiveForEveryone) {
      toast("Lesson archived; completion history was preserved");
    } else {
      renderCurrentStreak();
      toast("Lesson hidden from your library");
    }
  } catch (error) {
    if (isCurrentAuthContext(authContext)) {
      reportBackendError("Deleting lesson", error);
    }
  }
}

/* ========================================
   OPEN LESSON
======================================== */

function normalizeVideoUrl(url) {
  try {
    const u = new URL(url, location.href);
    const host = u.hostname.toLowerCase();

    // youtu.be/VIDEO_ID
    if (host === "youtu.be") {
      const id = u.pathname.slice(1).split("/")[0];

      if (id) {
        return `https://www.youtube.com/embed/${id}`;
      }
    }

    // youtube.com/watch?v=VIDEO_ID
    if (host.includes("youtube.com") && u.pathname === "/watch") {
      const id = u.searchParams.get("v");

      if (id) {
        return `https://www.youtube.com/embed/${id}`;
      }
    }

    // youtube.com/shorts/VIDEO_ID
    if (host.includes("youtube.com") && u.pathname.startsWith("/shorts/")) {
      const id = u.pathname.split("/")[2];

      if (id) {
        return `https://www.youtube.com/embed/${id}`;
      }
    }

    // Already an embed URL
    if (host.includes("youtube.com") && u.pathname.startsWith("/embed/")) {
      return u.href;
    }

    return url;
  } catch (error) {
    return url;
  }
}

function prepareVideoUrl(url) {
  const videoUrl = normalizeVideoUrl(url);

  try {
    const u = new URL(videoUrl, location.href);
    const host = u.hostname.toLowerCase();

    // YouTube
    if (host.includes("youtube.com")) {
      u.searchParams.set("playsinline", "1");

      // Only add origin when StudyOS is running through
      // http/https, such as VS Code Live Server.
      if (location.protocol === "http:" || location.protocol === "https:") {
        u.searchParams.set("origin", location.origin);
      }

      return {
        url: u.toString(),
        provider: "youtube",
      };
    }

    // Physics MediaDelivery videos
    if (host.includes("mediadelivery.net")) {
      return {
        url: u.toString(),
        provider: "mediadelivery",
      };
    }

    // Vimeo / other providers
    return {
      url: u.toString(),
      provider: "other",
    };
  } catch (error) {
    return {
      url: videoUrl,
      provider: "other",
    };
  }
}

function openVideo(url, title) {
  const prepared = prepareVideoUrl(url);

  currentVideoUrl = prepared.url;

  $("#videoTitle").textContent = title;

  const frame = $("#videoFrame");

  frame.src = prepared.url;

  // IMPORTANT:
  // YouTube needs the referrer.
  // MediaDelivery Physics videos worked with no-referrer.
  if (prepared.provider === "mediadelivery") {
    frame.referrerPolicy = "no-referrer";
  } else {
    frame.referrerPolicy = "strict-origin-when-cross-origin";
  }

  frame.setAttribute(
    "allow",
    "autoplay; fullscreen; picture-in-picture; encrypted-media",
  );

  $("#videoFallback").style.display = "block";

  $("#videoModal").classList.add("show");

  document.body.style.overflow = "hidden";
}

/* ========================================
   CLOSE VIDEO
======================================== */

function closeVideo() {
  $("#videoFrame").src = "";

  $("#videoModal").classList.remove("show");

  document.body.style.overflow = "";

  currentVideoUrl = "";
}

/* ========================================
   DATABASE
======================================== */

function renderDatabase() {
  const search = $("#dbSearch").value.toLowerCase().trim();

  const filtered = databaseRecords.filter((record) =>
    Object.values(record).join(" ").toLowerCase().includes(search),
  );

  // Phones show each record as a card, without its empty fields.
  const emptyCell = " data-empty";

  $("#dbTable").innerHTML = filtered.length
    ? filtered
        .map((record) => {
          const resourceUrl = safeHttpUrl(record.resource_url);
          const score =
            record.score == null
              ? "—"
              : `${record.score}${record.max_score == null ? "" : ` / ${record.max_score}`}`;
          return `
          <tr>
            <td><b>${escapeHTML(record.subject)}</b></td>
            <td>${escapeHTML(record.topic)}</td>
            <td>${escapeHTML(record.record_type)}</td>
            <td data-label="Teacher"${record.teacher ? "" : emptyCell}>${escapeHTML(record.teacher || "—")}</td>
            <td data-label="Duration"${record.duration != null ? "" : emptyCell}>${record.duration == null ? "—" : `${escapeHTML(record.duration)} min`}</td>
            <td data-label="Score"${record.score != null ? "" : emptyCell}>${escapeHTML(score)}</td>
            <td class="record-content" data-label="Notes"${record.content ? "" : emptyCell}>${escapeHTML(record.content || "—")}</td>
            <td data-label="Book/Page"${record.book_page ? "" : emptyCell}>${escapeHTML(record.book_page || "—")}</td>
            <td data-label="Resource"${resourceUrl ? "" : emptyCell}>${resourceUrl ? `<a href="${escapeHTML(resourceUrl)}" target="_blank" rel="noopener noreferrer">Open ↗</a>` : "—"}</td>
            <td class="record-actions">
              <button class="icon-btn record-edit" type="button" data-record-id="${record.id}" aria-label="Edit record">Edit</button>
              <button class="icon-btn record-delete" type="button" data-record-id="${record.id}" aria-label="Delete ${escapeHTML(record.record_type)} record: ${escapeHTML(record.topic)}">Delete</button>
            </td>
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="10" class="empty-cell">${currentUser ? "No study records yet. Add your first record." : "Sign in to view your private study records."}</td></tr>`;

  $$(".record-edit").forEach((button) => {
    button.addEventListener("click", () => {
      const record = databaseRecords.find(
        (item) => item.id === button.dataset.recordId,
      );
      if (record) openRecordForm(record);
    });
  });
  $$(".record-delete").forEach((button) => {
    button.addEventListener("click", () =>
      deleteStudyRecord(button.dataset.recordId),
    );
  });
}

/* ========================================
   CALENDAR
======================================== */

function renderCalendar() {
  const weekStart = getMonday(new Date());
  const activeDay = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });
  $("#calendar").innerHTML = WEEKDAYS.map((day, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    const dateText = localDateString(date);
    const planItems = weeklyPlanRows.filter((item) => item.day_of_week === day);
    const dayTasks = studyTasks.filter(
      (task) => task.scheduled_date === dateText,
    );
    const planMarkup = planItems
      .map(
        (item) =>
          `<div class="task"><b>${escapeHTML(item.subject)}</b> · ${escapeHTML(item.task)}${item.duration ? ` · ${escapeHTML(item.duration)}h` : ""}</div>`,
      )
      .join("");
    const taskMarkup = dayTasks
      .map(
        (task) => `
      <div class="task task-entry ${task.status === "Completed" ? "task-done" : ""}">
        <label><input class="check task-check" type="checkbox" data-task-id="${task.id}" ${task.status === "Completed" ? "checked" : ""} aria-label="Mark ${escapeHTML(task.title)} complete">
        ${escapeHTML((task.scheduled_time || "").slice(0, 5))} ${escapeHTML(task.subject)} · ${escapeHTML(task.title)}</label>
        <button class="task-delete" type="button" data-task-id="${task.id}" aria-label="Delete task: ${escapeHTML(task.title)}">Delete</button>
      </div>`,
      )
      .join("");
    return `
      <div class="day ${day === activeDay ? "active" : ""}">
        <b>${day.slice(0, 3)} <small>${dateText.slice(5)}</small></b>
        ${planMarkup || ""}
        ${taskMarkup || ""}
        <div class="task daily-questions">❓ Daily questions for all subjects</div>
      </div>`;
  }).join("");

  $$(".task-check").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      updateTask(checkbox.dataset.taskId, {
        status: checkbox.checked ? "Completed" : "Planned",
      });
    });
  });
  $$(".task-delete").forEach((button) => {
    button.addEventListener("click", () => deleteTask(button.dataset.taskId));
  });
}

function updatePlanStats() {
  const weekStart = getMonday(new Date());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const startText = localDateString(weekStart);
  const endText = localDateString(weekEnd);
  const thisWeeksTasks = studyTasks.filter(
    (task) =>
      task.scheduled_date >= startText && task.scheduled_date <= endText,
  );
  const completedCount = thisWeeksTasks.filter(
    (task) => task.status === "Completed",
  ).length;
  const count = thisWeeksTasks.length;
  $("#weeklyPlanCount").textContent = weeklyPlanRows.length;
  $("#weeklyTaskDone").textContent = completedCount;
  $("#weeklyTaskProgress").textContent = count
    ? `${Math.round((completedCount / count) * 100)}%`
    : "0%";
}

/* ========================================
   AI STUDY TUTOR
======================================== */

function normalizeTutorMarkdown(content) {
  const rows = String(content ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n");
  let insideFence = false;

  return rows
    .map((row) => {
      if (/^\s*```/.test(row)) {
        insideFence = !insideFence;
        return row;
      }
      if (insideFence) return row;

      // Protect math and inline code while fixing only common escaped Markdown.
      const protectedValues = [];
      let normalized = row.replace(
        /(`+)(.*?)\1|\$\$.*?\$\$|\$[^$\n]+\$|\\\[.*?\\\]|\\\(.*?\\\)/g,
        (match) => {
          const marker = `\u0000${protectedValues.length}\u0000`;
          protectedValues.push(match);
          return marker;
        },
      );

      normalized = normalized
        .replace(/^(\s*)\\+(?=(?:#{1,3}|>|[-+*]|\d+[.)])\s?)/, "$1")
        .replace(/\\\*\\\*([\s\S]+?)\\\*\\\*/g, "**$1**")
        .replace(/\\\*([^*\n]+?)\\\*/g, "*$1*")
        .replace(/\\_\\_([^_\n]+?)\\_\\_/g, "__$1__");

      return normalized.replace(
        /\u0000(\d+)\u0000/g,
        (_match, index) => protectedValues[Number(index)],
      );
    })
    .join("\n");
}

function renderTutorInlineMarkdown(text) {
  const protectedValues = [];
  let source = String(text ?? "").replace(
    /(`+)(.*?)\1|\$\$.*?\$\$|\$[^$\n]+\$|\\\[.*?\\\]|\\\(.*?\\\)/g,
    (match) => {
      const marker = `\u0000${protectedValues.length}\u0000`;
      protectedValues.push({ match, isCode: match.startsWith("`") });
      return marker;
    },
  );

  source = escapeHTML(source)
    .replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__([^_\n]+?)__/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\n]+?)\*(?=$|[\s).,!?:;])/g, "$1<em>$2</em>")
    .replace(/(^|[\s(])_([^_\n]+?)_(?=$|[\s).,!?:;])/g, "$1<em>$2</em>")
    .replace(/\u0000(\d+)\u0000/g, (_match, index) => {
      const item = protectedValues[Number(index)];
      return item.isCode
        ? `<code class="ai-inline-code">${escapeHTML(item.match.replace(/^`+|`+$/g, ""))}</code>`
        : escapeHTML(item.match);
    });

  return source;
}

function renderTutorMarkdown(content) {
  const lines = normalizeTutorMarkdown(content).split("\n");
  const blocks = [];
  let paragraph = [];
  let listType = "";
  let listItems = [];
  let quoteLines = [];
  let codeLines = [];
  let codeLanguage = "";
  let insideFence = false;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(
      `<p>${paragraph.map(renderTutorInlineMarkdown).join("<br>")}</p>`,
    );
    paragraph = [];
  };
  const flushList = () => {
    if (!listType) return;
    blocks.push(
      `<${listType}>${listItems.map((item) => `<li>${renderTutorInlineMarkdown(item)}</li>`).join("")}</${listType}>`,
    );
    listType = "";
    listItems = [];
  };
  const flushQuote = () => {
    if (!quoteLines.length) return;
    blocks.push(
      `<blockquote>${quoteLines.map(renderTutorInlineMarkdown).join("<br>")}</blockquote>`,
    );
    quoteLines = [];
  };

  for (const line of lines) {
    const fence = line.match(/^\s*```\s*([\w+-]*)\s*$/);
    if (fence) {
      flushParagraph();
      flushList();
      flushQuote();
      if (insideFence) {
        const code = codeLines.join("\n");
        if (["math", "perl"].includes(codeLanguage.toLowerCase())) {
          // Keep LaTeX backslashes intact; only the fixed delimiters are added here.
          blocks.push(
            `<div class="ai-math-block">\\[${escapeHTML(code)}\\]</div>`,
          );
        } else {
          blocks.push(
            `<pre class="ai-code-block"><code>${escapeHTML(code)}</code></pre>`,
          );
        }
        codeLines = [];
        codeLanguage = "";
      } else {
        codeLanguage = fence[1];
      }
      insideFence = !insideFence;
      continue;
    }
    if (insideFence) {
      codeLines.push(line);
      continue;
    }

    const heading = line.match(/^\s*(#{1,3})\s+(.+?)\s*#*\s*$/);
    const unordered = line.match(/^\s*[-+*]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    const quote = line.match(/^\s*>\s?(.*)$/);

    if (!line.trim()) {
      flushParagraph();
      flushList();
      flushQuote();
    } else if (heading) {
      flushParagraph();
      flushList();
      flushQuote();
      const level = heading[1].length;
      blocks.push(
        `<h${level}>${renderTutorInlineMarkdown(heading[2])}</h${level}>`,
      );
    } else if (unordered || ordered) {
      flushParagraph();
      flushQuote();
      const nextType = unordered ? "ul" : "ol";
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      listItems.push((unordered || ordered)[1]);
    } else if (quote) {
      flushParagraph();
      flushList();
      quoteLines.push(quote[1]);
    } else {
      flushList();
      flushQuote();
      paragraph.push(line);
    }
  }

  flushParagraph();
  flushList();
  flushQuote();
  if (insideFence) {
    const code = codeLines.join("\n");
    if (["math", "perl"].includes(codeLanguage.toLowerCase())) {
      blocks.push(`<div class="ai-math-block">\\[${escapeHTML(code)}\\]</div>`);
    } else {
      blocks.push(
        `<pre class="ai-code-block"><code>${escapeHTML(code)}</code></pre>`,
      );
    }
  }
  return blocks.join("");
}

function renderTutorMath(container) {
  if (typeof window.renderMathInElement !== "function") return;
  try {
    window.renderMathInElement(container, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
        { left: "$", right: "$", display: false },
      ],
      throwOnError: false,
      trust: false,
      ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
    });
  } catch (error) {
    // Keep the Markdown response readable if a math expression cannot be rendered.
    console.warn("AI Tutor math rendering was skipped:", error);
  }
}

function renderTutorConversation() {
  const messages = $("#tutorMessages");
  if (!messages) return;

  const messageMarkup = tutorConversation
    .map(
      (entry) => `
    <article class="ai-message ${entry.role === "user" ? "user" : entry.role === "error" ? "error" : "assistant"}">
      <span class="ai-message-author">${entry.role === "user" ? "You" : entry.role === "error" ? "Tutor status" : "AI Tutor"}</span>
      <div class="ai-message-content">${entry.role === "assistant" ? renderTutorMarkdown(entry.content) : `<p>${escapeHTML(entry.content).replace(/\n/g, "<br>")}</p>`}</div>
    </article>`,
    )
    .join("");
  const loadingMarkup = tutorLoading
    ? `<article class="ai-message assistant ai-thinking"><span class="ai-message-author">AI Tutor</span><p>Thinking through this with you…</p></article>`
    : "";

  messages.innerHTML = `${messageMarkup}${loadingMarkup}`;
  if (!messageMarkup && !tutorLoading) {
    messages.innerHTML = `<div class="ai-chat-empty"><span>🤖</span><p>Your study conversation will appear here.</p><small>Choose a subject, add a topic, and ask a question.</small></div>`;
  }
  messages
    .querySelectorAll(".ai-message.assistant .ai-message-content")
    .forEach(renderTutorMath);
  messages.scrollTop = messages.scrollHeight;
  updateSnow();
}

async function tutorErrorMessage(error) {
  const status = error?.context?.status;
  if (status === 401)
    return "Your sign-in may have expired. Sign in again, then retry your question.";
  if (status === 404)
    return "The AI Tutor service is not deployed yet. Deploy the Supabase Edge Function, then try again.";
  if (/fetch|network/i.test(String(error?.message || ""))) {
    return "I couldn't reach the AI Tutor service. Check your connection and try again.";
  }
  if (error?.context instanceof Response) {
    try {
      const responseBody = await error.context.clone().json();
      if (typeof responseBody?.error === "string") return responseBody.error;
    } catch {
      // Use the general message below if the Edge Function response was not JSON.
    }
  }
  return "I couldn't get a response right now. Please try again in a moment.";
}

function setTutorBusy(isBusy) {
  tutorLoading = isBusy;
  const sendButton = $("#tutorSend");
  const messageInput = $("#tutorMessage");
  const clearButton = $("#clearTutorChat");
  if (sendButton) sendButton.disabled = isBusy;
  if (messageInput) messageInput.disabled = isBusy;
  if (clearButton) clearButton.disabled = isBusy;
  $$(".ai-starter").forEach((button) => {
    button.disabled = isBusy;
  });
}

async function sendTutorMessage(message) {
  const cleanMessage = String(message || "").trim();
  if (!cleanMessage || tutorLoading) return;
  if (!requireSignedIn()) return;
  if (!supabaseClient) {
    tutorConversation.push({
      role: "error",
      content:
        "Supabase is not available. Check your connection and reload StudyOS.",
    });
    renderTutorConversation();
    return;
  }

  const authContext = captureAuthContext();
  const requestVersion = ++tutorRequestVersion;
  const conversation = tutorConversation
    .filter((entry) => entry.role === "user" || entry.role === "assistant")
    .slice(-20)
    .map(({ role, content }) => ({ role, content }));
  tutorConversation.push({ role: "user", content: cleanMessage });
  tutorConversation = tutorConversation.slice(-40);
  setTutorBusy(true);
  $("#tutorStatus").textContent = "Your tutor is preparing an explanation…";
  renderTutorConversation();

  try {
    const { data, error } = await supabaseClient.functions.invoke("ai-tutor", {
      body: {
        subject: $("#tutorSubject").value,
        topic: $("#tutorTopic").value.trim(),
        message: cleanMessage,
        conversation,
      },
    });
    if (error) throw error;
    if (
      requestVersion !== tutorRequestVersion ||
      !isCurrentAuthContext(authContext)
    )
      return;
    if (typeof data?.reply !== "string" || !data.reply.trim()) {
      throw new Error("The AI Tutor returned an empty response.");
    }
    tutorConversation.push({ role: "assistant", content: data.reply.trim() });
    tutorConversation = tutorConversation.slice(-40);
    $("#tutorStatus").textContent = "Ready when you are.";
  } catch (error) {
    if (
      requestVersion !== tutorRequestVersion ||
      !isCurrentAuthContext(authContext)
    )
      return;
    const messageText = await tutorErrorMessage(error);
    if (
      requestVersion !== tutorRequestVersion ||
      !isCurrentAuthContext(authContext)
    )
      return;
    tutorConversation.push({ role: "error", content: messageText });
    tutorConversation = tutorConversation.slice(-40);
    $("#tutorStatus").textContent = "The last message could not be sent.";
    console.error("AI Tutor request failed:", error);
  } finally {
    if (requestVersion === tutorRequestVersion) {
      setTutorBusy(false);
      renderTutorConversation();
      $("#tutorMessage").focus();
    }
  }
}

/* ========================================
   FOCUS MODE TIMER
======================================== */

function focusTimerDurationMs(mode = focusTimer.mode) {
  return FOCUS_TIMER_PRESETS[mode].minutes * 60 * 1000;
}

function clearFocusTimerInterval() {
  if (focusTimer.intervalId !== null) {
    window.clearInterval(focusTimer.intervalId);
    focusTimer.intervalId = null;
  }
}

function getFocusTimerRemainingMs() {
  if (focusTimer.deadline === null) return focusTimer.remainingMs;
  return Math.max(0, focusTimer.deadline - Date.now());
}

function hasFocusNotificationPromptBeenAttempted() {
  try {
    return focusNotificationPromptAttempted ||
      localStorage.getItem("studyos_focus_notification_prompted") === "true";
  } catch {
    return focusNotificationPromptAttempted;
  }
}

function rememberFocusNotificationPromptAttempt() {
  focusNotificationPromptAttempted = true;
  try {
    localStorage.setItem("studyos_focus_notification_prompted", "true");
  } catch {
    // Keep the in-memory guard if browser storage is unavailable.
  }
}

function updateFocusNotificationHelp() {
  const button = $("#focusEnableNotifications");
  const help = $("#focusNotificationHelp");
  if (!button || !help) return;

  button.hidden = false;
  button.disabled = false;

  if (!("Notification" in window)) {
    button.hidden = true;
    help.textContent = "Desktop notifications are not supported here. In-app completion alerts will still appear.";
    return;
  }

  if (Notification.permission === "granted") {
    button.hidden = true;
    help.textContent = "Desktop notifications are enabled.";
    return;
  }

  if (Notification.permission === "denied") {
    button.hidden = true;
    help.textContent = "Browser notifications are blocked. To enable them, open this site's controls beside the address bar, choose Site settings, set Notifications to Allow, then reload StudyOS.";
    return;
  }

  if (hasFocusNotificationPromptBeenAttempted()) {
    button.hidden = true;
    help.textContent = "No notification permission was granted. To enable alerts later, allow notifications in this site's browser settings, then reload StudyOS.";
    return;
  }

  help.textContent = "Desktop notifications are optional. Choose Enable to allow browser alerts.";
}

async function enableFocusNotifications() {
  if (!("Notification" in window)) {
    updateFocusNotificationHelp();
    return;
  }
  if (Notification.permission !== "default") {
    updateFocusNotificationHelp();
    return;
  }
  if (hasFocusNotificationPromptBeenAttempted()) {
    updateFocusNotificationHelp();
    return;
  }

  rememberFocusNotificationPromptAttempt();
  const button = $("#focusEnableNotifications");
  if (button) button.disabled = true;

  try {
    await Notification.requestPermission();
    updateFocusNotificationHelp();
  } catch {
    if (button) button.hidden = true;
    const help = $("#focusNotificationHelp");
    if (help) {
      help.textContent = "The browser could not request notification permission. Enable notifications for this site in your browser settings, then reload StudyOS.";
    }
  }
}

function unlockFocusAudio() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;

  try {
    if (!focusAudioContext) focusAudioContext = new AudioContextConstructor();
    if (focusAudioContext.state === "suspended") {
      focusAudioContext.resume().catch(() => {});
    }
  } catch {
    // A blocked or unsupported audio context must not interrupt the timer.
  }
}

function playFocusCompletionSound() {
  const context = focusAudioContext;
  if (!context || context.state === "closed") return;

  const playNotes = () => {
    if (context.state !== "running") return;

    const notes = [659.25, 783.99, 987.77];
    const firstNoteAt = context.currentTime + 0.025;
    notes.forEach((frequency, index) => {
      const startsAt = firstNoteAt + index * 0.17;
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, startsAt);
      volume.gain.setValueAtTime(0.0001, startsAt);
      volume.gain.exponentialRampToValueAtTime(0.11, startsAt + 0.025);
      volume.gain.exponentialRampToValueAtTime(0.0001, startsAt + 0.15);
      oscillator.connect(volume);
      volume.connect(context.destination);
      oscillator.onended = () => {
        oscillator.disconnect();
        volume.disconnect();
      };
      oscillator.start(startsAt);
      oscillator.stop(startsAt + 0.16);
    });
  };

  try {
    if (context.state === "running") {
      playNotes();
    } else {
      context.resume().then(playNotes).catch(() => {});
    }
  } catch {
    // Keep the in-app and desktop notifications even if sound playback fails.
  }
}

function notifyFocusTimerFinished(message) {
  toast(message);
  playFocusCompletionSound();

  if (!("Notification" in window) || Notification.permission !== "granted") return;
  try {
    new Notification("StudyOS timer finished", { body: message });
  } catch {
    // The in-app notification remains available if desktop notifications fail.
  }
}

function renderFocusTimer() {
  const countdown = $("#focusCountdown");
  const progress = $("#focusProgress");
  const startPauseButton = $("#focusStartPause");
  if (!countdown || !progress || !startPauseButton) return;

  const preset = FOCUS_TIMER_PRESETS[focusTimer.mode];
  const totalMs = focusTimerDurationMs();
  const remainingMs = getFocusTimerRemainingMs();
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  countdown.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  progress.value = Math.min(
    100,
    Math.max(0, ((totalMs - remainingMs) / totalMs) * 100),
  );
  startPauseButton.textContent = focusTimer.deadline === null ? "Start" : "Pause";
  startPauseButton.setAttribute(
    "aria-label",
    `${focusTimer.deadline === null ? "Start" : "Pause"} ${preset.label.toLowerCase()} timer`,
  );

  const isRunning = focusTimer.deadline !== null;
  const subject = $("#focusSubject");
  if (subject) subject.disabled = isRunning;
  $$("[data-focus-mode]").forEach((button) => {
    button.disabled = isRunning;
    const isSelected = button.dataset.focusMode === focusTimer.mode;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function setFocusTimerMode(mode) {
  if (!FOCUS_TIMER_PRESETS[mode] || focusTimer.deadline !== null) return;

  clearFocusTimerInterval();
  focusTimer.mode = mode;
  focusTimer.remainingMs = focusTimerDurationMs(mode);
  focusTimer.deadline = null;
  focusTimer.completionHandled = false;

  const status = $("#focusTimerStatus");
  if (status) status.textContent = `${FOCUS_TIMER_PRESETS[mode].label} timer ready.`;
  renderFocusTimer();
}

function completeFocusTimer() {
  if (focusTimer.completionHandled) return;
  focusTimer.completionHandled = true;

  const completedMode = focusTimer.mode;
  clearFocusTimerInterval();
  focusTimer.deadline = null;

  if (completedMode === "focus") {
    focusTimer.mode = "shortBreak";
    focusTimer.remainingMs = focusTimerDurationMs("shortBreak");
    celebrate();
    const message = "Focus session complete! Time for a break.";
    $("#focusTimerStatus").textContent = message;
    notifyFocusTimerFinished(message);
  } else {
    focusTimer.mode = "focus";
    focusTimer.remainingMs = focusTimerDurationMs("focus");
    const message = `${FOCUS_TIMER_PRESETS[completedMode].label} complete! Your next focus session is ready.`;
    $("#focusTimerStatus").textContent = message;
    notifyFocusTimerFinished(message);
  }

  renderFocusTimer();
}

function updateFocusTimer() {
  if (focusTimer.deadline === null) return;

  focusTimer.remainingMs = getFocusTimerRemainingMs();
  if (focusTimer.remainingMs <= 0) {
    completeFocusTimer();
    return;
  }

  renderFocusTimer();
}

function toggleFocusTimer() {
  if (focusTimer.deadline !== null) {
    focusTimer.remainingMs = getFocusTimerRemainingMs();
    focusTimer.deadline = null;
    clearFocusTimerInterval();
    if (focusTimer.remainingMs <= 0) {
      completeFocusTimer();
      return;
    }
    $("#focusTimerStatus").textContent = `${FOCUS_TIMER_PRESETS[focusTimer.mode].label} timer paused.`;
    renderFocusTimer();
    return;
  }

  if (focusTimer.remainingMs <= 0) {
    focusTimer.remainingMs = focusTimerDurationMs();
  }
  focusTimer.completionHandled = false;
  unlockFocusAudio();
  focusTimer.deadline = Date.now() + focusTimer.remainingMs;
  focusTimer.intervalId = window.setInterval(updateFocusTimer, 1000);
  $("#focusTimerStatus").textContent = `${FOCUS_TIMER_PRESETS[focusTimer.mode].label} timer started.`;
  renderFocusTimer();
}

function resetFocusTimer() {
  clearFocusTimerInterval();
  focusTimer.deadline = null;
  focusTimer.remainingMs = focusTimerDurationMs();
  focusTimer.completionHandled = false;
  $("#focusTimerStatus").textContent = `${FOCUS_TIMER_PRESETS[focusTimer.mode].label} timer reset.`;
  renderFocusTimer();
}

function initFocusTimer() {
  renderFocusTimer();
  if (focusTimer.listenersInitialized) return;
  focusTimer.listenersInitialized = true;

  $("#focusStartPause").addEventListener("click", toggleFocusTimer);
  $("#focusReset").addEventListener("click", resetFocusTimer);
  $("#focusEnableNotifications").addEventListener("click", enableFocusNotifications);
  updateFocusNotificationHelp();
  window.addEventListener("focus", updateFocusNotificationHelp);
  $$("[data-focus-mode]").forEach((button) => {
    button.addEventListener("click", () => setFocusTimerMode(button.dataset.focusMode));
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateFocusTimer();
  });
}

/* ========================================
   NAVIGATION
======================================== */

function setMoreMenu(open) {
  $(".nav").classList.toggle("is-open", open);
  $("#navMore").setAttribute("aria-expanded", String(open));
}

function showPage(pageId) {
  const isNewPage = !$("#" + pageId)?.classList.contains("active");

  $$(".content-panel").forEach((panel) => {
    panel.classList.remove("active");
  });

  const target = $("#" + pageId);

  if (target) {
    target.classList.add("active");
  }

  $$(".nav button[data-page]").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === pageId);
  });
  $("#navMore").classList.toggle(
    "active",
    Boolean($("#navExtra .active")),
  );
  setMoreMenu(false);

  const titles = {
    dashboard: "Good morning, Abed 👋",

    lessons: "Your Lesson Library",

    plan: "Your Study Plan",

    focus: "Focus Mode",

    progress: "Progress Center",

    database: "Study Database",

    "ai-tutor": "AI Study Tutor",

    settings: "Settings",
  };

  $("#pageTitle").textContent = titles[pageId] || "StudyOS";
  if (isNewPage) window.scrollTo({ top: 0, behavior: "instant" });
  updateSnow();
}

/* ========================================
   OPEN SUBJECT
======================================== */

function openLessons(subject) {
  showPage("lessons");

  $("#subjectFilter").value = subject;

  $$(".subject-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.subject === subject);
  });
  // Phones show the tabs in one scrolling row.
  $(".subject-tab.active")?.scrollIntoView({
    block: "nearest",
    inline: "center",
  });

  renderLessons();
}

/* ========================================
   EVENT LISTENERS
======================================== */

/* NAV */

$$(".nav button[data-page]").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

/* MORE MENU (phones) */

$("#navMore").addEventListener("click", () => {
  setMoreMenu(!$(".nav").classList.contains("is-open"));
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav")) setMoreMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !$(".nav").classList.contains("is-open")) return;
  setMoreMenu(false);
  $("#navMore").focus();
});

$("#dashboardAiTutor").addEventListener("click", () => {
  showPage("ai-tutor");
  $("#tutorMessage").focus();
});

$("#tutorForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const messageInput = $("#tutorMessage");
  const message = messageInput.value;
  if (!message.trim()) return;
  if (!requireSignedIn()) return;
  messageInput.value = "";
  sendTutorMessage(message);
});

$("#clearTutorChat").addEventListener("click", () => {
  tutorConversation = [];
  $("#tutorStatus").textContent = "Ask a question to get started.";
  renderTutorConversation();
});

$$(".ai-starter").forEach((button) => {
  button.addEventListener("click", () => {
    $("#tutorMessage").value = button.dataset.tutorPrompt;
    $("#tutorForm").requestSubmit();
  });
});

/* SUBJECT TABS */

$$(".subject-tab").forEach((button) => {
  button.addEventListener("click", () => {
    openLessons(button.dataset.subject);
  });
});

/* SEARCH */

$("#lessonSearch").addEventListener("input", renderLessons);

/* FILTER */

$("#subjectFilter").addEventListener("change", () => {
  const subject = $("#subjectFilter").value;

  $$(".subject-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.subject === subject);
  });

  renderLessons();
});

/* DATABASE SEARCH */

$("#dbSearch").addEventListener("input", renderDatabase);

/* THEME */

$("#themeBtn").addEventListener("click", toggleTheme);

$("#settingsThemeBtn").addEventListener("click", toggleTheme);
$("#effectsBtn").addEventListener("click", toggleEffects);
$("#newYearBtn").addEventListener("click", toggleNewYear);
$("#newYearSettingsBtn").addEventListener("click", toggleNewYear);
$("#fireworksBtn").addEventListener("click", launchFireworks);
$("#tutorMessage").addEventListener("input", () => {
  snowScenes.get("chat")?.shake();
});

/* VIDEO CLOSE */

$("#videoClose").addEventListener("click", closeVideo);

/* CLOSE VIDEO BY CLICKING BACKGROUND */

$("#videoModal").addEventListener("click", (event) => {
  if (event.target === $("#videoModal")) {
    closeVideo();
  }
});

/* ESCAPE KEY */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("#videoModal").classList.contains("show")) {
    closeVideo();
  }
  if (event.key === "Escape" && $("#lessonModal").classList.contains("show")) {
    closeLessonForm();
  }
  if (event.key === "Escape") {
    $$(".app-modal.show").forEach((modal) => closeModal(modal.id));
  }
});

$$("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => closeModal(button.dataset.closeModal));
});

$$(["#authModal", "#taskModal", "#recordModal"].join(", ")).forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(modal.id);
  });
});

/* EXTERNAL VIDEO FALLBACK */

$("#openVideoExternal").addEventListener("click", () => {
  if (!currentVideoUrl) {
    return;
  }

  window.open(currentVideoUrl, "_blank", "noopener,noreferrer");
});

/* FOCUS MODE */

$("#focusBtn").addEventListener("click", () => {
  showPage("focus");
  $("#focusSubject").focus();
});

$("#focusBackDashboard").addEventListener("click", () => {
  showPage("dashboard");
});

/* AUTHENTICATION */

$("#authButton").addEventListener("click", () => {
  setAuthMode("signin");
  openModal("authModal");
});

$("#authModeToggle").addEventListener("click", () => {
  setAuthMode(authMode === "signin" ? "signup" : "signin");
});

$("#authForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = $("#authFormMessage");
  if (!supabaseClient) {
    message.textContent =
      "Supabase client is unavailable. Check your connection and reload.";
    return;
  }
  const fields = new FormData(form);
  const email = String(fields.get("email") || "").trim();
  const password = String(fields.get("password") || "");
  const button = $("#authSubmitButton");
  button.disabled = true;
  message.textContent =
    authMode === "signin" ? "Signing in…" : "Creating account…";
  try {
    const result =
      authMode === "signin"
        ? await supabaseClient.auth.signInWithPassword({ email, password })
        : await supabaseClient.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: window.location.href.split("#")[0] },
          });
    if (result.error) throw result.error;
    if (authMode === "signup" && !result.data.session) {
      message.textContent =
        "Check your email to confirm the account, then sign in.";
      return;
    }
    closeModal("authModal");
    form.reset();
    toast(authMode === "signin" ? "Signed in" : "Account created");
  } catch (error) {
    message.textContent = authErrorMessage(error);
  } finally {
    button.disabled = false;
  }
});

$("#signOutButton").addEventListener("click", async () => {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.auth.signOut();
  if (error) reportBackendError("Signing out", error);
  else toast("Signed out");
});

/* ADD TASK */

$("#addBtn").addEventListener("click", () => {
  showPage("plan");
  openTaskForm();
});

/* ADD LESSON */
function getLessonChapterNames(subject = "") {
  const names = lessonChapterRows
    .filter((row) => !subject || row.subject === subject)
    .map((row) => row.name);
  lessons.forEach((lesson) => {
    if ((!subject || lesson[0] === subject) && lessonChapter(lesson) !== "Uncategorized") {
      names.push(lessonChapter(lesson));
    }
  });
  return Array.from(new Set(names)).sort((left, right) => left.localeCompare(right));
}

function refreshLessonChapterOptions(subject = $("#lessonForm")?.elements.subject.value || "") {
  const options = $("#lessonChapterOptions");
  if (!options) return;
  options.innerHTML = ["Uncategorized", ...getLessonChapterNames(subject)]
    .map((chapter) => `<option value="${escapeHTML(chapter)}"></option>`)
    .join("");
}

function openLessonForm({ chapter = "", lesson = null } = {}) {
  const form = $("#lessonForm");
  form.reset();
  editingLessonId = lesson ? lessonId(lesson) : null;
  $("#lessonEditId").value = editingLessonId || "";
  $("#lessonDialogTitle").textContent = editingLessonId
    ? "Edit lesson"
    : "Add a lesson";
  $("#lessonSubmitButton").textContent = editingLessonId
    ? "Save changes"
    : "Save lesson";
  if (lesson) {
    const row = lessonRows.find((entry) => entry.id === editingLessonId);
    if (!row || !canEditLesson(editingLessonId)) {
      editingLessonId = null;
      toast("You do not have permission to edit this lesson");
      return;
    }
    form.elements.subject.value = row.subject || "Math";
    form.elements.title.value = row.title || "";
    form.elements.chapter.value =
      normalizeChapterName(row.chapter) || "Uncategorized";
    form.elements.type.value = row.lesson_type || "Video";
    form.elements.teacher.value = row.teacher || "";
    form.elements.duration.value = row.duration ?? "";
    form.elements.url.value = row.video_url || "";
  } else {
    form.elements.chapter.value = chapter;
  }

  refreshLessonChapterOptions(form.elements.subject.value);
  openModal("lessonModal");
}

function canEditLesson(id) {
  return Boolean(
    currentUser &&
      catalogManagementAvailable &&
      id &&
      (isCatalogEditor || ownedLessonIds.has(id)),
  );
}

function chapterLessonsForManagement(subject, chapter) {
  const normalizedChapter = normalizeChapterName(chapter);
  return lessons.filter(
    (lesson) =>
      lesson[0] === subject &&
      lessonChapter(lesson).toLocaleLowerCase() === normalizedChapter.toLocaleLowerCase(),
  );
}

function canManageLessonChapter(subject, chapter) {
  if (!catalogManagementAvailable || !currentUser || !subject || !chapter || chapter === "Uncategorized") return false;
  if (isCatalogEditor) return true;
  const key = lessonChapterKey(subject, chapter);
  const assigned = chapterLessonsForManagement(subject, chapter);
  if (!ownedChapterKeys.has(key)) return false;
  return assigned.every((lesson) => {
    const id = lessonId(lesson);
    return Boolean(id && ownedLessonIds.has(id));
  });
}

function findDuplicateChapter(subject, chapter, except = "") {
  const target = normalizeChapterName(chapter).toLocaleLowerCase();
  const excluded = normalizeChapterName(except).toLocaleLowerCase();
  return getLessonChapterNames(subject).find((existing) => {
    const normalized = existing.toLocaleLowerCase();
    return normalized === target && normalized !== excluded;
  });
}

function beginAddChapter() {
  if (!requireSignedIn()) return;
  if (!catalogManagementAvailable) {
    toast("Chapter management will be available after the catalog migration is installed.");
    return;
  }
  const selected = $("#subjectFilter").value;
  openChapterModal({
    subject: selected === "All subjects" ? "Math" : selected,
    chapter: "",
    opener: $("#lessonChapterAdd"),
  });
}

function renderChapterLessonChoices(subject, chapter = "") {
  const container = $("#chapterLessonList");
  const chapterName = normalizeChapterName(chapter);
  const eligible = lessonRows.filter((row) =>
    row.subject === subject && canEditLesson(row.id),
  );
  if (!eligible.length) {
    container.innerHTML = `<p class="chapter-empty-note">No lessons in this subject are available to you yet.</p>`;
    return;
  }

  container.innerHTML = eligible.map((row) => {
    const assigned = normalizeChapterName(row.chapter).toLocaleLowerCase() ===
      chapterName.toLocaleLowerCase();
    return `<label class="chapter-lesson-option">
      <input type="checkbox" name="lessonIds" value="${escapeHTML(row.id)}" ${assigned ? "checked" : ""} />
      <span><strong>${escapeHTML(row.title)}</strong><small>${escapeHTML(row.lesson_type)}${row.teacher ? ` · ${escapeHTML(row.teacher)}` : ""}</small></span>
    </label>`;
  }).join("");
}

function openChapterModal({ subject, chapter, opener = null }) {
  if (!requireSignedIn()) return;
  if (!catalogManagementAvailable) return;
  const currentName = normalizeChapterName(chapter || "");
  if (currentName && !canManageLessonChapter(subject, currentName)) {
    toast("You do not have permission to manage this chapter");
    return;
  }
  chapterModalDraft = { subject, currentName: currentName || null, opener };
  const form = $("#chapterForm");
  form.reset();
  form.elements.subject.value = subject;
  form.elements.subject.disabled = Boolean(currentName);
  form.elements.name.value = currentName;
  $("#chapterDialogTitle").textContent = currentName ? "Edit chapter" : "Add a chapter";
  $("#chapterFormMessage").textContent = "";
  $("#chapterSaveButton").textContent = currentName ? "Save changes" : "Create chapter";
  renderChapterLessonChoices(subject, currentName);
  openModal("chapterModal");
}

function closeChapterModal() {
  closeModal("chapterModal");
  const opener = chapterModalDraft?.opener;
  chapterModalDraft = null;
  if (opener?.isConnected) opener.focus();
}

async function reloadLessonManagementData(authContext) {
  const loaded = await loadLessonCatalog(authContext);
  if (loaded === false || !isCurrentAuthContext(authContext)) return false;
  if (authContext.userId && !(await loadCatalogAccess(authContext))) return false;
  renderLessons();
  renderSubjects();
  return true;
}

async function saveChapterForm(event) {
  event.preventDefault();
  if (!requireSignedIn() || !chapterModalDraft) return;
  if (!catalogManagementAvailable) return;
  const form = event.currentTarget;
  const subject = chapterModalDraft.subject;
  const name = normalizeChapterName(form.elements.name.value);
  const currentName = chapterModalDraft.currentName;
  const message = $("#chapterFormMessage");
  if (!name || name.length > 100 || name.toLocaleLowerCase() === "uncategorized") {
    message.textContent = "Enter a chapter name between 1 and 100 characters. Uncategorized is reserved.";
    form.elements.name.focus();
    return;
  }
  const duplicate = findDuplicateChapter(subject, name, currentName || "");
  if (duplicate) {
    message.textContent = `“${duplicate}” already exists for ${subject}.`;
    form.elements.name.focus();
    return;
  }

  const lessonIds = Array.from(form.querySelectorAll('input[name="lessonIds"]:checked'))
    .map((input) => input.value);
  const authContext = captureAuthContext();
  const saveButton = $("#chapterSaveButton");
  const previousKey = currentName ? lessonChapterKey(subject, currentName) : null;
  const nextKey = lessonChapterKey(subject, name);
  const wasCollapsed = previousKey
    ? collapsedLessonChapters.has(previousKey)
    : false;
  let chapterSaved = false;
  saveButton.disabled = true;
  saveButton.textContent = "Saving…";
  try {
    const { data, error } = await supabaseClient.rpc("save_lesson_chapter", {
      p_subject: subject,
      p_current_name: currentName,
      p_new_name: name,
      p_lesson_ids: lessonIds,
    });
    if (error) throw error;
    if (!data?.ok) throw new Error("The database did not confirm the chapter changes.");
    chapterSaved = true;
    if (!isCurrentAuthContext(authContext)) return;
    if (previousKey) {
      collapsedLessonChapters.delete(previousKey);
      initializedLessonChapters.delete(previousKey);
    }
    if (wasCollapsed) collapsedLessonChapters.add(nextKey);
    else collapsedLessonChapters.delete(nextKey);
    initializedLessonChapters.add(nextKey);
    if (!(await reloadLessonManagementData(authContext))) return;
    closeChapterModal();
    toast(currentName ? "Chapter changes saved" : "Chapter created");
  } catch (error) {
    if (isCurrentAuthContext(authContext)) {
      message.textContent = chapterSaved
        ? `Chapter changes were saved, but the list could not refresh: ${friendlyBackendError(error)}`
        : `Could not save the chapter: ${friendlyBackendError(error)}`;
    }
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = currentName ? "Save changes" : "Create chapter";
  }
}

async function deleteLessonChapter(chapter) {
  if (!catalogManagementAvailable) return;
  if (!canManageLessonChapter(chapter.subject, chapter.chapter)) {
    toast("You do not have permission to delete this chapter");
    return;
  }
  if (!window.confirm(`Delete “${chapter.chapter}” for ${chapter.subject}? Its lessons will move to Uncategorized and will not be deleted.`)) return;
  const authContext = captureAuthContext();
  let chapterDeleted = false;
  try {
    const { data, error } = await supabaseClient.rpc("delete_lesson_chapter", {
      p_subject: chapter.subject,
      p_name: chapter.chapter,
    });
    if (error) throw error;
    if (!data?.ok) throw new Error("The database did not confirm the chapter deletion.");
    chapterDeleted = true;
    if (!isCurrentAuthContext(authContext)) return;
    collapsedLessonChapters.delete(lessonChapterKey(chapter.subject, chapter.chapter));
    initializedLessonChapters.delete(lessonChapterKey(chapter.subject, chapter.chapter));
    if (!(await reloadLessonManagementData(authContext))) return;
    toast("Chapter deleted; its lessons are now Uncategorized");
  } catch (error) {
    if (isCurrentAuthContext(authContext)) {
      if (chapterDeleted) {
        setBackendNotice(
          `Chapter deleted, but the lesson list could not refresh: ${friendlyBackendError(error)}`,
          "error",
        );
      } else {
        reportBackendError("Deleting chapter", error);
      }
    }
  }
}

function closeLessonForm() {
  const modal = $("#lessonModal");
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  editingLessonId = null;
  $("#lessonEditId").value = "";
  $("#lessonAdd").focus();
}

$("#lessonChapterAdd").addEventListener("click", beginAddChapter);

$("#chapterClose").addEventListener("click", closeChapterModal);
$("#chapterCancel").addEventListener("click", closeChapterModal);
$("#chapterModal").addEventListener("click", (event) => {
  if (event.target === $("#chapterModal")) closeChapterModal();
});
$("#chapterSubject").addEventListener("change", (event) => {
  if (!chapterModalDraft || chapterModalDraft.currentName) return;
  chapterModalDraft.subject = event.currentTarget.value;
  renderChapterLessonChoices(chapterModalDraft.subject);
});
$("#chapterForm").addEventListener("submit", saveChapterForm);

$("#lessonAdd").addEventListener("click", () => {
  if (!requireSignedIn()) return;
  if (!catalogManagementAvailable) {
    toast("Lesson management will be available after the catalog migration is installed.");
    return;
  }
  openLessonForm();
});

$("#lessonClose").addEventListener("click", closeLessonForm);
$("#lessonCancel").addEventListener("click", closeLessonForm);
$("#lessonModal").addEventListener("click", (event) => {
  if (event.target === $("#lessonModal")) closeLessonForm();
});
$("#lessonForm").elements.subject.addEventListener("change", (event) => {
  refreshLessonChapterOptions(event.currentTarget.value);
});

async function saveLessonForm(event) {
  event.preventDefault();
  if (!requireSignedIn()) return;
  if (!catalogManagementAvailable) {
    toast("Lesson management is temporarily unavailable until the secure catalog migration is installed.");
    return;
  }
  const authContext = captureAuthContext();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const editingId = form.elements.editLessonId.value || null;
  const subject = String(formData.get("subject") || "").trim();
  const title = String(formData.get("title") || "").trim();
  let chapter = normalizeChapterName(formData.get("chapter"));
  const type = String(formData.get("type") || "Video");
  const teacher = String(formData.get("teacher") || "").trim();
  const url = safeLessonUrl(String(formData.get("url") || "").trim());
  const durationValue = String(formData.get("duration") || "").trim();

  if (!subject || !title) return;
  if (editingId && !canEditLesson(editingId)) {
    reportBackendError("Saving lesson", new Error("You do not have permission to edit this lesson."));
    return;
  }
  if (!url) {
    form.elements.url.focus();
    toast("Add a valid HTTP or HTTPS video or portal URL");
    return;
  }
  if (chapter.length > 100) {
    form.elements.chapter.focus();
    toast("Chapter names can be up to 100 characters");
    return;
  }
  if (chapter) {
    if (chapter.toLocaleLowerCase() === "uncategorized") chapter = "";
    const existingChapter = getLessonChapterNames(subject).find(
      (name) => name.toLocaleLowerCase() === chapter.toLocaleLowerCase(),
    );
    if (existingChapter) chapter = existingChapter;
  }

  let lessonSaved = false;
  try {
    const lessonValues = {
      subject,
      chapter: chapter || null,
      title,
      lesson_type: type,
      teacher,
      video_url: url,
      duration: durationValue ? Number(durationValue) : null,
    };
    const query = editingId
      ? supabaseClient
          .from("lessons")
          .update(lessonValues)
          .eq("id", editingId)
      : supabaseClient.from("lessons").insert(lessonValues);
    const { data, error } = await query
      .select("id, subject, chapter, title, lesson_type, teacher, video_url, duration, created_at")
      .single();
    if (error) throw error;
    lessonSaved = true;
    if (!isCurrentAuthContext(authContext)) return;
    if (editingId) {
      lessonRows = lessonRows.map((row) =>
        row.id === editingId ? { ...row, ...data } : row,
      );
    } else {
      ownedLessonIds.add(data.id);
      lessonRows.push(data);
    }
    const wasEditing = Boolean(editingId);
    const refreshed = await reloadLessonManagementData(authContext);
    if (!refreshed) return;
    form.reset();
    closeLessonForm();
    toast(wasEditing ? "Lesson updated" : "Lesson added to the shared library");
  } catch (error) {
    if (isCurrentAuthContext(authContext)) {
      if (lessonSaved) {
        setBackendNotice(
          `Lesson changes were saved, but the shared catalog could not refresh: ${friendlyBackendError(error)}`,
          "error",
        );
        form.reset();
        closeLessonForm();
      } else {
        reportBackendError("Saving lesson", error);
      }
    }
  }
}

$("#lessonForm").addEventListener("submit", saveLessonForm);

/* ADD PLAN */

$("#planAdd").addEventListener("click", () => {
  openTaskForm();
});

/* ADD DATABASE RECORD */

$("#dbAdd").addEventListener("click", () => {
  openRecordForm();
});

$("#recordForm").addEventListener("submit", saveStudyRecord);
$("#taskForm").addEventListener("submit", addTask);

/* RESET */

$("#resetBtn").addEventListener("click", () => {
  if (!requireSignedIn()) return;
  const authContext = captureAuthContext();
  const confirmed = confirm("Reset all completed lessons?");

  if (!confirmed || !isCurrentAuthContext(authContext)) return;
  supabaseClient
    .from("completed_lessons")
    .delete()
    .eq("user_id", authContext.userId)
    .then(({ error }) => {
      if (error) throw error;
      if (!isCurrentAuthContext(authContext)) return;
      completed.clear();
      completionRecords = [];
      renderSubjects();
      renderLessons();
      toast("Progress reset");
    })
    .catch((error) => {
      if (isCurrentAuthContext(authContext)) {
        reportBackendError("Resetting progress", error);
      }
    });
});

/* ========================================
   INITIALIZE
======================================== */

function initializeApp() {
  loadTheme();
  updateEffectsButton();
  updateNewYear();
  setAuthMode("signin");
  renderSubjects();
  renderToday();
  renderLessons();
  renderDatabase();
  renderCalendar();
  updatePlanStats();
  renderTutorConversation();
  initFocusTimer();
  initSupabase();
}

initializeApp();
