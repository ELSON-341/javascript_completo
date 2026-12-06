// 1 - movendo-se pelo DOM
console.log(document.body)

console.log(document.body.childNodes[1])

console.log(document.body.childNodes[1].childNodes)

console.log(document.body.childNodes[1].childNodes[1].textContent)

// 2 - selecionado por tag
const listItns = document.getElementsByTagName('li')
console.log(listItns);

// 3 - selecionado elementos por id
const title = document.getElementById('title')
console.log(title)

// 4 - selecionando elementos por classe

const products = document.getElementsByClassName('product')
console.log(products)

// 5 - selecionandodo elementos por CSS
const productQuery = document.querySelectorAll('.product')

console.log(productQuery)

const mainContainer = document.querySelector('#main-container')
console.log(mainContainer)

// 6 - insertBefore

const p = document.createElement('p')

const header = title.parentElement

header.insertBefore(p, title)

console.log(header);

// 7 - appenddChil
const navLisnks = document.querySelector('nav ul')

const li = document.createElement('li')

navLisnks.appendChild(li)

li.innerHTML = '<a href="#">Ajuda</a>'

// 8 - replaceChild
const h2 = document.createElement('h2')

h2.textContent = 'Meu novo titulo'

header.replaceChild(h2, title)

// 9 - creatTextNode
const myText = document.createTextNode('Agora vamos colar mais um titulo')

const h3 = document.createElement('h3')

h3.appendChild(myText)
console.log(h3)

mainContainer.prepend(h3)

// 10 - trabalhando com atributo
const firstNink = navLisnks.querySelector('a') 
console.log(firstNink)

firstNink.setAttribute('href', 'https://www.google.com')

console.log(firstNink.getAttribute('href'))

firstNink.setAttribute('target', '_blank')

// 11 - altura e largura
const footer = document.querySelector('footer')

console.log(footer.offsetWidth)
console.log(footer.offsetHeight)

console.log(footer.clientWidth)
console.log(footer.clientHeight)

// 12 - posição do elemento
const product1 = products[0]

console.log(product1.getBoundingClientRect())

// 13 -CSS e JS
mainContainer.style.color = 'red'
mainContainer.style.backgroundColor = '#333'
mainContainer.style.paddinBottom = '2rem'

// 14 - alterando estilos de varios elementos

for(const li of listItns) {
    li.style.background = 'red'
}