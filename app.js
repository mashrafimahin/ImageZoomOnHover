const container = document.querySelector('.container');

container.addEventListener('mousemove', (e) => {
  container.style.setProperty('--display', 'block')
  let positions = {
    x: ( e.offsetX * 100 ) / container.offsetWidth ,
    y: ( e.offsetY * 100 ) / container.offsetHeight
  }
  container.style.setProperty('--contentW', positions.x + '%')
  container.style.setProperty('--contentH', positions.y + '%')
})

container.addEventListener('mouseleave', () => {
  container.style.setProperty('--display', 'none')
})