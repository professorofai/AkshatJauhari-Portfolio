(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var MAIL = 'mailto:jauhariakshat21@gmail.com';
  var S = {
    ai: [
      { n: 'Chatbot & FAQ Assistant', p: '15,000', t: '1–2 weeks', d: 'Support or FAQ bot trained on your own content.', f: ['Intent handling and fallbacks', 'FastAPI backend, SQLite or PostgreSQL', 'Website widget or API', 'Deployment and handover docs'] },
      { n: 'LLM App & RAG Pipeline', p: '35,000', t: '2–4 weeks', d: 'Apps that answer from your documents.', f: ['Document ingestion and retrieval', 'Prompt design and guardrails', 'Evaluation set with accuracy checks', 'Vertex AI or OpenAI-compatible APIs'] },
      { n: 'Automation & Evaluation', p: '25,000', t: '1–3 weeks', d: 'Workflow automation and LLM output review.', f: ['n8n and REST automation', 'Post-training data review rubrics', 'Evaluation reports and error analysis', 'Documentation'] }
    ],
    web: [
      { n: 'Landing & Portfolio Site', p: '8,000', t: '3–5 days', d: 'A fast one-page presence.', f: ['Responsive HTML/CSS or React', 'SEO basics and contact form', 'Deployment on Vercel', 'One round of revisions'] },
      { n: 'Business Website', p: '20,000', t: '1–2 weeks', d: 'Multi-page site, professionally finished.', f: ['5–8 responsive pages', 'Smooth, modern interface', 'Analytics and performance pass', 'Two rounds of revisions'] },
      { n: 'Full-Stack Web App', p: '45,000', t: '4–8 weeks', d: 'Custom product with accounts and data.', f: ['React frontend, FastAPI or Flask API', 'PostgreSQL and authentication', 'Admin dashboard', 'Deployment, docs, 14-day support'] }
    ],
    free: [
      { n: 'Hourly', p: '800', u: '/ hour', t: '5-hour minimum', d: 'Flexible help when you need it.', f: ['Prototyping and debugging', 'Code and architecture reviews', 'Pair-programming sessions', 'Billed weekly'] },
      { n: 'Monthly retainer', p: '30,000', u: '/ month', t: 'About 40 hours', d: 'A dedicated engineer on your team.', f: ['Fixed weekly hours', 'Replies within a day', 'Weekly demo and notes', 'Two weeks’ notice to cancel'] },
      { n: 'Maintenance & support', p: '5,000', u: '/ month', t: 'Ongoing', d: 'Keep what I built healthy.', f: ['Bug fixes and updates', 'Uptime and error checks', 'Minor content changes', 'Same-week turnaround'] }
    ]
  };
  var PR = [
    ['Discover', 'A free 30-minute call on goals and constraints.'],
    ['Scope', 'A fixed quote, timeline and deliverables in writing.'],
    ['Build', 'Weekly demos so you can steer early.'],
    ['Ship', 'Deployment, docs and 14 days of support.']
  ];
  var P = [
    { n: 'EchoVoice AI', c: 'ai', d: 'AI dictation and text-to-speech tool: speak or type, get clean text and natural voice output.', t: 'Python · FastAPI · React · ElevenLabs API · LLM', l: 'https://github.com/professorofai/EchoVoice-AI.git', lt: 'Repository' },
    { n: 'Physio Connect', c: 'web', d: 'Healthcare SaaS platform for physiotherapy practices, live and deployed.', t: 'Python · Flask · PostgreSQL · SQLAlchemy · JS', l: 'https://physioconnect-version2.vercel.app', lt: 'Live demo' },
    { n: 'LLM Post-Training & Eval', c: 'ai', d: 'Pipelines for reviewing and evaluating LLM responses and post-training data.', t: 'Python · n8n · Vertex AI · NLP · REST APIs', l: 'https://github.com/professorofai', lt: 'GitHub' },
    { n: 'Mind Connect', c: 'ai', d: 'Final-year stress-support chatbot project at Noida International University.', t: 'Python · NLP · Chatbot', l: 'https://github.com/professorofai', lt: 'GitHub' },
    { n: 'Real-Time Stock Dashboard', c: 'ai', d: 'Live graphs and financial indicators for tracking the market.', t: 'Python · Pandas · Plotly · Streamlit', l: 'https://github.com/professorofai', lt: 'GitHub' },
    { n: 'Emergency Resource Network', c: 'web', d: 'WebCraft24 hackathon project matching blood, oxygen and ICU beds across facilities in real time.', t: 'Hackathon · Healthcare · Web app', l: 'https://github.com/professorofai', lt: 'GitHub' }
  ];
  var K = [
    ['AI / ML', 'LLMs, prompt engineering, NLP, post-training evaluation, Vertex AI, Pandas'],
    ['Backend', 'Python, FastAPI, Flask, Java, PostgreSQL, SQLAlchemy, REST APIs'],
    ['Frontend', 'React, JavaScript, HTML, CSS, Plotly, Streamlit'],
    ['Tools', 'n8n, ElevenLabs API, Git, Vercel']
  ];

  var seg = $('#seg'), ind = $('i', seg), tiers = $('#tiers');
  function render(k) {
    tiers.innerHTML = S[k].map(function (x) {
      return '<article class="tier"><h3>' + x.n + '</h3><p class="sm mut" style="margin-top:4px">' + x.d + '</p><div class="price"><small>from </small>₹' + x.p + (x.u ? ' <small>' + x.u + '</small>' : '') + '</div><span class="k">' + x.t + '</span><ul>' + x.f.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul><a href="' + MAIL + '?subject=' + encodeURIComponent('Enquiry: ' + x.n) + '">Start this package →</a></article>';
    }).join('');
  }
  function move(b) {
    ind.style.width = b.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + b.offsetLeft + 'px)';
  }
  function cur() { return $('button[aria-selected="true"]', seg); }
  $$('button', seg).forEach(function (b) {
    b.addEventListener('click', function () {
      $$('button', seg).forEach(function (o) { o.setAttribute('aria-selected', o === b); });
      move(b);
      render(b.dataset.t);
    });
  });
  render('ai');
  requestAnimationFrame(function () { move(cur()); });
  window.addEventListener('resize', function () { move(cur()); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { move(cur()); });

  $('#proc').innerHTML = PR.map(function (p, i) {
    return '<div><span>0' + (i + 1) + '</span><h3>' + p[0] + '</h3><p>' + p[1] + '</p></div>';
  }).join('');

  $('#pj').innerHTML = P.map(function (p) {
    return '<a href="' + p.l + '" target="_blank" rel="noopener noreferrer" data-c="' + p.c + '"><h3>' + p.n + '</h3><em>' + p.lt + ' ↗</em><p>' + p.d + '</p><span class="s">' + p.t + '</span></a>';
  }).join('');

  var fl = $('#flt');
  fl.innerHTML = [['all', 'All'], ['ai', 'AI/ML'], ['web', 'Web']].map(function (f, i) {
    return '<button' + (i ? '' : ' class="on"') + ' data-f="' + f[0] + '">' + f[1] + '</button>';
  }).join('');
  $$('button', fl).forEach(function (b) {
    b.addEventListener('click', function () {
      $$('button', fl).forEach(function (o) { o.classList.toggle('on', o === b); });
      $$('#pj a').forEach(function (c) {
        var s = b.dataset.f === 'all' || c.dataset.c === b.dataset.f;
        c.classList.toggle('off', !s);
        if (s) {
          c.style.animation = 'none';
          c.offsetWidth;
          c.style.animation = 'up .45s ease backwards';
        }
      });
    });
  });

  $('#sk').innerHTML = K.map(function (k) {
    return '<div><dt>' + k[0] + '</dt><dd>' + k[1] + '</dd></div>';
  }).join('');

  $('#f').addEventListener('submit', function (e) {
    e.preventDefault();
    var b = 'Name: ' + $('#fn').value + '\nBudget: ' + ($('#fb').value || 'Not specified') + '\n\n' + $('#fm').value;
    location.href = MAIL + '?subject=' + encodeURIComponent($('#fs').value + ' | ' + $('#fn').value) + '&body=' + encodeURIComponent(b);
  });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: .08 }) : null;
  $$('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });
})();
