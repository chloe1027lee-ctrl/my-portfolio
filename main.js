/* ── ANIMATED BACKGROUND CANVAS ── */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

const PARTICLE_COUNT = 70;
const MOUSE_RADIUS = 130;
const LINK_RADIUS = 110;

let w, h;
const mouse = { x: -9999, y: -9999 };
const particles = [];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - 0.5) * 0.25;
    this.vy = (Math.random() - 0.5) * 0.25;
    this.r = Math.random() * 1.6 + 0.9;
    this.alpha = Math.random() * 0.45 + 0.3;
    this.hue = Math.random() * 360;
    this.hueDrift = (Math.random() - 0.5) * 0.4;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.hue = (this.hue + this.hueDrift + 360) % 360;

    if (this.x < 0) this.x = w;
    if (this.x > w) this.x = 0;
    if (this.y < 0) this.y = h;
    if (this.y > h) this.y = 0;

    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < MOUSE_RADIUS && dist > 0) {
      const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 1.8;
      this.x += (dx / dist) * force;
      this.y += (dy / dist) * force;
    }
  }

  draw() {
    ctx.save();
    ctx.shadowBlur = 10;
    ctx.shadowColor = `hsla(${this.hue}, 100%, 70%, 0.9)`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, 100%, 72%, ${this.alpha})`;
    ctx.fill();
    ctx.restore();
  }
}

function drawLinks() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < LINK_RADIUS) {
        const alpha = (1 - dist / LINK_RADIUS) * 0.13;
        const hue = (particles[i].hue + particles[j].hue) / 2;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `hsla(${hue}, 80%, 65%, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

let rafId = null;

function animate() {
  ctx.clearRect(0, 0, w, h);
  drawLinks();
  for (const p of particles) { p.update(); p.draw(); }
  rafId = requestAnimationFrame(animate);
}

function startAnimation() {
  if (rafId === null) animate();
}

function stopAnimation() {
  if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
}

function init() {
  resize();
  particles.length = 0;
  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
  startAnimation();
}

// Pause the background animation when the tab is hidden to save CPU/battery
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopAnimation(); else startAnimation();
});

window.addEventListener('resize', resize);
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

init();

/* ── RAINBOW CURSOR REVEAL ON HERO TITLE ── */
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const rainbow = document.createElement('span');
  rainbow.className = 'hero-title-rainbow';
  rainbow.innerHTML = heroTitle.innerHTML;
  heroTitle.appendChild(rainbow);

  heroTitle.addEventListener('mousemove', e => {
    const rect = heroTitle.getBoundingClientRect();
    rainbow.style.setProperty('--rx', (e.clientX - rect.left) + 'px');
    rainbow.style.setProperty('--ry', (e.clientY - rect.top) + 'px');
  });

  heroTitle.addEventListener('mouseleave', () => {
    rainbow.style.setProperty('--rx', '-300px');
    rainbow.style.setProperty('--ry', '-300px');
  });
}

