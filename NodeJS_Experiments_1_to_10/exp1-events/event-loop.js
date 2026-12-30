console.log('1. Synchronous start');

setTimeout(() => console.log('4. setTimeout callback'), 0);
setImmediate(() => console.log('5. setImmediate callback'));

process.nextTick(() => console.log('3. process.nextTick callback'));

console.log('2. Synchronous end');

// Note: setTimeout(0) and setImmediate() ordering can vary
// depending on where they are scheduled and the runtime environment.
