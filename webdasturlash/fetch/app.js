const data = []

const users = document.getElementById('users')
const form = document.getElementById('form')

const updatebtn = document.getElementById('updatebtn')
const search = document.getElementById('search')


form.onsubmit = (e) => {
    e.preventDefault()
    let myname = names.value
    let myfio = fio.value
    let myemail = email.value
    let mydesc = desc.value
    let newArr = { id: data.length + 1, name: myname, fio: myfio, email: myemail, desc: mydesc }
    data.push(newArr)
    getdata(data)
    names.value = ''
    fio.value = ''
    email.value = ''
    desc.value = ''
}


function deleteUser(id, userdata) {
    console.log('delete', id)
    const filterdata = userdata.filter((item) => item.id !== id)
    getdata(filterdata)
}

let dinamikid = 0
function updateuser(id, userdata) {
    dinamikid = id
    console.log(id, 'updateusers')
    names.value = userdata.name
    fio.value = userdata.fio
    email.value = userdata.email
    desc.value = userdata.desc

    if (userdata) {
        updatebtn.style.display = 'block'
    }
}

updatebtn.onclick = () => {
    let myname = names.value
    let myfio = fio.value
    let myemail = email.value
    let mydesc = desc.value
    let newArr = { id: dinamikid, name: myname, fio: myfio, email: myemail, desc: mydesc }
    console.log(dinamikid, 'dinamik id')
    data[dinamikid - 1] = newArr
    getdata(data)
}


search.oninput = (e) => {
    console.log(e.target.value)
    const filterdata = data.filter((item) => item.name.toLowerCase().includes(e.target.value))
    getdata(filterdata)
}



function getdata(userdata) {
    users.innerHTML = ''
    userdata.forEach((elemet) => {

        const pargrf = document.createElement('p')
        const fio = document.createElement('p')
        const email = document.createElement('p')
        const desc = document.createElement('p')

        const box = document.createElement('div')
        const icons = document.createElement('i')
        const updateIcons = document.createElement('i')
        icons.setAttribute('class', 'fa-solid fa-trash')
        updateIcons.setAttribute('class', 'fa-solid fa-pen-to-square')

        box.append(pargrf)
        box.append(fio)
        box.append(email)
        box.append(desc)

        box.classList.add('box')

        box.append(icons)
        box.append(updateIcons)
        users.append(box)


        pargrf.textContent = `ISM : ${elemet.name}`
        fio.textContent = `FIO : ${elemet.fio}`
        email.textContent = `EMAIL : ${elemet.email}`
        desc.textContent = `DESC : ${elemet.desc}`

        icons.onclick = () => {
            deleteUser(elemet.id, userdata)
        }

        // --------------------------- update --------------------------

        updateIcons.onclick = () => {
            updateuser(elemet.id, elemet)
        }
    })
}
getdata(data)