AOS.init();

// Typing Effect
const text = "XOLMO‘MINOVA SARVINOZ";
let i = 0;

function typing(){
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing,100);
    }
}
typing();

// Back to Top Button
let topBtn = document.getElementById("topBtn");

window.onscroll = function(){
    if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = function(){
    window.scrollTo({top:0,behavior:'smooth'});
};

// Lightbox
const lightbox = document.getElementById("lightboxOverlay");
const lightboxImg = lightbox.querySelector("img");

document.querySelectorAll("#certificates .card img").forEach(img => {
    img.addEventListener("click", function(){
        lightbox.style.display = "flex";
        lightboxImg.src = this.src;
    });
});

lightbox.addEventListener("click", function(){
    lightbox.style.display = "none";
});

// Clock Update
function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    h = h < 10 ? '0'+h : h;
    m = m < 10 ? '0'+m : m;
    s = s < 10 ? '0'+s : s;

    // Demo harorat (15–30°C)
    let temp = Math.floor(Math.random() * 16) + 15;

    clock.textContent = `${h}:${m}:${s} | ${temp}°C`;
}

// Update every second
setInterval(updateClock, 1000);
updateClock();