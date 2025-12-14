// objet bu jsdagi malumotlarni tartibli saqlash uchun ishlatilinadi;

let car = {
    // key: 'qizil'
    rangi: 'Oq',
    model: 'Mersades bens y class',
    'nomer': "A 777 AA",
    mator: '4',
    narxi: "42000$",
    'saloni rangi': 'olov rang'
}


// console.log(car.rangi)
// mening mashinam  'Mersades bens y class',  narxi  42000$
// console.log(' Mening mashinam', car.model, 'uning narxi',car.narxi)

console.log(car['saloni rangi'])


console.log(car['rangi'])