/* ── WORKS DATA ── */
const worksData = {
  'fashion-sketch-reality': {
    title: 'Fashion Sketches · Reality',
    meta: 'States of Preservation · Fashion Collection',
    description: '',
    thumbs: false,
    images: [
      'images/fashion/fashion-sketch-reality-1.jpg',
      'images/fashion/fashion-sketch-reality-2.jpg',
      'images/fashion/fashion-sketch-reality-3.jpg',
      'images/fashion/fashion-sketch-reality-4.jpg',
      'images/fashion/fashion-sketch-reality-5.jpg'
    ]
  },
  'fashion-sketch-fantasy': {
    title: 'Fashion Sketches · Fantasy',
    meta: 'States of Preservation · Fashion Collection',
    description: '',
    thumbs: false,
    images: [
      'images/fashion/fashion-sketch-fantasy-1.jpg',
      'images/fashion/fashion-sketch-fantasy-2.jpg',
      'images/fashion/fashion-sketch-fantasy-3.jpg',
      'images/fashion/fashion-sketch-fantasy-4.jpg',
      'images/fashion/fashion-sketch-fantasy-5.jpg'
    ]
  },
  'fashion-working-reality': {
    title: 'Working Sketches · Reality',
    meta: 'States of Preservation · Fashion Collection',
    description: '',
    thumbs: false,
    images: [
      'images/fashion/fashion-working-reality-1.jpg',
      'images/fashion/fashion-working-reality-2.jpg'
    ]
  },
  'fashion-working-fantasy': {
    title: 'Working Sketches · Fantasy',
    meta: 'States of Preservation · Fashion Collection',
    description: '',
    thumbs: false,
    images: [
      'images/fashion/fashion-working-fantasy-1.jpg',
      'images/fashion/fashion-working-fantasy-2.jpg'
    ]
  },
  'fashion-collage': {
    title: 'Collage Designs',
    meta: 'States of Preservation · Fashion Collection',
    description: '',
    thumbs: false,
    images: [
      'images/fashion/fashion-collage-1.jpg',
      'images/fashion/fashion-collage-2.jpg',
      'images/fashion/fashion-collage-3.jpg',
      'images/fashion/fashion-collage-4.jpg'
    ]
  },
  'fashion-met': {
    title: 'MET-Inspired Designs',
    meta: 'States of Preservation · Fashion Collection',
    description: '',
    thumbs: false,
    images: [
      'images/fashion/fashion-met-1.jpg',
      'images/fashion/fashion-met-2.jpg'
    ]
  },
  'fashion-paperdoll': {
    title: 'Paper Dolls',
    meta: 'States of Preservation · Fashion Collection',
    description: '',
    thumbs: false,
    images: [
      'images/fashion/fashion-paperdoll-1.jpg',
      'images/fashion/fashion-paperdoll-2.jpg'
    ]
  },
  'fashion-ref': {
    title: 'References &amp; Inspiration',
    meta: 'States of Preservation · Fashion Collection',
    description: '',
    thumbs: false,
    images: [
      'images/fashion/fashion-ref-1.jpg',
      'images/fashion/fashion-ref-2.jpg',
      'images/fashion/fashion-ref-3.jpg',
      'images/fashion/fashion-ref-4.jpg',
      'images/fashion/fashion-ref-5.jpg'
    ]
  },
  'club-collage-2': {
    title: 'KAS Cosplay Club',
    meta: 'Yearbook photo collage · 2024/2025',
    description: '',
    thumbs: false,
    images: ['images/cosplay/club-collage-2.jpg']
  },
  'club-collage': {
    title: 'KAS Cosplay Club',
    meta: 'Yearbook photo collage · 2025/2026',
    description: '',
    thumbs: false,
    images: ['images/cosplay/club-collage.jpg']
  },
  'kas-club': {
    title: 'KAS Cosplay Club',
    meta: 'Founder &amp; President · Kaohsiung American School · Founded 2024',
    description: 'I founded KAS Cosplay Club because cosplay had brought me so much happiness. It gave me the freedom to create while helping me become more confident and connect with people who shared my interests. I wanted to share that feeling rather than keep it to myself. Although the club initially provided a space for students to explore cosplay together, its purpose gradually extended outside our school. Through visits to the Love and Hope Child Care Center (愛與希望兒少關懷中心), we brought characters to life for children through costumes and interactive activities, including dance and language learning. Watching something that made me happy become a source of happiness for others changed what cosplay meant to me. The club became more than a creative community; it gave me a way to turn something I loved into something I could give.',
    thumbs: true,
    images: [
      'images/cosplay/club-1.jpg',
      'images/cosplay/club-2.jpg',
      'images/cosplay/club-3.jpg',
      'images/cosplay/club-4.jpg',
      'images/cosplay/club-5.jpg',
      'images/cosplay/club-more-1.jpg',
      'images/cosplay/club-more-2.jpg',
      'images/cosplay/club-more-3.jpg',
      'images/cosplay/club-more-4.jpg',
      'images/cosplay/club-more-5.jpg',
      'images/cosplay/club-6.jpg',
      'images/cosplay/club-7.jpg',
      'images/cosplay/club-8.jpg',
      'images/cosplay/club-9.jpg',
      'images/cosplay/club-10.jpg',
      'images/cosplay/club-11.jpg',
      'images/cosplay/club-12.jpg',
      'images/cosplay/club-13.jpg',
      'images/cosplay/club-14.jpg',
      'images/cosplay/club-15.jpg',
      'images/cosplay/club-16.jpg',
      'images/cosplay/club-17.jpg',
      'images/cosplay/club-18.jpg',
      'images/cosplay/club-19.jpg',
      'images/cosplay/club-20.jpg',
      'images/cosplay/club-21.jpg',
      'images/cosplay/club-22.jpg',
      'images/cosplay/club-23.jpg',
      'images/cosplay/club-24.jpg',
      'images/cosplay/club-25.jpg',
      'images/cosplay/club-26.jpg',
      'images/cosplay/club-27.jpg',
      'images/cosplay/club-28.jpg',
      'images/cosplay/club-29.jpg'
    ]
  },
  'blanc-shoot': {
    title: 'Blanc (Pajama Ver.)',
    meta: '<a href="https://ponpai.tw/studio/lockinge2-2" target="_blank" rel="noopener" style="color:#cfc9bf;text-decoration:underline;">二三室攝影棚</a> · May 04, 2025 · Photographers: <a href="https://www.facebook.com/profile.php?id=100007716220864" target="_blank" rel="noopener" style="color:#cfc9bf;text-decoration:underline;">Elven Peng (瑤光)</a>, <a href="https://www.facebook.com/chenkuo1991" target="_blank" rel="noopener" style="color:#cfc9bf;text-decoration:underline;">郭琛</a>, <a href="https://www.facebook.com/wenchen.wang.79" target="_blank" rel="noopener" style="color:#cfc9bf;text-decoration:underline;">王文辰</a>',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/blanc-shoot-1.jpg',
      'images/cosplay/blanc-shoot-2.jpg',
      'images/cosplay/blanc-shoot-3.jpg',
      'images/cosplay/blanc-shoot-4.jpg',
      'images/cosplay/blanc-shoot-5.jpg',
      'images/cosplay/blanc-shoot-6.jpg',
      'images/cosplay/blanc-shoot-7.jpg',
      'images/cosplay/blanc-shoot-8.jpg',
      'images/cosplay/blanc-shoot-9.jpg',
      'images/cosplay/blanc-shoot-10.jpg',
      'images/cosplay/blanc-shoot-11.jpg',
      'images/cosplay/blanc-shoot-12.jpg',
      'images/cosplay/blanc-shoot-13.jpg',
      'images/cosplay/blanc-shoot-14.jpg',
      'images/cosplay/blanc-shoot-15.jpg',
      'images/cosplay/blanc-shoot-16.jpg',
      'images/cosplay/blanc-shoot-17.jpg',
      'images/cosplay/blanc-shoot-18.jpg',
      'images/cosplay/blanc-shoot-19.jpg',
      'images/cosplay/blanc-shoot-20.jpg'
    ]
  },
  'rem-yukata': {
    title: 'Rem · Yukata Ver.',
    meta: '【CWT-K47】高雄場 · March 09, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/rem-yukata-1.jpg',
      'images/cosplay/rem-yukata-2.jpg',
      'images/cosplay/rem-yukata-3.jpg',
      'images/cosplay/rem-yukata-4.jpg',
      'images/cosplay/rem-yukata-5.jpg',
      'images/cosplay/rem-yukata-6.jpg',
      'images/cosplay/rem-yukata-7.jpg',
      'images/cosplay/rem-yukata-8.jpg',
      'images/cosplay/rem-yukata-9.jpg',
      'images/cosplay/rem-yukata-10.jpg',
      'images/cosplay/rem-yukata-11.jpg',
      'images/cosplay/rem-yukata-12.jpg',
      'images/cosplay/rem-yukata-13.jpg',
      'images/cosplay/rem-yukata-14.jpg',
      'images/cosplay/rem-yukata-15.jpg'
    ]
  },
  'pekora': {
    title: 'Pekora Usada',
    meta: 'acosta 「アコスタ！」 · May 30, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/pekora-1.jpg',
      'images/cosplay/pekora-2.jpg',
      'images/cosplay/pekora-3.jpg',
      'images/cosplay/pekora-4.jpg',
      'images/cosplay/pekora-5.jpg',
      'images/cosplay/pekora-6.jpg',
      'images/cosplay/pekora-7.jpg',
      'images/cosplay/pekora-8.jpg',
      'images/cosplay/pekora-9.jpg',
      'images/cosplay/pekora-10.jpg',
      'images/cosplay/pekora-11.jpg'
    ]
  },
  'nino': {
    title: 'Nakano Nino',
    meta: '(WS49) 永集動漫遊戲展 · February 21, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/nino-1.jpg',
      'images/cosplay/nino-2.jpg',
      'images/cosplay/nino-3.jpg',
      'images/cosplay/nino-4.jpg',
      'images/cosplay/nino-5.jpg',
      'images/cosplay/nino-6.jpg',
      'images/cosplay/nino-7.jpg',
      'images/cosplay/nino-8.jpg',
      'images/cosplay/nino-9.jpg',
      'images/cosplay/nino-10.jpg',
      'images/cosplay/nino-11.jpg',
      'images/cosplay/nino-12.jpg',
      'images/cosplay/nino-13.jpg',
      'images/cosplay/nino-14.jpg',
      'images/cosplay/nino-15.jpg',
      'images/cosplay/nino-16.jpg',
      'images/cosplay/nino-17.jpg',
      'images/cosplay/nino-18.jpg'
    ]
  },
  'shizuku': {
    title: 'Shizuku Tan',
    meta: '2024駁二動漫祭同人誌創作展 · December 15, 2024',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/shizuku-1.jpg',
      'images/cosplay/shizuku-2.jpg',
      'images/cosplay/shizuku-3.jpg',
      'images/cosplay/shizuku-4.jpg',
      'images/cosplay/shizuku-5.jpg',
      'images/cosplay/shizuku-6.jpg',
      'images/cosplay/shizuku-7.jpg',
      'images/cosplay/shizuku-8.jpg',
      'images/cosplay/shizuku-9.jpg',
      'images/cosplay/shizuku-10.jpg',
      'images/cosplay/shizuku-11.jpg',
      'images/cosplay/shizuku-12.jpg',
      'images/cosplay/shizuku-13.jpg',
      'images/cosplay/shizuku-14.jpg',
      'images/cosplay/shizuku-15.jpg',
      'images/cosplay/shizuku-16.jpg',
      'images/cosplay/shizuku-17.jpg',
      'images/cosplay/shizuku-18.jpg',
      'images/cosplay/shizuku-19.jpg',
      'images/cosplay/shizuku-20.jpg'
    ]
  },
  'kinako': {
    title: 'Kinako',
    meta: '集福行銷活動團隊 Coser · 幻日祭 · November 10, 2024',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/kinako-1.jpg',
      'images/cosplay/kinako-2.jpg',
      'images/cosplay/kinako-3.jpg',
      'images/cosplay/kinako-4.jpg',
      'images/cosplay/kinako-5.jpg',
      'images/cosplay/kinako-6.jpg',
      'images/cosplay/kinako-7.jpg',
      'images/cosplay/kinako-8.jpg',
      'images/cosplay/kinako-9.jpg',
      'images/cosplay/kinako-10.jpg',
      'images/cosplay/kinako-11.jpg',
      'images/cosplay/kinako-12.jpg',
      'images/cosplay/kinako-13.jpg',
      'images/cosplay/kinako-14.jpg',
      'images/cosplay/kinako-15.jpg',
      'images/cosplay/kinako-16.jpg',
      'images/cosplay/kinako-17.jpg'
    ]
  },
  'hsin': {
    title: 'Hsin',
    meta: 'Wuthering Waves · Hsin · 伊頓婚紗工作室 ETON WEDDING · October 09, 2026',
    description: 'Studio photoshoot at 伊頓婚紗工作室 (ETON Wedding), Kaohsiung. 5 hours total.',
    thumbs: false,
    images: [
      'images/cosplay/hsin-1.jpg','images/cosplay/hsin-2.jpg','images/cosplay/hsin-3.jpg',
      'images/cosplay/hsin-4.jpg','images/cosplay/hsin-5.jpg','images/cosplay/hsin-6.jpg',
      'images/cosplay/hsin-7.jpg','images/cosplay/hsin-8.jpg','images/cosplay/hsin-9.jpg',
      'images/cosplay/hsin-10.jpg','images/cosplay/hsin-11.jpg','images/cosplay/hsin-12.jpg',
      'images/cosplay/hsin-13.jpg','images/cosplay/hsin-14.jpg','images/cosplay/hsin-15.jpg'
    ]
  },
  'blanc': {
    title: 'Blanc',
    meta: 'Goddess of Victory: Nikke · Blanc · 高雄動漫城 KACG2606 · June 14, 2026',
    description: 'Blanc cosplay from Goddess of Victory: Nikke. Shot at 高雄動漫城 KACG2606.',
    thumbs: false,
    images: [
      'images/cosplay/blanc-1.jpg',
      'images/cosplay/blanc-2.jpg',
      'images/cosplay/blanc-3.jpg',
      'images/cosplay/blanc-4.jpg',
      'images/cosplay/blanc-5.jpg',
      'images/cosplay/blanc-6.jpg',
      'images/cosplay/blanc-7.jpg',
      'images/cosplay/blanc-8.jpg',
      'images/cosplay/blanc-9.jpg',
      'images/cosplay/blanc-10.jpg'
    ]
  },
  'blanc-kica': {
    title: 'Blanc',
    meta: 'Goddess of Victory: Nikke · Blanc · 2025 KICA 高雄國際動漫節 · October 11, 2025',
    description: 'Blanc cosplay from Goddess of Victory: Nikke. Shot at 2025 KICA 高雄國際動漫節.',
    thumbs: false,
    images: [
      'images/cosplay/blanc-kica-1.jpg',
      'images/cosplay/blanc-kica-2.jpg',
      'images/cosplay/blanc-kica-3.jpg',
      'images/cosplay/blanc-kica-4.jpg',
      'images/cosplay/blanc-kica-5.jpg',
      'images/cosplay/blanc-kica-6.jpg',
      'images/cosplay/blanc-kica-7.jpg',
      'images/cosplay/blanc-kica-8.jpg',
      'images/cosplay/blanc-kica-9.jpg',
      'images/cosplay/blanc-kica-10.jpg',
      'images/cosplay/blanc-kica-11.jpg',
      'images/cosplay/blanc-kica-12.jpg',
      'images/cosplay/blanc-kica-13.jpg',
      'images/cosplay/blanc-kica-14.jpg'
    ]
  },
  'arcana': {
    title: 'Arcana',
    meta: '【CWT-K48】高雄場 · September 06, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/arcana-1.jpg',
      'images/cosplay/arcana-2.jpg',
      'images/cosplay/arcana-3.jpg',
      'images/cosplay/arcana-4.jpg',
      'images/cosplay/arcana-5.jpg',
      'images/cosplay/arcana-6.jpg',
      'images/cosplay/arcana-7.jpg',
      'images/cosplay/arcana-8.jpg',
      'images/cosplay/arcana-9.jpg',
      'images/cosplay/arcana-10.jpg',
      'images/cosplay/arcana-11.jpg'
    ]
  },
  'yae-miko': {
    title: 'Yae Miko',
    meta: 'KICA 高雄國際動漫節 · October 10, 2024',
    description: 'Yae Miko, with the wig and props hand-made and styled from scratch.',
    thumbs: true,
    images: [
      'images/cosplay/yae-miko-1.jpg',
      'images/cosplay/yae-miko-2.jpg',
      'images/cosplay/yae-miko-3.jpg',
      'images/cosplay/yae-miko-4.jpg',
      'images/cosplay/yae-miko-5.jpg',
      'images/cosplay/yae-miko-6.jpg'
    ]
  },
  'shizuku-match': {
    title: 'Matching the Frame',
    meta: 'My Dress-Up Darling · Kuroe Shizuku',
    description: 'The anime frame, and the photo built to match it: the bonnet, the roses, the wig and the makeup, shot on location against the same green.',
    thumbs: false,
    images: [
      'images/cosplay/shizuku-compare-anime.jpg',
      'images/cosplay/shizuku-compare-real.jpg'
    ]
  },
  'makeup-breakdown': {
    title: 'Makeup Breakdown',
    meta: 'Product by product, for three characters',
    description: 'Every product, where it went on the face, and why that one. Colours are chosen against the character\'s own palette, and the intensity is pulled back or pushed depending on how the source material is drawn.',
    thumbs: false,
    images: [
      'images/cosplay/makeup-breakdown-nino.jpg',
      'images/cosplay/makeup-breakdown-shizuku.jpg',
      'images/cosplay/makeup-breakdown-rizukyun.jpg'
    ]
  },
  'wig-hsin': {
    title: 'Hsin · Wig Styling',
    meta: 'Before and after',
    description: '',
    thumbs: true,
    images: [
      'images/cosplay/hsin-wig-before-1.jpg',
      'images/cosplay/hsin-wig-before-2.jpg',
      'images/cosplay/hsin-wig-after-1.jpg',
      'images/cosplay/hsin-wig-after-2.jpg',
      'images/cosplay/hsin-wig-after-3.jpg'
    ]
  },
  'red-hood-worn': {
    title: 'Rapi Red Hood',
    meta: 'The finished look, worn',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/red-hood-worn-1.jpg'
    ]
  },
  'wig-qingxiao': {
    title: 'Qingxiao · Wig Styling',
    meta: 'Before and after',
    description: '',
    thumbs: true,
    images: [
      'images/cosplay/qingxiao-wig-before-1.jpg',
      'images/cosplay/qingxiao-wig-before-2.jpg',
      'images/cosplay/qingxiao-wig-after-1.jpg',
      'images/cosplay/qingxiao-wig-after-2.jpg',
      'images/cosplay/qingxiao-wig-after-3.jpg'
    ]
  },
  'wig-yae-miko': {
    title: 'Yae Miko · Wig Styling',
    meta: 'Before and after',
    description: '',
    thumbs: true,
    images: [
      'images/cosplay/yae-miko-wig-before-1.jpg',
      'images/cosplay/yae-miko-wig-before-2.jpg',
      'images/cosplay/yae-miko-wig-after-1.jpg',
      'images/cosplay/yae-miko-wig-after-2.jpg'
    ]
  },
  'eye-makeup': {
    title: 'Eye Makeup',
    meta: 'Around 2 hours, every shoot',
    description: 'Done by hand for every character: the brows covered and redrawn, the liner shaped to the reference, lashes and lenses chosen to match.',
    thumbs: true,
    images: [
      'images/cosplay/makeup-1.jpg',
      'images/cosplay/makeup-2.jpg',
      'images/cosplay/makeup-3.jpg',
      'images/cosplay/makeup-4.jpg',
      'images/cosplay/makeup-5.jpg',
      'images/cosplay/makeup-6.jpg',
      'images/cosplay/makeup-7.jpg',
      'images/cosplay/makeup-8.jpg'
    ]
  },
  'four-years': {
    title: 'Four Years',
    meta: '2022 and 2026',
    description: 'The first wig I styled myself, next to one that took eight hours.',
    thumbs: true,
    images: [
      'images/cosplay/first-hutao-wig-2022.jpg',
      'images/cosplay/last-hsin-wig-2026.jpg'
    ]
  },
  'rizu-kyun': {
    title: 'Rizu Kyun',
    meta: '開拓動漫祭 FF44 · February 09, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/rizu-kyun-1.jpg',
      'images/cosplay/rizu-kyun-2.jpg',
      'images/cosplay/rizu-kyun-3.jpg',
      'images/cosplay/rizu-kyun-4.jpg',
      'images/cosplay/rizu-kyun-5.jpg',
      'images/cosplay/rizu-kyun-6.jpg',
      'images/cosplay/rizu-kyun-7.jpg',
      'images/cosplay/rizu-kyun-8.jpg',
      'images/cosplay/rizu-kyun-9.jpg',
      'images/cosplay/rizu-kyun-10.jpg',
      'images/cosplay/rizu-kyun-11.jpg',
      'images/cosplay/rizu-kyun-12.jpg',
      'images/cosplay/rizu-kyun-13.jpg',
      'images/cosplay/rizu-kyun-14.jpg'
    ]
  },
  'nikke-cinderella': {
    title: 'Nikke · Cinderella',
    meta: 'Goddess of Victory: Nikke · Cinderella · acosta 「アコスタ！」· April 11, 2026',
    description: 'Cinderella variation cosplay from Goddess of Victory: Nikke. Shot at acosta outdoor cosplay event.',
    thumbs: false,
    images: [
      'images/cosplay/nikke-cinderella-1.jpg',
      'images/cosplay/nikke-cinderella-2.jpg',
      'images/cosplay/nikke-cinderella-3.jpg',
      'images/cosplay/nikke-cinderella-4.jpg',
      'images/cosplay/nikke-cinderella-5.jpg',
      'images/cosplay/nikke-cinderella-6.jpg',
      'images/cosplay/nikke-cinderella-7.jpg',
      'images/cosplay/nikke-cinderella-8.jpg',
      'images/cosplay/nikke-cinderella-9.jpg',
      'images/cosplay/nikke-cinderella-11.jpg',
      'images/cosplay/nikke-cinderella-12.jpg',
      'images/cosplay/nikke-cinderella-13.jpg',
      'images/cosplay/nikke-cinderella-14.jpg',
      'images/cosplay/nikke-cinderella-15.jpg',
      'images/cosplay/nikke-cinderella-16.jpg',
      'images/cosplay/nikke-cinderella-17.jpg'
    ]
  },
  'marin-kitagawa': {
    title: 'Marin Kitagawa',
    meta: '集福行銷活動團隊 Coser 幻日祭 · 動漫二創交流派對 · November 15, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/marin-kitagawa-1.jpg','images/cosplay/marin-kitagawa-2.jpg','images/cosplay/marin-kitagawa-3.jpg',
      'images/cosplay/marin-kitagawa-4.jpg','images/cosplay/marin-kitagawa-5.jpg','images/cosplay/marin-kitagawa-6.jpg',
      'images/cosplay/marin-kitagawa-7.jpg','images/cosplay/marin-kitagawa-8.jpg','images/cosplay/marin-kitagawa-9.jpg',
      'images/cosplay/marin-kitagawa-10.jpg','images/cosplay/marin-kitagawa-11.jpg','images/cosplay/marin-kitagawa-12.jpg',
      'images/cosplay/marin-kitagawa-13.jpg','images/cosplay/marin-kitagawa-14.jpg'
    ]
  },
  'yelan': {
    title: 'Yelan',
    meta: 'Genshin Impact · Yelan · 2025高雄駁二動漫祭 FFK18 · December 14, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/yelan-1.jpg','images/cosplay/yelan-2.jpg','images/cosplay/yelan-3.jpg',
      'images/cosplay/yelan-4.jpg','images/cosplay/yelan-5.jpg','images/cosplay/yelan-6.jpg',
      'images/cosplay/yelan-7.jpg','images/cosplay/yelan-8.jpg','images/cosplay/yelan-9.jpg',
      'images/cosplay/yelan-10.jpg','images/cosplay/yelan-11.jpg','images/cosplay/yelan-12.jpg',
      'images/cosplay/yelan-13.jpg'
    ]
  },
  'dorothy': {
    title: 'Dorothy',
    meta: 'Goddess of Victory: Nikke · Dorothy · 2025高雄駁二動漫祭 FFK18 · December 13, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/dorothy-1.jpg','images/cosplay/dorothy-2.jpg','images/cosplay/dorothy-3.jpg',
      'images/cosplay/dorothy-4.jpg','images/cosplay/dorothy-5.jpg','images/cosplay/dorothy-6.jpg',
      'images/cosplay/dorothy-7.jpg','images/cosplay/dorothy-8.jpg','images/cosplay/dorothy-9.jpg',
      'images/cosplay/dorothy-10.jpg','images/cosplay/dorothy-11.jpg','images/cosplay/dorothy-12.jpg',
      'images/cosplay/dorothy-13.jpg',
      'images/cosplay/dorothy-14.jpg'
    ]
  },
  'privaty': {
    title: 'Privaty · Nikke',
    meta: 'Goddess of Victory: Nikke · Privaty · 王文辰 · 吳憲松 · 二三室攝影棚 · January 24, 2026',
    description: 'Studio photoshoot with 8 participants. Photographed by 王文辰 and 吳憲松 at 二三室攝影棚, Kaohsiung. 7 hours total.',
    thumbs: false,
    images: [
      'images/cosplay/privaty-1.jpg',
      'images/cosplay/privaty-2.jpg',
      'images/cosplay/privaty-3.jpg',
      'images/cosplay/privaty-4.jpg',
      'images/cosplay/privaty-5.jpg',
      'images/cosplay/privaty-6.jpg',
      'images/cosplay/privaty-7.jpg',
      'images/cosplay/privaty-8.jpg',
      'images/cosplay/privaty-9.jpg',
      'images/cosplay/privaty-10.jpg',
      'images/cosplay/privaty-11.jpg',
      'images/cosplay/privaty-12.jpg',
      'images/cosplay/privaty-13.jpg',
      'images/cosplay/privaty-14.jpg',
      'images/cosplay/privaty-15.jpg',
      'images/cosplay/privaty-16.jpg',
      'images/cosplay/privaty-17.jpg',
      'images/cosplay/privaty-18.jpg',
      'images/cosplay/privaty-19.jpg',
      'images/cosplay/privaty-20.jpg',
      'images/cosplay/privaty-21.jpg',
      'images/cosplay/privaty-22.jpg',
      'images/cosplay/privaty-23.jpg',
      'images/cosplay/privaty-24.jpg',
      'images/cosplay/privaty-25.jpg',
      'images/cosplay/privaty-26.jpg',
      'images/cosplay/privaty-27.jpg'
    ]
  },
  'rapi-red-hood': {
    title: 'Rapi · Red Hood',
    meta: 'Goddess of Victory: Nikke · Rapi Red Hood · 【CWT-K50】高雄場 · March 08, 2026',
    description: 'Rapi Red Hood variation cosplay from Goddess of Victory: Nikke. Shot at CWT-K50 Kaohsiung.',
    thumbs: false,
    images: [
      'images/cosplay/rapi-red-hood-1.jpg',
      'images/cosplay/rapi-red-hood-2.jpg',
      'images/cosplay/rapi-red-hood-3.jpg',
      'images/cosplay/rapi-red-hood-4.jpg',
      'images/cosplay/rapi-red-hood-5.jpg',
      'images/cosplay/rapi-red-hood-6.jpg',
      'images/cosplay/rapi-red-hood-7.jpg',
      'images/cosplay/rapi-red-hood-8.jpg',
      'images/cosplay/rapi-red-hood-9.jpg',
      'images/cosplay/rapi-red-hood-10.jpg',
      'images/cosplay/rapi-red-hood-11.jpg',
      'images/cosplay/rapi-red-hood-12.jpg',
      'images/cosplay/rapi-red-hood-13.jpg',
      'images/cosplay/rapi-red-hood-14.jpg',
      'images/cosplay/rapi-red-hood-15.jpg',
      'images/cosplay/rapi-red-hood-16.jpg',
      'images/cosplay/rapi-red-hood-17.jpg',
      'images/cosplay/rapi-red-hood-18.jpg',
      'images/cosplay/rapi-red-hood-19.jpg',
      'images/cosplay/rapi-red-hood-20.jpg',
      'images/cosplay/rapi-red-hood-21.jpg',
      'images/cosplay/rapi-red-hood-22.jpg',
      'images/cosplay/rapi-red-hood-23.jpg',
      'images/cosplay/rapi-red-hood-24.jpg'
    ]
  },
  'diesel': {
    title: 'Diesel',
    meta: 'Goddess of Victory: Nikke · Diesel · 動漫遊戲展 Wing Stage AniMkt · March 22, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/diesel-1.jpg','images/cosplay/diesel-2.jpg','images/cosplay/diesel-3.jpg',
      'images/cosplay/diesel-4.jpg','images/cosplay/diesel-5.jpg','images/cosplay/diesel-6.jpg',
      'images/cosplay/diesel-7.jpg','images/cosplay/diesel-8.jpg','images/cosplay/diesel-9.jpg',
      'images/cosplay/diesel-10.jpg','images/cosplay/diesel-11.jpg'
    ]
  },
  'megurine-luka': {
    title: 'Megurine Luka',
    meta: 'Vocaloid · Megurine Luka · KICA 高雄國際動漫節 · October 12, 2024',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/megurine-luka-1.jpg','images/cosplay/megurine-luka-2.jpg','images/cosplay/megurine-luka-3.jpg',
      'images/cosplay/megurine-luka-4.jpg','images/cosplay/megurine-luka-5.jpg','images/cosplay/megurine-luka-6.jpg',
      'images/cosplay/megurine-luka-7.jpg','images/cosplay/megurine-luka-8.jpg','images/cosplay/megurine-luka-9.jpg',
      'images/cosplay/megurine-luka-10.jpg','images/cosplay/megurine-luka-11.jpg','images/cosplay/megurine-luka-12.jpg'
    ]
  },
  'kurumi-tokisaki': {
    title: 'Kurumi Tokisaki',
    meta: 'Date A Live · Kurumi Tokisaki · 【CWT-K45】高雄場 · August 24, 2024',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/kurumi-tokisaki-1.jpg','images/cosplay/kurumi-tokisaki-2.jpg','images/cosplay/kurumi-tokisaki-3.jpg',
      'images/cosplay/kurumi-tokisaki-4.jpg','images/cosplay/kurumi-tokisaki-5.jpg','images/cosplay/kurumi-tokisaki-6.jpg',
      'images/cosplay/kurumi-tokisaki-7.jpg','images/cosplay/kurumi-tokisaki-8.jpg','images/cosplay/kurumi-tokisaki-9.jpg'
    ]
  },
  'suigintou': {
    title: 'Suigintou',
    meta: 'Rozen Maiden · Suigintou · 【CWT-K44】高雄場 · March 10, 2024',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/suigintou-1.jpg','images/cosplay/suigintou-2.jpg','images/cosplay/suigintou-3.jpg',
      'images/cosplay/suigintou-4.jpg','images/cosplay/suigintou-5.jpg','images/cosplay/suigintou-6.jpg'
    ]
  },
  'liliel': {
    title: 'Liliel',
    meta: 'NCF 成大同人場 · May 18, 2025',
    description: '',
    thumbs: false,
    images: [
      'images/cosplay/liliel-1.jpg','images/cosplay/liliel-2.jpg','images/cosplay/liliel-3.jpg',
      'images/cosplay/liliel-4.jpg','images/cosplay/liliel-5.jpg','images/cosplay/liliel-6.jpg',
      'images/cosplay/liliel-7.jpg','images/cosplay/liliel-8.jpg','images/cosplay/liliel-9.jpg'
    ]
  },
  'nino-shoot': {
    title: 'Nakano Nino',
    meta: 'Photographer: <a href="https://www.facebook.com/5idereal" target="_blank" rel="noopener" style="color:#cfc9bf;text-decoration:underline;">Enfeng Tsao</a> (<a href="https://www.instagram.com/5idereal._/" target="_blank" rel="noopener" style="color:#cfc9bf;text-decoration:underline;">Instagram</a>) · SKM Park Outlets, Kaohsiung · January 19, 2025',
    description: 'Outdoor photoshoot at SKM Park Outlets, Kaohsiung. Photographed by Enfeng Tsao. 8 hours total.',
    thumbs: false,
    images: [
      'images/cosplay/nino-shoot-1.jpg','images/cosplay/nino-shoot-2.jpg','images/cosplay/nino-shoot-3.jpg',
      'images/cosplay/nino-shoot-4.jpg','images/cosplay/nino-shoot-5.jpg','images/cosplay/nino-shoot-6.jpg',
      'images/cosplay/nino-shoot-7.jpg','images/cosplay/nino-shoot-8.jpg','images/cosplay/nino-shoot-9.jpg'
    ]
  },
  'ms-model': {
    title: 'The M&S Man',
    meta: 'London Pride · Soho Street Parties · June 2025 · Sony A6400 · Lightroom',
    description: 'Captured during the Soho street parties at London Pride 2025. A model who regularly shoots for M&S, caught mid-crowd in a leather jacket over a Miu Miu tee. Effortlessly composed against the electric atmosphere of Soho at night.',
    images: ['images/photography/ms-model-1.jpg']
  },
  'blazer-boots': {
    title: 'Blazer & Boots',
    meta: 'London Pride · Soho Street Parties · June 2025 · Sony A6400 · Lightroom',
    description: 'A stranger radiating quiet confidence. Sharp black blazer open over a sheer top, vinyl shorts, layered statement necklaces catching the warm venue light. Knee-high leather boots grounded the whole look. Two frames, same person, same energy.',
    images: [
      'images/photography/blazer-boots-1.jpg',
      'images/photography/blazer-boots-2.jpg'
    ]
  },
  'pink-heat': {
    title: 'Pink Heat',
    meta: 'London Pride · Soho Street Parties · June 2025 · Sony A6400 · Lightroom',
    description: 'Raw, unposed. A dancer mid-movement, the glittering pink velvet cowboy hat and hot-pink velvet gloves cutting through the crowd. Caught in the middle of the Soho street parties, unbothered and electric.',
    images: ['images/photography/pink-heat-1.jpg']
  },
  'electric-green': {
    title: 'Electric Green',
    meta: 'London Pride · Soho Street Parties · June 2025 · Sony A6400 · Lightroom',
    description: 'A bold leopard-print slip dress in electric green-to-blue gradient, shaved head crowned with a black visor headband, gold cuff at the wrist. Caught mid-stride, luminous under low venue light.',
    images: ['images/photography/electric-green-1.jpg']
  },
  'the-trio': {
    title: 'The Trio',
    meta: 'London Pride · Soho Street Parties · June 2025 · Sony A6400 · Lightroom',
    description: 'Three strangers, one moment. Caught mid-pose during the Soho street parties at London Pride 2025. A white peplum dress with a statement fan, silver platform sneakers over fishnets, and pink furry thigh-high boots with rhinestone shorts. Three complete worlds, one frame.',
    images: ['images/photography/trio-1.jpg']
  },
  'silver-cape': {
    title: 'Silver Hour',
    meta: 'London Pride · Soho Street Parties · June 2025 · Sony A6400 · Lightroom',
    description: 'A rhinestone bodysuit under a silver fringe cape, a glittering fan raised high, an iridescent holographic bag held like a trophy. Shot mid-crowd on Old Compton Street. Entirely unbothered, entirely the main character.',
    images: ['images/photography/silver-cape-1.jpg']
  },
  'gensou': {
    title: '幻想の中で (Within the Illusion)',
    meta: 'Lee, Chloe. <em>幻想の中で (Within the Illusion)</em>. 2024. Digital Illustration. 2000 × 3000 px.',
    description: 'Featuring ラムネちゃん (Ramune-chan), an original character created as the mascot of my cosplay club.<br><br>Cosplay isn\'t just dressing up. It\'s stepping into a world where you can rewrite who you are, embrace endless creativity, and find pieces of yourself in every character you bring to life.<br><br>Ramune-chan was designed to embody that idea: the sense of wonder, play, and identity-shifting that cosplay makes possible. She carries the spirit of the club as a space where that kind of expression is welcome.',
    images: ['images/art/gensou-1.jpg']
  },
  'homete': {
    title: '褒めてくれるなら何でもする (I\'ll Do Anything if You Praise Me)',
    meta: 'Lee, Chloe. <em>褒めてくれるなら何でもする (I\'ll Do Anything if You Praise Me)</em>. 2024. Digital Illustration. 1600 × 1600 px.',
    description: 'Why do people drown in praise but still feel alone?<br><br>I drew this because I kept wondering what compliments actually mean. When you rely on others\' approval, praise feels like the only thing keeping you upright, so you shape yourself around getting more of it: doing anything, becoming anything, as long as someone says you did well. But praise for a performed version of yourself never reaches the part actually asking to be seen. That is the loneliness I wanted to draw: surrounded by kind words and still hollow, because none were aimed at the real you.<br><br>The figure sits curled and hollowed out, a black silhouette drained of detail, while the space around her is packed with compliments in Japanese, closing in like static. The banner reads 褒め言葉に弱い, "weak to compliments." She is buried in the very thing she wanted, and it still is not enough. The piece asks whether a compliment is really care, or just a currency we mistake for it.',
    images: ['images/art/homete-1.jpg']
  },
  'fan-no-ai': {
    title: 'ファンの愛に包まれて (Embraced by Fans\' Love)',
    meta: 'Lee, Chloe. <em>ファンの愛に包まれて (Embraced by Fans\' Love)</em>. 2023. Digital Illustration. 2300 × 3000 px.',
    description: 'Your love gives me strength to shine brighter than ever. Thank you for always supporting me. In their eyes, I see the reason I keep moving forward.<br><br>This piece is about Japanese idol (アイドル) culture and the bond it builds between an idol and her fans. Her whole image is powered by that affection: the cheering, the letters, the gifts. She is expected to shine, and the energy to keep shining is meant to come straight from the people who love her. Here she lies surrounded by heart-shaped chocolates, roses, and stacks of love letters, winking and throwing peace signs, wrapped completely in that warmth.<br><br>Unlike my darker 地雷系 work, I wanted this one to sit fully in the bright, sweet side of the fantasy, the joyful version of being adored. But a quiet question stays under the sparkle: when your strength depends on being loved by an audience, how much of that shine is really yours? I kept it soft rather than sharp, because the feeling is genuinely happy.',
    images: ['images/art/fan-no-ai-1.jpg']
  },
  'aisaretai': {
    title: '愛されたいという病 (The Sickness of Wanting to Be Loved)',
    meta: 'Lee, Chloe. <em>愛されたいという病 (The Sickness of Wanting to Be Loved)</em>. 2025. Digital Illustration. 2100 × 3000 px.',
    description: 'Why do people seek love from others instead of themselves?<br><br>I drew this thinking about a feeling that hits hardest in adolescence: the point where being loved by others starts to feel like the only proof you are worth anything. Your sense of self is still forming, so you outsource it, looking for reassurance in someone else\'s eyes instead of your own, until the need grows so large it stops feeling like affection and starts feeling like a sickness you carry rather than choose. The Japanese text reads 溺れるくらい愛してよ, "love me enough that I drown in it": wanting love so badly that the wanting itself becomes the thing that hurts.<br><br>The image works in a 地雷系 (jirai-kei) and 病みかわいい (yamikawaii) register: spiralled eyes, a held eyeball, glowing hearts against a dark scratched ground, cute and unsettling at once. The prettiness is real, but so is the desperation under it. The work asks whether that hunger for outside love is something to fix, or just something almost everyone quietly passes through.',
    images: ['images/art/aisaretai-1.jpg']
  },
  'kawaikunai': {
    title: '可愛くないとダメ？ (Am I Not Enough Without Being Cute?)',
    meta: 'Lee, Chloe. <em>可愛くないとダメ？ (Am I Not Enough Without Being Cute?)</em>. 2023. Digital Illustration. 720 × 720 px.',
    description: 'Cuteness is my comfort, even if it\'s exhausting to keep up.<br><br>可愛くないとダメ？ works in the visual language of 地雷系 (jirai-kei): black and pink twin tails, ribbon and lace, fluffy hair ties, winged hearts and pixel hearts floating across a soft pink field. Everything on the surface reads as almost too sweet. But jirai-kei has always carried something underneath the cuteness, an aesthetic worn by girls who present as adorable while quietly struggling, where the softness is both a real comfort and a performance that has to be maintained.<br><br>The title asks the question directly. If the cuteness slipped, would there still be enough left to be worth loving? The piece sits in that gap between the comfort of being cute and the exhaustion of never being allowed to stop.',
    images: ['images/art/kawaikunai-1.jpg']
  },
  'anime-club-mascot': {
    title: 'アニメで繋がる夢 (Dreams Connected Through Anime)',
    meta: 'Lee, Chloe. <em>アニメで繋がる夢 (Dreams Connected Through Anime)</em>. 2024. Digital Illustration. 2300 × 3000 px.',
    description: 'Through anime and shared passions, we\'ve created a place where anyone can belong. A world where imagination takes flight on the wings of a dragon.<br><br>アニメで繋がる夢 is the mascot designed for our school\'s anime club. The design reinterprets the school\'s own emblem and mascot, a dragon, as an anime character: the dragon becomes a girl with curled red horns, small membranous wings tucked into her hair, fanged canines, and heterochromatic eyes of red and blue. A flame pendant and a red bomber jacket carry the school colors and the dragon\'s fire into an everyday, approachable form.<br><br>The goal was to keep the spirit of the original crest, its energy and its fire, while translating it into a friendly face the club could actually rally around: something that reads instantly as ours, but also as anime.',
    images: ['images/art/anime-club-mascot-1.jpg']
  },
  'elan-vital': {
    title: 'Élan Vital',
    meta: 'Lee, Chloe. <em>Élan Vital</em>. 2026. Epoxy Resin and Alcohol Ink. 8 × 36 × 36 cm.',
    description: 'Élan Vital explores how fluid materials can create the illusion of life. I allowed alcohol ink to spread, collide, and react unpredictably within resin, forming structures that resemble petals, cells, and other organic forms. The title refers to Henri Bergson\'s idea of élan vital, or a "vital impulse" associated with life and continual becoming. Influenced by Damien Hirst\'s use of preservation and color, I encased these fluid forms in transparent resin, permanently suspending their movement. Although physically frozen, the saturated colors and expanding forms still appear alive, creating a contradiction between growth and preservation, movement and stillness.',
    thumbs: true,
    images: [
      'images/art/elan-vital-1.jpg',
      'images/art/elan-vital-2.jpg',
      'images/art/elan-vital-3.jpg',
      'images/art/elan-vital-4.jpg',
      'images/art/elan-vital-5.jpg',
      'images/art/elan-vital-6.jpg',
      'images/art/elan-vital-7.jpg',
      'images/art/elan-vital-8.jpg'
    ]
  },
  'scintilla': {
    title: 'Scintilla',
    meta: 'Lee, Chloe. <em>Scintilla</em>. 2026. Aluminium Wire, Mesh, and Iridescent Film. Site-Specific Installation. 30.5 × 78.7 × 86.4 cm (H × W × D).',
    description: 'Scintilla is a large-scale wire sculpture of a mosquito, built from aluminium wire, mesh, and iridescent film and installed on top of the locker unit in the KAS locker hallway. It began with a simple observation: many students avoid their lockers, one reason being mosquitoes, which thrive in Taiwan\'s warm, humid air and are usually met with annoyance and discomfort. I was struck by how something so small could provoke such a large psychological response.<br><br>By scaling the insect to monumental size, I let it become something else. Under the light the iridescent film shifts between blue, green, purple, and orange, so what reads as threatening from a distance turns unexpectedly beautiful up close, then unsettling again. An enlarged, distorted shadow stretches across the wall and ceiling, mirroring how fear magnifies our perception. Scintilla asks whether the fear was ever really about the insect, or about what we project onto things we choose not to look at closely.',
    thumbs: true,
    images: [
      'images/art/scintilla-1.jpg',
      'images/art/scintilla-2.jpg',
      'images/art/scintilla-3.jpg',
      'images/art/scintilla-4.jpg',
      'images/art/scintilla-5.jpg',
      'images/art/scintilla-6.jpg',
      'images/art/scintilla-7.jpg',
      'images/art/scintilla-8.jpg',
      'images/art/scintilla-9.jpg',
      'images/art/scintilla-10.jpg'
    ]
  },
  'mycelium': {
    title: 'Mycelium',
    meta: 'Lee, Chloe. <em>Mycelium</em>. 2026. Acrylic and Fluorescent Paint on Canvas, UV Activated. 143 × 112 cm.',
    description: 'Psychedelic imagery interests me because the eye struggles to settle on a single point. I wanted to recreate this instability on a large scale, layering, scraping, and splattering fluorescent paint until forms began to obscure one another.<br><br>As the composition grew denser, branching black lines reminded me of mycelium, fungal threads that spread largely unseen. I extended these lines across the canvas, then stretched nylon stockings over the surface to create another network. The translucent fibers interrupt the saturated colors, while openings reveal fragments of the painting beneath. I wanted the viewer\'s attention to keep shifting between these overlapping layers.',
    thumbs: true,
    images: [
      'images/art/mycelium-1.jpg',
      'images/art/mycelium-2.jpg',
      'images/art/mycelium-3.jpg',
      'images/art/mycelium-4.jpg'
    ]
  },
  'syzygy': {
    title: 'Syzygy',
    meta: 'Lee, Chloe. <em>Syzygy</em>. 2026. Acrylic Paint and Gloss Medium. UV Reactive. 60 × 60 cm.',
    description: 'Syzygy imagines an impossible astronomical conjunction in which disparate surfaces, atmospheres, light, and matter occupy the same space. Inspired by the phenomenon of syzygy, when separate celestial bodies temporarily align, I explored how seemingly incompatible elements can coexist as a unified whole without losing their individual presence.<br><br>I applied fluorescent colors, irregular marks, and contrasting textures to a circular surface, allowing forms to overlap until they became difficult to isolate. Up close, the composition appears fragmented and chaotic, while from afar, its components coalesce into a single celestial form. Under UV light, the fluorescent pigments intensify, making the surface appear to emit its own radiation and transforming the way the imagined body is perceived.',
    thumbs: true,
    images: [
      'images/art/syzygy-1.jpg',
      'images/art/syzygy-2.jpg',
      'images/art/syzygy-3.jpg',
      'images/art/syzygy-4.jpg'
    ]
  },
  'untitled-plate': {
    title: 'Untitled',
    meta: 'Lee, Chloe. <em>Untitled</em>. 2024. Glazed Ceramic. 31 × 23 × 3 cm.',
    description: '',
    thumbs: true,
    images: [
      'images/art/untitled-plate-1.jpg',
      'images/art/untitled-plate-2.jpg',
      'images/art/untitled-plate-3.jpg'
    ]
  },
  'cheki': {
    title: 'Cheki · Charity Series',
    meta: 'Lee, Chloe. <em>Cheki</em>. 2025. Paint Pen and Deco Stickers on Instant Film. 86 × 54 mm each.',
    description: 'Instant photos from my own cosplay shoots, drawn over by hand with paint pen and finished with deco stickers, then sold. Every piece is one of a kind, and all the proceeds went to the Love and Hope Child Care Center (愛與希望兒少關懷中心).',
    thumbs: true,
    images: [
      'images/art/cheki-1.jpg','images/art/cheki-2.jpg','images/art/cheki-3.jpg',
      'images/art/cheki-4.jpg','images/art/cheki-5.jpg','images/art/cheki-6.jpg',
      'images/art/cheki-7.jpg','images/art/cheki-8.jpg','images/art/cheki-9.jpg',
      'images/art/cheki-10.jpg','images/art/cheki-11.jpg'
    ]
  },
  'journal': {
    title: 'Journal Pages',
    meta: 'Lee, Chloe. <em>Journal Pages</em>. 2022–2026. Sketchbook.',
    description: '',
    thumbs: true,
    images: [
      'images/journal/journal-1.jpg',
      'images/journal/journal-2.jpg',
      'images/journal/journal-3.jpg',
      'images/journal/journal-4.jpg',
      'images/journal/journal-5.jpg',
      'images/journal/journal-6.jpg',
      'images/journal/journal-7.jpg',
      'images/journal/journal-8.jpg',
      'images/journal/journal-9.jpg',
      'images/journal/journal-10.jpg',
      'images/journal/journal-11.jpg',
      'images/journal/journal-12.jpg'
    ]
  },
  'blue-tongue': {
    title: '青い舌 (Blue Tongue)',
    meta: 'Lee, Chloe. <em>青い舌 (Blue Tongue)</em>. 2025. Digital Illustration.',
    description: '青い舌 portrays a figure drawn from トー横キッズ (Toyoko Kids): the runaway and marginalized teenagers who gather in the alleys beside the former Toho cinema building (トー横) in Shinjuku\'s Kabukicho.<br><br>The title points to a real marker within that world. Since July 2015, every flunitrazepam sleeping pill sold in Japan (ロヒプノール / サイレース) has been dyed with 青色1号 (Blue No. 1) as an abuse deterrent: crushed or held in the mouth, the tablet turns vivid blue and stains the tongue. Among トー横キッズ, the 「青い舌」 became a quiet, visible sign of オーバードーズ (overdose), a mark of belonging to a group bound by the same escape.<br><br>The figure is rendered in 地雷系 (jirai-kei) and 病みかわいい (yamikawaii): twin tails, a spiralled red eye, hair-clip X marks, a sailor collar, the blue tongue held forward almost as an offering. The aesthetic performs cuteness while carrying self-harm beneath it. The work sits with that contradiction rather than resolving it, refusing to romanticize the subculture or reduce these teenagers to a warning.',
    images: ['images/art/blue-tongue-1.jpg']
  },
  'elle-splash': {
    title: 'Splash! A Century of Swimming and Style',
    meta: 'Chloe. Editorial · Cover &amp; Feature. 2025.',
    description: '<em>March – 17 August 2025. A major exhibition celebrating our enduring love of the water over the last 100 years.</em><br><br><strong>Fashion\'s Smallest Pieces, the Biggest Rebellions</strong><br><br>Dive into Splash! A Century of Swimming and Style and you\'ll realize swimwear has never just been about swimming. From conservative bathing suits to scandalous bikinis and surrealist designs, what we wear in the water has always shaped culture, politics, and personal freedom, pushing the limits of what society deems acceptable.<br><br>One of the most striking pieces was the original bikini itself. In July 1946, Louis Réard unveiled it at Paris\'s Piscine Molitor pool: a bold two-piece with a G-string back, made from just 30 square inches of newspaper-print fabric, which he named the bikini.',
    images: ['images/design/elle-splash-1.jpg']
  },
  'next-big-thing': {
    title: 'The Next Big Thing',
    meta: 'Business Club · Grades 10–11 · Poster',
    description: '',
    thumbs: false,
    images: [
      'images/design/next-big-thing-1.jpg'
    ]
  },
  'cosplay-posters': {
    title: 'Cosplay Club',
    meta: 'Poster',
    description: '',
    thumbs: false,
    images: [
      'images/design/cosplay-club-poster-1.jpg',
      'images/design/cosplay-club-poster-2.jpg',
      'images/design/cosplay-club-poster-3.jpg'
    ]
  },
  'charity-poster': {
    title: 'Charity Art Club',
    meta: 'Poster',
    description: '',
    thumbs: false,
    images: [
      'images/design/charity-poster-1.jpg'
    ]
  },
  'cosplay-club-posts': {
    title: 'Cosplay Club',
    meta: 'Instagram · Grades 10–12',
    description: '',
    thumbs: false,
    images: [
      'images/design/cosplay-club-1.jpg',
      'images/design/cosplay-club-2.jpg',
      'images/design/cosplay-club-3.jpg',
      'images/design/cosplay-club-4.jpg',
      'images/design/cosplay-club-5.jpg',
      'images/design/cosplay-club-6.jpg',
      'images/design/cosplay-club-7.jpg',
      'images/design/cosplay-club-8.jpg',
      'images/design/cosplay-club-9.jpg',
      'images/design/cosplay-club-10.jpg',
      'images/design/cosplay-club-11.jpg',
      'images/design/cosplay-club-12.jpg',
      'images/design/cosplay-club-13.jpg',
      'images/design/cosplay-club-14.jpg',
      'images/design/cosplay-club-15.jpg',
      'images/design/cosplay-club-16.jpg',
      'images/design/cosplay-club-17.jpg',
      'images/design/cosplay-club-18.jpg',
      'images/design/cosplay-club-19.jpg',
      'images/design/cosplay-club-20.jpg'
    ]
  },
  'business-club': {
    title: 'Business Club',
    meta: 'Instagram · Grades 10–11',
    description: '',
    thumbs: false,
    images: [
      'images/design/business-club-1.jpg',
      'images/design/business-club-2.jpg',
      'images/design/business-club-3.jpg',
      'images/design/business-club-4.jpg',
      'images/design/business-club-5.jpg',
      'images/design/business-club-6.jpg'
    ]
  },
  'anime-club': {
    title: 'Anime Club',
    meta: 'Animation · Calendar · Manga · Led and art-directed by the exec team, with artwork by club members. Manga cover illustrated by a club member.',
    description: '',
    thumbs: true,
    images: [
      'images/design/anime-club-animation.jpg',
      'images/design/anime-club-calendar.jpg',
      'images/design/anime-club-manga.jpg'
    ]
  },
  'drama-club': {
    title: 'Drama Club',
    meta: 'Ticket Design · The Little Match Girl · Grade 10',
    description: '',
    thumbs: false,
    images: [
      'images/design/drama-club-1.jpg',
      'images/design/drama-club-2.jpg'
    ]
  },
  'charity-film': {
    title: 'Film Event',
    meta: 'Charity Art Club · Instagram · Grade 9 · 2025',
    description: 'A club event where members shoot on film cameras around a chosen theme, then develop the prints from those rolls. I designed the promotional posts for the event.',
    thumbs: false,
    images: [
      'images/design/charity-film-1.jpg',
      'images/design/charity-film-2.jpg'
    ]
  },
  'charity-chiikawa': {
    title: 'Christmas Chiikawa Event',
    meta: 'Charity Art Club · Instagram · Grade 9 · 2025',
    description: 'A community event where we visited a local library and decorated it for the people there with a Chiikawa theme. I designed the posts announcing and documenting the event.',
    thumbs: false,
    images: [
      'images/design/charity-chiikawa-1.jpg',
      'images/design/charity-chiikawa-2.jpg',
      'images/design/charity-chiikawa-3.jpg',
      'images/design/charity-chiikawa-4.jpg'
    ]
  },
  'charity-redbloom': {
    title: 'Red Bloom Event',
    meta: 'Charity Art Club · Instagram · Grade 10 · 2025',
    description: 'A collaboration with the Zonta Club, which advocates for women\'s rights, where we created art using period pads to open up conversation around menstruation and stigma. I designed the full set of posts for the campaign.',
    thumbs: false,
    images: [
      'images/design/charity-redbloom-1.jpg',
      'images/design/charity-redbloom-2.jpg',
      'images/design/charity-redbloom-3.jpg',
      'images/design/charity-redbloom-4.jpg',
      'images/design/charity-redbloom-5.jpg',
      'images/design/charity-redbloom-6.jpg',
      'images/design/charity-redbloom-7.jpg',
      'images/design/charity-redbloom-8.jpg',
      'images/design/charity-redbloom-9.jpg',
      'images/design/charity-redbloom-10.jpg'
    ]
  },
  'charity-alien': {
    title: 'Alien Ceramic Event',
    meta: 'Charity Art Club · Instagram · Grade 11 · 2025',
    description: 'An event where we made ceramics, sold them, and donated the money to a Red Cross charity supporting Palestine. I designed the posts for the sale and fundraiser.',
    thumbs: false,
    images: [
      'images/design/charity-alien-1.jpg',
      'images/design/charity-alien-2.jpg',
      'images/design/charity-alien-3.jpg',
      'images/design/charity-alien-4.jpg'
    ]
  },
  'flux': {
    title: 'Flux',
    meta: 'Lee, Chloe. <em>Flux</em>. 2026. Resin and Pouring Acrylic on Canvas. 53 × 55 cm.',
    description: 'This work explores how a change in scale can transform the way an image is perceived. From a distance, the surface appears as a chaotic field of saturated color, but closer observation reveals intricate formations resembling microscopic landscapes and cellular clusters. These details were created through the unexpected interaction between oil and resin, producing textures too small to dominate the work from afar but increasingly complex when examined closely. By shifting between an overview and its minute details, the work suggests that what initially appears chaotic may contain entire hidden systems that only become visible through closer observation.',
    images: [
      'images/art/flux-1.jpg',
      'images/art/flux-2.jpg',
      'images/art/flux-3.jpg',
      'images/art/flux-4.jpg'
    ]
  },
  'behind-the-pink': {
    title: 'Behind the Pink',
    meta: 'Lee, Chloe. <em>Behind the Pink</em>. 2025. Acrylic Paint and Mixed Media (Piercings) on Canvas. 53 × 45 cm.',
    description: 'Behind the Pink explores the concealed interior of adolescent girlhood: the gap between how a teenage girl appears and what she actually feels. Drawn from personal experience, it looks at how suppressing emotion, rather than expressing it, makes thoughts loop obsessively inward, accumulating without release.<br><br>A single childlike figure sits isolated at the center of the canvas. Her oversized, expressionless eyes are the focal point, confrontational and unreadable at once; her neat, controlled hair stands in for performed composure. The mouth and eyebrows are removed entirely, keeping any emotion from becoming decipherable.<br><br>The pink palette codes femininity and innocence but is contaminated with green undertones into a dirtied pink: attractive yet unsettling, echoing Damien Hirst\'s seductive surfaces that hide something darker beneath. The obsessive dot background borrows from Yayoi Kusama\'s Infinity Nets, the repetition enacting the pressure closing in on the figure. The figure reinterprets kawaii culture through Yoshitomo Nara\'s subversion of cuteness, and the hand held behind her back references his Knife Behind Back, implying concealed intention. Embedded piercings puncture the performance of softness.<br><br>The work asks: what does an adolescent girl look like when her composure is placed under scrutiny?',
    images: ['images/art/behind-the-pink-1.jpg']
  },
  'noctilucent': {
    title: 'Noctilucent',
    meta: 'Lee, Chloe. <em>Noctilucent</em>. 2026. Acrylic Paint, Silicone Oil, White Glue and Mixed Media on Canvas, UV Activated. 53 × 45 cm × 2 (Diptych).',
    description: 'Noctilucent takes its name from the rarest atmospheric phenomenon: clouds that carry no light of their own, visible only when lit from below the horizon, shining in a darkness they did not create. Like them, this work generates no light of its own; it needs the right conditions to become visible at all.<br><br>The diptych grew from the experience of rarely opening up. The complex, often unnamed emotions of adolescent girlhood leave only faint traces on the surface, but with the right person, or under the right conditions, everything held inside comes out at once. Switching on the UV light enacts this literally: a threshold crossed not gradually, but all at once.<br><br>Where Behind the Pink conceals through a composed exterior and Penumbra through private solitude, Noctilucent abandons the figure entirely, letting color and material process carry the psychological weight. Two fluid acrylic canvases, made with fluorescent paint, mod podge, and silicone oil, sit suppressed under normal light. Under UV, the black canvas reads as cosmic and explosive, the white as cellular, its surface suggesting nerve endings and internal structures pushed outward.<br><br>The cellular forms emerge from the chemical resistance between silicone oil and water-based paint: where they meet they push apart, and that refusal becomes form. The process is half directed, half uncontrollable. It draws on the unpredictability of Damien Hirst\'s Spin Paintings and his scientific imagery, and like Kenny Scharf\'s Cosmic Cavern, what is suppressed under ordinary light becomes overwhelming the moment UV is introduced.',
    images: [
      'images/art/noctilucent-1.jpg',
      'images/art/noctilucent-2.jpg',
      'images/art/noctilucent-3.jpg',
      'images/art/noctilucent-4.jpg',
      'images/art/noctilucent-5.jpg',
      'images/art/noctilucent-6.jpg',
      'images/art/noctilucent-7.jpg',
      'images/art/noctilucent-8.jpg'
    ]
  },
  'penumbra': {
    title: 'Penumbra',
    meta: 'Lee, Chloe. <em>Penumbra</em>. 2026. Oil Pastel, Acrylic Paint, Neon Fluorescent Paint, Modelling Paste, Resin, Linseed Oil and Mixed Media on Paper, UV Reactive. 60 × 45 × 20 cm (H × W × D). Mounted in constructed box frame.',
    description: 'Penumbra takes its title from the region of partial shadow at the edge of total darkness: not fully concealed, not fully visible, caught in between. Where Behind the Pink examined concealment performed for others, Penumbra moves inward. The figure is no longer performing for an audience; she is alone in a midnight bedroom where social pressure dissolves and the mind turns over itself: each possible decision, each unresolved identity, each future self coexisting without resolution.<br><br>A single figure inhabits a pitch black ground of burnished oil pastel dissolved with linseed oil, its density enacting the weight of the night. A diffuse pink halo reads both as a residue of innocence and as an unwanted spotlight: even alone, she remains seen. Her neon body, built from layered oil pastel and fluorescent acrylic dripped downward with pouring medium, gives each color a distinct, simultaneous unresolved self occupying the same form.<br><br>Modelling paste beneath the drips raises the forms off the surface, the texture enacting thoughts that overflow and consume the figure. The box frame seals her inside, referencing Hsu Shu Han\'s framing of the girl under the gaze, while the resin surface and vibrant palette carry the seductive pull of Damien Hirst.<br><br>Under UV light the work activates completely: what seemed contained is revealed in full intensity, the surface finally showing what the figure has been holding.',
    images: [
      'images/art/penumbra-1.jpg',
      'images/art/penumbra-2.jpg',
      'images/art/penumbra-3.jpg',
      'images/art/penumbra-4.jpg'
    ]
  },
  'reality-hurts': {
    title: '現実が痛いから (Because Reality Hurts)',
    meta: 'Lee, Chloe. <em>現実が痛いから (Because Reality Hurts)</em>. 2025. Mixed Media (Pen, Pencil, Highlighter on Drawing Paper). 15 × 16 cm.',
    description: 'Reality cuts too deep, so I escape to a world that doesn\'t exist.<br><br>A manga-style figure rendered in graphite, the face half-consumed by swirling waves of highlighter color: neon pink, electric green, yellow, blue. The greyscale and the vivid exist in the same image without resolving into each other. The figure does not fully disappear into the color, and the color does not explain the figure.<br><br>The Japanese text written into the piece reads: 現実から逃げたくてもこの残酷な世界から逃れることができない. "Even if I want to escape reality, I cannot escape from this cruel world." The title and the text pull in opposite directions. Escape as desire. Impossibility as fact.',
    images: ['images/art/reality-hurts-1.jpg']
  },
  'obsidian': {
    title: 'Obsidian and Prismatic Light',
    meta: 'Lee, Chloe. <em>Obsidian and Prismatic Light</em>. 2025. Charcoal Transfer Monoprint, Watercolor, Colored Pencil. 21 × 29.7 cm.',
    description: 'A cityscape built through charcoal transfer monoprint, its structures dense and grainy, pressed into the paper with the weight of obsidian. Beneath and around them, watercolor washes in pink, teal, purple, and yellow bleed outward, prismatic and uncontained by the architecture above.<br><br>A large spider sits across the right side of the composition, its web threading between buildings. The web does not feel threatening so much as structural: another kind of architecture, lighter and more precise than the city beneath it.<br><br>The piece holds two opposing qualities at once. The charcoal is fixed, heavy, transferring darkness directly. The watercolor is loose, luminous, moving where it wants. Between them, the image finds its tension.',
    images: ['images/art/obsidian-1.jpg']
  },
  'kabukicho-street': {
    title: '歌舞伎町',
    meta: 'Lee, Chloe. <em>歌舞伎町</em>. 2025. Colored Pencil, Marker, Fineliner. 29.7 × 42 cm.',
    description: 'A two-panel observational drawing of Kabukicho, Shinjuku, spread across an A3 sheet. The left panel looks down the street toward the I Love Kabukicho building; the right frames the iconic red gate of 歌舞伎町一番街. In both panels, the architecture is rendered in full color while the crowds below are left in graphite grey, anonymous and interchangeable against the vivid signage above them.<br><br>The contrast was not planned so much as noticed: the city announces itself loudly, the people passing through it less so.',
    images: ['images/art/kabukicho-street-1.jpg']
  },
  'stop-moving': {
    title: 'Stop Moving',
    meta: 'Lee, Chloe. <em>Stop Moving</em>. 2024. Oil Pastel, Colored Pencil, Cut Paper. 94 × 67 cm.',
    description: '<em>Stop Moving. Let the scattered mess reflect your mind. Don\'t tidy up. Let it capture the moment.</em><br><br>A still life of personal objects drawn exactly where they were: Dior, Miss Dior, brushes, a comb, bottles, tubes. The surface of a desk mid-rush. Stream-of-consciousness text is written across the objects, capturing the internal monologue of running late.<br><br>The piece is cut out in the irregular shape of the arrangement itself, refusing the containment of a rectangular frame. The mess is not backdrop. It is the subject. Tidying it would have been a lie.',
    images: ['images/art/stop-moving-1.jpg']
  },
  'media-test-1': {
    title: 'Media Test I (Resin & Alcohol Ink)',
    meta: 'Lee, Chloe. <em>Media Test I (Resin &amp; Alcohol Ink)</em>. Resin, Alcohol Ink. Circular. Media Test / Work in Progress.',
    description: 'A circular resin and alcohol ink test, inspired by the petri dish. The ink blooms outward into dense clusters of tiny cells, backlit so the color glows through the resin like a specimen under a microscope. A material experiment testing how the ink spreads and separates as the resin cures. Ongoing.',
    images: ['images/art/media-test-1.jpg']
  },
  'media-test-2': {
    title: 'Media Test II (Resin & Alcohol Ink)',
    meta: 'Lee, Chloe. <em>Media Test II (Resin &amp; Alcohol Ink)</em>. Resin, Alcohol Ink. Circular. Media Test / Work in Progress.',
    description: 'A circular resin and alcohol ink test, inspired by the petri dish. Here the ink branches into fine dendritic threads radiating from a bright core, feathering outward like frost or nerve endings when held up to the light. A material experiment in how the alcohol ink feathers through curing resin. Ongoing.',
    images: ['images/art/media-test-2.jpg']
  },
  'media-test-3': {
    title: 'Media Test III (Resin & Alcohol Ink)',
    meta: 'Lee, Chloe. <em>Media Test III (Resin &amp; Alcohol Ink)</em>. Resin, Alcohol Ink. Circular. Media Test / Work in Progress.',
    description: 'A circular resin and alcohol ink test, inspired by the petri dish. Rainbow pigment spreads into a fine speckled field across the whole disc, glowing from within when backlit. A material experiment in even, all-over dispersion of alcohol ink through resin. Ongoing.',
    images: ['images/art/media-test-3.jpg']
  },
  'petri-resin': {
    title: 'Petri (Resin & Alcohol Ink)',
    meta: 'Lee, Chloe. <em>Petri (Resin &amp; Alcohol Ink)</em>. 2026. Resin, Alcohol Ink. Circular. Work in Progress.',
    description: 'A circular resin disc flooded with alcohol ink, held to the window so light passes straight through. The colors bloom from a dense core into feathered spikes of magenta, red, blue, and green, more specimen than painting.<br><br>The form is inspired by the petri dish: a contained circular field where something is left to spread, react, and grow on its own terms. I was also drawing on the textural, geological surfaces of Dylan Gebbia-Richards, not copying his method but recreating a similar sense of organic accumulation in a different medium, letting the ink move through the resin so the texture forms itself instead of being drawn.<br><br>Still in progress. I am testing how the ink behaves as it cures and how the disc reads under different light.',
    images: ['images/art/petri-resin-1.jpg']
  },
  'watched': {
    title: 'Watched',
    meta: 'Lee, Chloe. <em>Watched</em>. 2025. Painted Ceramic (Unfired). 35 × 35 cm.',
    description: 'A manga-style figure surrounded by floating eyeballs, painted onto a ceramic plate. Each eyeball sits at the end of vein-like cracks radiating outward, pulling the gaze in multiple directions at once.<br><br>The piece is about observation and the feeling of being seen from every angle simultaneously. The figure does not look back. She is already inside the watching, caught within it rather than confronting it.<br><br>Currently unfired. The work is ongoing.',
    images: ['images/art/watched-1.jpg']
  },
  'old-quarter': {
    title: 'Old Quarter',
    meta: 'Lee, Chloe. <em>Old Quarter</em>. 2025. Acrylic Monoprint. 31 × 17 cm.',
    description: 'An aerial view of old buildings, fragmented by the printmaking process into something between documentation and abstraction. The goal was not to capture a specific place but a feeling: the weight of aged architecture, the sense that buildings accumulate time visibly in their surfaces and shadows.<br><br>The black and white removes color entirely, leaving only structure. Cross-hatching, parallel lines, and gestural marks stand in for different textures and materials, each suggesting a different surface or era. Seen from above, the familiar geometry of rooftops and walls becomes harder to place, more disorienting, closer to ruin than to residence.',
    images: ['images/art/old-quarter-1.jpg']
  },
  'kabukicho': {
    title: 'Shibuya × Kabukicho',
    meta: 'Lee, Chloe. <em>Shibuya × Kabukicho</em>. 2026. Ink Relief Printmaking, Highlighter, Marker, Colored Pencil. 54 × 39 cm.',
    description: 'How can layered color, built through highlighters and markers, communicate a personal, emotional response to an urban environment?<br><br>This piece merges two of Tokyo\'s most distinct districts into one image: Shibuya\'s crossings and commercial density folding into Kabukicho\'s entertainment sprawl. Neither is documented faithfully; the two are collapsed together, the city rebuilt from memory and feeling rather than observation.<br><br>Ink relief printmaking forms the base layer, giving the marks physical weight before color is added. Highlighter yellows and acid greens press against deep purples and blues; manga characters spill into the borders as architecture and cultural image blur. The layered marks build atmosphere the way memory does: not one clear image but an accumulation. Urban environment as emotional territory.',
    images: ['images/art/kabukicho-1.jpg']
  },
  'maladaptation': {
    title: 'Maladaptation',
    meta: 'Lee, Chloe. <em>Maladaptation</em>. 2026. Polymer clay, acrylic paint, UV resin, silicone oil, and glass jar. 24 &times; 15 &times; 18 cm (H &times; W &times; D).',
    description: 'What preservation retains in structure, it loses in function. Inspired by diaphonized specimens, I sculpted a chameleon from polymer clay and used acrylic paint to imitate the staining that reveals internal anatomy. Its once-changing coloration becomes permanently fixed, stripping away its ability to adapt. I positioned its body over the rim of a silicone oil-filled jar, suggesting an attempt to escape preservation.<br><br>This struggle reflects maladaptation, a response to an environment where its defining trait no longer serves it. UV resin continues to drip from its body, visually binding it to the conditions it resists.',
    images: [
      'images/art/maladaptation-1.jpg',
      'images/art/maladaptation-2.jpg',
      'images/art/maladaptation-3.jpg',
      'images/art/maladaptation-4.jpg'
    ]
  },
  'specimen-of-absence': {
    title: 'Specimen of Absence',
    meta: 'Lee, Chloe. <em>Specimen of Absence</em>. 2025. Vitrine; Oil Pastel, Modelling Paste, Acrylic Paint, Found Objects. 60 × 45 × 30 cm (H × W × D).',
    description: 'A prismatic skeleton crouches inside a white shadow box vitrine, surrounded at its base by empty pill blister packs and a strip of photographic prints. The companion piece renders the same figure in charcoal grey, color stripped back to structure.<br><br>The display format is borrowed from scientific and museum presentation: the vitrine, the isolated specimen, the clinical white frame. By placing the skeleton within this context, the work reframes a symbol of death as an object of study: a contemporary memento mori that carries the symbolic and emotional weight institutional display assigns to its specimens.<br><br>Absence asserts itself as loudly as presence. The missing flesh, the hollow pills, the faces preserved on film. What is visible is always shaped by what is no longer there.',
    images: [
      'images/art/specimen-1.jpg',
      'images/art/specimen-2.jpg',
      'images/art/specimen-3.jpg',
      'images/art/specimen-4.jpg',
      'images/art/specimen-5.jpg',
      'images/art/specimen-6.jpg',
      'images/art/specimen-7.jpg'
    ]
  },
  'club-magazine': {
    title: 'KAS Cosplay Club Magazine · Volume 1',
    meta: 'Kaohsiung American School Cosplay Club · Vol. 1 · 2024/2025',
    description: 'The official magazine of the KAS Cosplay Club, the first cosplay club at Kaohsiung American School, founded by Chloe Lee.<br><br>Volume 1 documents the founding year: member introductions, photoshoot process, makeup breakdowns, and contact lens guides. Also covers the club\'s community service collaboration with the Love and Hope Child Care Center (愛與希望兒少關懷中心). A physical copy was placed in the school library.<br><br>Conceived, designed, and produced by Chloe Lee, with personal sections by club members.<br><br><a href="https://canva.link/kascosplayclub2425mag" target="_blank" class="lb-read">↗ Read Volume 1</a>',
    images: [
      'images/design/kas-mag-1.jpg',
      'images/design/kas-mag-2.jpg',
      'images/design/kas-mag-3.jpg',
      'images/design/kas-mag-4.jpg',
      'images/design/kas-mag-5.jpg',
      'images/design/kas-mag-6.jpg',
      'images/design/kas-mag-7.jpg',
      'images/design/kas-mag-8.jpg',
      'images/design/kas-mag-9.jpg',
      'images/design/kas-mag-10.jpg',
      'images/design/kas-mag-11.jpg',
      'images/design/kas-mag-12.jpg'
    ]
  },
  'club-magazine-vol2': {
    title: 'KAS Cosplay Club Magazine · Volume 2',
    meta: 'Kaohsiung American School Cosplay Club · Vol. 2 · 2025/2026',
    description: 'Volume 2 of the KAS Cosplay Club Magazine, a step forward in design and scope.<br><br>Covers member profiles, a bakery-themed photoshoot, makeup guides, and the club\'s Fall Festival participation. Also features the proper introduction of ラムネちゃん (Ramune-chan), the club\'s original mascot, with an illustration by Chloe Lee.<br><br>Distributed to the entire school via the weekly newsletter and placed in the school library.<br><br>Conceived, designed, and produced by Chloe Lee, with personal sections by club members.<br><a href="https://canva.link/kascosplayclub202526mag" target="_blank" class="lb-read">↗ Read Volume 2</a>',
    images: [
      'images/design/kas-mag2-1.jpg',
      'images/design/kas-mag2-2.jpg',
      'images/design/kas-mag2-3.jpg',
      'images/design/kas-mag2-4.jpg',
      'images/design/kas-mag2-5.jpg',
      'images/design/kas-mag2-6.jpg',
      'images/design/kas-mag2-7.jpg',
      'images/design/kas-mag2-8.jpg',
      'images/design/kas-mag2-9.jpg',
      'images/design/kas-mag2-10.jpg',
      'images/design/kas-mag2-11.jpg',
      'images/design/kas-mag2-12.jpg',
      'images/design/kas-mag2-13.jpg',
      'images/design/kas-mag2-14.jpg',
      'images/design/kas-mag2-15.jpg',
      'images/design/kas-mag2-16.jpg',
      'images/design/kas-mag2-17.jpg',
      'images/design/kas-mag2-18.jpg',
      'images/design/kas-mag2-19.jpg',
      'images/design/kas-mag2-20.jpg',
      'images/design/kas-mag2-21.jpg',
      'images/design/kas-mag2-22.jpg',
      'images/design/kas-mag2-23.jpg'
    ]
  },
  'flair': {
    title: 'FLAIR',
    meta: 'Lee, Chloe. <em>FLAIR</em>. 2025. Digital Publication.',
    description: 'A self-initiated personal magazine exploring cosplay as cultural expression and identity. Issue 1 features 10 different cosplays, each accompanied by written analysis examining the character, the source material, and what the choice of cosplay communicates about the person wearing it.<br><br>The project began after attending LAX Anime Con 2022, where the diversity and intentionality of cosplay as a form of self-presentation became impossible to ignore. FLAIR is an attempt to take that seriously: to give cosplay the same analytical attention that fashion criticism gives to runway looks or editorial spreads.<br><br>All written analysis by Chloe Lee.<br><br><a href="https://canva.link/ckuroi24magc" target="_blank" class="lb-read">View FLAIR Issue 1 →</a>',
    images: [
      'images/design/flair-1.jpg',
      'images/design/flair-2.jpg',
      'images/design/flair-3.jpg',
      'images/design/flair-4.jpg',
      'images/design/flair-5.jpg',
      'images/design/flair-6.jpg',
      'images/design/flair-7.jpg',
      'images/design/flair-8.jpg',
      'images/design/flair-9.jpg',
      'images/design/flair-10.jpg'
    ]
  },
  'unbound': {
    title: 'Unbound Silhouettes',
    meta: 'UAL Visual Communications · Fashion Direction · Sony A6400 · Lightroom',
    description: 'Warped edges. Exaggerated curves. She redefines corporate silhouettes, expanding beyond confined borders into a shape all her own.<br><br>Corporate fashion constructs a controlled version of femininity, one that is contained, structured, and visually acceptable within professional space. Garments are designed to discipline the body, reinforcing ideas of order, restraint, and compliance.<br><br>This project disrupts that system through exaggerated silhouettes and distorted proportions. By expanding, shifting, and destabilizing the body\'s form, the work resists containment, transforming corporate dress into a site of autonomy, tension, and self-defined identity.<br><br>Garments made by the team: Chloe Lee, Arisa Slavu, Adriana Malik and Vanessa Wang. Photography and editing: Chloe Lee. Models: Arisa Slavu, Adriana Malik. Props and set: Vanessa Wang.',
    images: [
      'images/photography/unbound-1.jpg',
      'images/photography/unbound-2.jpg',
      'images/photography/unbound-3.jpg',
      'images/photography/unbound-4.jpg',
      'images/photography/unbound-5.jpg',
      'images/photography/unbound-6.jpg'
    ]
  }
};

