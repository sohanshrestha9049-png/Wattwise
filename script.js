// WattWise – Home Electricity Bill Estimator (Nepal Bilingual Version)

// Store added appliances in an array of objects
let appliances = [];
let editingIndex = null;
let currentLang = "en";
let hasCalculated = false;
let lastFormErrorKey = null;
let lastCalcErrorKey = null;

// Reasonable default rate in Nepal (NPR 10 per unit / kWh)
const DEFAULT_RATE = "10";

// Common household appliances in Nepal
const PRESET_APPLIANCES = [
  { en: "Ceiling Fan", ne: "सिलिङ फ्यान", watts: 75, hours: 8 },
  { en: "LED Light Bulb", ne: "एलईडी बल्ब", watts: 10, hours: 6 },
  { en: "Television", ne: "टेलिभिजन", watts: 120, hours: 4 },
  { en: "Refrigerator", ne: "फ्रिज", watts: 150, hours: 24 },
  { en: "Rice Cooker", ne: "राइस कुकर", watts: 700, hours: 1 },
  { en: "Induction Stove", ne: "इन्डक्सन चुल्हो", watts: 1800, hours: 1.5 },
  { en: "Water Pump", ne: "पानी तान्ने मोटर", watts: 750, hours: 1 },
  { en: "Electric Geyser", ne: "इलेक्ट्रिक गिजर", watts: 2000, hours: 1 },
  { en: "Air Conditioner", ne: "एयर कन्डिसनर (एसी)", watts: 1500, hours: 6 },
  { en: "Laptop", ne: "ल्यापटप", watts: 65, hours: 6 },
  { en: "Washing Machine", ne: "वासिङ मेसिन", watts: 500, hours: 1 },
  { en: "Wi-Fi Router", ne: "वाइफाइ राउटर", watts: 12, hours: 24 }
];

