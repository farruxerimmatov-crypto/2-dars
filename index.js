//qoshish
// const add = require("./math")
// console.log(add(3,4));

// ayrish

// const add = require("./math")
// console.log(add(3,4));


// qoshish va ayrish

// const {plus, minus} = require("./math")

// console.log(plus(11,2));
// console.log(minus(11,2));






// FS ORQALI TUZADIGAN KOD

const fs = require('fs');
const path = require('path');

fs.mkdir('html', { recursive: false }, (err) => {
  if (err && err.code !== 'EEXIST') {
    console.error('', err);
    return;
  }
  console.log('Papka yaratildi: html');
})

fs.mkdir('static', (err) => {
  if (err && err.code !== 'EEXIST') {
    console.error('static papkasini yaratishda xatolik:', err);
    return;
  }
  console.log('Papka yaratildi: static')})
fs.writeFile('go.mod', 'module golang-todo-app\n\ngo 1.21', (err) => {
  if (err) throw err;
  console.log('✅ go.mod yaratildi');
});

fs.writeFile('go.sum', '', (err) => {
  if (err) throw err;
  console.log('✅ go.sum yaratildi');
});

fs.writeFile('main.go', 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Todo app is running!")}', (err) => {
  if (err) throw err;
  console.log('✅ main.go yaratildi');
});