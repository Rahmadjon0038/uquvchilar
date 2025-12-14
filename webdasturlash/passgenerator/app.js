const inputvalue = document.getElementById('inputvalue')
const mycopy = document.getElementById('mycopy')
const generate = document.getElementById('generate')

let kattaharf = 'QWERTYUIOPAASDFGHJKLZXCVBNM'
let kichikharf = 'qwertyuiopasdfghjklzxcvbnm'
let raqam = '1234567890'
let belgi = `!@#$%^&*(),./{}[]`
let kattatraqam = kattaharf + raqam
let kichikbelgi = kichikharf + belgi

function generateFunction() {
    let uni = Math.trunc(Math.random() * kattaharf.length)
    let uni1 = Math.trunc(Math.random() * kichikharf.length)
    let uni2 = Math.trunc(Math.random() * raqam.length)
    let uni3 = Math.trunc(Math.random() * kattatraqam.length)
    let uni4 = Math.trunc(Math.random() * kichikbelgi.length)
    let uni5 = Math.trunc(Math.random() * belgi.length)
    let mypassword = kattaharf[uni] + kichikharf[uni1] + raqam[uni2] + kattatraqam[uni3] + kichikbelgi[uni4] + belgi[uni5]
    inputvalue.value = mypassword
}
mycopy.onclick = () => {
    inputvalue.select()
    document.execCommand('copy')
}
generate.onclick = () => {
    generateFunction()
}

