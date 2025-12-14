const notification = document.querySelector('.notification')
export function notify(ok, msg) {
    if (ok == 'ok') {
        notification.innerHTML = `<span class="checkIcon"><ion-icon name="checkmark-circle"></ion-icon> </span> <p>${msg}</p>`
        
    }
    else {
        notification.style.border = '2px solid red'
        notification.innerHTML = `<span class="checkIconClose"><ion-icon name="close-circle"></ion-icon></span> <p>${msg}</p>`
    }
}
