// Завдання 1

// "Порівняння кількох промісів"
// Ви маєте набір функцій, які повертають проміси з випадковими затримками.Ваше завдання — виконати всі проміси одночасно за допомогою Promise.all і обробити результати.
// Створіть функцію delayedPromise, яка приймає значення і затримку(у мілісекундах) і повертає проміс, який вирішується з заданим значенням після затримки.
// Створіть масив з 5 промісів, використовуючи функцію delayedPromise, із різними значеннями та затримками.
// Використайте Promise.all, щоб одночасно виконати всі проміси з масиву.
// Обробіть результати вирішення промісів та виведіть їх у консоль.

function delayedPromise (text, ms) {

    
    
    return new Promise((res) => {
        setTimeout(() => {
            res(text)
        }, ms)
    })
}

function randomDelay () {
    return Math.floor(Math.random()*(5000 - 1000) + 1000)

}

const random1 = randomDelay()
const random2 = randomDelay()
const random3 = randomDelay()
const random4 = randomDelay()
const random5 = randomDelay()

const promise1 = delayedPromise(`Проміс - 1 виконався ${random1}ms`, random1)
const promise2 = delayedPromise(`Проміс - 2 виконався ${random2}ms`, random2)
const promise3 = delayedPromise(`Проміс - 3 виконався ${random3}ms`, random3)
const promise4 = delayedPromise(`Проміс - 4 виконався ${random4}ms`, random4)
const promise5 = delayedPromise(`Проміс - 5 виконався ${random5}ms`, random5)

Promise.all([promise1, promise2, promise3, promise4, promise5]).then(res => console.log(res)
)

Promise.race([promise1, promise2, promise3, promise4, promise5]).then(res => console.log(res))

