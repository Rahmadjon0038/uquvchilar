const mykeys = [
    {
        objkey: 'a',
        music: '../music/a.wav'
    },
    {
        objkey: 'w',
        music: '../music/w.wav'

    },
    {
        objkey: 's',
        music: '../music/s.wav'

    },
    {
        objkey: 'e',
        music: '../music/e.wav'

    },
    {
        objkey: 'd',

        music: '../music/d.wav'

    },
    {
        objkey: 'f',
        music: '../music/f.wav'

    },
    {
        objkey: 't',
        music: '../music/t.wav'

    },
    {
        objkey: 'g',
        music: '../music/g.wav'

    },
    {
        objkey: 'y',
        music: '../music/w.wav'

    },
    {
        objkey: 'h',
        music: '../music/h.wav'

    },
    {
        objkey: 'u',
        music: '../music/u.wav'

    },
    {
        objkey: 'j',
        music: '../music/j.wav'

    },
    {
        objkey: 'k',
        music: '../music/k.wav'

    },
    {
        objkey: 'o',
        music: '../music/o.wav'

    },
    {
        objkey: 'l',
        music: '../music/l.wav'

    },
    {
        objkey: 'p',
        music: '../music/p.wav'

    },
    {
        objkey: ';',
        music: '../music/;.wav'

    },
]

const piano = document.getElementById('piano');

const myrange = document.getElementById('range');


const switchs = document.querySelector('.switch');

mykeys.map((item) => {
    let key = item.objkey;
    const button = document.createElement('button')

    if (key == 'w') {
        button.classList.add('topbtn')
    }

    if (key == 'e') {
        button.classList.add('topbtn')
    }

    if (key == 't') {
        button.classList.add('topbtn')
    }
    if (key == 'y') {
        button.classList.add('topbtn')
    }
    if (key == 'u') {
        button.classList.add('topbtn')
    }
    if (key == 'o') {
        button.classList.add('topbtn')
    }
    if (key == 'p') {
        button.classList.add('topbtn')
    }


    button.textContent = key
    button.classList.add('pianobtn')
    piano.append(button)


    const mymusic = document.createElement('audio')
    function createBtn(param) {
        mymusic.setAttribute('src', param)
        mymusic.classList.add('mymusic')
        mymusic.play();

    }

    window.addEventListener('keydown', (klaviatura) => {
        const klabiaturakey = klaviatura.key
        if (klabiaturakey == key) {
            createBtn(item.music)
        }
    })

    button.onclick = () => {
        createBtn(item.music)
    }
})

myrange.oninput = () => {
    mymusic.volume = myrange.value
}

