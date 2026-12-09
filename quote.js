// Start Solar Assessment

function startPowerGuide() {

    const advertSection = document.getElementById("power-guide-advert");
    const guideOptions = document.getElementById("guide-options");
    const introSection = document.querySelector(".power-guide-intro");

    introSection.style.display = "none";
    advertSection.style.display = "none";
    guideOptions.style.display = "block";

    localStorage.setItem("powerGuideView", "options");

}

// Open Appliance Assessment

function showAppliances() {

    const applianceSection = document.getElementById("appliance-assessment");
    const aiSection = document.getElementById("ai-power-guide");
    const guideOptions = document.getElementById("guide-options");

    guideOptions.style.display = "none";
    aiSection.style.display = "none";
    applianceSection.style.display = "block";

    localStorage.setItem("powerGuideView", "appliances");

}


// Open AI Chat

function showAIChat() {

    const aiSection = document.getElementById("ai-power-guide");
    const applianceSection = document.getElementById("appliance-assessment");
    const guideOptions = document.getElementById("guide-options");

    guideOptions.style.display = "none";
    applianceSection.style.display = "none";
    aiSection.style.display = "block";

    localStorage.setItem("powerGuideView", "ai");

}


// Return to Starting Options

function goBackToOptions() {

    const guideOptions = document.getElementById("guide-options");
    const applianceSection = document.getElementById("appliance-assessment");
    const aiSection = document.getElementById("ai-power-guide");

    applianceSection.style.display = "none";
    aiSection.style.display = "none";
    guideOptions.style.display = "block";

    localStorage.setItem("powerGuideView", "options");

}


// Remember the Last Selected Section

const savedView = localStorage.getItem("powerGuideView");

if (savedView === "appliances") {

    showAppliances();

} else if (savedView === "ai") {

    showAIChat();

}

// Power Guide Automatic Advert Slider

const powerSlides = document.querySelectorAll(".power-slide");

let currentSlide = 0;

function showNextSlide() {

    powerSlides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= powerSlides.length) {
        currentSlide = 0;
    }

    powerSlides[currentSlide].classList.add("active");

}

setInterval(showNextSlide, 5000);

// Calculate Solar Power Requirements