// Translations for English and Nepali
const TRANSLATIONS = {
  en: {
    pageTitle: "WattWise – Home Electricity Bill Estimator",
    brandName: "WattWise",
    navHome: "Home",
    navCalculator: "Calculator",
    navAbout: "About",
    heroTitle: "WattWise – Home Electricity Bill Estimator",
    heroDesc:
      "Calculate your estimated monthly electricity consumption and understand how much your household appliances contribute to your electricity bill.",
    heroCta: "Calculate Your Bill",
    calcTitle: "Electricity Calculator",
    calcSubtitle:
      "Add your household appliances and enter your electricity rate (NPR per unit / kWh) to estimate your monthly bill.",
    formAddHeading: "Add an Appliance",
    formEditHeading: "Edit Appliance",
    labelPreset: "Common Appliance (Optional)",
    presetDefault: "-- Select a common appliance or enter custom --",
    labelName: "Appliance Name",
    placeholderName: "e.g. Ceiling Fan, Rice Cooker",
    labelWatts: "Power Rating (Watts)",
    placeholderWatts: "e.g. 75",
    labelQuantity: "Quantity",
    labelHours: "Daily Usage (Hours)",
    placeholderHours: "e.g. 8",
    btnAdd: "Add Appliance",
    btnSave: "Save Changes",
    btnCancelEdit: "Cancel Edit",
    listHeading: "Your Appliances",
    emptyState: "No appliances added yet. Use the form to add your household appliances.",
    colAppliance: "Appliance",
    colPower: "Power (W)",
    colQty: "Qty",
    colHours: "Hours/Day",
    colActions: "Actions",
    btnEdit: "Edit",
    btnRemove: "Remove",
    labelRate: "Electricity Rate (Rs. per unit / kWh)",
    btnCalculate: "Calculate Bill",
    btnReset: "Reset Calculator",
    resultsHeading: "Estimated Electricity Bill Results",
    labelTotalDaily: "Total Daily Consumption",
    labelTotalMonthly: "Total Monthly Units (30 Days)",
    labelEstimatedBill: "Estimated Monthly Bill",
    breakdownHeading: "Appliance-Wise Breakdown",
    colResAppliance: "Appliance",
    colResDaily: "Daily Usage (kWh)",
    colResMonthly: "Monthly Units (kWh)",
    colResCost: "Estimated Monthly Cost",
    aboutHeading: "About WattWise",
    aboutText:
      "WattWise is a simple electricity estimation tool designed to help households understand their electricity usage. It allows users to calculate estimated energy consumption and monthly electricity costs based on their daily appliance usage.",
    footerText: "WattWise – Home Electricity Bill Estimator",
    currencyPrefix: "Rs. ",
    unitLabel: "kWh",
    errName: "Please enter an appliance name.",
    errWatts: "Please enter a valid power rating greater than 0 Watts.",
    errQuantity: "Please enter a valid whole number quantity of at least 1.",
    errHours: "Please enter valid daily usage hours between 0.1 and 24.",
    errNoAppliances: "Please add at least one appliance before calculating your bill.",
    errRate: "Please enter a valid electricity rate greater than 0."
  },
  ne: {
    pageTitle: "वाटवाइज – घरायसी बिजुली बिल अनुमानक",
    brandName: "वाटवाइज",
    navHome: "गृहपृष्ठ",
    navCalculator: "क्याल्कुलेटर",
    navAbout: "हाम्रो बारेमा",
    heroTitle: "वाटवाइज – घरायसी बिजुली बिल अनुमानक",
    heroDesc:
      "आफ्नो अनुमानित मासिक बिजुली खपत गणना गर्नुहोस् र घरका उपकरणहरूले तपाईंको बिजुली बिलमा कति योगदान गर्छन् भन्ने बुझ्नुहोस्।",
    heroCta: "बिल गणना गर्नुहोस्",
    calcTitle: "बिजुली बिल क्याल्कुलेटर",
    calcSubtitle:
      "आफ्नो घरका विद्युतीय उपकरणहरू थप्नुहोस् र प्रति युनिट (kWh) बिजुली दर राखेर मासिक बिल अनुमान गर्नुहोस्।",
    formAddHeading: "उपकरण थप्नुहोस्",
    formEditHeading: "उपकरण सम्पादन गर्नुहोस्",
    labelPreset: "सामान्य उपकरण छान्नुहोस् (ऐच्छिक)",
    presetDefault: "-- सामान्य उपकरण छान्नुहोस् वा आफैं लेख्नुहोस् --",
    labelName: "उपकरणको नाम",
    placeholderName: "जस्तै: सिलिङ फ्यान, राइस कुकर",
    labelWatts: "पावर क्षमता (वाट / W)",
    placeholderWatts: "जस्तै: 75",
    labelQuantity: "संख्या",
    labelHours: "दैनिक प्रयोग (घण्टा)",
    placeholderHours: "जस्तै: 8",
    btnAdd: "उपकरण थप्नुहोस्",
    btnSave: "परिवर्तन सुरक्षित गर्नुहोस्",
    btnCancelEdit: "रद्द गर्नुहोस्",
    listHeading: "तपाईंको उपकरणहरू",
    emptyState: "अहिलेसम्म कुनै उपकरण थपिएको छैन। माथिको फारमबाट उपकरण थप्नुहोस्।",
    colAppliance: "उपकरण",
    colPower: "पावर (W)",
    colQty: "संख्या",
    colHours: "घण्टा/दिन",
    colActions: "कार्य",
    btnEdit: "सम्पादन",
    btnRemove: "हटाउनुहोस्",
    labelRate: "बिजुली दर (रु. प्रति युनिट / kWh)",
    btnCalculate: "बिल गणना गर्नुहोस्",
    btnReset: "रिसेट गर्नुहोस्",
    resultsHeading: "अनुमानित बिजुली बिल नतिजा",
    labelTotalDaily: "दैनिक कुल खपत",
    labelTotalMonthly: "मासिक कुल युनिट (३० दिन)",
    labelEstimatedBill: "अनुमानित मासिक बिल",
    breakdownHeading: "उपकरण अनुसार विवरण",
    colResAppliance: "उपकरण",
    colResDaily: "दैनिक खपत (kWh)",
    colResMonthly: "मासिक युनिट (kWh)",
    colResCost: "अनुमानित मासिक खर्च",
    aboutHeading: "वाटवाइजको बारेमा",
    aboutText:
      "वाटवाइज घरपरिवारलाई आफ्नो बिजुली खपत बुझ्न मद्दत गर्ने एक सरल उपकरण हो। यसले दैनिक उपकरण प्रयोगको आधारमा अनुमानित ऊर्जा खपत र मासिक बिजुली खर्च गणना गर्न सघाउँछ।",
    footerText: "वाटवाइज – घरायसी बिजुली बिल अनुमानक",
    currencyPrefix: "रु. ",
    unitLabel: "युनिट",
    errName: "कृपया उपकरणको नाम लेख्नुहोस्।",
    errWatts: "कृपया ० भन्दा बढी वाट क्षमता लेख्नुहोस्।",
    errQuantity: "कृपया कम्तीमा १ पूर्ण संख्यामा परिमाण लेख्नुहोस्।",
    errHours: "कृपया दैनिक प्रयोग समय ०.१ देखि २४ घण्टाभित्र लेख्नुहोस्।",
    errNoAppliances: "बिल गणना गर्नुअघि कृपया कम्तीमा एउटा उपकरण थप्नुहोस्।",
    errRate: "कृपया ० भन्दा बढी मान्य बिजुली दर लेख्नुहोस्।"
  }
};

