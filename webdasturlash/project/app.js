import { mevalar } from './data.js'
import { notify } from './notification.js'

const container = document.getElementById('container')
const modal = document.getElementById('modal')
const modalContent = document.getElementById('modal-content')
modal.classList.add('open-modal')
const shipingArr = []

mevalar.forEach((item) => {
    const meva = document.createElement('div')
    meva.classList.add('meva')
    const liked = document.createElement('div')
    meva.append(liked)
    liked.classList.add('likedbox')
    const chegirma = document.createElement('div')
    chegirma.textContent = `${item.chegirmaFoizi}%`
    const likeIcon = document.createElement('ion-icon')
    likeIcon.setAttribute('name', "heart")
    likeIcon.className = 'like'

    liked.append(chegirma)
    liked.append(likeIcon)
    const imgage = document.createElement('img')
    meva.append(imgage)
    imgage.setAttribute('src', item.img)
    const kelibchiqishi = document.createElement('p')
    kelibchiqishi.textContent = item.kelibChiqishi
    const title = document.createElement('h2')
    title.textContent = item.nomi
    const narx = document.createElement('div')
    meva.append(narx)

    const info = document.createElement('div')
    info.classList.add('info')

    meva.append(info)

    info.append(kelibchiqishi)
    info.append(title)

    const price = document.createElement('h4')
    price.textContent = item.narxi
    const mainspan = document.createElement('span')
    mainspan.textContent = `/ ${item.miqdori}`

    const priceBox = document.createElement('div')
    priceBox.classList.add('priceBox')
    priceBox.append(price)
    priceBox.append(mainspan)
    info.append(priceBox)
    const shop = document.createElement('ion-icon')
    shop.setAttribute('name', "cart-outline")
    meva.append(shop)
    shop.className = 'shopicon'
    container.append(meva)

    // ------------------------  LIKED ICON ---------------------

    likeIcon.onclick = () => {
        likeIcon.style.color = 'red'
    }
    shop.onclick = () => {

        modal.classList.remove('open-modal')
        const modalimg = document.createElement('img')
        modalContent.append(modalimg)
        modalimg.className = 'modalimg'
        modalimg.src = item.img
        const name = document.createElement('h2')
        name.textContent = item.nomi
        modalContent.append(name)

        const sharx = document.createElement('p')
        sharx.textContent = item.sharh
        modalContent.append(sharx)
        const sifati = document.createElement('p')
        sifati.textContent = `sifati ${item.sifati}`
        modalContent.append(sifati)

        const vitaminlarBox = document.createElement('div')
        modalContent.append(vitaminlarBox)
        vitaminlarBox.className = 'vitaminlarBox'
        item.vitaminlar.forEach((item) => {
            const vitaminlar = document.createElement('h3')
            vitaminlar.textContent = item
            vitaminlarBox.append(vitaminlar)
        })

        const SotibOLish = document.createElement('button')
        SotibOLish.className = 'saotibolishBtn'
        SotibOLish.textContent = 'Savatga'
        modalContent.append(SotibOLish)

        SotibOLish.onclick = () => {
            const notification = document.querySelector('.notification')
            notification.classList.add('openNotify')
            notify('ok', "Savatga qo'sholdi")
            setTimeout(() => {
                notification.classList.remove('openNotify')
            }, 5000)


            shipingArr.push(item)
            console.log(shipingArr)
            count.textContent = shipingArr.length
        }
    }

    modal.onclick = (e) => {
        if (e.target.className == 'modal') {
            modalContent.innerHTML = ''
            modal.classList.add('open-modal')
        }
    }

})
// count.textContent = shipingArr.length
