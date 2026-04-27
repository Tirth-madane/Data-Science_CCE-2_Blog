// ── MOBILE NAV TOGGLE ────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// ── SCROLL PROGRESS ──────────────────────────────────────
const prog = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  prog.style.width = pct + '%';
});

// ── SCROLL REVEAL ────────────────────────────────────────
const sections = document.querySelectorAll('.section');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
sections.forEach(s => obs.observe(s));

// ── R² BAR ANIMATION ─────────────────────────────────────
const r2Section = document.getElementById('r2Section');
const r2Obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.r2-fill').forEach(f => {
        f.style.width = f.style.width;
      });
    }
  });
}, { threshold: 0.3 });
if (r2Section) r2Obs.observe(r2Section);

// ── TOC DOTS ─────────────────────────────────────────────
const tocDots = document.querySelectorAll('.toc-dot');
const allSections = [document.getElementById('hero-section'), ...document.querySelectorAll('.section'), document.querySelector('.conclusion-section')];
const tocObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const idx = allSections.indexOf(e.target);
      tocDots.forEach((d,i) => d.classList.toggle('active', i === idx));
    }
  });
}, { threshold: 0.4 });
allSections.forEach(s => { if(s) tocObs.observe(s); });

tocDots.forEach((dot, i) => {
  dot.addEventListener('click', () => { if(allSections[i]) allSections[i].scrollIntoView({behavior:'smooth'}); });
});

// ── CHART.JS DEFAULTS ────────────────────────────────────
Chart.defaults.color = '#7a7a90';
Chart.defaults.font.family = "'IBM Plex Mono', monospace";
Chart.defaults.font.size = 11;

// ── HERO SCATTER CHART ───────────────────────────────────
function generateScatter(n=30, slope=2.5, intercept=5, noise=4) {
  const pts = [];
  for (let i=0; i<n; i++) {
    const x = Math.random()*10;
    const y = slope*x + intercept + (Math.random()-0.5)*noise*2;
    pts.push({x:parseFloat(x.toFixed(2)), y:parseFloat(y.toFixed(2))});
  }
  pts.sort((a,b)=>a.x-b.x);
  return pts;
}

const heroCtx = document.getElementById('heroChart');
if (heroCtx) {
  const pts = generateScatter();
  const lineData = [{x:0, y:5}, {x:10, y:30}];
  new Chart(heroCtx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: 'Data Points',
          data: pts,
          backgroundColor: 'rgba(71,200,255,0.5)',
          borderColor: 'rgba(71,200,255,0.8)',
          pointRadius: 5,
          pointHoverRadius: 7,
        },
        {
          label: 'Regression Line',
          data: lineData,
          type: 'line',
          borderColor: '#e8ff47',
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
          tension: 0,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: ctx => `(${ctx.parsed.x}, ${ctx.parsed.y.toFixed(1)})` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7a7a90' }, title: { display: true, text: 'X (Independent)', color: '#7a7a90' } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#7a7a90' }, title: { display: true, text: 'Y (Dependent)', color: '#7a7a90' } }
      }
    }
  });
}

// ── REGRESSION EQUATION CHART ────────────────────────────
const regCtx = document.getElementById('regressionChart');
if (regCtx) {
  const scatterPts = generateScatter(25, 3, 10, 5);
  new Chart(regCtx, {
    type: 'scatter',
    data: {
      datasets: [
        { label:'Observations', data: scatterPts, backgroundColor:'rgba(71,200,255,0.4)', borderColor:'rgba(71,200,255,0.7)', pointRadius:6 },
        { label:'Regression Line ŷ = β₀ + β₁x', data:[{x:0,y:10},{x:10,y:40}], type:'line', borderColor:'#e8ff47', borderWidth:2.5, pointRadius:0, fill:false },
        { label:'Residuals (ε)', data:[], borderColor:'#ff6b47', borderWidth:1, borderDash:[4,4], pointRadius:0 }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins: {
        legend: { labels:{ color:'#7a7a90', boxWidth:12 } },
        title: { display:true, text:'Scatter Plot with Fitted Regression Line', color:'#e8e8f0', font:{size:13,family:"'Playfair Display', serif"}, padding:{bottom:20} }
      },
      scales: {
        x: { grid:{color:'rgba(255,255,255,0.05)'}, ticks:{color:'#7a7a90'}, title:{display:true,text:'X (Independent Variable)',color:'#7a7a90'} },
        y: { grid:{color:'rgba(255,255,255,0.05)'}, ticks:{color:'#7a7a90'}, title:{display:true,text:'Y (Dependent Variable)',color:'#7a7a90'} }
      }
    }
  });
}

// ── EXAMPLE CHART ────────────────────────────────────────
const exCtx = document.getElementById('exampleChart');
if (exCtx) {
  const xData = [1,2,3,4,5,6,7,8];
  const yActual = [52,58,65,70,75,80,88,94];
  const yPred = xData.map(x => 45.3 + 6.1*x);

  new Chart(exCtx, {
    type: 'scatter',
    data: {
      datasets: [
        { label:'Actual Scores', data: xData.map((x,i)=>({x,y:yActual[i]})), backgroundColor:'#47c8ff', pointRadius:7 },
        { label:'Predicted Line ŷ=45.3+6.1x', data: xData.map((x,i)=>({x,y:yPred[i]})), type:'line', borderColor:'#e8ff47', borderWidth:2, pointRadius:0, fill:false }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins: { legend:{ labels:{color:'#7a7a90', boxWidth:10, font:{size:10}} } },
      scales: {
        x: { grid:{color:'rgba(255,255,255,0.05)'}, ticks:{color:'#7a7a90'}, title:{display:true,text:'Study Hours',color:'#7a7a90'} },
        y: { grid:{color:'rgba(255,255,255,0.05)'}, ticks:{color:'#7a7a90'}, title:{display:true,text:'Exam Score',color:'#7a7a90'}, min:40, max:100 }
      }
    }
  });
}

// ── ANIMATE R² BARS ON VIEW ──────────────────────────────
const r2Bars = document.querySelectorAll('.r2-fill');
let r2Animated = false;
const r2TrigObs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !r2Animated) {
    r2Animated = true;
    const targets = ['30%','50%','85%','100%'];
    r2Bars.forEach((bar, i) => {
      bar.style.width = '0%';
      setTimeout(() => { bar.style.width = targets[i]; }, 300 + i*200);
    });
  }
}, { threshold: 0.3 });
if (r2Section) r2TrigObs.observe(r2Section);
