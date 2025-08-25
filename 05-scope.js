'use strict';
function title(t){ console.log(`\n${t}\n${'-'.repeat(t.length)}`); }

title('5) Scope var/let/const & global leak');
function scopePitfall() {
  for (var i = 0; i < 3; i++) {}
  console.log('i setelah loop (var) ->', i); // 3

  for (let j = 0; j < 3; j++) {}
  try {
    console.log('j setelah loop (let) ->', j);
  } catch {
    console.log('j tidak didefinisikan di luar loop (block-scoped).');
  }

  // Global leak demo (strict mode mencegah):
  try {
    leaked = 42; // uncomment → akan error
  } catch (e) {
    console.log('Strict mode mencegah global leak:', e.message);
  }
}
scopePitfall();
