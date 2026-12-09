const menu = document.querySelector('.menu-disclosure')

if (menu) {
  const toggle = menu.querySelector('summary')

  const desktop = window.matchMedia('(min-width: 48rem)')

  desktop.addEventListener('change', (event) => {
    if (event.matches && menu.open) {
      const moveFocus = menu.contains(document.activeElement)
      menu.open = false
      if (moveFocus) document.querySelector('.site-nav a').focus()
    }
  })

  document.addEventListener('click', (event) => {
    if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) {
      menu.open = false
    }
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false
      toggle.focus()
    }
  })
}
