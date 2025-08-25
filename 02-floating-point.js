'use strict';
function title(t){ console.log(`\n${t}\n${'-'.repeat(t.length)}`); }

title('2) Floating point quirks (0.1 + 0.2)');
const s = 0.1 + 0.2;
console.log('0.1 + 0.2 =', s);
console.log('Apakah sama persis dengan 0.3?', s === 0.3);

function nearlyEqual(a, b, eps = Number.EPSILON * 10) {
  return Math.abs(a - b) < eps;
}
console.log('Nearly equal check:', nearlyEqual(s, 0.3));
