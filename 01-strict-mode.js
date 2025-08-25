'use strict';

import { log } from "node:console";

// function title(t){ console.log(`\n${t}\n${'-'.repeat(t.length)}`); }

// title('1) "use strict" mencegah global leak & perilaku ambigu');
try {
  // Tanpa strict, a = 1 akan membuat global var implicit.
  // Dengan strict (aktif di atas file), ini melempar error.
let a = 1; // <- uncomment untuk lihat TypeError
 var b = 2; // <- ini tetap membuat global var implicit 
 console.log('a:', a);
 log('b:', b);
 
} catch (e) {
  console.error('Error (sesuai harapan di strict mode):', e.message);
}
