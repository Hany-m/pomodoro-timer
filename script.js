const M = document.getElementById('min');
const S = document.getElementById('sec');
const $ = (q) => document.querySelector(q);
const chips = [...document.querySelectorAll('.chip')];

let mode = 'work'; //work|break
let workMin = 25, breakMin = 5;
let t = null, remain = workMin * 60;

function render(sec) {
    const m = Math.floor(sec/60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    M.textContent = m; S.textContent = s;
}
function setMode(next) {
    mode = next;
    chips.forEach(c => {
        const on = c.dataset.mode === next;
        c.classList.toggle('active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    remain = (mode === 'work' ? workMin : breakMin) * 60;
    render(remain);
}

function tick() {
    if (remain > 0) {
        remain--;
        render(remain);
        return;
    }
    setMode(mode === 'work' ? 'break' : 'work');
}

function start(){
    if (t) return;
    t = setInterval(tick, 1000);
    $('#start').setAttribute('disabled','');
    $('#pause').removeAttribute('disabled');
}
function pause(){
    if (!t) return;
    clearInterval(t); t = null;
    $('#pause').setAttribute('disabled','');
    $('#start').removeAttribute('disabled');
}
function reset(){
    pause();
    setMode(mode);
}

$('#start').addEventListener('click', start);
$('#pause').addEventListener('click', pause);
$('#reset').addEventListener('click', reset);
chips.forEach(c=>c.addEventListener('click', ()=> setMode(c.dataset.mode)));

addEventListener('keydown', (e)=>{
    if (e.code === 'Space'){ e.preventDefault(); t? pause(): start(); }
    if (e.key.toLowerCase() === 'r'){ reset(); }
    if (e.key.toLowerCase() === 't'){ setMode(mode==='work'?'break':'work'); }
});

// init
render(remain);