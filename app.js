// Simple page switch (no router lib)
const pages = { menu: document.getElementById('page-menu'), 
    add: document.getElementById('page-add') };

function show(page){
Object.values(pages).forEach(p=>p.classList.add('hidden'));
pages[page].classList.remove('hidden');
window.scrollTo(0,0);
}
document.getElementById('toAdd').onclick = ()=> show('add');
document.getElementById('backMenu').onclick = ()=> show('menu');


// Header buttons
document.getElementById('logout').onclick = ()=> toast('Logged out (demo)');
document.getElementById('studyBtn').onclick = ()=> toast('Study mode coming soon');
document.getElementById('searchBtn').onclick = ()=> toast('Search coming soon');


// Add card minimal localStorage
const KEY = 'envi_cards_v1';
const dir = document.getElementById('direction');
const labelA = document.getElementById('labelA');
const labelB = document.getElementById('labelB');
const a = document.getElementById('a');
const b = document.getElementById('b');
const notes = document.getElementById('notes');


dir.addEventListener('change', ()=>{
if(dir.value==='EN_VI'){ labelA.textContent='English'; labelB.textContent='Vietnamese'; a.placeholder='hello'; b.placeholder='xin chào'; }
else{ labelA.textContent='Vietnamese'; labelB.textContent='English'; a.placeholder='xin chào'; b.placeholder='hello'; }
});


document.getElementById('save').onclick = ()=>{
const front = a.value.trim();
const back = b.value.trim();
if(!front || !back){ toast('Please fill both fields'); return; }
const deck = JSON.parse(localStorage.getItem(KEY) || '[]');
deck.push({ id: crypto.randomUUID(), direction: dir.value, a: front, b: back, notes: notes.value.trim(), createdAt: Date.now() });
localStorage.setItem(KEY, JSON.stringify(deck));
a.value=''; b.value=''; notes.value='';
toast('Saved!');
show('menu');
}


// Tiny toast helper
function toast(msg){
const t = document.getElementById('toast');
t.textContent = msg; t.classList.add('show');
clearTimeout(toast._timer); toast._timer = setTimeout(()=>t.classList.remove('show'), 1600);
}


// Boot
show('menu');