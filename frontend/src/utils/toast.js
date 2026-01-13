export const showToast = (message, type = 'success') => {
  const toast = document.createElement('div')
  toast.className = 'fixed bottom-6 right-6 z-50 px-6 py-4 rounded-lg text-white font-medium shadow-xl animate-slide-in'
  
  const bgColors = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  }
  
  toast.className += ` ${bgColors[type] || bgColors.success}`
  toast.textContent = message
  
  document.body.appendChild(toast)
  
  setTimeout(() => {
    toast.style.animation = 'slide-out 0.3s ease-out'
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  }, 3000)
}

// Add animation styles
const style = document.createElement('style')
style.textContent = `
  @keyframes slide-in {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slide-out {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`
document.head.appendChild(style)


