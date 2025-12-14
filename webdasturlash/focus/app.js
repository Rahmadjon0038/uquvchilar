// const btn = document.getElementById('btn')
// const login = document.getElementById('login')

// btn.onclick = () => {
//     console.log(login.value)
// }

// login.oninput = (event) => {
//     console.log(event.target.value)
// }

// login.onchange = (event) => {
//     console.log(event.target.value)
// }


// const form = document.bunkerform

// btn.onclick = (e) => {
//     e.preventDefault()
//     const login = form.login.value
//     const parol = form.parol.value

//     console.log(form.action)
//     console.log(login, parol)
// }
// const mylogin = document.getElementById('login')


// mylogin.onblur = (e) => {
//     if (e.target.value.includes('@')) {

//     }
//     else {
//         err.textContent = 'hatolik'
//         err.style.color = 'red'
//     }
// }

// mylogin.oninput = () => {
//     err.textContent = null
// }

// parol.onblur = (e) => {
//     console.log(e.target.value)
//     if (e.target.value.length < 6) {
//         pass.textContent = 'parol kamida 6ta belgi'
//         pass.style.color = 'red'

//     }
//     else {
//         pass.textContent = null
//     }
// }
// parol.oninput = () => {
//     pass.textContent = null
// }

// window.onfocus = () => {
//     console.log('e salomat')
// }


let users = [
    { name: "Anvarjon" },
    { name: "Sardorbek" },
    { name: "Nazokat" },
    { name: "Azamjon" },
    { name: "Munisa" },
    { name: "Sanjar" },
    { name: "Ilhom" },
    { name: "Shahzoda" },
    { name: "Diyorbek" },
    { name: "Zarnigor" },
    { name: "Javohir" },
    { name: "Malika" },
    { name: "Bobur" },
    { name: "Rayhona" },
    { name: "Farruh" },
    { name: "Dilshod" },
    { name: "Gulbahor" },
    { name: "Shahzod" },
    { name: "Lola" },
    { name: "Bekzod" },
    { name: "Ruxshona" },
    { name: "Jasur" },
    { name: "Nodira" },
    { name: "Sherzod" },
    { name: "Aziza" },
    { name: "Komil" },
    { name: "Muslima" },
    { name: "Rustam" },
    { name: "Nargiza" },
    { name: "Shoxrux" },
];


const search = document.querySelector('.search')
const usersbox = document.querySelector('.usersbox')
search.oninput = (e) => {
    let value = e.target.value
    let newusers = users.filter((item) => item.name.toLowerCase().includes(value))
    usersbox.innerHTML = ''
    getusers(newusers)

}
function getusers(data) {
    if (data.length > 0) {
        data.map((item) => {
            const para = document.createElement('p')
            para.textContent = item.name
            usersbox.append(para)
        })
    }
    else{
        const err = document.createElement('h1')
        err.textContent = 'Foydalanuvchi topilmadi'
        usersbox.append(err)
    }
}
getusers(users)