// DOM Elements
const langEnBtn = document.getElementById("lang-en-btn");
const langNeBtn = document.getElementById("lang-ne-btn");

const applianceForm = document.getElementById("appliance-form");
const formHeading = document.getElementById("form-heading");
const presetSelect = document.getElementById("appliance-preset");
const nameInput = document.getElementById("appliance-name");
const wattsInput = document.getElementById("appliance-watts");
const quantityInput = document.getElementById("appliance-quantity");
const hoursInput = document.getElementById("appliance-hours");
const submitBtn = document.getElementById("submit-appliance-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const formError = document.getElementById("form-error");

const emptyState = document.getElementById("appliance-empty-state");
const tableWrapper = document.getElementById("appliance-table-wrapper");
const applianceListBody = document.getElementById("appliance-list");

const rateInput = document.getElementById("electricity-rate");
const calcError = document.getElementById("calc-error");
const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");

const resultsSection = document.getElementById("results-section");
const totalDailyKwhEl = document.getElementById("total-daily-kwh");
const totalMonthlyKwhEl = document.getElementById("total-monthly-kwh");
const totalMonthlyCostEl = document.getElementById("total-monthly-cost");
const resultsBreakdownBody = document.getElementById("results-breakdown");

// Helper: Get translated string for current language
function t(key) {
  return TRANSLATIONS[currentLang][key] || TRANSLATIONS.en[key] || "";
}

// Helper: Show or clear an error message element
function showError(element, key) {
  if (element === formError) {
    lastFormErrorKey = key;
  } else if (element === calcError) {
    lastCalcErrorKey = key;
  }
  element.textContent = t(key);
  element.classList.add("visible");
}

function clearError(element) {
  if (element === formError) {
    lastFormErrorKey = null;
  } else if (element === calcError) {
    lastCalcErrorKey = null;
  }
  element.textContent = "";
  element.classList.remove("visible");
}

// Populate preset dropdown in the active language
function renderPresetOptions() {
  const previousIndex = presetSelect.selectedIndex;
  presetSelect.innerHTML = "";

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = t("presetDefault");
  presetSelect.appendChild(defaultOption);

  PRESET_APPLIANCES.forEach(function (preset, index) {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = preset[currentLang] + " (" + preset.watts + " W)";
    presetSelect.appendChild(option);
  });

  if (previousIndex > 0 && previousIndex <= PRESET_APPLIANCES.length) {
    presetSelect.selectedIndex = previousIndex;
  }
}

// Apply translations across the page
function setLanguage(lang) {
  currentLang = lang === "ne" ? "ne" : "en";

  if (document.documentElement) {
    document.documentElement.lang = currentLang;
  }
  document.title = t("pageTitle");

  langEnBtn.classList.toggle("active", currentLang === "en");
  langNeBtn.classList.toggle("active", currentLang === "ne");

  const i18nElements = document.querySelectorAll("[data-i18n]");
  i18nElements.forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });

  nameInput.placeholder = t("placeholderName");
  wattsInput.placeholder = t("placeholderWatts");
  hoursInput.placeholder = t("placeholderHours");

  formHeading.textContent = editingIndex !== null ? t("formEditHeading") : t("formAddHeading");
  submitBtn.textContent = editingIndex !== null ? t("btnSave") : t("btnAdd");

  renderPresetOptions();
  renderApplianceList();

  if (lastFormErrorKey) {
    formError.textContent = t(lastFormErrorKey);
  }
  if (lastCalcErrorKey) {
    calcError.textContent = t(lastCalcErrorKey);
  }

  if (hasCalculated && appliances.length > 0) {
    calculateElectricityBill(false);
  }
}

