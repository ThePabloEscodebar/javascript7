

/* function declaration - вид функции, особенность - такую функцию можно 
использовать до ее фактического объявления в коде, также есть и такие же переменные
типа var - такая механика называется поднятие или hoisting */ 

console.log( sum(2, 3) )

function sum(a, b) { /* создание функции, имя функции, параметры если есть */
    return a + b
}

/* также данное объявление функций может быть перезаписано */

function logMassege() {
    console.log('Привет')
}

logMassege() /* независимо от расположения функций и вызова функций, js все функции
подниммает вверх кода, считывая их и только потом выводит результат */

function logMassege() { /* перезапись значения функции */
    console.log('Пока')
}

/* особенность, возможность доступа к неявной переменной arguments, в которой в формате
массива будут перечисленные значения значения и необходимо обработать их все*/

function logAll() {
    console.log(arguments)
}

logAll('Привет', 555, false)






/* Function expression - вид функции, особенность - присваивание в переменную
такую функцию нельзя переопределить, если переменная не задана, как "let", функцию
нельзя использовать до ее фактического объявления в коде
*/

const logHello = function() { /* ключевое слово (var, let, const - обычно), название
    переменной = функции, функция, возможные параметры */
    console.log('Привет')
}

logHello()

/* Переопределение переменной(функции) с использованием "let" */

let logHello1 = function() {
    console.log('Привет')
}

logHello1 = function() {
    console.log('Пока')
}

logHello1()





/* Arrow function - вид функции, особенность - функцию
нельзя использовать до ее фактического объявления в коде, не имеет доступа к 
неявной переменной arguments, нет ключевого контекста this */

const logHello2 = () => { /* ключевое слово (var, let, const - обычно), название
    переменной = функции, возможные параметры, =>  */
    console.log('Привет')
}

logHello2()

const logSum = (a, b) => {
    console.log(a + b)
}
logSum(1, 2)

const sum1 = (a, b) => a + b /* можно не использовать return в несложных операциях и 
если все значения помещаются в 1 строку */
/* return a + b */

console.log ( sum1 (1, 2) )

const doSomething = (num) => {

    /* num % 2 === 0 ?
    num / 2 :
    (num + 1) / 2 */

    const isEven = num % 2 === 0
    
    return isEven ?
    num / 2 :
    (num + 1) / 2
}
doSomething(5)

const fn3 = () => {
    return 'Я функция 1'
}

const fn4 = fn3 /* копирование функции */

console.log(fn4()) /* чтобы вывести значенние функции, а не текст функции, нужно 
добавить () */






/* Функции можно передавать в другие функции в качестве аргумента - callback */

const logMassege1 = (actionBefore, actionAfter) => {
    actionBefore () /* 1 функция */
    console.log('Привет')
    actionAfter() /* 2 функция */
}

/* первый способ задачи и вывода аргументов
const fn1 = () => console.log('before') 1 функция
const fn2 = () => console.log('after') 2 функция

logMassege1(fn1, fn2) */

/* второй способ задачи и вывода аргументов */

logMassege1 (
    () => console.log('before'), /* 1 функция */
    () => console.log('after') /* 2 функция */
)





/* функция которая возвращает другую функцию - validate */
const validate = (hasAccess) => { /* hasAccess - булевое значение (true or false) */
    return hasAccess
        ? () => console.log('Доступ разрешен :)') /* ? - if : else */
        : () => console.log('Доступ запрещен :(')
}

const logMassege2 = validate(true)

logMassege2()



/* Правильные глаголы-префиксы для функций:
*get - получить какое-то значение
*set - установить какое-то значение
*create - создать какую-то сущность
*update - обновить какую-то сущность
*delete - удалить какую-то сущность
*show - показать что-то
*hide - скрыть что-то 
*search - найти что-то
*calc - вычислить что-то
*check - проверить что-то
 */

/* const getPi = () => 3.14
const setWeather = (weather) => {}
const createUser = (user) => {}
const updateUser = (id) => {}
const deleteUser = (id) => {}
const showMenu = () => document.querySelector('.menu').classList.toggle('active');
const hideMenu = () => document.querySelector('.menu').classList.add('hidden');
const searchProducts = (querty) => products.filter(({name})); name.toLowerCase().includes(query.toLowerCase());
const calcSum = (a, b) => a + b
const checkAge = (age) => age > 18 
*/


/* Функция позволяет переиспользовать один и тоже код множество раз, лучше всего
в одной функции использовать одно действие */

const showMenu = () => {
    document.querySelector('menu').classList.add('is-active')
}
document.querySelector('.button').addEventListener('click', () => {
    showMenu()
})
