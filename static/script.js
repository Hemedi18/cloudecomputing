const clock = document.querySelector("#clock");
const date = document.querySelector("#date");
const timezone = document.querySelector("#timezone");

function updateDateTime() {
    const now = new Date();
    clock.textContent = new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    }).format(now);
    date.textContent = new Intl.DateTimeFormat(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(now);
}

timezone.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || "LOCAL TIME";
updateDateTime();
window.setInterval(updateDateTime, 1000);