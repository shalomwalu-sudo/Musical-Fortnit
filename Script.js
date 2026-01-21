// Splash screen
window.onload = () => {
    setTimeout(() => {
        document.getElementById("splash").style.display = "none";
        document.getElementById("app").classList.remove("hidden");
    }, 2500);
};

// Navigation
function openPage(id) {
    document.querySelectorAll("section").forEach(s => s.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

function goHome() {
    openPage("home");
}

function goLessons() {
    openPage("lessons");
}

// Audio
function play(note) {
    new Audio("assets/audio/" + note + ".mp3").play();
}

// Quiz
function answer(ans) {
    document.getElementById("result").innerText =
        ans === "d" ? "Correct ✅" : "Try Again ❌";
}