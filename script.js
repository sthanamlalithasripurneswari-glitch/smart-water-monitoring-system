/* ============================================================
   Smart Water Monitoring and Management System
   Bilingual Sign In / Sign Up, Session Handling & Live Simulation
   ============================================================ */

(function () {
  "use strict";

  // -------------------- STORAGE KEYS --------------------
  const STORAGE_KEYS = {
    USERS: "swm_users",            // localStorage: registered demo accounts
    LANG: "swm_language",          // localStorage: selected language ("en" | "te")
    SESSION: "swm_current_session" // sessionStorage: active logged-in user
  };

  // -------------------- TRANSLATIONS (EN / TE) --------------------
  const TRANSLATIONS = {
    en: {
      pageTitle: "Smart Water Monitoring and Management System",
      projectTitle: "Smart Water Monitoring and Management System",
      selectLanguage: "Language",
      loginSubtitle: "College Project Software Prototype — Simulation Mode",

      // Auth: Sign In & Sign Up
      signInBtn: "Sign In",
      signUpBtn: "Sign Up",
      signInSubtitle: "Sign in with your registered email or username",
      signUpSubtitle: "Create a new demo account to access the dashboard",
      emailOrUsernameLabel: "Email or Username",
      emailOrUsernamePlaceholder: "Enter email or full name",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "Enter your full name",
      emailAddressLabel: "Email Address",
      emailAddressPlaceholder: "Enter your email address",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter your password",
      createPasswordLabel: "Create Password",
      createPasswordPlaceholder: "Create a password (min. 4 characters)",
      confirmPasswordLabel: "Confirm Password",
      confirmPasswordPlaceholder: "Re-enter your password",
      newUserPrompt: "New user?",
      createAccountLink: "Create an account",
      alreadyHaveAccountPrompt: "Already have an account?",
      simBadge: "Simulation Mode — No Hardware Connected",
      securityDemoNote:
        "College demonstration prototype: localStorage-based passwords are not secure and must not be used for real accounts.",

      // Auth validation & error messages
      errEmptyIdentifier: "Please enter your email address or username.",
      errEmptyPassword: "Please enter your password.",
      errAccountNotFound: "No registered account found. Please check your details or Sign Up first.",
      errWrongPassword: "Incorrect password. Please try again.",
      errEmptyFullName: "Please enter your full name.",
      errInvalidEmail: "Please enter a valid email address.",
      errShortPassword: "Password must be at least 4 characters long.",
      errPasswordMismatch: "Passwords do not match. Please confirm your password.",
      errEmailExists: "An account with this email already exists. Please Sign In.",

      // Dashboard Header
      welcomePrefix: "Welcome",
      currentLangLabel: "Language: English",
      signOutBtn: "Sign Out",
      statusActive: "Monitoring: Active",

      // Water Quality
      waterQualityTitle: "Water Quality",
      phLabel: "pH Value",
      tdsLabel: "TDS Value (ppm)",
      turbidityLabel: "Turbidity (NTU)",
      phLimit: "Safe limit: 6.5 – 8.5",
      tdsLimit: "Safe limit: ≤ 500 ppm",
      turbidityLimit: "Safe limit: ≤ 5 NTU",
      statusNormal: "Normal",
      statusNeedsAttention: "Needs Attention",
      statusWarning: "Warning",
      statusCritical: "Critical",

      // Tank Level
      tankLevelTitle: "Tank Level",
      currentLevelLabel: "Current Level",
      fillTankBtn: "Fill Tank (+10%)",
      drainTankBtn: "Drain Tank (-10%)",
      tankNormalMsg: "Water level is within the normal range.",
      tankLowMsg: "Low Water Level Warning: Please fill the tank soon.",
      tankCriticalLowMsg: "Critical Low Level: Tank is nearly empty!",
      tankOverflowWarnMsg: "Overflow Warning: Tank is almost full.",
      tankOverflowCritMsg: "Overflow Risk: Tank is full! Turn off inflow.",

      // Leakage Detection
      leakageTitle: "Leakage Detection",
      noLeakBadge: "No Leak",
      leakDetectedBadge: "Leak Detected",
      leakSafeHeadline: "No Water Leakage Detected",
      leakSafeDesc: "Pipeline flow is steady and no water loss is detected.",
      leakDangerHeadline: "Warning: Water Leakage Detected!",
      leakDangerDesc: "Abnormal continuous flow detected in the supply line.",
      estWaterLossLabel: "Estimated Water Loss:",
      simulateLeakBtn: "Simulate Leak",
      stopLeakBtn: "Stop Leak",

      // Alerts
      alertsTitle: "Alerts",
      severityNormal: "Normal",
      severityWarning: "Warning",
      severityCritical: "Critical",
      alertSystemReady: "System initialized in simulation mode. All readings are normal.",
      alertPoorQuality: "Poor water quality detected! Parameters exceed safe limits.",
      alertQualityNormal: "Water quality parameters returned to normal range.",
      alertLowWater: "Low water level warning: Tank level dropped to {level}%.",
      alertOverflowRisk: "Overflow risk detected: Tank level reached {level}%.",
      alertTankNormal: "Water tank level is back to normal ({level}%).",
      alertLeakStarted: "Water leakage detected! Tank level decreasing and water loss rising.",
      alertLeakStopped: "Water leakage stopped. Pipeline flow is normal again.",

      disclaimerText:
        "Note: Simulation Mode — No Hardware Connected. All sensor readings are simulated for educational demonstration only and cannot confirm drinking-water safety."
    },

    te: {
      pageTitle: "స్మార్ట్ వాటర్ మానిటరింగ్ మరియు మేనేజ్‌మెంట్ సిస్టమ్",
      projectTitle: "స్మార్ట్ వాటర్ మానిటరింగ్ మరియు మేనేజ్‌మెంట్ సిస్టమ్",
      selectLanguage: "భాష",
      loginSubtitle: "కాలేజీ ప్రాజెక్ట్ సాఫ్ట్‌వేర్ నమూనా — సిమ్యులేషన్ మోడ్",

      // Auth: Sign In & Sign Up
      signInBtn: "లాగిన్ చేయండి",
      signUpBtn: "కొత్త ఖాతా సృష్టించండి",
      signInSubtitle: "మీరు నమోదు చేసిన ఈమెయిల్ లేదా పేరుతో లాగిన్ చేయండి",
      signUpSubtitle: "డ్యాష్‌బోర్డ్‌లోకి వెళ్లడానికి కొత్త ఖాతాను సృష్టించండి",
      emailOrUsernameLabel: "ఈమెయిల్ లేదా యూజర్ పేరు",
      emailOrUsernamePlaceholder: "మీ ఈమెయిల్ లేదా పూర్తి పేరు నమోదు చేయండి",
      fullNameLabel: "పూర్తి పేరు",
      fullNamePlaceholder: "మీ పూర్తి పేరు నమోదు చేయండి",
      emailAddressLabel: "ఈమెయిల్ చిరునామా",
      emailAddressPlaceholder: "మీ ఈమెయిల్ చిరునామా నమోదు చేయండి",
      passwordLabel: "పాస్వర్డ్",
      passwordPlaceholder: "మీ పాస్వర్డ్ నమోదు చేయండి",
      createPasswordLabel: "పాస్వర్డ్ సృష్టించండి",
      createPasswordPlaceholder: "పాస్వర్డ్ సృష్టించండి (కనీసం 4 అక్షరాలు)",
      confirmPasswordLabel: "పాస్వర్డ్ నిర్ధారించండి",
      confirmPasswordPlaceholder: "పాస్వర్డ్‌ను మళ్లీ నమోదు చేయండి",
      newUserPrompt: "కొత్త యూజరా?",
      createAccountLink: "ఖాతా సృష్టించండి",
      alreadyHaveAccountPrompt: "ఇప్పటికే ఖాతా ఉందా?",
      simBadge: "సిమ్యులేషన్ మోడ్ — హార్డ్‌వేర్ కనెక్ట్ చేయబడలేదు",
      securityDemoNote:
        "కాలేజీ ప్రాజెక్ట్ ప్రదర్శన మాత్రమే: localStorage ఆధారిత పాస్వర్డ్‌లు సురక్షితం కాదు మరియు అసలు ఖాతాల కోసం వీటిని ఉపయోగించకూడదు.",

      // Auth validation & error messages
      errEmptyIdentifier: "దయచేసి మీ ఈమెయిల్ చిరునామా లేదా యూజర్ పేరును నమోదు చేయండి.",
      errEmptyPassword: "దయచేసి మీ పాస్వర్డ్‌ను నమోదు చేయండి.",
      errAccountNotFound: "ఈ వివరాలతో ఖాతా కనుగొనబడలేదు. దయచేసి ముందుగా కొత్త ఖాతా సృష్టించండి.",
      errWrongPassword: "పాస్వర్డ్ తప్పుగా ఉంది. దయచేసి మళ్లీ ప్రయత్నించండి.",
      errEmptyFullName: "దయచేసి మీ పూర్తి పేరును నమోదు చేయండి.",
      errInvalidEmail: "దయచేసి సరైన ఈమెయిల్ చిరునామాను నమోదు చేయండి.",
      errShortPassword: "పాస్వర్డ్ కనీసం 4 అక్షరాలు ఉండాలి.",
      errPasswordMismatch: "పాస్వర్డ్‌లు సరిపోలలేదు. దయచేసి ఒకే పాస్వర్డ్‌ను నిర్ధారించండి.",
      errEmailExists: "ఈ ఈమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది. దయచేసి లాగిన్ చేయండి.",

      // Dashboard Header
      welcomePrefix: "స్వాగతం",
      currentLangLabel: "భాష: తెలుగు",
      signOutBtn: "లాగ్ అవుట్",
      statusActive: "మానిటరింగ్: యాక్టివ్",

      // Water Quality
      waterQualityTitle: "నీటి నాణ్యత",
      phLabel: "pH విలువ",
      tdsLabel: "TDS విలువ (ppm)",
      turbidityLabel: "టర్బిడిటీ (NTU)",
      phLimit: "సురక్షిత పరిమితి: 6.5 – 8.5",
      tdsLimit: "సురక్షిత పరిమితి: ≤ 500 ppm",
      turbidityLimit: "సురక్షిత పరిమితి: ≤ 5 NTU",
      statusNormal: "సాధారణం",
      statusNeedsAttention: "శ్రద్ధ అవసరం",
      statusWarning: "హెచ్చరిక",
      statusCritical: "ప్రమాదకరం",

      // Tank Level
      tankLevelTitle: "ట్యాంక్ నీటి స్థాయి",
      currentLevelLabel: "ప్రస్తుత నీటి స్థాయి",
      fillTankBtn: "ట్యాంక్ నింపండి (+10%)",
      drainTankBtn: "ట్యాంక్ ఖాళీ చేయండి (-10%)",
      tankNormalMsg: "ట్యాంక్ నీటి స్థాయి సాధారణ స్థితిలో ఉంది.",
      tankLowMsg: "తక్కువ నీటి స్థాయి హెచ్చరిక: దయచేసి త్వరలో ట్యాంక్ నింపండి.",
      tankCriticalLowMsg: "అత్యంత తక్కువ స్థాయి: ట్యాంక్ దాదాపు ఖాళీగా ఉంది!",
      tankOverflowWarnMsg: "ఓవర్‌ఫ్లో హెచ్చరిక: ట్యాంక్ దాదాపు నిండిపోయింది.",
      tankOverflowCritMsg: "ఓవర్‌ఫ్లో ప్రమాదం: ట్యాంక్ పూర్తిగా నిండింది! నీటిని ఆపండి.",

      // Leakage Detection
      leakageTitle: "నీటి లీకేజీ గుర్తింపు",
      noLeakBadge: "లీకేజీ లేదు",
      leakDetectedBadge: "లీకేజీ గుర్తించబడింది",
      leakSafeHeadline: "నీటి లీకేజీ గుర్తించబడలేదు",
      leakSafeDesc: "పైప్‌లైన్ ప్రవాహం స్థిరంగా ఉంది మరియు నీటి నష్టం లేదు.",
      leakDangerHeadline: "హెచ్చరిక: నీటి లీకేజీ గుర్తించబడింది!",
      leakDangerDesc: "సరఫరా లైన్‌లో అసాధారణ నిరంతర నీటి ప్రవాహం గుర్తించబడింది.",
      estWaterLossLabel: "అంచనా వేసిన నీటి నష్టం:",
      simulateLeakBtn: "లీక్ ప్రారంభించండి",
      stopLeakBtn: "లీక్ ఆపండి",

      // Alerts
      alertsTitle: "హెచ్చరికలు",
      severityNormal: "సాధారణం",
      severityWarning: "హెచ్చరిక",
      severityCritical: "ప్రమాదకరం",
      alertSystemReady: "సిస్టమ్ సిమ్యులేషన్ మోడ్‌లో ప్రారంభమైంది. అన్ని రీడింగ్స్ సాధారణంగా ఉన్నాయి.",
      alertPoorQuality: "నీటి నాణ్యత తక్కువగా ఉంది! విలువలు సురక్షిత పరిమితిని మించాయి.",
      alertQualityNormal: "నీటి నాణ్యత విలువలు సాధారణ స్థాయికి తిరిగి వచ్చాయి.",
      alertLowWater: "తక్కువ నీటి స్థాయి హెచ్చరిక: ట్యాంక్ స్థాయి {level}% కు పడిపోయింది.",
      alertOverflowRisk: "ఓవర్‌ఫ్లో ప్రమాదం: ట్యాంక్ స్థాయి {level}% కు చేరుకుంది.",
      alertTankNormal: "ట్యాంక్ నీటి స్థాయి సాధారణ స్థితికి చేరింది ({level}%).",
      alertLeakStarted: "నీటి లీకేజీ గుర్తించబడింది! ట్యాంక్ స్థాయి తగ్గుతూ నీటి నష్టం పెరుగుతోంది.",
      alertLeakStopped: "నీటి లీకేజీ ఆగిపోయింది. పైప్‌లైన్ ప్రవాహం మళ్లీ సాధారణంగా ఉంది.",

      disclaimerText:
        "గమనిక: సిమ్యులేషన్ మోడ్ — హార్డ్‌వేర్ కనెక్ట్ చేయబడలేదు. అన్ని సెన్సార్ రీడింగ్స్ విద్యా ప్రదర్శన కోసం మాత్రమే అనుకరించబడ్డాయి మరియు ఇవి త్రాగునీటి భద్రతను నిర్ధారించలేవు."
    }
  };

  // -------------------- APPLICATION STATE --------------------
  const state = {
    lang: "en",
    authMode: "signin",
    currentUser: null,
    ph: 7.2,
    tds: 240,
    turbidity: 1.8,
    tankLevel: 60,
    isLeakActive: false,
    waterLossLiters: 0,
    alerts: [],
    lastQualityIssue: false,
    lastTankState: "normal"
  };

  let monitoringTimer = null;

  // -------------------- DOM ELEMENTS --------------------
  const loginView = document.getElementById("login-view");
  const dashboardView = document.getElementById("dashboard-view");

  // Auth tabs & forms
  const tabSignin = document.getElementById("tab-signin");
  const tabSignup = document.getElementById("tab-signup");
  const signinForm = document.getElementById("signin-form");
  const signupForm = document.getElementById("signup-form");
  const linkToSignup = document.getElementById("link-to-signup");
  const linkToSignin = document.getElementById("link-to-signin");

  const signinIdentifierInput = document.getElementById("signin-identifier");
  const signinPasswordInput = document.getElementById("signin-password");
  const signinError = document.getElementById("signin-error");

  const signupNameInput = document.getElementById("signup-name");
  const signupEmailInput = document.getElementById("signup-email");
  const signupPasswordInput = document.getElementById("signup-password");
  const signupConfirmInput = document.getElementById("signup-confirm");
  const signupError = document.getElementById("signup-error");

  // Dashboard Header
  const welcomeText = document.getElementById("welcome-text");
  const currentLangText = document.getElementById("current-lang-text");
  const signOutBtn = document.getElementById("signout-btn");

  // Water Quality
  const phValueEl = document.getElementById("ph-value");
  const tdsValueEl = document.getElementById("tds-value");
  const turbidityValueEl = document.getElementById("turbidity-value");
  const phStatusEl = document.getElementById("ph-status");
  const tdsStatusEl = document.getElementById("tds-status");
  const turbidityStatusEl = document.getElementById("turbidity-status");
  const qualityOverallBadge = document.getElementById("quality-overall-badge");

  // Water Tank
  const tankWaterEl = document.getElementById("tank-water");
  const tankPercentEl = document.getElementById("tank-percent-value");
  const tankStatusBadge = document.getElementById("tank-status-badge");
  const tankWarningMsg = document.getElementById("tank-warning-msg");
  const btnFillTank = document.getElementById("btn-fill-tank");
  const btnDrainTank = document.getElementById("btn-drain-tank");

  // Leakage Detection
  const leakStatusBadge = document.getElementById("leak-status-badge");
  const leakPanel = document.getElementById("leak-panel");
  const leakIcon = document.getElementById("leak-icon");
  const leakHeadline = document.getElementById("leak-headline");
  const leakDescription = document.getElementById("leak-description");
  const leakLossValue = document.getElementById("leak-loss-value");
  const btnLeakStart = document.getElementById("btn-leak-start");
  const btnLeakStop = document.getElementById("btn-leak-stop");

  // Alerts
  const alertsListEl = document.getElementById("alerts-list");
  const alertsCountBadge = document.getElementById("alerts-count-badge");

  const langButtons = document.querySelectorAll(".lang-btn");

  // -------------------- HELPER FUNCTIONS --------------------
  function t(key, vars = {}) {
    const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
    let text = dict[key] || TRANSLATIONS.en[key] || key;
    Object.keys(vars).forEach((varKey) => {
      text = text.replace(`{${varKey}}`, vars[varKey]);
    });
    return text;
  }

  function formatCurrentTime() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  function randomBetween(min, max, decimals = 1) {
    const val = Math.random() * (max - min) + min;
    return Number(val.toFixed(decimals));
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  // -------------------- LOCAL / SESSION STORAGE HELPERS --------------------
  function getRegisteredUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USERS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveRegisteredUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  function saveCurrentSession(user) {
    state.currentUser = { fullName: user.fullName, email: user.email };
    sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(state.currentUser));
  }

  function getCurrentSession() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEYS.SESSION);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && parsed.fullName ? parsed : null;
    } catch (err) {
      return null;
    }
  }

  function clearCurrentSession() {
    state.currentUser = null;
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  }

  // -------------------- LANGUAGE RENDERING --------------------
  function applyLanguage(lang) {
    state.lang = lang === "te" ? "te" : "en";
    localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    hideError(signinError);
    hideError(signupError);

    renderUserHeader();
    renderWaterQuality();
    renderTankLevel();
    renderLeakage();
    renderAlerts();
  }

  // -------------------- AUTH VIEW & FORM SWITCHING --------------------
  function showError(el, message) {
    el.textContent = message;
    el.classList.remove("hidden");
  }

  function hideError(el) {
    el.textContent = "";
    el.classList.add("hidden");
  }

  function switchAuthMode(mode) {
    state.authMode = mode === "signup" ? "signup" : "signin";
    hideError(signinError);
    hideError(signupError);

    if (state.authMode === "signup") {
      tabSignin.classList.remove("active");
      tabSignin.setAttribute("aria-selected", "false");
      tabSignup.classList.add("active");
      tabSignup.setAttribute("aria-selected", "true");
      signinForm.classList.add("hidden");
      signupForm.classList.remove("hidden");
    } else {
      tabSignup.classList.remove("active");
      tabSignup.setAttribute("aria-selected", "false");
      tabSignin.classList.add("active");
      tabSignin.setAttribute("aria-selected", "true");
      signupForm.classList.add("hidden");
      signinForm.classList.remove("hidden");
    }
  }

  function showLoginView() {
    stopMonitoringInterval();
    loginView.classList.remove("hidden");
    dashboardView.classList.add("hidden");
    signinForm.reset();
    signupForm.reset();
    hideError(signinError);
    hideError(signupError);
    switchAuthMode("signin");
  }

  function showDashboardView() {
    loginView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    renderUserHeader();
    initDashboardData();
    startMonitoringInterval();
  }

  function renderUserHeader() {
    const displayName =
      (state.currentUser && state.currentUser.fullName) || "Student";
    welcomeText.textContent = `${t("welcomePrefix")}, ${displayName}`;
    currentLangText.textContent = t("currentLangLabel");
  }

  // -------------------- SIGN IN & SIGN UP HANDLERS --------------------
  function handleSignInSubmit(event) {
    event.preventDefault();
    hideError(signinError);

    const identifier = signinIdentifierInput.value.trim();
    const password = signinPasswordInput.value;

    if (!identifier) {
      showError(signinError, t("errEmptyIdentifier"));
      signinIdentifierInput.focus();
      return;
    }

    if (!password) {
      showError(signinError, t("errEmptyPassword"));
      signinPasswordInput.focus();
      return;
    }

    const users = getRegisteredUsers();
    const normalizedId = identifier.toLowerCase();
    const matchedUser = users.find(
      (u) =>
        u.email.toLowerCase() === normalizedId ||
        u.fullName.toLowerCase() === normalizedId
    );

    if (!matchedUser) {
      showError(signinError, t("errAccountNotFound"));
      return;
    }

    if (matchedUser.password !== password) {
      showError(signinError, t("errWrongPassword"));
      signinPasswordInput.focus();
      return;
    }

    saveCurrentSession(matchedUser);
    showDashboardView();
  }

  function handleSignUpSubmit(event) {
    event.preventDefault();
    hideError(signupError);

    const fullName = signupNameInput.value.trim();
    const email = signupEmailInput.value.trim();
    const password = signupPasswordInput.value;
    const confirmPassword = signupConfirmInput.value;

    if (!fullName) {
      showError(signupError, t("errEmptyFullName"));
      signupNameInput.focus();
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailPattern.test(email)) {
      showError(signupError, t("errInvalidEmail"));
      signupEmailInput.focus();
      return;
    }

    if (!password || password.length < 4) {
      showError(signupError, t("errShortPassword"));
      signupPasswordInput.focus();
      return;
    }

    if (password !== confirmPassword) {
      showError(signupError, t("errPasswordMismatch"));
      signupConfirmInput.focus();
      return;
    }

    const users = getRegisteredUsers();
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
      showError(signupError, t("errEmailExists"));
      return;
    }

    const newUser = { fullName, email, password };
    users.push(newUser);
    saveRegisteredUsers(users);
    saveCurrentSession(newUser);
    showDashboardView();
  }

  function handleSignOut() {
    clearCurrentSession();
    showLoginView();
  }

  // -------------------- ALERTS MANAGEMENT --------------------
  function upsertAlert(condition, messageKey, severity = "normal", vars = {}) {
    const existingIndex = state.alerts.findIndex(
      (item) => item.condition === condition
    );

    const updatedEntry = {
      condition,
      messageKey,
      severity,
      vars,
      time: formatCurrentTime()
    };

    if (existingIndex !== -1) {
      state.alerts.splice(existingIndex, 1);
    }

    state.alerts.unshift(updatedEntry);
    if (state.alerts.length > 10) {
      state.alerts.pop();
    }
    renderAlerts();
  }

  function renderAlerts() {
    alertsListEl.innerHTML = "";
    alertsCountBadge.textContent = String(state.alerts.length);

    const hasCritical = state.alerts.some((a) => a.severity === "critical");
    const hasWarning = state.alerts.some((a) => a.severity === "warning");
    alertsCountBadge.className =
      "status-badge " +
      (hasCritical
        ? "status-critical"
        : hasWarning
        ? "status-warning"
        : "status-normal");

    state.alerts.forEach((alert) => {
      const li = document.createElement("li");
      li.className = `alert-item ${alert.severity}`;

      const sevLabel =
        alert.severity === "critical"
          ? t("severityCritical")
          : alert.severity === "warning"
          ? t("severityWarning")
          : t("severityNormal");

      const topRow = document.createElement("div");
      topRow.className = "alert-top";

      const sevSpan = document.createElement("span");
      sevSpan.textContent = sevLabel;

      const timeSpan = document.createElement("span");
      timeSpan.textContent = alert.time;

      topRow.appendChild(sevSpan);
      topRow.appendChild(timeSpan);

      const msgDiv = document.createElement("div");
      msgDiv.className = "alert-msg";
      msgDiv.textContent = t(alert.messageKey, alert.vars);

      li.appendChild(topRow);
      li.appendChild(msgDiv);
      alertsListEl.appendChild(li);
    });
  }

  // -------------------- WATER QUALITY LOGIC --------------------
  function evaluateWaterQuality() {
    const phOk = state.ph >= 6.5 && state.ph <= 8.5;
    const tdsOk = state.tds <= 500;
    const turbidityOk = state.turbidity <= 5;
    return { phOk, tdsOk, turbidityOk, allOk: phOk && tdsOk && turbidityOk };
  }

  function renderWaterQuality() {
    const { phOk, tdsOk, turbidityOk, allOk } = evaluateWaterQuality();

    phValueEl.textContent = state.ph.toFixed(1);
    tdsValueEl.textContent = `${Math.round(state.tds)} ppm`;
    turbidityValueEl.textContent = `${state.turbidity.toFixed(1)} NTU`;

    setMetricBadge(phStatusEl, phOk);
    setMetricBadge(tdsStatusEl, tdsOk);
    setMetricBadge(turbidityStatusEl, turbidityOk);

    qualityOverallBadge.textContent = allOk
      ? t("statusNormal")
      : t("statusNeedsAttention");
    qualityOverallBadge.className = `status-badge ${
      allOk ? "status-normal" : "status-critical"
    }`;

    if (!allOk && !state.lastQualityIssue) {
      state.lastQualityIssue = true;
      upsertAlert("quality", "alertPoorQuality", "critical");
    } else if (allOk && state.lastQualityIssue) {
      state.lastQualityIssue = false;
      upsertAlert("quality", "alertQualityNormal", "normal");
    }
  }

  function setMetricBadge(element, isNormal) {
    element.textContent = isNormal
      ? t("statusNormal")
      : t("statusNeedsAttention");
    element.className = `status-badge ${
      isNormal ? "status-normal" : "status-warning"
    }`;
  }

  // -------------------- WATER TANK LEVEL LOGIC --------------------
  function renderTankLevel() {
    const level = clamp(Math.round(state.tankLevel), 0, 100);
    state.tankLevel = level;

    tankWaterEl.style.height = `${level}%`;
    tankPercentEl.textContent = `${level}%`;

    tankWaterEl.classList.remove("low", "overflow");
    tankWarningMsg.classList.remove("normal", "warning", "critical");

    let currentTankState = "normal";

    if (level <= 10) {
      currentTankState = "low";
      tankWaterEl.classList.add("low");
      tankStatusBadge.textContent = t("statusCritical");
      tankStatusBadge.className = "status-badge status-critical";
      tankWarningMsg.textContent = t("tankCriticalLowMsg");
      tankWarningMsg.classList.add("critical");
    } else if (level <= 20) {
      currentTankState = "low";
      tankWaterEl.classList.add("low");
      tankStatusBadge.textContent = t("statusWarning");
      tankStatusBadge.className = "status-badge status-warning";
      tankWarningMsg.textContent = t("tankLowMsg");
      tankWarningMsg.classList.add("warning");
    } else if (level >= 95) {
      currentTankState = "overflow";
      tankWaterEl.classList.add("overflow");
      tankStatusBadge.textContent = t("statusCritical");
      tankStatusBadge.className = "status-badge status-critical";
      tankWarningMsg.textContent = t("tankOverflowCritMsg");
      tankWarningMsg.classList.add("critical");
    } else if (level >= 90) {
      currentTankState = "overflow";
      tankWaterEl.classList.add("overflow");
      tankStatusBadge.textContent = t("statusWarning");
      tankStatusBadge.className = "status-badge status-warning";
      tankWarningMsg.textContent = t("tankOverflowWarnMsg");
      tankWarningMsg.classList.add("warning");
    } else {
      currentTankState = "normal";
      tankStatusBadge.textContent = t("statusNormal");
      tankStatusBadge.className = "status-badge status-normal";
      tankWarningMsg.textContent = t("tankNormalMsg");
      tankWarningMsg.classList.add("normal");
    }

    if (currentTankState !== state.lastTankState) {
      state.lastTankState = currentTankState;
      if (currentTankState === "low") {
        upsertAlert("tank", "alertLowWater", level <= 10 ? "critical" : "warning", {
          level
        });
      } else if (currentTankState === "overflow") {
        upsertAlert(
          "tank",
          "alertOverflowRisk",
          level >= 95 ? "critical" : "warning",
          { level }
        );
      } else {
        upsertAlert("tank", "alertTankNormal", "normal", { level });
      }
    }
  }

  function changeTankLevel(delta) {
    state.tankLevel = clamp(state.tankLevel + delta, 0, 100);
    renderTankLevel();
  }

  // -------------------- LEAKAGE DETECTION LOGIC --------------------
  function renderLeakage() {
    leakLossValue.textContent = `${state.waterLossLiters.toFixed(1)} L`;

    if (state.isLeakActive) {
      leakStatusBadge.textContent = t("leakDetectedBadge");
      leakStatusBadge.className = "status-badge status-critical";
      leakPanel.className = "leak-panel detected";
      leakIcon.className = "leak-indicator-dot detected";
      leakHeadline.textContent = t("leakDangerHeadline");
      leakDescription.textContent = t("leakDangerDesc");
      btnLeakStart.disabled = true;
      btnLeakStop.disabled = false;
    } else {
      leakStatusBadge.textContent = t("noLeakBadge");
      leakStatusBadge.className = "status-badge status-normal";
      leakPanel.className = "leak-panel safe";
      leakIcon.className = "leak-indicator-dot safe";
      leakHeadline.textContent = t("leakSafeHeadline");
      leakDescription.textContent = t("leakSafeDesc");
      btnLeakStart.disabled = false;
      btnLeakStop.disabled = true;
    }
  }

  function setLeakMode(isOn) {
    const next = Boolean(isOn);
    if (next === state.isLeakActive) return;

    state.isLeakActive = next;
    if (next) {
      state.waterLossLiters = Number((state.waterLossLiters + 1.5).toFixed(1));
      upsertAlert("leak", "alertLeakStarted", "critical");
    } else {
      state.waterLossLiters = 0;
      upsertAlert("leak", "alertLeakStopped", "normal");
    }

    renderLeakage();
  }

  // -------------------- BACKGROUND SENSOR UPDATES --------------------
  function generateSensorTick() {
    state.ph = randomBetween(6.8, 7.8, 1);
    state.tds = randomBetween(180, 340, 0);
    state.turbidity = randomBetween(1.0, 3.2, 1);

    if (state.isLeakActive) {
      state.waterLossLiters = Number(
        (state.waterLossLiters + randomBetween(0.7, 1.5, 1)).toFixed(1)
      );
      if (state.tankLevel > 0) {
        state.tankLevel = clamp(state.tankLevel - 2, 0, 100);
      }
      renderLeakage();
      renderTankLevel();
    }

    renderWaterQuality();
  }

  function startMonitoringInterval() {
    stopMonitoringInterval();
    monitoringTimer = setInterval(generateSensorTick, 2500);
  }

  function stopMonitoringInterval() {
    if (monitoringTimer !== null) {
      clearInterval(monitoringTimer);
      monitoringTimer = null;
    }
  }

  function initDashboardData() {
    state.ph = 7.2;
    state.tds = 240;
    state.turbidity = 1.8;
    state.tankLevel = 60;
    state.isLeakActive = false;
    state.waterLossLiters = 0;
    state.lastQualityIssue = false;
    state.lastTankState = "normal";
    state.alerts = [];

    upsertAlert("system", "alertSystemReady", "normal");
    renderWaterQuality();
    renderTankLevel();
    renderLeakage();
  }

  // -------------------- EVENT LISTENERS --------------------
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  tabSignin.addEventListener("click", () => switchAuthMode("signin"));
  tabSignup.addEventListener("click", () => switchAuthMode("signup"));
  linkToSignup.addEventListener("click", () => switchAuthMode("signup"));
  linkToSignin.addEventListener("click", () => switchAuthMode("signin"));

  signinForm.addEventListener("submit", handleSignInSubmit);
  signupForm.addEventListener("submit", handleSignUpSubmit);
  signOutBtn.addEventListener("click", handleSignOut);

  btnFillTank.addEventListener("click", () => changeTankLevel(10));
  btnDrainTank.addEventListener("click", () => changeTankLevel(-10));
  btnLeakStart.addEventListener("click", () => setLeakMode(true));
  btnLeakStop.addEventListener("click", () => setLeakMode(false));

  // -------------------- INITIALIZATION --------------------
  function init() {
    const savedLang = localStorage.getItem(STORAGE_KEYS.LANG);
    state.lang = savedLang === "te" ? "te" : "en";
    applyLanguage(state.lang);

    const activeSession = getCurrentSession();
    if (activeSession) {
      state.currentUser = activeSession;
      showDashboardView();
    } else {
      showLoginView();
    }
  }

  init();
})();
