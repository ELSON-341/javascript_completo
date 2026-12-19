'use strict'
// 1 - adicinando evendos 
const btn = document.querySelector('#my-button')

btn.addEventListener('click', () => {
    console.log('Clicou aqui!')
    
})

// 2 - removendo evento 
const secondBtn = document.querySelector('#btn')

function imprimirMensagem() {
    console.log('Teste')
    
}

secondBtn.addEventListener('click', imprimirMensagem)
const thidBtn = document.querySelector('#other-btn')

thidBtn.addEventListener('click', () => {
    console.log('Evento removendo')
    secondBtn.removeEventListener('click', imprimirMensagem)
    
})

// 3 - argumento evento
const myTitle = document.querySelector('#my-title')

myTitle.addEventListener('click', (event) => {
    console.log(event)
    console.log(event.srcElement)
    console.log(event.offsetX)
    console.log(event.pointerType)
    console.log(event.target)
})

// 4 - propagação 
const containerBtn = document.querySelector('#btn-container')
const btnInsideContainer = document.querySelector('#div-btn')

containerBtn.addEventListener('click', () => {
    console.log('Evento 1')
})

btnInsideContainer.addEventListener('click', (event)=> {
    event.stopPropagation()
    console.log('Evento 2')
})

// 5 - removendo evento padrão
const a = document.querySelector('a')

a.addEventListener('click', (e) => {
    e.preventDefault()
    console.log('Não alterou página')
    
})

// 6 - eventos de tecla 
document.addEventListener('keydown', (e) => {
    console.log(`Soletou a tecla ${e.key}`)   
})

// 7 - eventos de mouse 
const mouseEvent = document.querySelector('#mouse')


mouseEvent.addEventListener('mousedown', () => {
  console.log('Pressiono o bão')
  
})

mouseEvent.addEventListener('mouseup', () => {
  console.log('Soltou o bão')
  
})

mouseEvent.addEventListener('dblclick', () => {
  console.log('Clique duplo')
  
})