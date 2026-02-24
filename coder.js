import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });

const word = 'Neo';
let task1 = '';

/*** Task 1 ***/

if (word.length < 5) {
    for (let i = 0; i < 10; i++) {
        task1 += word;
    }
}

console.log(task1);

/*** Task 2 ***/

let task2 = '';
for (let i = 1; i < task1.length; i += 2) {
    task2 += task1[i];
}
console.log(task2);

/*** Task 3 ***/

let task3 = '';
for (let i = 3; i < task2.length; i++) {
    task3 += task2.charCodeAt(i);
}

console.log(task3);

/*** Task 4 ***/
let right = false;
let input;
while (right === false) {
    console.log('Give a number between 1 and 9: ');
    input = prompt('Give a number between 1 and 9: ');
    if (input >= 1 && input <= 9) {
        right = true;
    } else {
        console.log('A beírt érték érvénytelen.');
    }
}
console.log('Your number: ' + input);

/*** Task 5 ***/

let newWord = '';

for (const szam of task3) {
    task3 = parseInt(szam);
    task3 += parseInt(input);

    newWord += task3.toString();
}
console.log(newWord);