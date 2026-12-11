const createProgress = ({ container, progressValue = 0, progressAnimated = false, isHidden = false }) => {
  const progress = container.querySelector('.progress-circle')
  const progressSvg = container.querySelector('svg')

  const progressFullLength = 2 * Math.PI * 42

  const setValue = (value) => {
    if (Number.isInteger(value) && value >= 0 && value <= 100) {
      let length = progressFullLength * value / 100
      let gap = progressFullLength - length
      progress.setAttribute('stroke-dasharray', `${length} ${gap}`)
      if(length == 0){
        progress.setAttribute('stroke-linecap', 'butt')
      } else {
        progress.setAttribute('stroke-linecap', 'round')
      }
      
    } else {
      throw new RangeError('Введите целое число от 0 до 100')
    }
  }

  const setAnimated = (state) => {
    if (typeof state === 'boolean') {
      progressAnimated = state
      if(state) {
        progressSvg.classList.add('animate')
      } else {
        progressSvg.classList.remove('animate')
      }
    } else {
      throw new Error('Передайте переменную типа Boolean')
    }
  }

  const setHidden = (state) => {
    if (typeof state === 'boolean') {
      isHidden = state
      if(state) {
        container.classList.add('hidden')
      } else {
        container.classList.remove('hidden')
      }
    } else {
      throw new Error('Передайте переменную типа Boolean')
    }
  }
  
  setValue(progressValue)
  setAnimated(progressAnimated)
  setHidden(isHidden)

  return { setValue, setAnimated, setHidden }
}

const progress = createProgress({
  container: document.querySelector('.progress-block'),
  progressValue: 0,
  progressAnimated: false,
  isHidden: false
})
