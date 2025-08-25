'use strict';
function title(t){ console.log(`\n${t}\n${'-'.repeat(t.length)}`); }

title('7) Rangkuman best practice singkat');
console.log([
  '• Aktifkan "use strict" (default di ES modules & TS).',
  '• Hindari ==, gunakan ===.',
  '• Waspadai floating point (pakai epsilon).',
  '• Selalu beri radix di parseInt.',
  '• Gunakan let/const, hindari var.',
  '• Jangan modifikasi built-in prototype.',
  '• Validasi & sanitasi input (dibahas bab berikut).'
].join('\n'));