langEnBtn.addEventListener("click", function () {
  setLanguage("en");
});

langNeBtn.addEventListener("click", function () {
  setLanguage("ne");
});

// Auto-fill form fields when a common appliance is chosen
presetSelect.addEventListener("change", function () {
  const selectedValue = presetSelect.value;
  if (selectedValue === "") {
    return;
  }

  const preset = PRESET_APPLIANCES[Number(selectedValue)];
  if (!preset) {
    return;
  }

  nameInput.value = preset[currentLang];
  wattsInput.value = String(preset.watts);
  hoursInput.value = String(preset.hours);

  if (!quantityInput.value || Number(quantityInput.value) < 1) {
    quantityInput.value = "1";
  }

  clearError(formError);
});

// Validate appliance input fields
function validateApplianceInputs() {
  const name = nameInput.value.trim();
  const watts = Number(wattsInput.value);
  const quantity = Number(quantityInput.value);
  const hours = Number(hoursInput.value);

  if (!name) {
    return "errName";
  }

  if (!String(wattsInput.value).trim() || Number.isNaN(watts) || watts <= 0) {
    return "errWatts";
  }

  if (
    !String(quantityInput.value).trim() ||
    Number.isNaN(quantity) ||
    !Number.isInteger(quantity) ||
    quantity < 1
  ) {
    return "errQuantity";
  }

  if (!String(hoursInput.value).trim() || Number.isNaN(hours) || hours <= 0 || hours > 24) {
    return "errHours";
  }

  return null;
}

// Handle adding or updating an appliance
applianceForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearError(formError);
  clearError(calcError);

  const errorKey = validateApplianceInputs();
  if (errorKey) {
    showError(formError, errorKey);
    return;
  }

  const applianceData = {
    name: nameInput.value.trim(),
    watts: Number(wattsInput.value),
    quantity: Number(quantityInput.value),
    hours: Number(hoursInput.value)
  };

  if (editingIndex !== null) {
    appliances[editingIndex] = applianceData;
    exitEditMode();
  } else {
    appliances.push(applianceData);
    resetApplianceForm();
  }

  renderApplianceList();
});

// Reset just the appliance input form
function resetApplianceForm() {
  applianceForm.reset();
  quantityInput.value = "1";
  presetSelect.value = "";
  clearError(formError);
}

// Enter edit mode for a specific appliance
function startEditAppliance(index) {
  const item = appliances[index];
  if (!item) {
    return;
  }

  editingIndex = index;
  presetSelect.value = "";
  nameInput.value = item.name;
  wattsInput.value = String(item.watts);
  quantityInput.value = String(item.quantity);
  hoursInput.value = String(item.hours);

  formHeading.textContent = t("formEditHeading");
  submitBtn.textContent = t("btnSave");
  cancelEditBtn.classList.remove("hidden");
  clearError(formError);

  renderApplianceList();
  nameInput.focus();
}

function exitEditMode() {
  editingIndex = null;
  formHeading.textContent = t("formAddHeading");
  submitBtn.textContent = t("btnAdd");
  cancelEditBtn.classList.add("hidden");
  resetApplianceForm();
}

cancelEditBtn.addEventListener("click", function () {
  exitEditMode();
  renderApplianceList();
});

// Remove an appliance from the list
function removeAppliance(index) {
  if (editingIndex === index) {
    exitEditMode();
  } else if (editingIndex !== null && index < editingIndex) {
    editingIndex -= 1;
  }

  appliances.splice(index, 1);
  renderApplianceList();
  clearError(calcError);

  if (appliances.length === 0) {
    hasCalculated = false;
    resultsBreakdownBody.innerHTML = "";
    resultsSection.classList.add("hidden");
  }
}

