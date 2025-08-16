// Theme Management - Replacing React state with vanilla JS
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem("theme") || "light"
    this.init()
  }

  init() {
    this.applyTheme()
    this.bindEvents()
  }

  applyTheme() {
    document.documentElement.setAttribute("data-theme", this.theme)
    localStorage.setItem("theme", this.theme)

    // Update theme toggle icon
    const themeToggle = document.getElementById("themeToggle")
    if (themeToggle) {
      const icon = themeToggle.querySelector("svg")
      if (this.theme === "dark") {
        icon.innerHTML = `
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                `
      } else {
        icon.innerHTML = `
                    <circle cx="12" cy="12" r="5"/>
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                `
      }
    }
  }

  toggle() {
    this.theme = this.theme === "light" ? "dark" : "light"
    this.applyTheme()
  }

  bindEvents() {
    const themeToggle = document.getElementById("themeToggle")
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggle())
    }
  }
}

// Form Validation and Submission - Replacing React form handling
class FormManager {
  constructor() {
    this.form = document.getElementById("contactForm")
    this.init()
  }

  init() {
    if (this.form) {
      this.bindEvents()
    }
  }

  bindEvents() {
    this.form.addEventListener("submit", (e) => this.handleSubmit(e))

    // Real-time validation
    const inputs = this.form.querySelectorAll("input, select, textarea")
    inputs.forEach((input) => {
      input.addEventListener("blur", () => this.validateField(input))
      input.addEventListener("input", () => this.clearFieldError(input))
    })
  }

  validateField(field) {
    const isValid = field.checkValidity()

    if (isValid) {
      field.classList.remove("is-invalid")
      field.classList.add("is-valid")
    } else {
      field.classList.remove("is-valid")
      field.classList.add("is-invalid")
    }

    return isValid
  }

  clearFieldError(field) {
    field.classList.remove("is-invalid")
  }

  async handleSubmit(e) {
    e.preventDefault()

    // Validate all fields
    const inputs = this.form.querySelectorAll("input[required], select[required]")
    let isFormValid = true

    inputs.forEach((input) => {
      if (!this.validateField(input)) {
        isFormValid = false
      }
    })

    // Additional email validation
    const emailField = this.form.querySelector("#email")
    if (emailField && !utils.isValidEmail(emailField.value)) {
      emailField.classList.add("is-invalid")
      isFormValid = false
    }

    if (!isFormValid) {
      // Scroll to first invalid field
      const firstInvalid = this.form.querySelector(".is-invalid")
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" })
        firstInvalid.focus()
      }
      return
    }

    // Show loading state
    const submitBtn = this.form.querySelector('button[type="submit"]')
    const btnText = submitBtn.querySelector(".btn-text")
    const btnLoading = submitBtn.querySelector(".btn-loading")

    btnText.classList.add("d-none")
    btnLoading.classList.remove("d-none")
    submitBtn.disabled = true

    try {
      // Collect form data
      const formData = utils.formatFormData(this.form)
      console.log("[v0] Form data collected:", formData)

      // Simulate API call
      await this.simulateSubmission(formData)

      // Show success message
      this.showSuccessToast()

      // Reset form
      this.form.reset()
      this.form.querySelectorAll(".is-valid").forEach((field) => {
        field.classList.remove("is-valid")
      })
    } catch (error) {
      console.error("Form submission error:", error)
      this.showErrorToast()
    } finally {
      // Reset button state
      btnText.classList.remove("d-none")
      btnLoading.classList.add("d-none")
      submitBtn.disabled = false
    }
  }

  simulateSubmission(data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random success/failure for testing
        if (Math.random() > 0.1) {
          // 90% success rate
          console.log("[v0] Form submitted successfully:", data)
          resolve(data)
        } else {
          reject(new Error("Simulated network error"))
        }
      }, 2000)
    })
  }

  showSuccessToast() {
    const toast = new window.bootstrap.Toast(document.getElementById("successToast"))
    toast.show()
  }

  showErrorToast() {
    // Create error toast dynamically
    const toastContainer = document.querySelector(".toast-container")
    const errorToast = document.createElement("div")
    errorToast.className = "toast"
    errorToast.innerHTML = `
            <div class="toast-header">
                <strong class="me-auto text-danger">Error</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                There was an error submitting your form. Please try again.
            </div>
        `

    toastContainer.appendChild(errorToast)
    const toast = new window.bootstrap.Toast(errorToast)
    toast.show()

    // Remove toast element after it's hidden
    errorToast.addEventListener("hidden.bs.toast", () => {
      errorToast.remove()
    })
  }
}

// Smooth Scrolling Navigation - Replacing React router
class NavigationManager {
  constructor() {
    this.init()
  }

  init() {
    this.bindEvents()
    this.updateActiveNavItem()
  }

  bindEvents() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const targetId = link.getAttribute("href")
        const targetElement = document.querySelector(targetId)

        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      })
    })

    // Update active nav item on scroll
    window.addEventListener("scroll", () => this.updateActiveNavItem())
  }

  updateActiveNavItem() {
    const sections = document.querySelectorAll("section[id]")
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]')

    let currentSection = ""

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100
      const sectionHeight = section.offsetHeight

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active")
      }
    })
  }
}

// Animation Manager - Adding scroll animations
class AnimationManager {
  constructor() {
    this.init()
  }

  init() {
    this.observeElements()
  }

  observeElements() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in")
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    // Observe cards and sections
    document.querySelectorAll(".custom-card, .hero-section > .container, .feature-icon").forEach((el) => {
      observer.observe(el)
    })
  }
}

// Initialize all managers when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new ThemeManager()
  new FormManager()
  new NavigationManager()
  new AnimationManager()

  console.log("Skill Bridge HTML/CSS/JS version initialized successfully!")
})

// Utility Functions - Replacing React hooks
const utils = {
  // Debounce function for performance
  debounce(func, wait) {
    let timeout
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  },

  // Format form data
  formatFormData(form) {
    const formData = new FormData(form)
    const data = {}

    for (const [key, value] of formData.entries()) {
      data[key] = value
    }

    return data
  },

  // Validate email
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  // Generate unique ID
  generateId() {
    return Math.random().toString(36).substr(2, 9)
  },
}

// Export for potential module use
if (typeof module !== "undefined" && module.exports) {
  module.exports = { ThemeManager, FormManager, NavigationManager, AnimationManager, utils }
}
