// NOTE: This code basic calculate

let display = '';
let result = '';
let cl = '';
clear();
// added number
function set(n) {
  display += n;
  document.getElementById('display').value = display;
}
// result
function calculate() {
  console.log(eval(display));
  result = eval(display);
  displays();
  return result;
}
// clear
function clear() {
  document.getElementById('display').value = cl;
  display = cl;
}
// display result
function displays() {
  document.getElementById('display').value = result;
}
// NOTE: This code buttons

document.getElementById('C').addEventListener('click', function() {
  clear();
});
document.getElementById('Y').addEventListener('click', function() {
  set("÷");
});
document.getElementById('X').addEventListener('click', function() {
  set("*");
});
document.getElementById('7').addEventListener('click', function() {
  set(7);
});
document.getElementById('8').addEventListener('click', function() {
  set(8);
});
document.getElementById('9').addEventListener('click', function() {
  set(9);
});
document.getElementById('N').addEventListener('click', function() {
  set("-");
});
document.getElementById('4').addEventListener('click', function() {
  set(4);
});
document.getElementById('5').addEventListener('click', function() {
  set(5);
});
document.getElementById('6').addEventListener('click', function() {
  set(6);
});
document.getElementById('S').addEventListener('click', function() {
  set("+");
});
document.getElementById('1').addEventListener('click', function() {
  set(1);
});
document.getElementById('2').addEventListener('click', function() {
  set(2);
});
document.getElementById('3').addEventListener('click', function() {
  set(3);
});
document.getElementById('I').addEventListener('click', function() {
  calculate();
});
document.getElementById('P').addEventListener('click', function() {
  set("%");
});
document.getElementById('0').addEventListener('click', function() {
  set(0)
});
document.getElementById('PN').addEventListener('click', function() {
  set(".");
});