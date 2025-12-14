import { data } from './data.js'
const wrapper = document.getElementById('wrapper')
let counter = 0
let firstdata = data[counter]

const wrapperchild1 = document.createElement('div')
const wrapperchild2 = document.createElement('div')
const wrapperchild3 = document.createElement('div')
wrapperchild1.classList.add('wrapperchild1')
wrapperchild2.classList.add('wrapperchild2')
wrapperchild3.classList.add('wrapperchild3')
wrapper.append(wrapperchild1)
wrapper.append(wrapperchild2)
wrapper.append(wrapperchild3)

const wrap1child1 = document.createElement('div')
const wrap1child2 = document.createElement('div')
wrap1child1.classList.add('wrap1child1')
wrap1child2.classList.add('wrap1child2')
wrapperchild1.append(wrap1child1)
wrapperchild1.append(wrap1child2)

const wrap1child1wrap = document.createElement('div')
wrap1child1.append(wrap1child1wrap)
wrap1child1wrap.classList.add('wrap1child1wrap')

const wrap1child1span = document.createElement('span')
const wrap1child1box = document.createElement('div')
wrap1child1wrap.append(wrap1child1span)
wrap1child1wrap.append(wrap1child1box)

const wrap1child1p = document.createElement('p')
const wrap1child1h1 = document.createElement('h1')
const wrap1child1h5 = document.createElement('h5')
wrap1child1box.append(wrap1child1p)
wrap1child1box.append(wrap1child1h1)
wrap1child1box.append(wrap1child1h5)

const wrap1child1title = document.createElement('h1')
wrap1child1title.classList.add('wrap1child1title')
wrap1child1.append(wrap1child1title)


wrap1child1span.textContent = firstdata.ong.child1.icon;
wrap1child1p.textContent = firstdata.ong.child1.p;
wrap1child1h1.textContent = firstdata.ong.child1.title;
wrap1child1h5.textContent = firstdata.ong.child1.text;
wrap1child1title.textContent = firstdata.ong.title