
// THEME
const toggleBtn = document.getElementById ('gear');
const body = document.body;

// Check for saved user preference
if (localStorage.getItem('them') === 'dark'){
    body.classList.add('dark-mode');
}

toggleBtn.addEventListener('click', () =>{
    body.classList.toggle('dark-mode');

    // Save preference
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('them', 'dark');
    }else {
        localStorage.setItem('them', 'light');
    }
});


// DIGITAL CLOCK
function showTime() {
    let date = new Date();
    let h = date.getHours();
    let m = date.getMinutes();
    let s = date.getSeconds();
    let session = "AM";

    if (h === 0) h = 12;
    if (h > 12) { h = h - 12; session = "PM"; }

    // Add leading zeros
    h = (h < 10) ? "0" + h : h;
    m = (m < 10) ? "0" + m : m;
    s = (s < 10) ? "0" + s : s;

    document.getElementById("clock").innerText = h + " " + ":" + " " + m + " " + ":" + " " + s + " " + session;
    setTimeout(showTime, 1000); // Updates every 1 second
}
showTime();