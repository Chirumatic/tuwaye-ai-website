// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });

    mobileMenu.querySelectorAll('a, button').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }
});

// Beta Onboarding Modal Handlers
function openBetaModal() {
  const modal = document.getElementById('betaModalOverlay');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.lucide) window.lucide.createIcons();
  }
}

function closeBetaModal() {
  const modal = document.getElementById('betaModalOverlay');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Close modal when backdrop clicked
document.addEventListener('click', (e) => {
  const modal = document.getElementById('betaModalOverlay');
  if (e.target === modal) {
    closeBetaModal();
  }
});

function handleApkDownload(e) {
  e.preventDefault();
  const btn = e.currentTarget;
  if (!btn) return;
  const origText = btn.innerHTML;
  btn.innerHTML = '<i data-lucide="check-circle-2"></i> Download Started!';
  btn.style.background = '#10B981';
  if (window.lucide) window.lucide.createIcons();

  // Create temporary download link or open build URL
  const link = document.createElement('a');
  link.href = 'assets/images/tuwayelogo.png'; // Replace with your actual APK URL or EAS build link
  link.download = 'tuwaye-ai-v1.2-beta.apk';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    btn.innerHTML = origText;
    btn.style.background = '';
    if (window.lucide) window.lucide.createIcons();
  }, 3500);
}

function handleIosTestflight(e) {
  e.preventDefault();
  const btn = e.currentTarget;
  if (!btn) return;
  const origText = btn.innerHTML;
  btn.innerHTML = '<i data-lucide="external-link"></i> Opening TestFlight...';
  if (window.lucide) window.lucide.createIcons();

  // Open Apple TestFlight URL in new tab
  window.open('https://testflight.apple.com', '_blank');

  setTimeout(() => {
    btn.innerHTML = origText;
    if (window.lucide) window.lucide.createIcons();
  }, 3000);
}

function handleBetaInvite(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  if (!btn) return;
  const orig = btn.innerHTML;
  btn.innerHTML = '<i data-lucide="check-circle-2"></i> Invite Sent!';
  btn.style.background = '#10B981';
  btn.disabled = true;
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    btn.innerHTML = orig;
    btn.style.background = '';
    btn.disabled = false;
    e.target.reset();
    if (window.lucide) window.lucide.createIcons();
    closeBetaModal();
  }, 2500);
}

// Contact form submission
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  if (!btn) return;
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i data-lucide="check-circle-2"></i> Message Sent!';
  btn.style.background = '#10B981';
  btn.disabled = true;

  if (window.lucide) {
    window.lucide.createIcons();
  }

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.background = '';
    btn.disabled = false;
    e.target.reset();
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, 3000);
}

// Fade-in on scroll with staggered delay
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${idx * 0.05}s`;
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.06 });

document.querySelectorAll('.feature-card, .step-card, .pricing-card, .ex-stack-card, .org-banner-card, .ex-pill, .section-header').forEach((el, index) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
  observer.observe(el);
});
