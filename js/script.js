const lengthInput = document.querySelector('#length')
const animationInput = document.querySelector('#animation')
const isHiddenInput = document.querySelector('#isHidden')

lengthInput.addEventListener('input', (element) => {
  progress.setValue(Number(element.target.value))
}) 

animationInput.addEventListener('change', (element) => {
  progress.setAnimated(element.target.checked)
}) 

isHiddenInput.addEventListener('change', (element) => {
  progress.setHidden(element.target.checked)
}) 