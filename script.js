const canvas = document.getElementById("ecgCanvas");
const ctx = canvas.getContext("2d");

let width, height;
let x = 0;
let lastY = 50;

// 🔧 Ajustar canvas
function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
}
window.addEventListener("resize", resize);
resize();

// 🎧 ÁUDIO (microfone real)
let audioLevel = 0;

navigator.mediaDevices.getUserMedia({ audio: true })
.then(stream => {

    const audioCtx = new AudioContext();
    const source = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();

    analyser.fftSize = 256;
    source.connect(analyser);

    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    function getAudioLevel() {
        analyser.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
        }

        audioLevel = sum / dataArray.length;
    }

    function draw() {

        getAudioLevel();

        // velocidade da linha
        x += 2;
        if (x > width) {
            x = 0;
            ctx.clearRect(0, 0, width, height);
        }

        // cálculo do ECG
        let noise = (Math.random() * 10 - 5);
        let y = height / 2 + (audioLevel / 2) + noise;

        ctx.beginPath();
        ctx.strokeStyle = "#00ffcc";
        ctx.lineWidth = 2;
        ctx.moveTo(x, lastY);
        ctx.lineTo(x + 2, y);
        ctx.stroke();

        lastY = y;

        requestAnimationFrame(draw);
    }

    draw();

})
.catch(err => {
    console.log("Microfone bloqueado:", err);
});