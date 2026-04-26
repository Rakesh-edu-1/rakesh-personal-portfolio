// ===== PRELOADER =====
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => preloader.classList.add('hidden'), 800);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
});

// ===== MOBILE MENU =====
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');
navToggle.addEventListener('click', () => mobileMenu.classList.add('open'));
mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ===== SECTION GLOW ACTIVATOR =====
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.1 });
document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// ===== TYPED TEXT EFFECT =====
const typedEl = document.getElementById('typed-text');
const phrases = [
  'Frontend Developer',
  'Customer Support Pro',
  'AI & Prompt Engineer',
  'Problem Solver',
  'Quick Learner'
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;
function typeEffect() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
  }
  let speed = isDeleting ? 40 : 80;
  if (!isDeleting && charIndex === current.length + 1) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }
  setTimeout(typeEffect, speed);
}
typeEffect();

// ===== ANIMATED COUNTERS =====
const counters = document.querySelectorAll('.stat-number[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      const duration = 1500;
      const step = target / (duration / 16);
      let current = 0;
      const update = () => {
        current += step;
        if (current >= target) {
          el.textContent = target + (el.closest('.stat-card').querySelector('.stat-label').textContent.includes('%') ? '%' : '+');
        } else {
          el.textContent = Math.floor(current);
          requestAnimationFrame(update);
        }
      };
      update();
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ===== MOUSE GLOW EFFECT =====
const mouseGlow = document.createElement('div');
mouseGlow.className = 'mouse-glow';
document.body.appendChild(mouseGlow);
document.addEventListener('mousemove', (e) => {
  mouseGlow.style.left = e.clientX + 'px';
  mouseGlow.style.top = e.clientY + 'px';
});

// ===== 3D MOUSE TILT ON CARDS =====
function initTiltCards() {
  const cards = document.querySelectorAll('.skill-category, .project-card, .cert-card, .stat-card, .edu-card, .timeline-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
initTiltCards();

// ===== THREE.JS 3D HERO BACKGROUND =====
function initThreeScene() {
  if (typeof THREE === 'undefined') {
    setTimeout(initThreeScene, 100);
    return;
  }

  const container = document.getElementById('hero-3d-bg');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Colors
  const purpleColor = new THREE.Color(0x7c3aed);
  const cyanColor = new THREE.Color(0x2dd4bf);
  const blueColor = new THREE.Color(0x3b82f6);

  // Central wireframe icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(2.5, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: purpleColor,
    wireframe: true,
    transparent: true,
    opacity: 0.15
  });
  const icosahedron = new THREE.Mesh(icoGeo, icoMat);
  scene.add(icosahedron);

  // Inner solid icosahedron with glow
  const icoInnerGeo = new THREE.IcosahedronGeometry(1.8, 1);
  const icoInnerMat = new THREE.MeshBasicMaterial({
    color: cyanColor,
    wireframe: true,
    transparent: true,
    opacity: 0.08
  });
  const icoInner = new THREE.Mesh(icoInnerGeo, icoInnerMat);
  scene.add(icoInner);

  // Torus ring
  const torusGeo = new THREE.TorusGeometry(4, 0.02, 16, 100);
  const torusMat = new THREE.MeshBasicMaterial({
    color: purpleColor,
    transparent: true,
    opacity: 0.2
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.rotation.x = Math.PI / 3;
  scene.add(torus);

  // Second torus
  const torus2Geo = new THREE.TorusGeometry(3.2, 0.015, 16, 100);
  const torus2Mat = new THREE.MeshBasicMaterial({
    color: cyanColor,
    transparent: true,
    opacity: 0.12
  });
  const torus2 = new THREE.Mesh(torus2Geo, torus2Mat);
  torus2.rotation.x = -Math.PI / 4;
  torus2.rotation.y = Math.PI / 6;
  scene.add(torus2);

  // Floating particles (small spheres)
  const particlesGroup = new THREE.Group();
  const particleGeo = new THREE.SphereGeometry(0.04, 8, 8);
  for (let i = 0; i < 150; i++) {
    const colors = [purpleColor, cyanColor, blueColor];
    const mat = new THREE.MeshBasicMaterial({
      color: colors[Math.floor(Math.random() * 3)],
      transparent: true,
      opacity: Math.random() * 0.5 + 0.1
    });
    const particle = new THREE.Mesh(particleGeo, mat);
    particle.position.set(
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 10
    );
    particle.userData = {
      speed: Math.random() * 0.005 + 0.002,
      offset: Math.random() * Math.PI * 2
    };
    particlesGroup.add(particle);
  }
  scene.add(particlesGroup);

  // Floating octahedrons
  const octaGroup = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const size = Math.random() * 0.3 + 0.1;
    const geo = new THREE.OctahedronGeometry(size);
    const mat = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? purpleColor : cyanColor,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 12,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6
    );
    mesh.userData = {
      rotSpeed: (Math.random() - 0.5) * 0.02,
      floatSpeed: Math.random() * 0.003 + 0.001,
      floatOffset: Math.random() * Math.PI * 2
    };
    octaGroup.add(mesh);
  }
  scene.add(octaGroup);

  // Lines connecting nearby particles
  const linesMaterial = new THREE.LineBasicMaterial({
    color: purpleColor,
    transparent: true,
    opacity: 0.05
  });

  camera.position.z = 6;

  // Mouse tracking
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animation loop
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Rotate main shapes
    icosahedron.rotation.x = t * 0.1;
    icosahedron.rotation.y = t * 0.15;
    icoInner.rotation.x = -t * 0.12;
    icoInner.rotation.y = -t * 0.08;
    torus.rotation.z = t * 0.05;
    torus2.rotation.z = -t * 0.07;

    // Mouse reactive camera
    camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.02;
    camera.position.y += (mouseY * 1 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);

    // Animate floating particles
    particlesGroup.children.forEach((p) => {
      p.position.y += Math.sin(t * 2 + p.userData.offset) * p.userData.speed;
      p.position.x += Math.cos(t + p.userData.offset) * p.userData.speed * 0.5;
    });

    // Animate octahedrons
    octaGroup.children.forEach((o) => {
      o.rotation.x += o.userData.rotSpeed;
      o.rotation.y += o.userData.rotSpeed * 0.7;
      o.position.y += Math.sin(t * o.userData.floatSpeed * 100 + o.userData.floatOffset) * 0.003;
    });

    // Pulse the icosahedron opacity
    icoMat.opacity = 0.12 + Math.sin(t * 0.5) * 0.05;
    icoInnerMat.opacity = 0.06 + Math.sin(t * 0.7 + 1) * 0.04;

    renderer.render(scene, camera);
  }
  animate();
}

// Initialize Three.js after DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initThreeScene);
} else {
  initThreeScene();
}

// ===== BACK TO TOP =====
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== CONTACT FORM (Web3Forms) =====
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  try {
    const formData = new FormData(form);
    const jsonBody = {};
    formData.forEach((value, key) => { jsonBody[key] = value; });
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(jsonBody)
    });
    const data = await response.json();
    if (data.success) {
      formStatus.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
      formStatus.className = 'form-status success';
      form.reset();
    } else {
      throw new Error(data.message || 'Submission failed');
    }
  } catch (err) {
    formStatus.textContent = '⚠️ Please email me directly at bavigadda.rakesh@gmail.com';
    formStatus.className = 'form-status error';
    console.error('Form error:', err);
  }
  submitBtn.disabled = false;
  submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== PARALLAX SCROLL DEPTH =====
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const hero3d = document.getElementById('hero-3d-bg');
  if (hero3d) {
    hero3d.style.opacity = Math.max(0, 1 - scrolled / 800);
  }
});
