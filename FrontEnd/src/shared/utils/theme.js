import { loadStorage, saveStorage } from './format.js'

// A mesma chave é lida pelo script em index.html, antes de a tela aparecer.
const KEY = 'fisio.theme.v1'
const BROWSER_BAR = { light: '#0e9384', dark: '#0b0b0c' }

export const getTheme = () => loadStorage(KEY, 'light')

export function setTheme(theme) {
  saveStorage(KEY, theme)
  if (theme === 'dark') document.documentElement.dataset.theme = 'dark'
  else delete document.documentElement.dataset.theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_BAR[theme])
}
