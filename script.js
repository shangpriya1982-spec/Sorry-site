// Utility: kill all animations and remove generated elements
function resetAll() {
  gsap.killTweensOf("*");
  gsap.globalTimeline.clear();
  document.querySelectorAll('.heart, .confetti').forEach(el => el.remove());
  // Reset title/message styles
  gsap.set('#title', { clearProps: 'all' });
  gsap.set('#message', { clearProps: 'all' });
}

// 1) Letters entrance (staggered)
function lettersEntrance() {
  const title = document.getElementById('title');
  // Wrap each letter in a span
  const text = title.textContent;
  title.innerHTML = text.split("").map(ch => `<span class="char">${ch}</span>`).join("");
  const chars = title.querySelectorAll('.char');

  gsap.set(chars, { display: 'inline-block', opacity: 0, y: 30, rotate: -10 });
  const tl = gsap.timeline();
  tl.to(chars, {
    opacity: 1,
    y: 0,
    rotate: 0,
    duration: 0.5,
    ease: 'power2.out',
    stagger: 0.06
  }).from('#message', {
    opacity: 0,
    y: 12,
    duration: 0.6,
    ease: 'power2.out'
  }, "-=0.2");
}

// 2) Floating hearts around the title
function floatingHearts(count = 18, duration = 3.5) {
  const box = document.querySelector('.container');
  const rect = box.getBoundingClientRect();

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = `${Math.random() * (rect.width - 20)}px`;
    heart.style.top = `${rect.height - 20}px`;
    box.appendChild(heart);

    const driftX = (Math.random() * 120 - 60);
    const floatY = rect.height + Math.random() * 60;

    gsap.to(heart, {
      y: -floatY,
      x: `+=${driftX}`,
      opacity: 0,
      duration: duration + Math.random(),
      ease: 'sine.inOut',
      onComplete: () => heart.remove()
    });
    gsap.to(heart, {
      rotate: Math.random() > 0.5 ? 30 : -30,
      yoyo: true,
      repeat: Math.floor(duration),
      duration: 0.6,
      ease: 'sine.inOut'
    });
  }

  // Gentle pulse on title
  gsap.fromTo('#title', { scale: 1 }, { scale: 1.06, duration: 0.8, yoyo: true, repeat: 4, ease: 'power1.inOut' });
}

// 3) Confetti fall (celebratory)
function confettiFall(count = 50) {
  const box = document.querySelector('.container');
  const rect = box.getBoundingClientRect();
  const colors = ['#ef476f','#ffd166','#06d6a0','#118ab2','#8338ec'];

  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = `${Math.random() * (rect.width - 8)}px`;
    c.style.top = `-20px`;
    c.style.background = colors[i % colors.length];
    box.appendChild(c);

    gsap.to(c, {
      y: rect.height + 40,
      x: `+=${Math.random() * 100 - 50}`,
      rotate: Math.random() * 360,
      duration: 2.2 + Math.random() * 1.4,
      ease: 'sine.in',
      onComplete: () => c.remove()
    });
  }

  gsap.from('#message', { opacity: 0, y: 12, duration: 0.7, ease: 'power2.out' });
}

// 4) Typewriter effect for the message
function typewriterMessage(text = "I didn’t mean to hurt you. You matter to me.") {
  const msg = document.getElementById('message');
  msg.textContent = "";
  const cursor = document.createElement('span');
  cursor.textContent = "|";
  cursor.style.marginLeft = "4px";
  msg.appendChild(cursor);

  let i = 0;
  const interval = setInterval(() => {
    if (i >= text.length) {
      clearInterval(interval);
      gsap.to(cursor, { opacity: 0, duration: 0.4, yoyo: true, repeat: 3 });
      return;
    }
    cursor.insertAdjacentText('beforebegin', text[i]);
    i++;
  }, 40);

  gsap.from('#title', { opacity: 0, y: 12, duration: 0.6, ease: 'power2.out' });
  gsap.to(cursor, { opacity: 0.2, duration: 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
}

// 5) Heartfelt pulse (color + scale)
function heartfeltPulse() {
  const tl = gsap.timeline({ repeat: 2, yoyo: true });
  tl.to('#title', { scale: 1.08, duration: 0.6, ease: 'power1.inOut' })
    .to('#title', { color: '#ff6b6b', duration: 0.4, ease: 'none' }, "<")
    .from('#message', { opacity: 0, y: 10, duration: 0.6, ease: 'power2.out' }, "-=0.2");
}

// Buttons wiring
document.querySelectorAll('.controls button[data-anim]').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.getAttribute('data-anim');
    resetAll();
    // Restore title text if it was split
    const title = document.getElementById('title');
    title.textContent = "Sorry";

    if (mode === 'letters') lettersEntrance();
    if (mode === 'hearts') floatingHearts(22);
    if (mode === 'confetti') confettiFall(60);
    if (mode === 'typewriter') typewriterMessage();
    if (mode === 'pulse') heartfeltPulse();
  });
});

document.getElementById('reset').addEventListener('click', resetAll);

// Run a welcoming animation initially
lettersEntrance();
