const starsCanvas = document.createElement("canvas");
starsCanvas.id = "stars";
document.body.prepend(starsCanvas);

const sctx = starsCanvas.getContext("2d");

starsCanvas.width = window.innerWidth;
starsCanvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
});

const stars = [];

for(let i = 0; i < 500; i++){
    stars.push({
        x: Math.random() * starsCanvas.width,
        y: Math.random() * starsCanvas.height,
        r: Math.random() * 2,
        speed: Math.random() * 0.4 + 0.1
    });
}

function animateStars(){

    sctx