/* ── LIGHTBOX ── */
let currentWork = null;
let currentImgIndex = 0;

function openLightbox(workId, startIndex) {
  const work = worksData[workId];
  if (!work) return;

  currentWork = work;
  currentImgIndex = (startIndex !== undefined) ? startIndex : 0;

  document.getElementById('lb-title').textContent = work.title;
  document.getElementById('lb-meta').innerHTML = work.meta;
  document.getElementById('lb-desc').innerHTML = work.description;

  renderLbImage();
  renderThumbs();

  // Preload first 3 images immediately on open
  currentWork.images.slice(0, 3).forEach(src => { new Image().src = src; });

  const overlay = document.getElementById('lightbox');
  overlay.classList.add('open');
  overlay.classList.toggle('lightbox-portrait', work.thumbs === false);
  document.body.classList.add('lightbox-active');
  document.body.style.overflow = 'hidden';
}

function renderLbImage() {
  document.getElementById('lb-img').src = currentWork.images[currentImgIndex];
  const counter = document.getElementById('lb-counter');
  const nav = document.getElementById('lb-nav');
  const hasMultiple = currentWork.images.length > 1;

  counter.textContent = hasMultiple
    ? `${currentImgIndex + 1} / ${currentWork.images.length}`
    : '';
  nav.style.display = hasMultiple ? 'flex' : 'none';

  document.querySelectorAll('.lightbox-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === currentImgIndex);
  });

  // Preload next and previous images
  const len = currentWork.images.length;
  [currentImgIndex + 1, currentImgIndex + 2, currentImgIndex - 1].forEach(i => {
    if (i >= 0 && i < len) new Image().src = currentWork.images[i];
  });
}

