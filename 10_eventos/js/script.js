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