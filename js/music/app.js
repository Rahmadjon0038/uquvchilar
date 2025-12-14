const noteBox = document.getElementById('note-box');
const Generate = document.getElementById('Generate');


const notest = [
    { note: '<input type="text"> ' },
    { note: '<input type="text">' },
    { note: '<input type="text">' },
]


Generate.onclick = () => {
    notest.push({ note: '<input type="text">' })
    getNote(notest)
}

function getNote(notest) {
    noteBox.innerHTML = ''
    notest.map((item) => {

        const notetext = document.createElement('div')
        notetext.innerHTML = item.note


        const mydelete = document.createElement('button')
        mydelete.textContent = 'delete'
        notetext.append(mydelete)


        noteBox.append(notetext)

        mydelete.onclick = () => {
            console.log(notest, 'salom')
            notest.splice(0, 1)
            getNote()
        }
    })
}


getNote(notest)