function renderThumbs() {
  const container = document.getElementById('lb-thumbs');
  container.innerHTML = '';
  if (currentWork.images.length <= 1 || currentWork.thumbs === false) {
    container.style.display = 'none';
    return;
  }
  container.style.display = '';
  currentWork.images.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.className = 'lightbox-thumb' + (i === 0 ? ' active' : '');
    img.onclick = () => { currentImgIndex = i; renderLbImage(); };
    container.appendChild(img);
  });
}

function lbNav(dir) {
  currentImgIndex = (currentImgIndex + dir + currentWork.images.length) % currentWork.images.length;
  renderLbImage();
}

/* ── MAGAZINE BOOK READER ── */
const magData = {
  'flair': {
    title: 'FLAIR · Issue 1',
    pages: ['images/design/flair-1.jpg','images/design/flair-2.jpg','images/design/flair-3.jpg',
            'images/design/flair-4.jpg','images/design/flair-5.jpg','images/design/flair-6.jpg',
            'images/design/flair-7.jpg','images/design/flair-8.jpg','images/design/flair-9.jpg',
            'images/design/flair-10.jpg'],
    link: 'https://canva.link/ckuroi24magc',
    description: 'A personal fashion magazine analyzing 10 cosplay looks through the lens of fashion history, cultural context, and visual storytelling. Conceived and designed by Chloe Lee.'
  },
  'flair2': {
    title: 'FLAIR · Issue 2',
    pages: ['images/design/flair2-cover.jpg'],
    wip: true,
    description: ''
  },
  'club-vol1': {
    title: 'KAS Cosplay Club · Vol. 1',
    pages: ['images/design/kas-mag-1.jpg','images/design/kas-mag-2.jpg','images/design/kas-mag-3.jpg',
            'images/design/kas-mag-4.jpg','images/design/kas-mag-5.jpg','images/design/kas-mag-6.jpg',
            'images/design/kas-mag-7.jpg','images/design/kas-mag-8.jpg','images/design/kas-mag-9.jpg',
            'images/design/kas-mag-10.jpg','images/design/kas-mag-11.jpg','images/design/kas-mag-12.jpg'],
    link: 'https://canva.link/kascosplayclub2425mag',
    description: 'The official magazine of the KAS Cosplay Club. Vol. 1 documents the founding year: member introductions, photoshoots, makeup guides, and community service with the Love and Hope Child Care Center.'
  },
  'club-vol2': {
    title: 'KAS Cosplay Club · Vol. 2',
    pages: ['images/design/kas-mag2-1.jpg','images/design/kas-mag2-2.jpg','images/design/kas-mag2-3.jpg',
            'images/design/kas-mag2-4.jpg','images/design/kas-mag2-5.jpg','images/design/kas-mag2-6.jpg',
            'images/design/kas-mag2-7.jpg','images/design/kas-mag2-8.jpg','images/design/kas-mag2-9.jpg',
            'images/design/kas-mag2-10.jpg','images/design/kas-mag2-11.jpg','images/design/kas-mag2-12.jpg',
            'images/design/kas-mag2-13.jpg','images/design/kas-mag2-14.jpg','images/design/kas-mag2-15.jpg',
            'images/design/kas-mag2-16.jpg','images/design/kas-mag2-17.jpg','images/design/kas-mag2-18.jpg',
            'images/design/kas-mag2-19.jpg','images/design/kas-mag2-20.jpg','images/design/kas-mag2-21.jpg',
            'images/design/kas-mag2-22.jpg','images/design/kas-mag2-23.jpg'],
    link: 'https://canva.link/kascosplayclub202526mag',
    description: 'Vol. 2 introduces Ramune-chan, the club mascot, alongside a bakery photoshoot, Fall Festival coverage, and member highlights. Distributed to the entire school via the weekly newsletter and placed in the school library.'
  }
};

