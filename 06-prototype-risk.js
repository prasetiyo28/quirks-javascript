'use strict';
function title(t){ console.log(`\n${t}\n${'-'.repeat(t.length)}`); }

title('6) Risiko modifikasi prototype (hindari di production code)');
console.log('Contoh: menambah method ke Array.prototype dapat pengaruhi seluruh aplikasi.');

const originalJoin = Array.prototype.join;
try {
  Array.prototype.join = function (sep) {
    return originalJoin.call(this, sep);
  };

  const arr = ['A', 'B', 'C'];
  console.log('["A","B","C"].join("-") =>', arr.join('-'));
} finally {
  Array.prototype.join = originalJoin; // Pulihkan
}
