const btn = document.getElementById('btn');
const music = document.getElementById('music');

let toogle = false

btn.onclick = () => {   // bu tugma bosilganda degani
    toogle = !toogle

    if (toogle) {
        document.body.style.background = 'black'
        btn.innerHTML = '<ion-icon name="sunny-outline">'
        btn.style.color = 'white'

    }
    else {
        document.body.style.background = 'white'
        btn.innerHTML = '<ion-icon name="moon-outline"></ion-icon>'
        btn.style.color = 'black'
    }
}