let currentBook  = null;
let currentSpread = 0;

function pageHTML(src, shadowClass) {
  if (!src) return '<div style="width:100%;height:100%;background:#0d0d0d;"></div>';
  return `<img src="${src}" alt="" loading="lazy"><div class="${shadowClass}"></div>`;
}

function openBook(magId) {
  currentBook   = magData[magId];
  currentSpread = 0;
  document.getElementById('book-reader-title').textContent = currentBook.title;
  const linkEl = document.getElementById('book-reader-link');
  if (currentBook.link) { linkEl.href = currentBook.link; linkEl.style.display = ''; }
  else { linkEl.style.display = 'none'; }
  renderSpread();
  document.getElementById('book-reader').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBook() {
  document.getElementById('book-reader').classList.remove('open');
  document.body.style.overflow = '';
}

function renderSpread() {
  const L       = document.getElementById('book-page-left');
  const R       = document.getElementById('book-page-right');
  const counter = document.getElementById('book-page-counter');
  const desc    = document.getElementById('book-desc');
  const total   = currentBook.pages.length;
  const spreads = Math.ceil(total / 2);
  const li = currentSpread * 2;
  const ri = currentSpread * 2 + 1;

  if (currentBook.wip) {
    L.innerHTML = `<div class="book-wip-msg"><strong>FLAIR Issue 2</strong><p>Currently in progress.</p><em>Check back soon.</em></div>`;
    R.innerHTML = `<img src="${currentBook.pages[0]}" alt="FLAIR 2 Cover" style="width:100%;height:100%;object-fit:contain;display:block;background:#0d0d0d;"><div class="book-shadow-r"></div>`;
    counter.textContent = '';
    desc.textContent = '';
    document.getElementById('book-btn-prev').disabled = true;
    document.getElementById('book-btn-next').disabled = true;
    return;
  }

  L.innerHTML = pageHTML(currentBook.pages[li], 'book-shadow-l');
  R.innerHTML = pageHTML(currentBook.pages[ri], 'book-shadow-r');

  const to = Math.min(ri + 1, total);
  counter.textContent = `${li + 1} – ${to}  ·  ${total} pages`;
  desc.textContent = currentBook.description || '';

  document.getElementById('book-btn-prev').disabled = currentSpread === 0;
  document.getElementById('book-btn-next').disabled = currentSpread >= spreads - 1;
}

function bookNav(dir) {
  if (!currentBook || currentBook.wip) return;
  const spreads = Math.ceil(currentBook.pages.length / 2);
  const next = currentSpread + dir;
  if (next < 0 || next >= spreads) return;
  const body = document.getElementById('book-body');
  const cls  = dir > 0 ? 'turning-fwd' : 'turning-back';
  body.classList.add(cls);
  setTimeout(() => { currentSpread = next; renderSpread(); }, 190);
  setTimeout(() => body.classList.remove(cls), 400);
}

document.addEventListener('keydown', e => {
  if (!document.getElementById('book-reader').classList.contains('open')) return;
  if (e.key === 'ArrowRight') bookNav(1);
  if (e.key === 'ArrowLeft')  bookNav(-1);
  if (e.key === 'Escape')     closeBook();
});

/* ── COSPLAY GALLERY ──
   One row of cover thumbnails. Hovering a cover previews that cosplay's full
   photo set below; clicking a cover pins the set open so it persists. Clicking
   the pinned cover again closes it. Photos are built from worksData and reuse
   the existing lightbox (data-work / data-index). */
(function buildCosplayGallery() {
  const mount = document.getElementById('cosplay-gallery');
  if (!mount) return;

  // Display order + a short caption for each cover (full meta comes from worksData)
  const cats = [
    { key: 'hsin',             sub: '伊頓婚紗工作室 ETON WEDDING · Oct 2026' },
    { key: 'blanc',            sub: '高雄動漫城 KACG2606 · Jun 2026' },
    { key: 'nikke-cinderella', sub: 'acosta 「アコスタ！」· Apr 2026' },
    { key: 'rapi-red-hood',    sub: 'CWT-K50 高雄場 · Mar 2026' },
    { key: 'privaty',          sub: '二三室攝影棚 · Jan 2026' },
    { key: 'yelan',            sub: '駁二動漫祭 FFK18 · Dec 2025' },
    { key: 'dorothy',          sub: '駁二動漫祭 FFK18 · Dec 2025' },
    { key: 'marin-kitagawa',   sub: '幻日祭 · Nov 2025' },
    { key: 'blanc-kica',       sub: 'KICA 高雄國際動漫節 · Oct 2025' },
    { key: 'arcana',           sub: '【CWT-K48】高雄場 · Sep 2025' },
    { key: 'pekora',           sub: 'acosta 「アコスタ！」 · May 2025' },
    { key: 'liliel',           sub: 'NCF 成大同人場 · May 2025' },
    { key: 'blanc-shoot',       sub: '二三室攝影棚 · May 2025' },
    { key: 'diesel',           sub: '動漫遊戲展 Wing Stage AniMkt · Mar 2025' },
    { key: 'rem-yukata',       sub: '【CWT-K47】高雄場 · Mar 2025' },
    { key: 'nino',             sub: '(WS49) 永集動漫遊戲展 · Feb 2025' },
    { key: 'rizu-kyun',        sub: '開拓動漫祭 FF44 · Feb 2025' },
    { key: 'nino-shoot',       sub: 'SKM Park Outlets · Jan 2025' },
    { key: 'shizuku',          sub: '駁二動漫祭同人誌創作展 · Dec 2024' },
    { key: 'kinako',           sub: '幻日祭 · Nov 2024' },
    { key: 'megurine-luka',    sub: 'KICA 高雄國際動漫節 · Oct 2024' },
    { key: 'yae-miko',         sub: 'KICA 高雄國際動漫節 · Oct 2024' },
    { key: 'kurumi-tokisaki',  sub: '【CWT-K45】高雄場 · Aug 2024' },
    { key: 'suigintou',        sub: '【CWT-K44】高雄場 · Mar 2024' }
  ];

  const row = document.createElement('div');
  row.className = 'cosplay-tile-grid';
  const reveal = document.createElement('div');
  reveal.className = 'cosplay-reveal';

  const esc = s => String(s).replace(/"/g, '&quot;');

  cats.forEach(cat => {
    const w = worksData[cat.key];
    if (!w || !w.images || !w.images.length) return;
    const n = w.images.length;

    const cover = document.createElement('button');
    cover.type = 'button';
    cover.className = 'cosplay-tile';
    cover.dataset.cat = cat.key;
    cover.dataset.name = w.title;
    cover.dataset.sub = cat.sub;
    cover.dataset.badge = w.bts ? 'Behind the Scenes' : n + ' photos';
    cover.dataset.cover = w.images[0];
    cover.innerHTML =
      '<div class="cosplay-tile-thumb">' +
        '<img src="' + w.images[0] + '" alt="' + esc(w.title) + '" loading="lazy" decoding="async">' +
      '</div>' +
      '<div class="cosplay-tile-name">' + esc(w.title) + '</div>';
    row.appendChild(cover);

    const panel = document.createElement('div');
    panel.className = 'cosplay-panel';
    panel.dataset.cat = cat.key;
    let body;
    if (w.bts) {
      // Behind-the-scenes layout: big photoshoot shots + small BTS pics, all in one row
      const fc = w.features || 1;
      const feats = w.images.slice(0, fc).map((src, i) =>
        '<div class="cosplay-bts-feature" data-work="' + cat.key + '" data-index="' + i + '">' +
          '<img src="' + src + '" alt="' + esc(w.title) + ' ' + (i + 1) + '" loading="lazy" decoding="async">' +
        '</div>').join('');
      const shots = w.images.slice(fc).map((src, i) =>
        '<div class="cosplay-bts-thumb" data-work="' + cat.key + '" data-index="' + (fc + i) + '">' +
          '<img src="' + src + '" alt="' + esc(w.title) + ' behind the scenes ' + (i + 1) + '" loading="lazy" decoding="async">' +
        '</div>').join('');
      body =
        '<div class="cosplay-bts">' +
          '<div class="cosplay-bts-tag">Photoshoot &amp; Behind the Scenes · Wig Making</div>' +
          '<div class="cosplay-bts-onerow">' + feats + shots + '</div>' +
        '</div>';
    } else {
      const items = w.images.map((src, i) =>
        '<div class="cosplay-cat-strip-item" data-work="' + cat.key + '" data-index="' + i + '">' +
          '<img src="' + src + '" alt="' + esc(w.title) + ' ' + (i + 1) + '" loading="lazy" decoding="async">' +
        '</div>').join('');
      body = '<div class="cosplay-panel-grid">' + items + '</div>';
    }
    panel.innerHTML =
      '<div class="cosplay-panel-head">' +
        '<div><div class="cosplay-panel-title">' + esc(w.title) + '</div>' +
        '<div class="cosplay-panel-meta">' + w.meta + '</div></div>' +
        '<div class="cosplay-panel-state"></div>' +
      '</div>' +
      body;
    reveal.appendChild(panel);
  });

  // Featured slot: a fixed place the preview lands in, so the eye does not
  // have to travel to a panel below while sweeping across the tiles.
  const pick = document.createElement('div');
  pick.className = 'cosplay-pick';
  const feature = document.createElement('div');
  feature.className = 'cosplay-feature';
  feature.innerHTML =
    '<div class="cosplay-feature-thumb"><img alt=""><span class="cosplay-feature-badge"></span><span class="cosplay-feature-scroll"></span></div>' +
    '<div class="cosplay-feature-name"></div>' +
    '<div class="cosplay-feature-sub"></div>' +
    '<div class="cosplay-feature-hint"></div>';
  pick.appendChild(feature);
  pick.appendChild(row);
  mount.appendChild(pick);
  mount.appendChild(reveal);

  const fThumb = feature.querySelector('.cosplay-feature-thumb');
  const fImg = feature.querySelector('.cosplay-feature-thumb img');
  const fBadge = feature.querySelector('.cosplay-feature-badge');
  const fName = feature.querySelector('.cosplay-feature-name');
  const fSub = feature.querySelector('.cosplay-feature-sub');
  const fHint = feature.querySelector('.cosplay-feature-hint');
  const fScroll = feature.querySelector('.cosplay-feature-scroll');

  let featKey = null, swapTimer = null;
  function setFeature(tile, instant) {
    if (!tile || tile.dataset.cat === featKey) return;
    featKey = tile.dataset.cat;
    const paint = () => {
      fImg.src = tile.dataset.cover;
      fImg.alt = tile.dataset.name;
      fBadge.textContent = tile.dataset.badge;
      fName.textContent = tile.dataset.name;
      fSub.textContent = tile.dataset.sub;
    };
    clearTimeout(swapTimer);
    if (instant) { paint(); return; }
    // Brief fade so sweeping the grid does not strobe the slot.
    fThumb.classList.add('swapping');
    swapTimer = setTimeout(() => { paint(); fThumb.classList.remove('swapping'); }, 120);
  }

  const covers = Array.from(row.querySelectorAll('.cosplay-tile'));
  const panels = Array.from(reveal.querySelectorAll('.cosplay-panel'));
  // Open the newest set on load, so the panel below is never empty and the
  // page shows photos rather than covers alone.
  let pinned = covers.length ? covers[0].dataset.cat : null, hovered = null;

  function apply() {
    // Only a pinned set opens the panel below; hovering just drives the
    // featured slot, so the page no longer jumps while browsing.
    const key = hovered || pinned || covers[0].dataset.cat;
    reveal.classList.toggle('open', !!pinned);
    panels.forEach(p => p.classList.toggle('open', p.dataset.cat === pinned));
    covers.forEach(c => {
      c.classList.toggle('active', c.dataset.cat === key);
      c.classList.toggle('pinned', c.dataset.cat === pinned);
    });
    const tile = covers.find(c => c.dataset.cat === key);
    setFeature(tile, featKey === null);
    fHint.textContent = (pinned === key) ? 'Pinned · click again to close' : 'Click to open the set';
    const pinnedTile = covers.find(c => c.dataset.cat === pinned);
    fScroll.textContent = pinnedTile ? '↓ Scroll down for all ' + pinnedTile.dataset.badge.replace(' photos', ' photos').replace('Behind the Scenes', 'the behind-the-scenes shots') : '';
    fScroll.classList.toggle('show', !!pinned);
    const active = panels.find(p => p.dataset.cat === pinned);
    if (active) {
      const st = active.querySelector('.cosplay-panel-state');
      if (st) st.textContent = 'Pinned · click the tile to close';
    }
  }

  covers.forEach(c => {
    c.addEventListener('mouseenter', () => { hovered = c.dataset.cat; apply(); });
    c.addEventListener('focus', () => { hovered = c.dataset.cat; apply(); });
    c.addEventListener('click', () => {
      pinned = (pinned === c.dataset.cat) ? null : c.dataset.cat;
      hovered = c.dataset.cat;
      apply();
    });
  });
  // Leaving the whole gallery (covers + open panel) clears the hover preview,
  // falling back to the pinned set (or nothing).
  mount.addEventListener('mouseleave', () => { hovered = null; apply(); });

  apply();
})();

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.classList.remove('lightbox-active');
  document.body.style.overflow = '';
}

document.getElementById('lightbox').addEventListener('click', function(e) {
  // Keep the info panel, thumbnails, nav buttons, and close button interactive.
  if (e.target.closest('.lightbox-info, .lightbox-thumbs, .lightbox-nav, .lightbox-close')) return;
  // Clicking the photo/artwork zooms in; clicking the blank backdrop exits.
  if (e.target.closest('#lb-img')) { openZoom(); return; }
  closeLightbox();
});

document.addEventListener('keydown', e => {
  // When the zoom viewer is open it takes priority over the carousel
  if (document.getElementById('lb-zoom').classList.contains('open')) {
    if (e.key === 'Escape') closeZoom();
    return;
  }
  if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') lbNav(1);
  if (e.key === 'ArrowLeft') lbNav(-1);
});

document.addEventListener('click', e => {
  const item = e.target.closest('[data-work]');
  if (item) {
    const idx = item.dataset.index !== undefined ? parseInt(item.dataset.index) : 0;
    openLightbox(item.dataset.work, idx);
  }
});

/* Horizontal photo slider arrows (Unbound Silhouettes, Soho) */
function slidePhotos(btn, dir) {
  const strip = btn.parentElement.querySelector('.photo-strip');
  if (!strip) return;
  const item = strip.querySelector('.photo-work, .cosplay-cover') || strip.firstElementChild;
  const step = item ? item.getBoundingClientRect().width + 12 : strip.clientWidth * 0.8;
  strip.scrollBy({ left: dir * step, behavior: 'smooth' });
}

/* Continuously moving auto-scroll sliders. Items are duplicated once so the
   row loops seamlessly; motion pauses while the viewer hovers or focuses it. */
function initPhotoSliders() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.photo-slider[data-autoscroll]').forEach(slider => {
    const strip = slider.querySelector('.photo-strip');
    if (!strip || strip.dataset.looped) return;
    strip.dataset.looped = '1';
    if (reduce) return;                       // respect reduced-motion: manual only
    const mode = slider.getAttribute('data-autoscroll') || 'loop';
    let paused = false;
    const pause = () => { paused = true; };
    const play  = () => { paused = false; };
    slider.addEventListener('pointerenter', pause);
    slider.addEventListener('pointerleave', play);
    slider.addEventListener('pointerdown', pause);
    slider.addEventListener('focusin', pause);
    slider.addEventListener('focusout', play);
    const speed = 0.4;                         // px per frame (~24px/s)
    if (mode === 'pingpong') {
      // No cloning (items keep their own click/hover behaviour); drift to the
      // end, then reverse.
      let d = 1;
      const tick = () => {
        if (!paused && strip.scrollWidth > strip.clientWidth) {
          strip.scrollLeft += speed * d;
          const max = strip.scrollWidth - strip.clientWidth;
          if (strip.scrollLeft >= max - 0.5) d = -1;
          else if (strip.scrollLeft <= 0.5) d = 1;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    } else {
      // Seamless loop: duplicate items once and wrap at the halfway point.
      [...strip.children].forEach(node => strip.appendChild(node.cloneNode(true)));
      const tick = () => {
        if (!paused && strip.scrollWidth > strip.clientWidth) {
          strip.scrollLeft += speed;
          const half = strip.scrollWidth / 2;
          if (strip.scrollLeft >= half) strip.scrollLeft -= half;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  });
}
initPhotoSliders();

/* ── ZOOM / INSPECT VIEWER ──
   Click the big lightbox image to open. Scroll or click to zoom toward the
   cursor, drag to pan. Click the dark area outside the image, the ✕, or Esc
   to return to the carousel (which stays open underneath). */
(function () {
  const overlay = document.getElementById('lb-zoom');
  const stage   = document.getElementById('lb-zoom-stage');
  const img     = document.getElementById('lb-zoom-img');

  let scale = 1, minScale = 1, maxScale = 6;
  let tx = 0, ty = 0;                 // image top-left in stage coords
  let baseW = 0, baseH = 0;          // "fit" size of the image at scale 1
  let dragging = false, moved = false, downOnImg = false;
  let startX = 0, startY = 0, startTx = 0, startTy = 0;

  function apply() {
    img.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
  }

  // keep the image from drifting completely off-screen
  function clamp() {
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const w = baseW * scale, h = baseH * scale;
    if (w <= sw) tx = (sw - w) / 2; else tx = Math.min(0, Math.max(sw - w, tx));
    if (h <= sh) ty = (sh - h) / 2; else ty = Math.min(0, Math.max(sh - h, ty));
  }

  function fit() {
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const nw = img.naturalWidth || sw, nh = img.naturalHeight || sh;
    const r = Math.min(sw / nw, sh / nh);
    baseW = nw * r;
    baseH = nh * r;
    img.style.width  = baseW + 'px';
    img.style.height = baseH + 'px';
    scale = 1;
    minScale = 1;
    // allow zooming up to native resolution (at least 3x), capped for sanity
    maxScale = Math.min(8, Math.max(3, nw / baseW));
    clamp();
    apply();
  }

  // zoom by `factor` keeping the point under (cx, cy) fixed on screen
  function zoomAt(cx, cy, factor) {
    const newScale = Math.min(maxScale, Math.max(minScale, scale * factor));
    if (newScale === scale) return;
    const ix = (cx - tx) / scale;    // image-local point under cursor
    const iy = (cy - ty) / scale;
    scale = newScale;
    tx = cx - ix * scale;
    ty = cy - iy * scale;
    clamp();
    apply();
    img.style.cursor = scale > minScale ? 'grab' : 'zoom-in';
  }

  window.openZoom = function () {
    if (!currentWork) return;
    img.src = currentWork.images[currentImgIndex];
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    if (img.complete && img.naturalWidth) fit();
    else img.onload = fit;
  };

  window.closeZoom = function () {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  };

  // wheel = smooth zoom toward the cursor
  stage.addEventListener('wheel', e => {
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.18 : 1 / 1.18);
  }, { passive: false });

  // pointer down: begin a potential drag / click
  stage.addEventListener('pointerdown', e => {
    dragging = true; moved = false;
    downOnImg = (e.target === img);   // capture retargets later events, so record now
    startX = e.clientX; startY = e.clientY;
    startTx = tx; startTy = ty;
    stage.setPointerCapture(e.pointerId);
    if (downOnImg && scale > minScale) img.style.cursor = 'grabbing';
  });

  stage.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
    if (scale > minScale) {          // only pan when zoomed in
      tx = startTx + dx;
      ty = startTy + dy;
      clamp();
      apply();
    }
  });

  stage.addEventListener('pointerup', e => {
    dragging = false;
    img.style.cursor = scale > minScale ? 'grab' : 'zoom-in';
    if (moved) return;               // it was a drag, not a click

    if (downOnImg) {
      // click on image: step zoom in toward the point; reset once past max
      if (scale >= maxScale - 0.001) { fit(); }
      else { zoomAt(e.clientX, e.clientY, 1.8); }
    } else {
      // click on the dark area outside the image: exit
      closeZoom();
    }
  });

  // re-fit if the window resizes while open
  window.addEventListener('resize', () => {
    if (overlay.classList.contains('open')) fit();
  });
})();

