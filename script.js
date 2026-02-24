<<<<<<< HEAD
/* ─── State ──────────────────────────────────────────────────────────────────── */
const state = {
  current:    '',   // what is currently being built
  previous:   '',   // what was evaluated
  operator:   null,
  result:     null,
  justEvaled: false,
};

/* ─── DOM refs ──────────────────────────────────────────────────────────────── */
const expressionEl = document.getElementById('expression');
const resultEl     = document.getElementById('result');

/* ─── Helpers ───────────────────────────────────────────────────────────────── */
function updateDisplay() {
  // Shrink text if number is long
  resultEl.classList.toggle('shrink', state.current.length > 10 || String(state.result).length > 10);
  resultEl.textContent = state.result !== null ? formatNumber(state.result) : (state.current || '0');
  expressionEl.textContent = state.previous
    ? `${formatNumber(state.previous)} ${opSymbol(state.operator)}`
    : '';
}

function formatNumber(n) {
  if (n === '' || n === null || n === undefined) return '';
  const num = parseFloat(n);
  if (isNaN(num)) return 'Error';
  // Limit to 12 significant digits to avoid float noise
  const str = String(parseFloat(num.toPrecision(12)));
  return str;
}

function opSymbol(op) {
  return { '*': '×', '/': '÷', '+': '+', '-': '−' }[op] || op;
}

function flashResult() {
  resultEl.classList.add('flash');
  setTimeout(() => resultEl.classList.remove('flash'), 300);
}

function sanitize(expr) {
  // Only allow digits, operators, dot, parentheses
  return expr.replace(/[^0-9+\-*/.()]/g, '');
}

function safeEval(a, op, b) {
  const fa = parseFloat(a), fb = parseFloat(b);
  if (isNaN(fa) || isNaN(fb)) return null;
  switch (op) {
    case '+': return fa + fb;
    case '-': return fa - fb;
    case '*': return fa * fb;
    case '/': return fb === 0 ? 'Error' : fa / fb;
  }
}

/* ─── Actions ───────────────────────────────────────────────────────────────── */
function handleDigit(value) {
  if (state.justEvaled) {
    // Starting fresh after "="
    state.current    = '';
    state.result     = null;
    state.justEvaled = false;
  }
  // Prevent multiple dots
  if (value === '.' && state.current.includes('.')) return;
  state.current += value;
  updateDisplay();
}

function handleOperator(op) {
  if (state.current === '' && state.previous === '') return;

  // Allow chaining: evaluate pending calc first
  if (state.previous !== '' && state.current !== '') {
    const val = safeEval(state.previous, state.operator, state.current);
    state.result   = val;
    state.previous = String(val);
    state.current  = '';
  } else if (state.current !== '') {
    state.previous = state.current;
    state.current  = '';
  }

  state.operator   = op;
  state.justEvaled = false;
  updateDisplay();
}

function handleEquals() {
  if (state.previous === '' || state.current === '') return;
  const val = safeEval(state.previous, state.operator, state.current);
  flashResult();
  state.result     = val;
  state.previous   = '';
  state.current    = '';
  state.operator   = null;
  state.justEvaled = true;
  updateDisplay();
}

function handleAC() {
  state.current    = '';
  state.previous   = '';
  state.operator   = null;
  state.result     = null;
  state.justEvaled = false;
  updateDisplay();
}

function handleDel() {
  if (state.justEvaled) { handleAC(); return; }
  state.current = state.current.slice(0, -1);
  updateDisplay();
}

function handlePercent() {
  if (state.current === '') return;
  state.current = String(parseFloat(state.current) / 100);
  updateDisplay();
}

/* ─── Event Delegation ──────────────────────────────────────────────────────── */
document.getElementById('buttons').addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (!btn) return;

  const action = btn.dataset.action;
  const value  = btn.dataset.value;

  if (action === 'ac')  { handleAC();         return; }
  if (action === 'del') { handleDel();         return; }
  if (action === 'pct') { handlePercent();     return; }
  if (action === 'eq')  { handleEquals();      return; }
  if (value  === '/' || value === '*' || value === '+' || value === '-') {
    handleOperator(value); return;
  }
  if (value !== undefined) { handleDigit(value); }
});

/* ─── Keyboard Support ──────────────────────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') { handleDigit(e.key); return; }
  if (e.key === '.')                 { handleDigit('.');    return; }
  if (['+','-','*','/'].includes(e.key)) { handleOperator(e.key); return; }
  if (e.key === 'Enter' || e.key === '=') { handleEquals(); return; }
  if (e.key === 'Backspace')              { handleDel();     return; }
  if (e.key === 'Escape')                 { handleAC();      return; }
  if (e.key === '%')                      { handlePercent(); return; }
});

/* ─── Init ──────────────────────────────────────────────────────────────────── */
updateDisplay();
=======
let input=document.getElementById('inputbox');
let buttons=document.querySelectorAll
('button');
let string="";
let arr=Array.from(buttons);
arr.forEach(button=>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML=='='){
            string=eval(string);
            input.value=string;
        }

        else if (e.target.innerHTML =='AC'){
            string="";
            input.value=string;
        }  
        else if(e.target.innerHTML =='DEL'){
            string=string.substring(0,string.
                length-1);
                input.value=string;

        }
        else{
             string+=e.target.innerHTML;
             input.value=string;
        }
    })
})
>>>>>>> 585669660a11b9efabfe2616ba2830d0d35abb27
