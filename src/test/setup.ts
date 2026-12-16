import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'

// O jsdom ainda não implementa showModal()/close() do <dialog>.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    if (!this.hasAttribute('open')) return
    this.removeAttribute('open')
    // Como no navegador, o evento "close" chega depois, não durante a chamada.
    setTimeout(() => this.dispatchEvent(new Event('close')))
  }
}

afterEach(() => {
  cleanup()
  localStorage.clear()
})

// O jsdom finge um navegador em inglês; os testes usam a interface em português.
beforeEach(() => {
  localStorage.setItem('memory-card:language', JSON.stringify('pt'))
})
