

//MODAL


function contact(event) {
  event.preventDefault();

  const loading = document.querySelector('.modal__overlay--loading')
  const success = document.querySelector('.modal__overlay--success')
  loading.classList.add("modal__overlay--visable")

  emailjs
    .sendForm('service_es6gyqr', 'template_1rw7vzb', event.target)
    .then(() => {
      loading.classList.remove("modal__overlay--visable")
      success.classList.add("modal__overlay--visable")
    }).catch((error) => {
      loading.classList.remove("modal__overlay--visable")
      console.error("EmailJS error:", error.text || error)
      alert (
        "Email service is temporarily unavalalble. Please contact me directly at owenrains99@outlook.com"
      )

    })
}

let modalTrigger = null

function toggleModal(trigger) {
  const opening = !document.body.classList.contains("modal--open")
  const modal = document.querySelector(".modal")
  if (opening) {
    modalTrigger = trigger || document.activeElement
    document.body.classList.add("modal--open")
    modal.setAttribute("aria-hidden", "false")
    modal.querySelector(".modal__exit").focus()
  } else {
    document.body.classList.remove("modal--open")
    modal.setAttribute("aria-hidden", "true")
    if (modalTrigger && typeof modalTrigger.focus === "function") modalTrigger.focus()
  }
}

function mailButtonClick() {
  window.scrollTo({ top: 0, behavior: "smooth" })

  const openModalAtTop = () => {
    if (window.scrollY > 0) {
      window.requestAnimationFrame(openModalAtTop)
      return
    }

    toggleModal()
  }

  openModalAtTop()
}


//DARK THEME


let contrastToggle = false

function toggleContrast() {
  contrastToggle = !contrastToggle
  if (contrastToggle) {
    document.body.classList.add("dark-theme")
  }

  else {
    document.body.classList.remove("dark-theme")
  }

  document.querySelector(".theme-toggle").setAttribute("aria-pressed", String(contrastToggle))
  
}

// Give the decorative shapes a small cursor-follow effect without idle animation.
document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("modal--open")) {
      toggleModal()
      return
    }

    if (event.key === "Tab" && document.body.classList.contains("modal--open")) {
      const modal = document.querySelector(".modal")
      const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  })

  const shapes = document.querySelectorAll(".shape")
  let animationFrame
  let lastCursorAngle = null
  let cursorRotation = 0

  document.addEventListener("mousemove", (event) => {
    if (animationFrame) return

    animationFrame = requestAnimationFrame(() => {
      const x = (event.clientX / window.innerWidth - 0.5) * 84
      const y = (event.clientY / window.innerHeight - 0.5) * 84
      const angle = Math.atan2(
        event.clientY - window.innerHeight / 2,
        event.clientX - window.innerWidth / 2
      ) * (180 / Math.PI)

      if (lastCursorAngle !== null) {
        let angleDelta = angle - lastCursorAngle
        if (angleDelta > 180) angleDelta -= 360
        if (angleDelta < -180) angleDelta += 360
        cursorRotation += angleDelta
      }
      lastCursorAngle = angle

      shapes.forEach((shape) => {
        const depth = Number.parseFloat(getComputedStyle(shape).getPropertyValue("--depth")) || 0.25
        const direction = Number.parseFloat(getComputedStyle(shape).getPropertyValue("--spin-direction")) || 1
        shape.style.setProperty("--mouse-x", `${x * depth}px`)
        shape.style.setProperty("--mouse-y", `${y * depth}px`)
        shape.style.setProperty("--mouse-rotate", `${cursorRotation * direction}deg`)
      })

      animationFrame = null
    })
  })
})