/* ── CLUB PARTICLE FIELD ──
   The same glowy rainbow particle network used behind the other sections,
   scoped to the Cosplay Club panel on the Home page. Runs only while the
   panel is actually on screen (IntersectionObserver), so it costs nothing
   when you're on the hero or another tab. */
function createParticleField(canvas) {
  const ctx = canvas.getContext('2d');
  const COUNT = 46, MOUSE_RADIUS = 130, LINK_RADIUS = 110;
  const mouse = { x: -9999, y: -9999 };
  let w = 0, h = 0, raf = null, running = false, ps = [], rect = { left: 0, top: 0 };

  function fit() {
    const r = canvas.getBoundingClientRect();
    rect = r;
    w = canvas.width = Math.max(1, Math.round(r.width));
    h = canvas.height = Math.max(1, Math.round(r.height));
  }
  function seed() {
    ps = [];
    for (let i = 0; i < COUNT; i++) ps.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.9, a: Math.random() * 0.45 + 0.3,
      hue: Math.random() * 360, hd: (Math.random() - 0.5) * 0.4
    });
  }
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < ps.length; i++) {
      for (let j = i + 1; j < ps.length; j++) {
        const dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y, d = Math.hypot(dx, dy);
        if (d < LINK_RADIUS) {
          const al = (1 - d / LINK_RADIUS) * 0.13, hue = (ps[i].hue + ps[j].hue) / 2;
          ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(ps[j].x, ps[j].y);
          ctx.strokeStyle = `hsla(${hue}, 80%, 65%, ${al})`; ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
    }
    for (const p of ps) {
      p.x += p.vx; p.y += p.vy; p.hue = (p.hue + p.hd + 360) % 360;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < MOUSE_RADIUS && d > 0) { const f = ((MOUSE_RADIUS - d) / MOUSE_RADIUS) * 1.8; p.x += dx / d * f; p.y += dy / d * f; }
      ctx.save(); ctx.shadowBlur = 10; ctx.shadowColor = `hsla(${p.hue}, 100%, 70%, 0.9)`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 100%, 72%, ${p.a})`; ctx.fill(); ctx.restore();
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (running) return; fit(); if (!ps.length) seed(); running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; if (raf) { cancelAnimationFrame(raf); raf = null; } }

  const reFit = () => { if (running) fit(); };
  window.addEventListener('resize', reFit);
  window.addEventListener('scroll', () => { rect = canvas.getBoundingClientRect(); }, { passive: true });
  window.addEventListener('mousemove', e => { mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
  return { start, stop };
}

(function () {
  const clubCanvas = document.querySelector('.club-particles');
  if (!clubCanvas) return;
  const field = createParticleField(clubCanvas);
  // Runs while Home is active (started/stopped by applyBackground in index.html).
  // A short retry after start re-fits once the panel's images have laid out.
  window.ClubField = {
    start() { field.start(); setTimeout(() => { field.stop(); field.start(); }, 400); },
    stop() { field.stop(); }
  };
  // Start now if Home is the active section on load.
  const home = document.getElementById('home');
  if (home && home.classList.contains('active')) window.ClubField.start();
})();

/* ── ART GALLERY MASONRY ──
   True Pinterest-style packing: each .gallery-item spans the number of grid
   rows its image actually needs, so tiles of different heights interlock and
   fill gaps instead of sitting in aligned rows. .gi-big items span 2 columns. */
function layoutGalleryMasonry() {
  document.querySelectorAll('.gallery-grid').forEach(function (grid) {
    if (grid.classList.contains('gallery-grid--justified')) return; // laid out in rows instead
    var cs = getComputedStyle(grid);
    var rowH = parseFloat(cs.gridAutoRows) || 8;
    var gap = parseFloat(cs.rowGap || cs.gap) || 10;
    grid.querySelectorAll('.gallery-item').forEach(function (item) {
      var img = item.querySelector('img');
      var h = (img && img.complete && img.naturalHeight)
        ? img.getBoundingClientRect().height
        : item.getBoundingClientRect().height;
      if (!h) return; // hidden or not yet loaded; recomputed later
      var span = Math.max(1, Math.ceil((h + gap) / (rowH + gap)));
      item.style.gridRowEnd = 'span ' + span;
    });
  });
}
window.layoutGalleryMasonry = layoutGalleryMasonry;

(function () {
  var t;
  function schedule() { clearTimeout(t); t = setTimeout(layoutGalleryMasonry, 60); }
  window.addEventListener('resize', schedule);
  window.addEventListener('load', layoutGalleryMasonry);
  document.querySelectorAll('.gallery-grid img').forEach(function (img) {
    if (img.complete) return;
    img.addEventListener('load', schedule);
    img.addEventListener('error', schedule);
  });
  layoutGalleryMasonry();
})();

/* ── JAPANESE STUDY LOG ──
   Pulls recent posts from the blog's public API and renders them in the site's
   own styling, rather than embedding the blog in an iframe (which would carry
   WordPress's free-plan ad bar and a nested scrollbar). Posts are images of
   handwritten notes with no body text, so each card is the note plus its date,
   linking through to the post. If the request fails the section hides itself,
   leaving the read-the-log link to stand on its own. */
(function buildStudyLog() {
  const grid = document.getElementById('study-grid');
  const state = document.getElementById('study-state');
  if (!grid || !state) return;

  const COUNT = 12;
  const API = 'https://public-api.wordpress.com/rest/v1.1/sites/myjapanese5.wordpress.com/posts/'
    + '?number=' + COUNT + '&fields=title,date,URL,content';

  const fmt = iso => {
    const d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  fetch(API)
    .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
    .then(data => {
      const posts = (data && data.posts) || [];
      const cards = posts.map(p => {
        const m = /<img[^>]+src="([^"]+)"/.exec(p.content || '');
        if (!m) return '';
        // Ask the CDN for a sensibly sized copy instead of the full upload.
        const src = m[1].split('?')[0] + '?w=600';
        const date = fmt(p.date);
        return '<a class="study-card" href="' + p.URL + '" target="_blank" rel="noopener">' +
          '<div class="study-thumb"><img src="' + src + '" alt="Study notes, ' + date + '" loading="lazy" decoding="async"></div>' +
          '<div class="study-date">' + date + '</div>' +
        '</a>';
      }).filter(Boolean);

      if (!cards.length) { state.remove(); return; }
      grid.innerHTML = cards.join('');
      const total = data.found || posts.length;
      state.textContent = 'Showing the ' + cards.length + ' most recent of ' + total + ' entries.';
      state.style.cssText = 'font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:#777;margin-bottom:1rem;';
    })
    .catch(() => { state.remove(); });
})();

/* ── JUSTIFIED ART GALLERY ──
   Column masonry fills top-to-bottom in document order, so the columns finish
   at different heights and the grid ends on a ragged edge. These grids are laid
   out in rows instead: every row is scaled to fill the width exactly, which
   flattens the bottom and closes the gaps between tiles. Each tile keeps its
   picture's own proportions, so nothing is cropped to make a row fit. */
(function justifiedGallery() {
  var TARGET_H = 420;   // preferred row height before a row is fitted to width
  var MAX_H    = 520;   // stops a sparse final row from ballooning

  function ratioOf(item) {
    var img = item.querySelector('img');
    var r = (img && img.naturalWidth && img.naturalHeight)
      ? img.naturalWidth / img.naturalHeight
      : 1;
    // The true aspect ratio, so the tile matches the picture and object-fit
    // has nothing to trim. Weighting a piece wider here would crop it.
    return Math.max(0.2, Math.min(r, 6));
  }

  function unwrapRows(grid) {
    Array.prototype.slice.call(grid.querySelectorAll('.gallery-row')).forEach(function (re) {
      while (re.firstChild) grid.insertBefore(re.firstChild, re);
      re.remove();
    });
  }

  function layoutGrid(grid) {
    // Measure before touching the DOM. A pass that runs while the section is
    // hidden measures zero, and unwrapping first would tear down a good layout
    // and leave nothing in its place.
    var width = Math.floor(grid.getBoundingClientRect().width);
    if (width <= 0) return;

    var items = Array.prototype.slice.call(grid.querySelectorAll('.gallery-item'));
    if (!items.length) return;
    var gap = parseFloat(getComputedStyle(grid).columnGap) || 12;

    // Narrow screens fall back to a single column; rows of one look wrong.
    if (width < 560) {
      unwrapRows(grid);
      items.forEach(function (it) { it.style.width = ''; it.style.height = ''; });
      return;
    }

    // Items live inside per-row wrappers. Relying on flex-wrap with explicit
    // pixel widths is unreliable at the edges; an explicit row element cannot
    // be split, so every row ends exactly where it is told to.
    unwrapRows(grid);
    items = Array.prototype.slice.call(grid.querySelectorAll('.gallery-item'));

    var ratios = items.map(ratioOf);
    var totalR = ratios.reduce(function (a, b) { return a + b; }, 0);
    var rowCount = Math.max(1, Math.round(totalR * TARGET_H / width));
    var perRow = totalR / rowCount;

    var rows = [], cur = [], curSum = 0;
    ratios.forEach(function (r, i) {
      cur.push({ el: items[i], r: r });
      curSum += r;
      var roomLeft = rowCount - rows.length - 1;
      if (curSum >= perRow && roomLeft > 0 && items.length - i - 1 >= roomLeft) {
        rows.push({ items: cur, sum: curSum });
        cur = []; curSum = 0;
      }
    });
    if (cur.length) rows.push({ items: cur, sum: curSum });

    // One piece stretched across the full width reads as a banner rather than
    // part of the grid, so pull a neighbour down to keep it company.
    if (rows.length > 1) {
      var tail = rows[rows.length - 1];
      var above = rows[rows.length - 2];
      if (tail.items.length === 1 && above.items.length > 2) {
        var moved = above.items.pop();
        above.sum -= moved.r;
        tail.items.unshift(moved);
        tail.sum += moved.r;
      }
    }

    rows.forEach(function (r, ri) {
      var avail = width - gap * (r.items.length - 1);
      var h = avail / r.sum;
      // Only a sparse final row is capped. It then sits at its natural width
      // rather than having its last tile stretched, which would crop that one.
      var fill = true;
      if (ri === rows.length - 1 && h > MAX_H) { h = MAX_H; fill = false; }
      var rowEl = document.createElement('div');
      rowEl.className = 'gallery-row';
      rowEl.style.gap = gap + 'px';
      var used = 0;
      r.items.forEach(function (o, i) {
        var isLast = (i === r.items.length - 1);
        // Floor all but the last tile, then give the last the exact remainder,
        // so each row fills its width without ever exceeding it.
        var w = (isLast && fill) ? Math.max(1, avail - used) : Math.round(o.r * h);
        used += w;
        o.el.style.width = w + 'px';
        o.el.style.height = Math.round(h) + 'px';
        o.el.style.gridRowEnd = '';
        rowEl.appendChild(o.el);
      });
      grid.appendChild(rowEl);
    });
  }

  function layoutAll() {
    document.querySelectorAll('.gallery-grid--justified').forEach(layoutGrid);
  }

  window.layoutJustifiedGallery = layoutAll;

  var t;
  function schedule() { clearTimeout(t); t = setTimeout(layoutAll, 80); }
  window.addEventListener('resize', schedule);
  window.addEventListener('load', layoutAll);
  document.querySelectorAll('.gallery-grid--justified img').forEach(function (img) {
    if (img.complete) return;
    img.addEventListener('load', schedule);
    img.addEventListener('error', schedule);
  });
  layoutAll();
})();

/* ── CLUB FEATURE PHOTO ROTATOR ──
   Crossfades the big club photo between a few shots. The base image keeps
   defining the frame and a second layer fades in over it, so the box never
   moves and the rest of the page does not shift. Clicking still opens the
   lightbox, now at whichever photo is showing. */
(function rotateClubFeaturePhoto() {
  var btn = document.querySelector('.club-feature-photo');
  if (!btn || typeof worksData === 'undefined') return;
  var work = worksData[btn.dataset.work];
  if (!work || !work.images || work.images.length < 2) return;

  var HOLD = 5000;      // time each photo is held
  var FADE = 900;       // must match the css transition

  // Chosen shots, by their position in the set. Keeping the real index means a
  // click still opens the lightbox on whichever photo is showing.
  var PICKED = [0, 5, 7, 10, 15, 17, 18, 22, 27];
  var shots = PICKED.filter(function (n) { return work.images[n]; })
                    .map(function (n) { return { src: work.images[n], idx: n }; });
  if (shots.length < 2) return;
  var base = btn.querySelector('img');
  if (!base) return;

  var fade = document.createElement('img');
  fade.className = 'club-feature-fade';
  fade.alt = '';
  fade.setAttribute('aria-hidden', 'true');
  fade.decoding = 'async';
  base.insertAdjacentElement('afterend', fade);

  // Warm the cache so a fade never reveals a half-loaded photo.
  shots.forEach(function (s) { var p = new Image(); p.src = s.src; });

  var i = 0, timer = null, running = false;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function step() {
    var next = (i + 1) % shots.length;
    fade.src = shots[next].src;
    var swap = function () {
      base.src = shots[next].src;
      btn.dataset.index = String(shots[next].idx);
      fade.classList.remove('show');
      i = next;
      timer = setTimeout(step, HOLD);
    };
    if (still) { swap(); return; }
    fade.classList.add('show');
    setTimeout(swap, FADE);
  }

  function start() { if (!running) { running = true; timer = setTimeout(step, HOLD); } }
  function stop() { running = false; clearTimeout(timer); }

  // Only run while the photo is on screen and the tab is in front.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.isIntersecting && !document.hidden ? start() : stop(); });
    }, { threshold: 0.2 }).observe(btn);
  } else {
    start();
  }
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
})();
