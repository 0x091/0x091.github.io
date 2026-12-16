const units = document.querySelectorAll('unit');
const start = Number(document.querySelector('essay-text').getAttribute('start')) || 0;

for(var i = 0; i < units.length; i++){
    const unit = units[i];

    // Create number
    const num = document.createElement("num");

    // Populate number
    num.textContent = "0x" + (start + i).toString(16).padStart(3, "0");

    // Place number
    unit.before(num);
}