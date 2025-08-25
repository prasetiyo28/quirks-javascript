'use strict';
function title(t){ console.log(`\n${t}\n${'-'.repeat(t.length)}`); }

title('4) NaN & parseInt radix');
const bad = Number('abc'); // NaN
console.log('Number("abc") ->', bad, '; isNaN?', Number.isNaN(bad));
console.log('3 + 5 + "6" ->', 3 + 5 + '6');
console.log('parseInt("08") tanpa radix ->', parseInt('08'));
console.log('parseInt("08", 10) dengan radix ->', parseInt('08', 10));
console.log('Tips: Selalu beri radix pada parseInt.');
