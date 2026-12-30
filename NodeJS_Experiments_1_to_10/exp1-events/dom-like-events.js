const EventEmitter = require('events');
const button = new EventEmitter();

// Simulate addEventListener()
button.on('click', () => {
  console.log('Button was clicked!');
});
button.on('mouseover', () => {
  console.log('Mouse moved over the button!');
});

// Simulate user actions
button.emit('click');
button.emit('mouseover');