function calculateSolarNeeds() {

    const applianceCards = document.querySelectorAll(".appliance-item");

   let totalPower = 0;
    let dailyEnergy = 0;
    let selectedCount = 0;

    let backupPower = 0;
    let backupSelectedCount = 0;
    let invalidInput = false;

        applianceCards.forEach(function(card) {

        const checkbox = card.querySelector('input[type="checkbox"]');

        if (!checkbox.checked) {
            return;
        }

        selectedCount++;

                const watts = Number(card.querySelector(".appliance-watts").value);

        const quantity = Number(card.querySelector(".appliance-quantity").value);

        const hours = Number(card.querySelector(".appliance-hours").value);
        if (watts <= 0 || quantity <= 0 || !Number.isInteger(quantity) || hours <= 0 || hours > 24) {
            invalidInput = true;
            return;
        }

        // Calculate total appliance requirements

totalPower += watts * quantity;

dailyEnergy += watts * quantity * hours;


// Calculate appliances required during backup

const backupCheckbox = card.querySelector(".backup-appliance");

if (backupCheckbox && backupCheckbox.checked) {

    backupPower += watts * quantity;

    backupSelectedCount++;

}

    });

    if (selectedCount === 0) {
    alert("Please select at least one appliance.");
    return;
}

if (invalidInput) {
    alert("Please enter a valid power rating, quantity and daily usage for every selected appliance. Hours must be between 1 and 24.");
    return;
}
if (backupSelectedCount === 0) {
    alert("Please select at least one appliance to remain ON during backup.");
    return;
}

const resultsSection = document.getElementById("solar-results");
const resultsContent = document.getElementById("solar-results-content");
const dailyEnergyKwh = dailyEnergy / 1000;
const backupOption = document.querySelector('input[name="backup-duration"]:checked');
const backupHours = backupOption ? Number(backupOption.value) : 0;
if (backupHours === 0) {
    alert("Please select your desired backup duration.");
    return;
}

const backupEnergyWh = backupPower * backupHours;
const backupEnergyKwh = backupEnergyWh / 1000;


// Battery capacity estimation

const batteryOption = document.querySelector('input[name="battery-type"]:checked');

if (!batteryOption) {
    alert("Please select your preferred battery type.");
    return;
}

let usableBatteryCapacity;
let batteryEfficiency = 0.90;

if (batteryOption.value === "lithium") {
    usableBatteryCapacity = 0.80;
} else {
    usableBatteryCapacity = 0.50;
}

const recommendedBatteryKwh =
    backupEnergyKwh / (usableBatteryCapacity * batteryEfficiency);

    // Inverter capacity estimation

const inverterSafetyMargin = 1.25;
const assumedPowerFactor = 0.8;

const requiredInverterVA =
    (totalPower * inverterSafetyMargin) / assumedPowerFactor;

// Standard inverter sizes in kVA
const standardInverterSizes = [
    1, 1.5, 2, 3, 3.5, 5, 7.5, 10
];

// Find the next suitable standard size
const recommendedInverterKva = standardInverterSizes.find(function(size) {
    return size * 1000 >= requiredInverterVA;
});

const inverterRecommendation = recommendedInverterKva
    ? recommendedInverterKva + " kVA"
    : "Above 10 kVA - engineer assessment required";


    // Solar Panel Capacity Estimation

const solarPanelWattage = 450;

// Preliminary planning assumptions
const peakSunHours = 4.5;
const solarSystemEfficiency = 0.75;

// Calculate required solar panel capacity
const requiredSolarArrayWatts =
    dailyEnergy / (peakSunHours * solarSystemEfficiency);

// Calculate number of 450W panels required
const numberOfSolarPanels = Math.ceil(
    requiredSolarArrayWatts / solarPanelWattage
);

// Calculate total installed panel capacity
const totalSolarPanelCapacity =
    numberOfSolarPanels * solarPanelWattage;

resultsContent.innerHTML = `
    <h3>Your Energy Requirements</h3>

    <p><strong>Total Running Power:</strong> ${totalPower} Watts</p>

    <p><strong>Estimated Daily Energy:</strong> ${dailyEnergyKwh.toFixed(2)} kWh</p>

    <p><strong>Requested Backup Duration:</strong> ${backupHours} Hours</p>

    <p><strong>Backup Running Power:</strong> ${backupPower} Watts</p>

<p><strong>Estimated Backup Energy:</strong> ${backupEnergyKwh.toFixed(2)} kWh</p>

<p><strong>Essential Appliances Selected:</strong> ${backupSelectedCount}</p>

    <h3>Preliminary Battery Recommendation</h3>

    <p><strong>Battery Type:</strong> ${batteryOption.value === "lithium" ? "Lithium" : "Tubular / Lead-Acid"}</p>

    <p><strong>Estimated Battery Capacity:</strong> ${recommendedBatteryKwh.toFixed(2)} kWh</p>

    <h3>Preliminary Inverter Recommendation</h3>

    <p><strong>Estimated Inverter Size:</strong> ${inverterRecommendation}</p>

    <h3>Preliminary Solar Panel Recommendation</h3>

    <p><strong>Panel Wattage:</strong> ${solarPanelWattage}W</p>

    <p><strong>Estimated Number of Panels:</strong> ${numberOfSolarPanels}</p>

    <p><strong>Total Solar Panel Capacity:</strong> ${totalSolarPanelCapacity}W</p>

    <p><strong>Estimated Required Solar Capacity:</strong> ${requiredSolarArrayWatts.toFixed(0)}W</p>

    <p><em>These are preliminary estimates based on assumed sunlight hours and system efficiency. Actual requirements vary by location, season, shading, battery charging needs and equipment specifications. A qualified solar engineer must validate the final design.</em></p>
`;

resultsSection.style.display = "block";

}