// Render the list of added appliances safely using DOM methods
function renderApplianceList() {
  applianceListBody.innerHTML = "";

  if (appliances.length === 0) {
    emptyState.classList.remove("hidden");
    tableWrapper.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  tableWrapper.classList.remove("hidden");

  appliances.forEach(function (appliance, index) {
    const row = document.createElement("tr");
    if (index === editingIndex) {
      row.classList.add("editing-row");
    }

    const nameCell = document.createElement("td");
    nameCell.textContent = appliance.name;

    const wattsCell = document.createElement("td");
    wattsCell.textContent = String(appliance.watts);

    const quantityCell = document.createElement("td");
    quantityCell.textContent = String(appliance.quantity);

    const hoursCell = document.createElement("td");
    hoursCell.textContent = String(appliance.hours);

    const actionsCell = document.createElement("td");
    const actionGroup = document.createElement("div");
    actionGroup.className = "action-buttons";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-outline btn-small";
    editBtn.textContent = t("btnEdit");
    editBtn.addEventListener("click", function () {
      startEditAppliance(index);
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-danger btn-small";
    removeBtn.textContent = t("btnRemove");
    removeBtn.addEventListener("click", function () {
      removeAppliance(index);
    });

    actionGroup.appendChild(editBtn);
    actionGroup.appendChild(removeBtn);
    actionsCell.appendChild(actionGroup);

    row.appendChild(nameCell);
    row.appendChild(wattsCell);
    row.appendChild(quantityCell);
    row.appendChild(hoursCell);
    row.appendChild(actionsCell);

    applianceListBody.appendChild(row);
  });
}

// Calculate electricity consumption and estimated monthly bill
function calculateElectricityBill(shouldScroll) {
  clearError(calcError);

  if (appliances.length === 0) {
    showError(calcError, "errNoAppliances");
    return;
  }

  const rate = Number(rateInput.value);
  if (!String(rateInput.value).trim() || Number.isNaN(rate) || rate <= 0) {
    showError(calcError, "errRate");
    return;
  }

  let totalDailyKwh = 0;
  let totalMonthlyKwh = 0;
  let totalMonthlyCost = 0;

  resultsBreakdownBody.innerHTML = "";

  appliances.forEach(function (appliance) {
    // Formula:
    // Daily Energy Consumption (kWh) = (Power in Watts × Quantity × Daily Usage Hours) / 1000
    // Monthly Energy Consumption (kWh) = Daily Energy Consumption × 30
    // Estimated Monthly Bill = Monthly Energy Consumption × Electricity Rate per kWh
    const dailyKwh = (appliance.watts * appliance.quantity * appliance.hours) / 1000;
    const monthlyKwh = dailyKwh * 30;
    const monthlyCost = monthlyKwh * rate;

    totalDailyKwh += dailyKwh;
    totalMonthlyKwh += monthlyKwh;
    totalMonthlyCost += monthlyCost;

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = appliance.name + " (×" + appliance.quantity + ")";

    const dailyCell = document.createElement("td");
    dailyCell.textContent = dailyKwh.toFixed(2) + " " + t("unitLabel");

    const monthlyCell = document.createElement("td");
    monthlyCell.textContent = monthlyKwh.toFixed(2) + " " + t("unitLabel");

    const costCell = document.createElement("td");
    costCell.textContent = t("currencyPrefix") + monthlyCost.toFixed(2);

    row.appendChild(nameCell);
    row.appendChild(dailyCell);
    row.appendChild(monthlyCell);
    row.appendChild(costCell);

    resultsBreakdownBody.appendChild(row);
  });

  totalDailyKwhEl.textContent = totalDailyKwh.toFixed(2) + " " + t("unitLabel");
  totalMonthlyKwhEl.textContent = totalMonthlyKwh.toFixed(2) + " " + t("unitLabel");
  totalMonthlyCostEl.textContent = t("currencyPrefix") + totalMonthlyCost.toFixed(2);

  hasCalculated = true;
  resultsSection.classList.remove("hidden");

  if (shouldScroll !== false) {
    resultsSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

calculateBtn.addEventListener("click", function () {
  calculateElectricityBill(true);
});

// Reset the entire calculator
function resetCalculator() {
  appliances = [];
  hasCalculated = false;
  exitEditMode();
  rateInput.value = DEFAULT_RATE;
  clearError(calcError);
  renderApplianceList();
  resultsBreakdownBody.innerHTML = "";
  resultsSection.classList.add("hidden");
}

resetBtn.addEventListener("click", resetCalculator);

// Initialize UI with default language
setLanguage("en");
