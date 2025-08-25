'use strict';
function title(t){ console.log(`\n${t}\n${'-'.repeat(t.length)}`); }

title('3) Perbandingan longgar (==) vs ketat (===)');
console.log('0 == ""   ->', 0 == '');   // true
console.log('"" == "0" ->', '' == '0'); // false
console.log('0 === ""  ->', 0 === '');  // false
console.log('false' === false); 
// console.log('Tips: SELALU gunakan === kecuali ada alasan kuat pakai ==.');
