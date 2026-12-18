/* ============================================================
   EMRASSESS-20261213 — Clinical Profile + Complete Assessment
   Diagnosis-based templates for every condition in diagnosis.js
   (371 conditions). Profile -> Patient_Database extras.
   Structured assessments -> Assessments tab JSON columns.
   All assessment fields optional; enrollment never blocked.
   ============================================================ */
(function () {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function trim(s) { return String(s == null ? '' : s).trim(); }
  function num(v) { var n = parseFloat(v); return isNaN(n) ? null : n; }
  function normKey(s) {
    return String(s || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }


  /* UIFIX2-20261214: paint Pos/Neg/ND selected state as inline styles too,
     so the highlight is visible in every mount regardless of CSS order,
     specificity, or a stale stylesheet. Pos red, Neg green, ND slate. */
  var SEG_COLORS = { 'Positive': '#e11d48', 'Negative': '#059669', 'Not Done': '#475569' };
  function segInlineStyle(val) {
    var c = SEG_COLORS[val] || '#4f46e5';
    return 'background:' + c + ' !important;border-color:' + c + ' !important;color:#fff !important;box-shadow:0 2px 7px ' + c + '73 !important';
  }
  function paintSegBtn(btn) {
    if (!btn || !btn.style) return;
    if (btn.getAttribute('data-selected') === '1') {
      var c = SEG_COLORS[btn.getAttribute('data-test-val')] || '#4f46e5';
      btn.style.setProperty('background', c, 'important');
      btn.style.setProperty('border-color', c, 'important');
      btn.style.setProperty('color', '#fff', 'important');
      btn.style.setProperty('box-shadow', '0 2px 7px ' + c + '73', 'important');
    } else {
      btn.style.removeProperty('background');
      btn.style.removeProperty('border-color');
      btn.style.removeProperty('color');
      btn.style.removeProperty('box-shadow');
    }
  }
  /* ---------- COMPACT UI: self-contained CSS (no Tailwind dependency) ---------- */
  function injectCompactCss() {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function' || !document.getElementById || document.getElementById('ca-compact-css')) return;
    var st = document.createElement('style');
    st.id = 'ca-compact-css';
    st.textContent = [
      '.ca-form{font-size:12px;color:#1e293b}.ca-form *{box-sizing:border-box}',
      '.ca-head{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:4px}',
      '.ca-title{font-size:12px;font-weight:900;text-transform:uppercase;color:#4338ca;margin:0}',
      '.ca-btn{padding:3px 9px;border-radius:8px;border:1px solid #c7d2fe;background:#eef2ff;color:#4338ca;font-size:10px;font-weight:900;text-transform:uppercase;cursor:pointer}',
      '.ca-btn-green{border-color:#a7f3d0;background:#ecfdf5;color:#047857}',
      '.ca-side{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:4px}',
      '.ca-side-label{font-size:9px;font-weight:900;text-transform:uppercase;color:#64748b;margin-right:2px}',
      '.ca-chip{padding:2px 10px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#475569;font-size:11px;font-weight:800;cursor:pointer}',
      '.ca-chip[data-selected="1"]{background:#4f46e5;border-color:#4f46e5;color:#fff}',
      '.ca-sec{font-size:11px;font-weight:900;text-transform:uppercase;color:#4338ca;margin:6px 0 3px}',
      /* ROM compact cells: name + normal one line, AROM/PROM side by side (user 2026-12-13) */
      '.ca-rom{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,190px));gap:5px;justify-content:start}',
      '.ca-rom-cell{border:1px solid #e2e8f0;border-radius:9px;background:#f8fafc;padding:6px 7px;display:flex;flex-direction:column;gap:3px;min-width:0;max-width:190px}',
      '.ca-hide-prom .ca-prom{display:none!important}',
      '.ca-move-row{display:flex;align-items:baseline;justify-content:space-between;gap:4px;min-width:0}',
      '.ca-move{font-size:12.5px;font-weight:800;color:#334155;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.ca-normal{font-size:9.5px;font-weight:800;color:#94a3b8;white-space:nowrap;flex-shrink:0}',
      '.ca-prev{display:block;font-size:9px;font-weight:800;color:#6366f1;white-space:nowrap}',
      '.ca-form input.ca-in,.ca-form select.ca-in{width:100%;height:34px!important;min-height:34px!important;padding:5px 8px!important;margin:0!important;box-sizing:border-box!important;line-height:1.35!important;background:#fff;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;font-size:13px!important;color:#1e293b;outline:none}',
      '.ca-form select.ca-in{padding-right:26px!important;cursor:pointer}',
      '.ca-in:focus{border-color:#6366f1}.ca-form textarea.ca-in{height:auto!important;min-height:44px!important;padding:6px 8px!important;line-height:1.4!important;resize:vertical}',
      '.ca-rom-inputs{display:flex;gap:4px;align-items:center}',
      '.ca-form input.ca-rom-in{flex:1;min-width:0;width:auto;height:34px!important;min-height:34px!important;text-align:center;font-weight:900;font-size:13px!important;padding:5px 6px!important;margin:0!important;box-sizing:border-box!important;line-height:1.35!important}',
      '.ca-prom-wrap{flex:1;min-width:0;display:flex}',
      '.ca-prom-label{display:none}',
      '.ca-form input.ca-prom-in{height:34px!important;min-height:34px!important;font-size:13px!important}',
      '.ca-form button.ca-pain{flex-shrink:0;height:24px!important;min-height:0!important;padding:0 7px!important;margin:0!important;line-height:1!important;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#94a3b8;font-size:9px;font-weight:900;cursor:pointer}',
      '.ca-form button.ca-pain[data-selected="1"]{background:#e11d48!important;border-color:#e11d48!important;color:#fff!important}',
      '.ca-tests{border:1.5px solid #a5b4fc;background:rgba(238,242,255,.65);border-radius:12px;padding:6px 8px;margin-top:6px}',
      '.ca-tests-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 22px}',
      '.ca-test{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 0;height:auto;min-height:0;min-width:0;max-width:100%;overflow:hidden}',
      '.ca-test-name{font-size:12.5px;font-weight:800;color:#334155;line-height:1.25;min-width:0;flex:1 1 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.ca-hint{display:inline;font-size:9px;font-weight:600;color:#94a3b8}',
      '.ca-seg{display:flex;gap:3px;align-items:center;flex:0 0 auto;min-width:0}',
      '.ca-form button.ca-seg-btn{height:28px!important;min-height:28px!important;padding:0 9px!important;margin:0!important;line-height:1!important;border-radius:7px;border:1px solid #cbd5e1;background:#fff;color:#64748b;font-size:10.5px;font-weight:900;cursor:pointer;white-space:nowrap;flex:0 0 auto}',
      '.ca-form button.ca-seg-btn[data-selected="1"]{background:#4f46e5!important;border-color:#4f46e5!important;color:#fff!important;box-shadow:0 2px 7px rgba(79,70,229,.4)}',
      '.ca-form button.ca-seg-btn[data-test-val="Positive"][data-selected="1"]{background:#e11d48!important;border-color:#e11d48!important;box-shadow:0 2px 7px rgba(225,29,72,.4)}',
      '.ca-form button.ca-seg-btn[data-test-val="Negative"][data-selected="1"]{background:#059669!important;border-color:#059669!important;box-shadow:0 2px 7px rgba(5,150,105,.4)}',
      '.ca-form button.ca-seg-btn[data-test-val="Not Done"][data-selected="1"]{background:#475569!important;border-color:#475569!important;box-shadow:0 2px 7px rgba(71,85,105,.4)}',
      '.ca-form input.ca-note{width:88px!important;flex:0 0 88px;height:30px!important;min-height:30px!important;padding:4px 7px!important;margin:0!important;box-sizing:border-box!important;line-height:1.3!important;border:1px solid #cbd5e1;border-radius:7px;font-size:12.5px!important;font-weight:700;outline:none;background:#fff;color:#1e293b}.ca-form input.ca-note::placeholder{font-size:12.5px!important;color:#94a3b8}',
      '.ca-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px 8px}.ca-field{min-width:0}',
      '.ca-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 8px}',
      '.ca-label{display:block;font-size:9px;font-weight:900;text-transform:uppercase;color:#64748b;margin:0 0 2px 2px}',
      '.ca-extra{margin-top:6px;border:1px dashed #cbd5e1;border-radius:10px;padding:5px 8px}',
      '.ca-extra summary{font-size:11px;font-weight:900;color:#4338ca;cursor:pointer;padding:2px 0}',
      '.ca-block{border:1px solid #c7d2fe;background:rgba(238,242,255,.45);border-radius:14px;padding:8px 10px;margin-bottom:6px}',
      '.ca-block-head{display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-bottom:4px}',
      '.ca-block select.ca-picker{width:160px;height:32px!important;min-height:32px!important;padding:4px 26px 4px 8px!important;margin:0!important;box-sizing:border-box!important;line-height:1.3!important;border:1px solid #cbd5e1;border-radius:8px;font-size:12.5px;font-weight:700;background:#fff;color:#334155;outline:none;cursor:pointer}',
      '.ca-remove{padding:4px 9px;border-radius:8px;border:none;background:#fff1f2;color:#e11d48;font-size:9.5px;font-weight:900;text-transform:uppercase;cursor:pointer}',
      '.ca-placeholder{font-size:11px;font-weight:700;color:#94a3b8;padding:6px 2px;margin:0}',
      '.ca-card{padding:10px 12px;border-radius:14px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px}',
      '.ca-modal-wrap{position:fixed;inset:0;background:rgba(2,6,23,.6);z-index:10050;display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:14px}',
      '.ca-modal-wrap.hidden{display:none}',
      '.ca-modal{background:#fff;border-radius:20px;padding:16px 18px;max-width:760px;width:100%;margin:auto;box-shadow:0 20px 50px rgba(0,0,0,.25)}',
      '.ca-modal-scroll{max-height:64vh;overflow-y:auto;padding-right:4px}',
      'body.dark-mode .ca-form,html.dark .ca-form,.dark .ca-form{color:#e2e8f0}',
      'body.dark-mode .ca-in,html.dark .ca-in,.dark .ca-in,body.dark-mode .ca-note,.dark .ca-note,body.dark-mode .ca-picker,.dark .ca-picker{background:#0f172a;border-color:#334155;color:#e2e8f0}',
      'body.dark-mode .ca-chip,.dark .ca-chip,body.dark-mode .ca-seg-btn,.dark .ca-seg-btn,body.dark-mode .ca-pain,.dark .ca-pain{background:#0f172a;border-color:#334155;color:#94a3b8}',
      'body.dark-mode .ca-chip[data-selected="1"],.dark .ca-chip[data-selected="1"]{background:#4f46e5;color:#fff}',
      'body.dark-mode .ca-rom-cell,.dark .ca-rom-cell{background:#0f172a;border-color:#334155}',
      'body.dark-mode .ca-extra,.dark .ca-extra{border-color:#334155}',
      'body.dark-mode .ca-move,.dark .ca-move,body.dark-mode .ca-test-name,.dark .ca-test-name{color:#e2e8f0}',
      'body.dark-mode .ca-tests,.dark .ca-tests{background:rgba(49,46,129,.25);border-color:#4338ca}',
      'body.dark-mode .ca-block,.dark .ca-block{background:rgba(49,46,129,.18);border-color:#3730a3}',
      'body.dark-mode .ca-card,.dark .ca-card{background:#1e293b;border-color:#334155}',
      'body.dark-mode .ca-modal,.dark .ca-modal{background:#0f172a;color:#e2e8f0}',
      '@media(max-width:900px){.ca-tests-grid{grid-template-columns:minmax(0,1fr)}}',
      '@media(max-width:640px){.ca-hint{display:none}.ca-test-name{font-size:11px}.ca-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ca-rom{grid-template-columns:repeat(2,minmax(0,1fr));max-width:none!important}.ca-rom-cell{max-width:none}.ca-move{font-size:11px}.ca-form input.ca-note{width:84px!important;flex-basis:84px!important}.ca-form button.ca-seg-btn{padding:0 7px!important}}',
      /* UIFIX-20261214: EnrollFinal ef-card layer forces padding:11px 13px !important on enroll inputs/selects; inside a 30px select that left a 6px content box and clipped the text. These ID-level rules restore assessment control sizing. */
      '#en-assessment-mount .ca-form input.ca-in,#en-assessment-mount .ca-form select.ca-in,#reassessment-modal .ca-form input.ca-in,#reassessment-modal .ca-form select.ca-in{height:34px!important;min-height:34px!important;padding:5px 8px!important;line-height:1.35!important;border-radius:8px!important}',
      '#en-assessment-mount .ca-form select.ca-in,#reassessment-modal .ca-form select.ca-in{padding-right:26px!important}',
      '#en-assessment-mount .ca-form textarea.ca-in,#reassessment-modal .ca-form textarea.ca-in{height:auto!important;min-height:44px!important;padding:6px 8px!important;line-height:1.4!important;border-radius:8px!important}',
      '#en-assessment-mount .ca-form input.ca-note,#reassessment-modal .ca-form input.ca-note{width:88px!important;flex:0 0 88px!important;height:30px!important;min-height:30px!important;padding:4px 7px!important;line-height:1.3!important;border-radius:7px!important}',
      '#en-assessment-mount select.ca-picker,#reassessment-modal select.ca-picker{height:32px!important;min-height:32px!important;padding:4px 26px 4px 8px!important;line-height:1.3!important;border-radius:8px!important}'
    ].join('');
    (document.head || document.documentElement).appendChild(st);
  }
  injectCompactCss();
  function showPromByDefault(family, title, values) {
    if (values && values.rom && Object.keys(values.rom).some(function (k) { var v = values.rom[k]; return v && typeof v === 'object' && v.prom != null && v.prom !== ''; })) return true;
    return /frozen|stiffness|stiff|post|fracture|replacement|tkr|thr|contracture|burn|cast|orif|fixator|jointStiffness/i.test(String(family || '') + ' ' + String(title || ''));
  }

  /* ---------- shared ROM sets (normal values approximate) ---------- */
  var ROM = {
    lumbar: [['Flexion', 60], ['Extension', 25], ['Lateral Flexion Right', 25], ['Lateral Flexion Left', 25], ['Rotation Right', 30], ['Rotation Left', 30]],
    thoracic: [['Flexion', 35], ['Extension', 25], ['Lateral Flexion Right', 25], ['Lateral Flexion Left', 25], ['Rotation Right', 35], ['Rotation Left', 35]],
    cervical: [['Flexion', 45], ['Extension', 45], ['Lateral Flexion Right', 45], ['Lateral Flexion Left', 45], ['Rotation Right', 80], ['Rotation Left', 80]],
    shoulder: [['Flexion', 180], ['Abduction', 180], ['External Rotation', 90], ['Internal Rotation', 70], ['Extension', 60], ['Horizontal Adduction', 45]],
    elbow: [['Flexion', 145], ['Extension', 0], ['Pronation', 80], ['Supination', 80]],
    wrist: [['Flexion', 80], ['Extension', 70], ['Radial Deviation', 20], ['Ulnar Deviation', 30], ['Pronation', 80], ['Supination', 80]],
    hand: [['Finger Flexion (composite)', 90], ['Finger Extension', 0], ['Thumb Opposition (Kapandji)', 10], ['Thumb Abduction', 50], ['Wrist Flexion', 80], ['Wrist Extension', 70]],
    hip: [['Flexion', 120], ['Extension', 20], ['Abduction', 45], ['Adduction', 30], ['Internal Rotation', 40], ['External Rotation', 45]],
    knee: [['Flexion', 135], ['Extension', 0]],
    ankle: [['Dorsiflexion', 20], ['Plantarflexion', 50], ['Inversion', 35], ['Eversion', 20]],
    foot: [['Ankle Dorsiflexion', 20], ['Ankle Plantarflexion', 50], ['Great Toe Extension', 70], ['Great Toe Flexion', 45], ['Subtalar Inversion', 30], ['Subtalar Eversion', 20]],
    tmj: [['Mouth Opening (mm)', 45], ['Lateral Excursion Right (mm)', 10], ['Lateral Excursion Left (mm)', 10], ['Protrusion (mm)', 7]],
    upperLimb: [['Shoulder Flexion', 180], ['Shoulder Abduction', 180], ['Elbow Flexion', 145], ['Wrist Extension', 70], ['Finger Flexion (composite)', 90]],
    lowerLimb: [['Hip Flexion', 120], ['Knee Flexion', 135], ['Knee Extension', 0], ['Ankle Dorsiflexion', 20], ['Ankle Plantarflexion', 50]],
    wholeBody: [['Shoulder Flexion', 180], ['Hip Flexion', 120], ['Knee Flexion', 135], ['Ankle Dorsiflexion', 20], ['Lumbar Flexion', 60], ['Cervical Rotation', 80]]
  };
  var MMT = {
    lumbar: ['Core / Abdominals', 'Back Extensors', 'Gluteus Maximus', 'Gluteus Medius', 'Hip Flexors', 'Quadriceps', 'EHL (L5)', 'Plantarflexors (S1)'],
    cervical: ['Neck Flexors', 'Neck Extensors', 'Upper Trapezius', 'Deltoid (C5)', 'Wrist Extensors (C6)', 'Triceps (C7)', 'Finger Flexors (C8)'],
    shoulder: ['Deltoid', 'Rotator Cuff (ER)', 'Rotator Cuff (IR)', 'Biceps', 'Triceps', 'Serratus Anterior', 'Lower Trapezius'],
    elbow: ['Biceps', 'Triceps', 'Wrist Extensors', 'Wrist Flexors', 'Pronators', 'Supinators'],
    wristHand: ['Wrist Extensors', 'Wrist Flexors', 'Finger Flexors', 'Finger Extensors', 'Thumb Abductors', 'Interossei'],
    hip: ['Hip Flexors', 'Gluteus Maximus', 'Gluteus Medius', 'Adductors', 'Quadriceps', 'Hamstrings'],
    knee: ['Quadriceps', 'Hamstrings', 'Gluteus Medius', 'Gluteus Maximus', 'Calf'],
    ankle: ['Dorsiflexors', 'Plantarflexors', 'Invertors', 'Evertors', 'Toe Flexors'],
    upperLimb: ['Shoulder Abductors', 'Elbow Flexors', 'Elbow Extensors', 'Wrist Extensors', 'Finger Flexors', 'Grip'],
    lowerLimb: ['Hip Flexors', 'Hip Abductors', 'Quadriceps', 'Hamstrings', 'Dorsiflexors', 'Plantarflexors'],
    wholeBody: ['Upper Limb (overall)', 'Lower Limb (overall)', 'Core / Trunk', 'Grip']
  };
  function F(key, label, type, options) { return [key, label, type || 'text', options || null]; }
  var NEURO_FIELDS = [F('tone', 'Tone (MAS 0-4)', 'select', ['', '0', '1', '1+', '2', '3', '4']), F('reflex', 'Reflexes', 'text'), F('sensation', 'Sensation', 'text'), F('coordination', 'Coordination', 'text')];

  function T(title, o) {
    o = o || {};
    return {
      title: title, side: o.side !== false, rom: o.rom || ROM.wholeBody,
      tests: o.tests || [], lengthTests: o.lengthTests || [], mmt: o.mmt || MMT.wholeBody,
      scales: o.scales || [['Functional Score', '']], fields: o.fields || [],
      neuroScreen: !!o.neuroScreen, balance: !!o.balance, circumference: o.circumference || '',
      grip: !!o.grip
    };
  }
  function clone(base, title, o) {
    var t = JSON.parse(JSON.stringify(base)); t.title = title; o = o || {};
    Object.keys(o).forEach(function (k) { t[k] = o[k]; });
    return t;
  }

  var TEMPLATES = {};
  /* ----- Spine ----- */
  TEMPLATES.lumbar = T('Lumbar Spine Assessment', { side: false, rom: ROM.lumbar, mmt: MMT.lumbar, neuroScreen: true,
    tests: ['SLR Right', 'SLR Left', 'Crossed SLR', 'Slump Test', 'FABER Test', 'Prone Instability Test', 'Repeated Movement (centralisation)'],
    lengthTests: ['90-90 Hamstring Length', 'Thomas Test', 'Ely Test'],
    scales: [['Oswestry Disability Index (ODI) %', '%'], ['VAS Pain /10', '/10'], ['Walking Tolerance (min)', 'min']],
    fields: [F('painRadiation', 'Pain Radiation'), F('aggravating', 'Aggravating Factors'), F('relieving', 'Relieving Factors'), F('posture', 'Posture / Alignment')] });
  TEMPLATES.lumbarRadicular = clone(TEMPLATES.lumbar, 'Lumbar Radiculopathy Assessment', {
    tests: ['SLR Right (deg)', 'SLR Left (deg)', 'Crossed SLR', 'Slump Test', 'Femoral Nerve Stretch', 'Heel Walk (L5)', 'Toe Walk (S1)'],
    fields: [F('painRadiation', 'Pain Radiation (dermatome)'), F('numbness', 'Numbness / Tingling'), F('weakness', 'Weakness Noted'), F('bladderBowel', 'Bladder / Bowel Screen', 'select', ['', 'Normal', 'Altered - refer'])] });
  TEMPLATES.lumbarStenosis = clone(TEMPLATES.lumbar, 'Spinal Stenosis Assessment', {
    tests: ['SLR Right', 'SLR Left', 'Two-Stage Treadmill / Walking Test', 'Stoop Test', 'Romberg'],
    scales: [['Oswestry Disability Index (ODI) %', '%'], ['Walking Distance Before Symptoms (m)', 'm'], ['VAS Pain /10', '/10']],
    fields: [F('claudication', 'Claudication Distance / Relief'), F('posture', 'Posture (stooped?)')] });
  TEMPLATES.thoracic = T('Thoracic Spine Assessment', { side: false, rom: ROM.thoracic, mmt: ['Back Extensors', 'Core / Abdominals', 'Scapular Stabilisers', 'Latissimus Dorsi'], neuroScreen: true,
    tests: ['Slump Test', 'Rib Spring Test', 'Thoracic Rotation in Sitting', 'Chest Expansion'],
    scales: [['VAS Pain /10', '/10'], ['Chest Expansion (cm)', 'cm']],
    fields: [F('posture', 'Posture / Kyphosis'), F('breathing', 'Breathing Pattern')] });
  TEMPLATES.cervical = T('Cervical Spine Assessment', { side: false, rom: ROM.cervical, mmt: MMT.cervical, neuroScreen: true,
    tests: ['Spurling Test', 'Distraction Test', 'ULTT Right', 'ULTT Left', 'Cervical Flexion-Rotation Test', 'Sharp-Purser (if indicated)'],
    lengthTests: ['Upper Trapezius Length', 'Levator Scapulae Length', 'Pectoralis Minor Length'],
    scales: [['Neck Disability Index (NDI) %', '%'], ['VAS Pain /10', '/10'], ['Headache Frequency /week', '/wk']],
    fields: [F('painRadiation', 'Pain Radiation'), F('headache', 'Headache / Dizziness'), F('posture', 'Posture (forward head?)')] });
  TEMPLATES.cervicalRadicular = clone(TEMPLATES.cervical, 'Cervical Radiculopathy Assessment', {
    tests: ['Spurling Test', 'Distraction Test', 'Shoulder Abduction Relief Sign', 'ULTT Right', 'ULTT Left', 'Valsalva'],
    fields: [F('painRadiation', 'Arm Pain Radiation (dermatome)'), F('numbness', 'Numbness / Tingling'), F('weakness', 'Myotome Weakness'), F('cordSigns', 'Cord Signs Screen', 'select', ['', 'Absent', 'Present - refer'])] });
  TEMPLATES.posture = T('Posture Assessment', { side: false, rom: ROM.thoracic.concat(ROM.cervical.slice(4)), mmt: ['Deep Neck Flexors', 'Lower Trapezius', 'Serratus Anterior', 'Core / Abdominals', 'Gluteus Maximus'],
    tests: ['Forward Head Posture', 'Rounded Shoulders', 'Anterior Pelvic Tilt', 'Scapular Winging', 'Single Leg Stance'],
    lengthTests: ['Pectoralis Minor Length', 'Thomas Test', '90-90 Hamstring Length'],
    scales: [['VAS Pain /10', '/10'], ['Sitting Tolerance (min)', 'min']],
    fields: [F('posture', 'Posture Findings'), F('ergonomics', 'Work / Ergonomics')] });
  TEMPLATES.scoliosis = T('Scoliosis / Kyphosis Assessment', { side: false, rom: ROM.thoracic.concat(ROM.lumbar.slice(2)), mmt: ['Back Extensors', 'Core / Abdominals', 'Gluteus Medius', 'Shoulder Girdle'], neuroScreen: true, balance: true,
    tests: ['Adam Forward Bend Test', 'Scoliometer Reading', 'Shoulder Level Asymmetry', 'Pelvic Level Asymmetry', 'Rib Hump'],
    scales: [['Cobb Angle (deg, if X-ray)', 'deg'], ['VAS Pain /10', '/10'], ['Chest Expansion (cm)', 'cm']],
    fields: [F('curve', 'Curve Type / Direction / Level'), F('brace', 'Brace Use'), F('growth', 'Growth / Maturity Note')] });
  TEMPLATES.spineSurgery = clone(TEMPLATES.lumbar, 'Post Spine Surgery Assessment', {
    tests: ['SLR Right', 'SLR Left', 'Crossed SLR', 'Slump Test', 'Wound / Scar Mobility', 'Log Roll / Transfers', 'Heel Walk (L5)', 'Toe Walk (S1)'],
    fields: [F('surgery', 'Surgery Type / Level / Date'), F('precautions', 'Surgeon Precautions (BLT etc.)'), F('wound', 'Wound Status'), F('bladderBowel', 'Bladder / Bowel Screen', 'select', ['', 'Normal', 'Altered - refer'])] });

  /* ----- Shoulder / elbow / wrist / hand ----- */
  TEMPLATES.shoulderGeneric = T('Shoulder Assessment', { rom: ROM.shoulder, mmt: MMT.shoulder, grip: true, circumference: 'Arm circumference (cm)',
    tests: ['Neer Impingement', 'Hawkins-Kennedy', 'Empty Can (Jobe)', 'Speed Test', 'Yergason Test', 'Apprehension Test', 'Apley Scratch'],
    lengthTests: ['Pectoralis Minor Length', 'Latissimus Dorsi Length'],
    scales: [['SPADI %', '%'], ['DASH Score', ''], ['VAS Pain /10', '/10']],
    fields: [F('painLocation', 'Pain Location'), F('nightPain', 'Night Pain', 'select', ['', 'Yes', 'No']), F('adl', 'ADL Difficulty (combing/dressing)')] });
  TEMPLATES.shoulderFrozen = clone(TEMPLATES.shoulderGeneric, 'Frozen Shoulder Assessment', {
    tests: ['Capsular Pattern (ER>Abd>IR)', 'Apley Scratch', 'Hand Behind Back Level', 'Hawkins-Kennedy', 'Neer Impingement', 'Empty Can (Jobe)', 'Lift-off Test', 'Coracoid Pain Sign'],
    fields: [F('stage', 'Stage', 'select', ['', 'Freezing', 'Frozen', 'Thawing']), F('nightPain', 'Night Pain', 'select', ['', 'Yes', 'No']), F('diabetesThyroid', 'Diabetes / Thyroid History'), F('handBehindBack', 'Hand Behind Back (vertebral level)')] });
  TEMPLATES.shoulderCuff = clone(TEMPLATES.shoulderGeneric, 'Rotator Cuff Assessment', {
    tests: ['Empty Can (Jobe)', 'Full Can', 'External Rotation Lag Sign', 'Lift-off Test', 'Belly Press Test', 'Drop Arm Test', 'Painful Arc'] });
  TEMPLATES.shoulderImpingement = clone(TEMPLATES.shoulderGeneric, 'Shoulder Impingement Assessment', {
    tests: ['Neer Impingement', 'Hawkins-Kennedy', 'Painful Arc', 'Empty Can (Jobe)', 'Scapular Assistance Test', 'Cross-Body Adduction'] });
  TEMPLATES.shoulderInstability = clone(TEMPLATES.shoulderGeneric, 'Shoulder Instability Assessment', {
    tests: ['Apprehension Test', 'Relocation Test', 'Sulcus Sign', 'Load and Shift', 'O Brien Test', 'Crank Test'],
    fields: [F('dislocations', 'Dislocation / Subluxation Episodes'), F('direction', 'Direction of Instability'), F('sport', 'Sport / Overhead Activity')] });
  TEMPLATES.shoulderSurgery = clone(TEMPLATES.shoulderGeneric, 'Post Shoulder Surgery Assessment', {
    fields: [F('surgery', 'Surgery Type / Date'), F('sling', 'Sling / Immobilisation'), F('precautions', 'Surgeon Precautions'), F('wound', 'Wound Status')] });
  TEMPLATES.elbowGeneric = T('Elbow Assessment', { rom: ROM.elbow, mmt: MMT.elbow, grip: true, circumference: 'Forearm circumference (cm)',
    tests: ['Cozen Test', 'Mill Test', 'Golfer Elbow Test', 'Valgus Stress', 'Varus Stress', 'Elbow Flexion Test (ulnar nerve)'],
    scales: [['DASH Score', ''], ['VAS Pain /10', '/10'], ['Grip Strength (kg)', 'kg']],
    fields: [F('painLocation', 'Pain Location'), F('carryingAngle', 'Carrying Angle')] });
  TEMPLATES.elbowLateral = clone(TEMPLATES.elbowGeneric, 'Tennis Elbow Assessment', { tests: ['Cozen Test', 'Mill Test', 'Maudsley Test', 'Chair Lift Test', 'Grip Strength Pain'] });
  TEMPLATES.elbowMedial = clone(TEMPLATES.elbowGeneric, 'Golfer Elbow Assessment', { tests: ['Golfer Elbow Test', 'Resisted Wrist Flexion', 'Valgus Stress', 'Tinel at Cubital Tunnel'] });
  TEMPLATES.elbowStiffness = clone(TEMPLATES.elbowGeneric, 'Elbow Stiffness Assessment', { fields: [F('cause', 'Cause / Duration'), F('endFeel', 'End Feel'), F('splint', 'Splint Use')] });
  TEMPLATES.wristGeneric = T('Wrist Assessment', { rom: ROM.wrist, mmt: MMT.wristHand, grip: true, circumference: 'Wrist circumference (cm)',
    tests: ['Phalen Test', 'Tinel Sign', 'Finkelstein Test', 'Watson Scaphoid Shift', 'TFCC Compression', 'Piano Key Sign'],
    scales: [['DASH Score', ''], ['PRWE Score', ''], ['VAS Pain /10', '/10'], ['Grip Strength (kg)', 'kg']],
    fields: [F('painLocation', 'Pain Location'), F('swelling', 'Swelling')] });
  TEMPLATES.wristStiffness = clone(TEMPLATES.wristGeneric, 'Wrist Stiffness Assessment', { fields: [F('cause', 'Cause / Duration'), F('endFeel', 'End Feel')] });
  TEMPLATES.cts = clone(TEMPLATES.wristGeneric, 'Carpal Tunnel Assessment', {
    tests: ['Phalen Test', 'Reverse Phalen', 'Tinel Sign', 'Carpal Compression Test', 'Thenar Wasting', 'Two-Point Discrimination'],
    fields: [F('numbness', 'Numbness Distribution'), F('nightSymptoms', 'Night Symptoms', 'select', ['', 'Yes', 'No']), F('thenar', 'Thenar Eminence')] });
  TEMPLATES.dequervain = clone(TEMPLATES.wristGeneric, 'De Quervain Assessment', { tests: ['Finkelstein Test', 'WHAT Test', 'Resisted Thumb Extension'] });
  TEMPLATES.handGeneric = T('Hand Assessment', { rom: ROM.hand, mmt: MMT.wristHand, grip: true, circumference: 'Hand circumference (cm)',
    tests: ['Finkelstein Test', 'Phalen Test', 'Tinel Sign', 'Froment Sign', 'Triggering / Locking', 'Two-Point Discrimination'],
    scales: [['DASH Score', ''], ['VAS Pain /10', '/10'], ['Grip Strength (kg)', 'kg'], ['Pinch Strength (kg)', 'kg']],
    fields: [F('deformity', 'Deformity'), F('edema', 'Edema'), F('sensation', 'Sensation')] });
  TEMPLATES.tendonHand = clone(TEMPLATES.handGeneric, 'Hand Tendon Assessment', {
    tests: ['Active Finger Flexion', 'Active Finger Extension', 'Tendon Glide', 'Adhesion Check', 'Lag Sign'],
    fields: [F('tendon', 'Tendon / Zone / Date'), F('protocol', 'Protocol / Splint'), F('wound', 'Wound / Scar')] });

  /* ----- Hip / knee / ankle / foot ----- */
  TEMPLATES.hipGeneric = T('Hip Assessment', { rom: ROM.hip, mmt: MMT.hip, balance: true, circumference: 'Thigh circumference (cm)',
    tests: ['FABER Test', 'FADIR Test', 'Trendelenburg Sign', 'Log Roll Test', 'Scour Test', 'Thomas Test'],
    lengthTests: ['Thomas Test', 'Ober Test', '90-90 Hamstring Length', 'Ely Test'],
    scales: [['HOOS Score', ''], ['VAS Pain /10', '/10'], ['Walking Distance (m)', 'm']],
    fields: [F('painLocation', 'Pain Location (groin/buttock/lateral)'), F('legLength', 'Leg Length Difference'), F('gait', 'Gait Pattern')] });
  TEMPLATES.hipOA = clone(TEMPLATES.hipGeneric, 'Hip Osteoarthritis Assessment', { scales: [['HOOS Score', ''], ['WOMAC Score', ''], ['VAS Pain /10', '/10'], ['Timed Up and Go (sec)', 'sec']] });
  TEMPLATES.hipStiffness = clone(TEMPLATES.hipGeneric, 'Hip Stiffness Assessment', { fields: [F('cause', 'Cause / Duration'), F('endFeel', 'End Feel')] });
  TEMPLATES.gtps = clone(TEMPLATES.hipGeneric, 'Greater Trochanteric Pain Assessment', { tests: ['Single Leg Stance Pain', 'Resisted Abduction Pain', 'FABER Test', 'Palpation Greater Trochanter', 'Trendelenburg Sign'] });
  TEMPLATES.thr = clone(TEMPLATES.hipGeneric, 'Total Hip Replacement Assessment', {
    tests: ['Trendelenburg Sign', 'Leg Length Check', 'Sit to Stand', 'Gait with Aid', 'Wound / Scar Mobility', 'Hip Precaution Awareness'],
    fields: [F('surgery', 'Surgery Date / Approach'), F('precautions', 'Hip Precautions'), F('legLength', 'Leg Length Difference'), F('wound', 'Wound Status')] });
  TEMPLATES.kneeGeneric = T('Knee Assessment', { rom: ROM.knee, mmt: MMT.knee, balance: true, circumference: 'Knee / thigh circumference (cm)',
    tests: ['McMurray Test', 'Lachman Test', 'Anterior Drawer', 'Posterior Drawer', 'Valgus Stress', 'Varus Stress', 'Patellar Grind', 'Effusion / Stroke Test'],
    lengthTests: ['Ely Test', 'Thomas Test', '90-90 Hamstring Length', 'Ober Test'],
    scales: [['KOOS Score', ''], ['LEFS Score', ''], ['VAS Pain /10', '/10']],
    fields: [F('painLocation', 'Pain Location'), F('swelling', 'Swelling / Effusion'), F('lockingGivingWay', 'Locking / Giving Way'), F('alignment', 'Alignment (varus/valgus)')] });
  TEMPLATES.kneeOA = clone(TEMPLATES.kneeGeneric, 'Knee Osteoarthritis Assessment', { scales: [['WOMAC Score', ''], ['KOOS Score', ''], ['VAS Pain /10', '/10'], ['30s Chair Stand (reps)', 'reps'], ['Timed Up and Go (sec)', 'sec']] });
  TEMPLATES.kneeStiffness = clone(TEMPLATES.kneeGeneric, 'Knee Stiffness Assessment', { fields: [F('cause', 'Cause / Duration'), F('extensionLag', 'Extension Lag'), F('endFeel', 'End Feel')] });
  TEMPLATES.kneeLigament = clone(TEMPLATES.kneeGeneric, 'Knee Ligament Assessment', { tests: ['Lachman Test', 'Anterior Drawer', 'Posterior Drawer', 'Valgus Stress', 'Varus Stress', 'Pivot Shift', 'Dial Test'] });
  TEMPLATES.kneeACL = clone(TEMPLATES.kneeGeneric, 'ACL Injury Assessment', { tests: ['Lachman Test', 'Anterior Drawer', 'Pivot Shift', 'Lever Sign', 'Effusion / Stroke Test'],
    fields: [F('injury', 'Injury Mechanism / Date'), F('givingWay', 'Giving Way Episodes'), F('sport', 'Sport / Return Goal')] });
  TEMPLATES.kneePCL = clone(TEMPLATES.kneeGeneric, 'PCL Injury Assessment', { tests: ['Posterior Drawer', 'Posterior Sag Sign', 'Quadriceps Active Test', 'Dial Test'] });
  TEMPLATES.kneeCollateral = clone(TEMPLATES.kneeGeneric, 'Collateral Ligament Assessment', { tests: ['Valgus Stress (0 and 30 deg)', 'Varus Stress (0 and 30 deg)', 'Lachman Test', 'McMurray Test'] });
  TEMPLATES.kneeMeniscus = clone(TEMPLATES.kneeGeneric, 'Meniscus Assessment', { tests: ['McMurray Test', 'Thessaly Test', 'Joint Line Tenderness', 'Apley Compression', 'Deep Squat Pain'],
    fields: [F('locking', 'Locking / Catching'), F('jointLine', 'Joint Line Pain Side')] });
  TEMPLATES.pfps = clone(TEMPLATES.kneeGeneric, 'Patellofemoral Pain Assessment', { tests: ['Patellar Grind', 'Patellar Apprehension', 'Clarke Sign', 'Step Down Test', 'Single Leg Squat Quality'],
    lengthTests: ['Ely Test', 'Ober Test', 'Thomas Test'] });
  TEMPLATES.itband = clone(TEMPLATES.kneeGeneric, 'IT Band Syndrome Assessment', { tests: ['Noble Compression Test', 'Ober Test', 'Renne Test', 'Single Leg Squat Quality'] });
  TEMPLATES.patellarTendinopathy = clone(TEMPLATES.kneeGeneric, 'Patellar Tendinopathy Assessment', { tests: ['Single Leg Decline Squat Pain', 'Patellar Tendon Palpation', 'Jump / Hop Pain'],
    scales: [['VISA-P Score', ''], ['VAS Pain /10', '/10'], ['LEFS Score', '']] });
  TEMPLATES.tkr = clone(TEMPLATES.kneeGeneric, 'Total Knee Replacement Assessment', {
    tests: ['Extension Lag', 'Effusion / Stroke Test', 'Quadriceps Activation', 'Patellar Mobility', 'Wound / Scar Mobility', 'Stair Climbing'], 
    fields: [F('surgery', 'Surgery Date / Side'), F('wound', 'Wound Status'), F('extensionLag', 'Extension Lag'), F('stairs', 'Stair Climbing Ability')],
    scales: [['KOOS Score', ''], ['WOMAC Score', ''], ['VAS Pain /10', '/10'], ['Timed Up and Go (sec)', 'sec']] });
  TEMPLATES.aclRecon = clone(TEMPLATES.kneeGeneric, 'ACL Reconstruction Assessment', {
    tests: ['Lachman Test', 'Effusion / Stroke Test', 'Single Leg Hop Test', 'Triple Hop Test', 'Quadriceps Limb Symmetry'],
    scales: [['KOOS Score', ''], ['IKDC Score', ''], ['VAS Pain /10', '/10'], ['Hop Limb Symmetry %', '%']],
    fields: [F('surgery', 'Surgery Date / Graft Type'), F('phase', 'Rehab Phase / Weeks Post-op'), F('sport', 'Return to Sport Goal')] });
  TEMPLATES.meniscectomy = clone(TEMPLATES.kneeGeneric, 'Meniscectomy Assessment', { fields: [F('surgery', 'Surgery Date / Meniscus'), F('wound', 'Wound Status')] });
  TEMPLATES.ankleGeneric = T('Ankle Assessment', { rom: ROM.ankle, mmt: MMT.ankle, balance: true, circumference: 'Ankle circumference (cm)',
    tests: ['Anterior Drawer (ankle)', 'Talar Tilt', 'Syndesmosis Squeeze', 'Thompson Test', 'Knee-to-Wall Test', 'Single Leg Balance'],
    lengthTests: ['Gastrocnemius Length (knee straight)', 'Soleus Length (knee bent)'],
    scales: [['FAAM Score', ''], ['LEFS Score', ''], ['VAS Pain /10', '/10'], ['Knee-to-Wall (cm)', 'cm']],
    fields: [F('painLocation', 'Pain Location'), F('swelling', 'Swelling'), F('gait', 'Gait Pattern')] });
  TEMPLATES.ankleSprain = clone(TEMPLATES.ankleGeneric, 'Ankle Sprain / Instability Assessment', {
    tests: ['Anterior Drawer (ankle)', 'Talar Tilt', 'Syndesmosis Squeeze', 'Single Leg Balance Eyes Closed', 'Star Excursion / Y Balance'],
    fields: [F('injury', 'Injury Date / Mechanism / Grade'), F('givingWay', 'Giving Way Episodes'), F('brace', 'Brace / Tape Use')] });
  TEMPLATES.achilles = clone(TEMPLATES.ankleGeneric, 'Achilles Tendon Assessment', {
    tests: ['Thompson Test', 'Arc Sign', 'Royal London Hospital Test', 'Single Leg Heel Raise', 'Tendon Palpation'],
    scales: [['VISA-A Score', ''], ['VAS Pain /10', '/10'], ['Heel Raise Reps', 'reps']] });
  TEMPLATES.plantar = clone(TEMPLATES.ankleGeneric, 'Plantar Fasciitis Assessment', { rom: ROM.foot,
    tests: ['Windlass Test', 'Medial Calcaneal Tubercle Tenderness', 'First Step Morning Pain'],
    fields: [F('morningPain', 'First-Step Morning Pain'), F('footwear', 'Footwear / Orthotics')] });
  TEMPLATES.footGeneric = clone(TEMPLATES.ankleGeneric, 'Foot Assessment', { rom: ROM.foot,
    tests: ['Windlass Test', 'Mulder Click (neuroma)', 'Navicular Drop', 'Too Many Toes Sign', 'Single Leg Heel Raise'],
    fields: [F('painLocation', 'Pain Location'), F('footPosture', 'Foot Posture (flat/cavus)'), F('footwear', 'Footwear / Orthotics')] });

  /* ----- Muscle / sports / soft tissue ----- */
  function strainTemplate(title, rom, mmt, tests, fields) {
    return T(title, { rom: rom, mmt: mmt, tests: tests, circumference: 'Limb circumference (cm)',
      scales: [['VAS Pain /10', '/10'], ['LEFS / Functional Score', ''], ['Return to Sport %', '%']],
      fields: fields || [F('injury', 'Injury Date / Mechanism / Grade'), F('bruising', 'Bruising / Swelling'), F('sport', 'Sport / Return Goal')] });
  }
  TEMPLATES.muscleStrain = strainTemplate('Muscle Strain Assessment', ROM.lowerLimb, MMT.lowerLimb, ['Resisted Contraction Pain', 'Stretch Pain', 'Palpation Tenderness', 'Functional Test']);
  TEMPLATES.hamstringStrain = strainTemplate('Hamstring Strain Assessment', [['Hip Flexion', 120], ['Knee Flexion', 135], ['Knee Extension', 0], ['Straight Leg Raise', 80]], ['Hamstrings', 'Gluteus Maximus', 'Quadriceps', 'Core / Abdominals'], ['90-90 Hamstring Length', 'Resisted Knee Flexion Pain', 'Bridge Test', 'Sprint Test']);
  TEMPLATES.quadricepsStrain = strainTemplate('Quadriceps Strain Assessment', ROM.knee.concat([['Hip Flexion', 120]]), ['Quadriceps', 'Hip Flexors', 'Hamstrings', 'Gluteus Maximus'], ['Ely Test', 'Resisted Knee Extension Pain', 'Single Leg Squat']);
  TEMPLATES.groinStrain = strainTemplate('Groin / Adductor Assessment', ROM.hip, ['Adductors', 'Hip Flexors', 'Abdominals', 'Gluteus Medius'], ['Adductor Squeeze Test', 'Resisted Adduction Pain', 'FABER Test', 'Copenhagen Adduction Test']);
  TEMPLATES.calfStrain = strainTemplate('Calf Strain Assessment', ROM.ankle, MMT.ankle, ['Thompson Test', 'Single Leg Heel Raise', 'Hop Test', 'Palpation Tenderness']);
  TEMPLATES.tendonGeneric = strainTemplate('Tendon Injury Assessment', ROM.wholeBody, MMT.wholeBody, ['Resisted Contraction Pain', 'Stretch Pain', 'Tendon Palpation', 'Load Tolerance Test']);
  TEMPLATES.ligamentGeneric = strainTemplate('Ligament Injury Assessment', ROM.wholeBody, MMT.wholeBody, ['Stress Test', 'Joint Laxity', 'Effusion / Swelling', 'Functional Stability']);
  TEMPLATES.sportsGeneric = T('Sports Injury Assessment', { rom: ROM.wholeBody, mmt: MMT.wholeBody, balance: true,
    tests: ['Single Leg Hop Test', 'Triple Hop Test', 'Y Balance Test', 'Agility / Change of Direction', 'Sport-Specific Test'],
    scales: [['LEFS / Functional Score', ''], ['VAS Pain /10', '/10'], ['Return to Sport %', '%']],
    fields: [F('injury', 'Injury / Date / Mechanism'), F('sport', 'Sport / Level'), F('goal', 'Return Goal / Date')] });
  TEMPLATES.runningInjury = clone(TEMPLATES.sportsGeneric, 'Running Injury Assessment', { rom: ROM.lowerLimb, mmt: MMT.lowerLimb,
    tests: ['Single Leg Squat Quality', 'Single Leg Heel Raise', 'Hop Test', 'Tibial Palpation', 'Navicular Drop'],
    fields: [F('mileage', 'Weekly Mileage / Change'), F('footwear', 'Footwear'), F('painTiming', 'Pain During / After Run')] });
  TEMPLATES.overuse = clone(TEMPLATES.sportsGeneric, 'Overuse Injury Assessment', { fields: [F('load', 'Training Load Change'), F('site', 'Pain Site'), F('sport', 'Sport / Activity')] });
  TEMPLATES.concussion = T('Concussion Assessment', { side: false, rom: ROM.cervical, mmt: MMT.cervical, neuroScreen: true, balance: true,
    tests: ['Symptom Checklist', 'Balance Error Scoring (BESS)', 'Vestibular Ocular Screen (VOMS)', 'Cervical Flexion-Rotation', 'Exertion Tolerance'],
    scales: [['Symptom Severity Score', ''], ['VAS Headache /10', '/10'], ['Return to Sport Stage', '']],
    fields: [F('injury', 'Injury Date / Mechanism'), F('symptoms', 'Symptoms'), F('redFlags', 'Red Flag Screen', 'select', ['', 'Absent', 'Present - refer'])] });

  /* ----- Fracture (generic + site-specific) ----- */
  function fractureTemplate(title, rom, mmt, tests, extraFields) {
    return T(title, { rom: rom, mmt: mmt, tests: tests, balance: true, circumference: 'Limb circumference - edema/atrophy (cm)',
      scales: [['VAS Pain /10', '/10'], ['Functional Score (DASH/LEFS)', ''], ['Grip / Strength % of other side', '%']],
      fields: [F('fractureSite', 'Fracture Site / Bone / Side'), F('fractureDate', 'Fracture Date', 'date'),
        F('fixation', 'Fixation / Cast / Surgery'), F('weightBearingFx', 'Weight-Bearing Status', 'select', ['', 'Non weight bearing', 'Touch weight bearing', 'Partial weight bearing', 'Full weight bearing']),
        F('union', 'Union Status (X-ray)', 'select', ['', 'Not assessed', 'Healing', 'United', 'Delayed union', 'Non-union']),
        F('edema', 'Edema'), F('precautionsFx', 'Precautions'), F('gaitADL', 'Gait / ADL Status')].concat(extraFields || []) });
  }
  TEMPLATES.fractureGeneric = fractureTemplate('Post-Fracture Rehabilitation Assessment', ROM.wholeBody, MMT.wholeBody, ['Adjacent Joint ROM', 'Muscle Strength', 'Edema Check', 'Gait / ADL Check', 'Scar Mobility']);
  TEMPLATES.fractureShoulder = fractureTemplate('Shoulder / Humerus Fracture Assessment', ROM.shoulder.concat(ROM.elbow.slice(0, 2)), MMT.shoulder, ['Apley Scratch', 'Hand Behind Back', 'Axillary Nerve Sensation', 'Deltoid Contraction']);
  TEMPLATES.fractureElbow = fractureTemplate('Elbow Fracture Assessment', ROM.elbow.concat(ROM.wrist.slice(0, 2)), MMT.elbow, ['Carrying Angle', 'Ulnar Nerve Screen', 'End Feel Check']);
  TEMPLATES.fractureWrist = fractureTemplate('Wrist / Forearm Fracture Assessment', ROM.wrist.concat(ROM.hand.slice(0, 3)), MMT.wristHand, ['Grip Strength', 'Pinch Strength', 'Median Nerve Screen', 'Finger Stiffness Check']);
  TEMPLATES.fractureHand = fractureTemplate('Hand Fracture Assessment', ROM.hand, MMT.wristHand, ['Grip Strength', 'Pinch Strength', 'Finger Cascade', 'Rotational Deformity Check']);
  TEMPLATES.fractureHip = fractureTemplate('Hip / Femur Fracture Assessment', ROM.hip.concat(ROM.knee), MMT.hip, ['Trendelenburg Sign', 'Leg Length Check', 'Sit to Stand', 'Gait with Aid']);
  TEMPLATES.fractureKnee = fractureTemplate('Knee / Patella Fracture Assessment', ROM.knee.concat([['Hip Flexion', 120], ['Ankle Dorsiflexion', 20]]), MMT.knee, ['Extension Lag', 'Effusion / Stroke Test', 'Quadriceps Activation', 'Stair Climbing']);
  TEMPLATES.fractureAnkle = fractureTemplate('Ankle / Leg Fracture Assessment', ROM.ankle.concat(ROM.knee), MMT.ankle, ['Knee-to-Wall Test', 'Single Leg Balance', 'Heel Raise', 'Gait with Aid']);
  TEMPLATES.fractureFoot = fractureTemplate('Foot Fracture Assessment', ROM.foot, MMT.ankle, ['Windlass Test', 'Single Leg Balance', 'Heel Raise', 'Gait Pattern']);
  TEMPLATES.fractureSpine = T('Vertebral Fracture Assessment', { side: false, rom: ROM.thoracic.concat(ROM.lumbar.slice(0, 2)), mmt: MMT.lumbar, neuroScreen: true, balance: true,
    tests: ['SLR Right', 'SLR Left', 'Sit to Stand', 'Balance Test', 'Height Loss Check'],
    scales: [['Oswestry Disability Index (ODI) %', '%'], ['VAS Pain /10', '/10'], ['Timed Up and Go (sec)', 'sec']],
    fields: [F('fractureSite', 'Vertebral Level / Date'), F('brace', 'Brace Use'), F('precautionsFx', 'Precautions (flexion/loading)'), F('osteoporosis', 'Osteoporosis Treatment')] });

  /* ----- Post-op / joint replacement ----- */
  TEMPLATES.postOpGeneric = T('Post-Operative Rehabilitation Assessment', { rom: ROM.wholeBody, mmt: MMT.wholeBody, balance: true, circumference: 'Limb circumference (cm)',
    tests: ['Wound / Scar Mobility', 'Edema Check', 'Adjacent Joint ROM', 'Gait / ADL Check'],
    scales: [['VAS Pain /10', '/10'], ['Functional Score', ''], ['Timed Up and Go (sec)', 'sec']],
    fields: [F('surgery', 'Surgery Type / Date'), F('precautions', 'Surgeon Precautions'), F('wound', 'Wound Status')] });
  TEMPLATES.jointReplacement = clone(TEMPLATES.postOpGeneric, 'Joint Replacement Assessment', {
    fields: [F('joint', 'Joint Replaced / Side / Date'), F('precautions', 'Precautions'), F('legLength', 'Leg Length Difference'), F('wound', 'Wound Status')] });

  /* ----- Neurology ----- */
  function neuroTemplate(title, o) {
    o = o || {};
    return T(title, { side: o.side, rom: o.rom || ROM.wholeBody, mmt: o.mmt || MMT.wholeBody,
      tests: o.tests || [], lengthTests: o.lengthTests || [], scales: o.scales || [['Barthel Index /100', '/100'], ['Berg Balance Scale /56', '/56'], ['Timed Up and Go (sec)', 'sec']],
      fields: NEURO_FIELDS.concat(o.fields || []), neuroScreen: true, balance: true, circumference: o.circumference || '', grip: !!o.grip });
  }
  TEMPLATES.neuroStroke = neuroTemplate('Stroke / Hemiplegia Assessment', { grip: true,
    tests: ['Brunnstrom Stage (arm)', 'Brunnstrom Stage (leg)', 'Modified Ashworth (tone)', 'Sitting Balance', 'Standing Balance', 'Gait Assessment', 'Shoulder Subluxation Check'],
    scales: [['Barthel Index /100', '/100'], ['Berg Balance Scale /56', '/56'], ['Timed Up and Go (sec)', 'sec'], ['10m Walk (sec)', 'sec'], ['Fugl-Meyer (if done)', '']],
    fields: [F('sideAffected', 'Side Affected'), F('onset', 'Onset Date / Type'), F('speechSwallow', 'Speech / Swallowing'), F('shoulderPain', 'Hemiplegic Shoulder Pain'), F('orthosis', 'Orthosis / Aid')] });
  TEMPLATES.neuroSCI = neuroTemplate('Spinal Cord Injury / Paraplegia Assessment', {
    tests: ['Motor Level', 'Sensory Level', 'Modified Ashworth (tone)', 'Sitting Balance', 'Transfers', 'Wheelchair Skills', 'Pressure Area Check'],
    scales: [['Barthel Index /100', '/100'], ['SCIM Score', ''], ['Berg Balance Scale /56', '/56']],
    fields: [F('level', 'Injury Level / Completeness'), F('bladderBowel', 'Bladder / Bowel'), F('spasticity', 'Spasticity Pattern'), F('skin', 'Skin / Pressure Sore Risk'), F('wheelchair', 'Wheelchair / Mobility')] });
  TEMPLATES.parkinson = neuroTemplate('Parkinson Assessment', { side: false,
    tests: ['Tremor', 'Rigidity', 'Bradykinesia (finger taps)', 'Freezing of Gait', 'Pull Test (postural stability)', 'Gait Assessment', 'Sit to Stand'],
    scales: [['Berg Balance Scale /56', '/56'], ['Timed Up and Go (sec)', 'sec'], ['10m Walk (sec)', 'sec'], ['UPDRS Motor (if done)', '']],
    fields: [F('hoehnYahr', 'Hoehn and Yahr Stage'), F('falls', 'Falls History'), F('freezing', 'Freezing Triggers'), F('medicationTiming', 'Medication On/Off State')] });
  TEMPLATES.ms = neuroTemplate('Multiple Sclerosis Assessment', {
    tests: ['Modified Ashworth (tone)', 'Coordination (finger-nose)', 'Romberg', 'Gait Assessment', 'Fatigue Screen'],
    scales: [['Berg Balance Scale /56', '/56'], ['Timed 25-Foot Walk (sec)', 'sec'], ['Fatigue Severity Scale', ''], ['Barthel Index /100', '/100']],
    fields: [F('relapse', 'Relapse / Disease Course'), F('heatSensitivity', 'Heat Sensitivity'), F('bladder', 'Bladder Symptoms')] });
  TEMPLATES.neuroGBS = neuroTemplate('Guillain-Barre Assessment', {
    tests: ['MRC Sum Score', 'Reflexes', 'Sitting Balance', 'Standing Balance', 'Gait Assessment', 'Respiratory Screen'],
    scales: [['MRC Sum Score /60', '/60'], ['Barthel Index /100', '/100'], ['Berg Balance Scale /56', '/56']],
    fields: [F('onset', 'Onset / Nadir Date'), F('ventilation', 'Ventilation History'), F('pain', 'Neuropathic Pain')] });
  TEMPLATES.neuroMND = neuroTemplate('Motor Neuron Disease Assessment', {
    tests: ['Fasciculations', 'Bulbar Screen', 'Respiratory Screen (FVC)', 'Gait Assessment', 'Transfers'],
    scales: [['ALSFRS-R Score', ''], ['Barthel Index /100', '/100'], ['Forced Vital Capacity %', '%']],
    fields: [F('onset', 'Onset Type / Date'), F('speechSwallow', 'Speech / Swallowing'), F('aids', 'Aids / Orthosis')] });
  TEMPLATES.neuropathy = neuroTemplate('Peripheral Neuropathy Assessment', { rom: ROM.lowerLimb.concat(ROM.wrist.slice(0, 2)), mmt: MMT.lowerLimb.concat(['Grip']),
    tests: ['Monofilament Test', 'Vibration Sense', 'Proprioception', 'Ankle Reflex', 'Romberg Eyes Closed', 'Foot Ulcer Check'],
    scales: [['Berg Balance Scale /56', '/56'], ['Timed Up and Go (sec)', 'sec'], ['VAS Burning Pain /10', '/10']],
    fields: [F('distribution', 'Distribution (glove/stocking)'), F('cause', 'Cause (diabetes etc.)'), F('footCare', 'Foot Care / Ulcer Risk')] });
  TEMPLATES.nerveInjury = neuroTemplate('Peripheral Nerve Injury Assessment', { rom: ROM.upperLimb.concat(ROM.ankle.slice(0, 2)), mmt: MMT.upperLimb.concat(['Dorsiflexors']), grip: true,
    tests: ['Tinel Sign (advancing)', 'Sensory Mapping', 'Two-Point Discrimination', 'Muscle Bulk / Wasting', 'Deformity Check (claw/wrist drop)'],
    scales: [['DASH Score', ''], ['Grip Strength (kg)', 'kg'], ['VAS Pain /10', '/10']],
    fields: [F('nerve', 'Nerve Injured / Level / Date'), F('mechanism', 'Mechanism'), F('splint', 'Splint / Orthosis'), F('sensationMap', 'Sensation Recovery')] });
  TEMPLATES.facialPalsy = T('Facial Palsy Assessment', { side: true, rom: [['Eye Closure', 'Full'], ['Mouth Opening (mm)', 45]], mmt: ['Frontalis (forehead)', 'Orbicularis Oculi', 'Zygomaticus (smile)', 'Orbicularis Oris'],
    tests: ['House-Brackmann Grade', 'Eye Closure Complete', 'Bell Phenomenon', 'Synkinesis', 'Forehead Wrinkling', 'Nasolabial Fold Symmetry'],
    scales: [['House-Brackmann Grade (1-6)', ''], ['Sunnybrook Score', '']],
    fields: [F('onset', 'Onset Date / Cause'), F('eyeCare', 'Eye Care / Lubrication'), F('tasteHearing', 'Taste / Hyperacusis')] });
  TEMPLATES.balanceGait = neuroTemplate('Balance / Gait Assessment', { side: false, rom: ROM.lowerLimb, mmt: MMT.lowerLimb,
    tests: ['Romberg Eyes Open', 'Romberg Eyes Closed', 'Single Leg Stance Right', 'Single Leg Stance Left', 'Tandem Walk', 'Gait Assessment', 'Functional Reach'],
    scales: [['Berg Balance Scale /56', '/56'], ['Timed Up and Go (sec)', 'sec'], ['10m Walk (sec)', 'sec'], ['Single Leg Stance (sec)', 'sec']],
    fields: [F('falls', 'Falls History'), F('gaitAid', 'Gait Aid'), F('dizziness', 'Dizziness')] });
  TEMPLATES.muscleWeakness = neuroTemplate('Muscle Weakness Assessment', {
    tests: ['Sit to Stand', 'Gower Sign', 'Trendelenburg Sign', 'Gait Assessment', 'Fatigability'],
    scales: [['Barthel Index /100', '/100'], ['30s Chair Stand (reps)', 'reps'], ['Timed Up and Go (sec)', 'sec']],
    fields: [F('pattern', 'Weakness Pattern (proximal/distal)'), F('cause', 'Cause Under Investigation')] });
  TEMPLATES.tbi = neuroTemplate('Traumatic Brain Injury Assessment', {
    tests: ['Modified Ashworth (tone)', 'Sitting Balance', 'Standing Balance', 'Gait Assessment', 'Coordination', 'Cognitive Screen'],
    scales: [['Barthel Index /100', '/100'], ['Berg Balance Scale /56', '/56'], ['Glasgow Outcome Scale', '']],
    fields: [F('injury', 'Injury Date / Severity'), F('cognition', 'Cognition / Behaviour'), F('speechSwallow', 'Speech / Swallowing')] });
  TEMPLATES.vertigo = T('Vertigo / BPPV Assessment', { side: false, rom: ROM.cervical, mmt: MMT.cervical, neuroScreen: true, balance: true,
    tests: ['Dix-Hallpike Right', 'Dix-Hallpike Left', 'Supine Roll Test', 'Head Impulse Test', 'Romberg', 'Gait Assessment'],
    scales: [['Dizziness Handicap Inventory (DHI)', ''], ['VAS Dizziness /10', '/10'], ['Berg Balance Scale /56', '/56']],
    fields: [F('trigger', 'Trigger Positions'), F('duration', 'Episode Duration'), F('canal', 'Canal Involved'), F('redFlags', 'Central Red Flag Screen', 'select', ['', 'Absent', 'Present - refer'])] });
  TEMPLATES.tmj = T('TMJ Assessment', { rom: ROM.tmj, mmt: ['Jaw Openers', 'Jaw Closers', 'Neck Flexors'],
    tests: ['TMJ Clicking', 'TMJ Locking', 'Deviation on Opening', 'Masseter Tenderness', 'Temporalis Tenderness'],
    scales: [['VAS Pain /10', '/10'], ['Mouth Opening (mm)', 'mm']],
    fields: [F('bruxism', 'Bruxism / Clenching'), F('dental', 'Dental History')] });
  TEMPLATES.headache = clone(TEMPLATES.cervical, 'Headache Assessment', {
    scales: [['Headache Frequency /week', '/wk'], ['VAS Headache /10', '/10'], ['Neck Disability Index (NDI) %', '%']],
    fields: [F('type', 'Headache Type'), F('triggers', 'Triggers'), F('redFlags', 'Red Flag Screen', 'select', ['', 'Absent', 'Present - refer'])] });

  /* ----- Pediatrics ----- */
  function pedsTemplate(title, o) {
    o = o || {};
    return T(title, { side: o.side, rom: o.rom || ROM.wholeBody, mmt: o.mmt || MMT.wholeBody,
      tests: o.tests || [], scales: o.scales || [['GMFM Score', ''], ['PEDI / Functional Score', '']],
      fields: [F('ageMilestones', 'Age / Milestones Achieved'), F('tonePeds', 'Tone', 'select', ['', 'Hypotonia', 'Normal', 'Hypertonia / Spasticity', 'Mixed']),
        F('sitting', 'Sitting', 'select', ['', 'Independent', 'With support', 'Unable']),
        F('standing', 'Standing', 'select', ['', 'Independent', 'With support', 'Unable']),
        F('walking', 'Walking', 'select', ['', 'Independent', 'With aid', 'Unable']),
        F('contracture', 'Contractures'), F('orthosis', 'Orthosis / AFO')].concat(o.fields || []),
      neuroScreen: true, balance: true });
  }
  TEMPLATES.pedsDev = pedsTemplate('Developmental Delay Assessment', { tests: ['Head Control', 'Rolling', 'Sitting Balance', 'Crawling', 'Standing Balance', 'Primitive Reflexes'] });
  TEMPLATES.pedsCP = pedsTemplate('Cerebral Palsy Assessment', {
    tests: ['Modified Ashworth (tone)', 'Selective Motor Control', 'Sitting Balance', 'Standing Balance', 'Gait Assessment', 'Contracture Check (hip/knee/ankle)'],
    scales: [['GMFCS Level (1-5)', ''], ['GMFM Score', ''], ['Modified Ashworth (worst)', '']],
    fields: [F('cpType', 'CP Type / Distribution'), F('gmfcs', 'GMFCS Level'), F('seizures', 'Seizures / Medication'), F('feeding', 'Feeding / Speech')] });
  TEMPLATES.pedsNeuro = pedsTemplate('Pediatric Neurology Assessment', { tests: ['Tone Assessment', 'Reflexes', 'Sitting Balance', 'Standing Balance', 'Gait Assessment', 'Coordination'] });
  TEMPLATES.pedsMSK = pedsTemplate('Pediatric Musculoskeletal Assessment', { rom: ROM.lowerLimb.concat(ROM.shoulder.slice(0, 2)), mmt: MMT.lowerLimb,
    tests: ['Gait Assessment', 'Leg Length Check', 'Hip Abduction Symmetry', 'Foot Posture', 'Spine Screening (Adam test)'],
    scales: [['VAS Pain /10 (faces)', '/10'], ['Functional Score', '']] });
  TEMPLATES.pedsGait = pedsTemplate('Pediatric Gait Assessment', { rom: ROM.lowerLimb, mmt: MMT.lowerLimb,
    tests: ['Gait Pattern (toe/in-toeing)', 'Single Leg Stance', 'Heel Walk', 'Toe Walk', 'Jump / Hop'],
    scales: [['10m Walk (sec)', 'sec'], ['Functional Score', '']] });

  /* ----- Geriatrics / functional / deconditioning ----- */
  TEMPLATES.geriatric = T('Geriatric Rehabilitation Assessment', { side: false, rom: ROM.wholeBody, mmt: MMT.wholeBody, balance: true, grip: true,
    tests: ['Sit to Stand', 'Romberg', 'Single Leg Stance', 'Gait Assessment', 'Frailty Screen'],
    scales: [['Berg Balance Scale /56', '/56'], ['Timed Up and Go (sec)', 'sec'], ['30s Chair Stand (reps)', 'reps'], ['Barthel Index /100', '/100'], ['Grip Strength (kg)', 'kg']],
    fields: [F('falls', 'Falls History'), F('comorbid', 'Comorbidities'), F('cognition', 'Cognition Screen'), F('homeSetup', 'Home Setup / Support')] });
  TEMPLATES.fallRisk = clone(TEMPLATES.geriatric, 'Fall Risk Assessment', {
    tests: ['Timed Up and Go', 'Single Leg Stance', 'Functional Reach', 'Romberg Eyes Closed', 'Gait Assessment', 'Home Hazard Screen'],
    fields: [F('falls', 'Falls in Last Year (number)'), F('fearFalling', 'Fear of Falling'), F('visionMeds', 'Vision / Medication Review')] });
  TEMPLATES.deconditioning = T('Deconditioning / General Rehab Assessment', { side: false, rom: ROM.wholeBody, mmt: MMT.wholeBody, balance: true,
    tests: ['Sit to Stand', '6 Minute Walk Test', 'Stair Climbing', 'Gait Assessment'],
    scales: [['6 Minute Walk Distance (m)', 'm'], ['Borg Dyspnea /10', '/10'], ['SpO2 %', '%'], ['30s Chair Stand (reps)', 'reps'], ['Barthel Index /100', '/100']],
    fields: [F('cause', 'Cause / Hospital Stay'), F('endurance', 'Endurance Note')] });
  TEMPLATES.functionalROM = T('Reduced ROM / Stiffness Assessment', { rom: ROM.wholeBody, mmt: MMT.wholeBody,
    tests: ['End Feel Check', 'Capsular Pattern', 'Adjacent Joint ROM'],
    scales: [['VAS Pain /10', '/10'], ['Functional Score', '']],
    fields: [F('joint', 'Joint / Cause'), F('endFeel', 'End Feel')] });
  TEMPLATES.jointStiffness = clone(TEMPLATES.functionalROM, 'Joint Stiffness Assessment');
  TEMPLATES.mobility = clone(TEMPLATES.balanceGait, 'Mobility Dysfunction Assessment');
  TEMPLATES.functionalWeakness = clone(TEMPLATES.muscleWeakness, 'Functional Weakness Assessment');
  TEMPLATES.jointPain = T('Joint Pain Assessment', { rom: ROM.wholeBody, mmt: MMT.wholeBody,
    tests: ['Effusion / Swelling', 'Crepitus', 'Stress Test', 'Functional Test'],
    scales: [['VAS Pain /10', '/10'], ['Functional Score', '']],
    fields: [F('joints', 'Joints Involved'), F('pattern', 'Pain Pattern')] });

  /* ----- Cardiorespiratory ----- */
  TEMPLATES.cardiopulmonary = T('Cardiopulmonary Rehabilitation Assessment', { side: false, rom: ROM.shoulder.slice(0, 2).concat(ROM.thoracic.slice(0, 2)), mmt: MMT.wholeBody, balance: true,
    tests: ['Chest Expansion', 'Breathing Pattern', 'Cough Effectiveness', 'Sputum Clearance', '6 Minute Walk Test', 'Sit to Stand'],
    scales: [['6 Minute Walk Distance (m)', 'm'], ['Borg Dyspnea /10', '/10'], ['SpO2 Rest %', '%'], ['SpO2 Post-exercise %', '%'], ['Heart Rate Response', 'bpm'], ['mMRC Dyspnea Grade', '']],
    fields: [F('diagnosisCardio', 'Cardio/Respiratory Diagnosis'), F('oxygen', 'Oxygen Use'), F('inhaler', 'Inhaler / Medication'), F('smoking', 'Smoking History')] });
  TEMPLATES.postCABG = clone(TEMPLATES.cardiopulmonary, 'Post Cardiac Surgery Assessment', {
    fields: [F('surgery', 'Surgery Type / Date'), F('sternal', 'Sternal Precautions'), F('wound', 'Wound Status'), F('riskFactors', 'Risk Factors (DM/HTN/lipids)')] });

  /* ----- Women's health ----- */
  TEMPLATES.pelvicFloor = T('Pelvic Floor Assessment', { side: false, rom: ROM.hip, mmt: ['Pelvic Floor (Oxford 0-5)', 'Core / Abdominals', 'Gluteus Maximus', 'Hip Adductors'],
    tests: ['Pelvic Floor Contraction Quality', 'Cough Stress Test', 'Diastasis Recti Check', 'Bladder Diary Review'],
    scales: [['Oxford Pelvic Floor Grade /5', '/5'], ['Leakage Episodes /day', '/day'], ['VAS Pain /10', '/10']],
    fields: [F('symptoms', 'Symptoms (leakage/prolapse/pain)'), F('obstetric', 'Obstetric History'), F('bladderBowel', 'Bladder / Bowel Habits')] });
  TEMPLATES.antenatal = T('Antenatal Assessment', { side: false, rom: ROM.lumbar.concat(ROM.hip.slice(0, 2)), mmt: ['Core / Abdominals', 'Gluteus Maximus', 'Pelvic Floor (Oxford 0-5)'],
    tests: ['Posture Assessment', 'Pelvic Girdle Pain Screen', 'Diastasis Check', 'Edema Check'],
    scales: [['VAS Pain /10', '/10'], ['Walking Tolerance (min)', 'min']],
    fields: [F('gestation', 'Gestation (weeks)'), F('complications', 'Pregnancy Complications'), F('exercise', 'Current Exercise')] });
  TEMPLATES.postnatal = T('Postnatal Assessment', { side: false, rom: ROM.lumbar.concat(ROM.hip.slice(0, 2)), mmt: ['Core / Abdominals', 'Pelvic Floor (Oxford 0-5)', 'Gluteus Maximus'],
    tests: ['Diastasis Recti (finger width)', 'Pelvic Floor Contraction', 'Cough Stress Test', 'Scar Mobility (caesarean)'],
    scales: [['Diastasis Width (fingers)', ''], ['Oxford Pelvic Floor Grade /5', '/5'], ['VAS Pain /10', '/10']],
    fields: [F('delivery', 'Delivery Type / Date'), F('feedingPosture', 'Feeding Posture Pain')] });

  /* ----- Rheumatology / pain / misc systems ----- */
  TEMPLATES.inflammatoryAS = clone(TEMPLATES.lumbar, 'Ankylosing Spondylitis Assessment', { rom: ROM.thoracic.concat(ROM.lumbar),
    tests: ['Schober Test', 'Chest Expansion', 'Occiput to Wall Distance', 'FABER Test', 'Cervical Rotation'],
    scales: [['BASDAI Score', ''], ['BASFI Score', ''], ['Chest Expansion (cm)', 'cm'], ['VAS Pain /10', '/10']],
    fields: [F('morningStiffness', 'Morning Stiffness Duration'), F('medication', 'Medication (NSAID/biologic)')] });
  TEMPLATES.inflammatoryRA = T('Inflammatory Arthritis Assessment', { rom: ROM.wholeBody, mmt: MMT.wholeBody, grip: true, circumference: 'Joint circumference (cm)',
    tests: ['Swollen Joint Count', 'Tender Joint Count', 'Morning Stiffness', 'Grip Strength', 'Deformity Check'],
    scales: [['DAS28 (if done)', ''], ['HAQ Score', ''], ['VAS Pain /10', '/10'], ['Grip Strength (kg)', 'kg']],
    fields: [F('joints', 'Joints Involved'), F('flare', 'Flare Status', 'select', ['', 'Flare', 'Stable', 'Remission']), F('medication', 'DMARD / Biologic')] });
  TEMPLATES.hypermobility = T('Hypermobility Assessment', { side: false, rom: ROM.wholeBody, mmt: MMT.wholeBody, balance: true,
    tests: ['Beighton Score', 'Joint Subluxation History', 'Proprioception Test', 'Single Leg Balance'],
    scales: [['Beighton Score /9', '/9'], ['VAS Pain /10', '/10']],
    fields: [F('dislocations', 'Dislocation / Subluxation History'), F('skin', 'Skin / Systemic Features')] });
  TEMPLATES.fibromyalgia = T('Fibromyalgia / Widespread Pain Assessment', { side: false, rom: ROM.wholeBody, mmt: MMT.wholeBody, balance: true,
    tests: ['Widespread Pain Index', 'Tender Point Screen', 'Fatigue Screen', 'Sleep Screen', '6 Minute Walk Test'],
    scales: [['FIQ Score', ''], ['VAS Pain /10', '/10'], ['Fatigue /10', '/10'], ['6 Minute Walk Distance (m)', 'm']],
    fields: [F('sleep', 'Sleep Quality'), F('mood', 'Mood / Stress'), F('pacing', 'Activity Pacing')] });
  TEMPLATES.chronicPain = clone(TEMPLATES.fibromyalgia, 'Chronic Pain Assessment');
  TEMPLATES.painGeneric = T('Pain Assessment', { rom: ROM.wholeBody, mmt: MMT.wholeBody,
    tests: ['Pain Behaviour Screen', 'Allodynia', 'Functional Test'],
    scales: [['VAS Pain /10', '/10'], ['Functional Score', '']],
    fields: [F('painSite', 'Pain Site / Character'), F('aggravating', 'Aggravating / Relieving')] });
  TEMPLATES.myofascial = T('Myofascial Pain Assessment', { rom: ROM.cervical.concat(ROM.shoulder.slice(0, 2)), mmt: MMT.cervical,
    tests: ['Trigger Point Palpation', 'Taut Band', 'Referred Pain Pattern', 'Jump Sign'],
    lengthTests: ['Upper Trapezius Length', 'Levator Scapulae Length', 'Pectoralis Minor Length'],
    scales: [['VAS Pain /10', '/10'], ['Neck Disability Index (NDI) %', '%']],
    fields: [F('triggerPoints', 'Trigger Point Locations'), F('postureWork', 'Posture / Work Factors')] });
  TEMPLATES.crps = T('CRPS Assessment', { rom: ROM.upperLimb.concat(ROM.lowerLimb), mmt: MMT.wholeBody, circumference: 'Limb circumference - edema (cm)', grip: true,
    tests: ['Allodynia', 'Temperature Asymmetry', 'Colour Change', 'Edema', 'Trophic Changes', 'Motor Neglect Screen'],
    scales: [['VAS Pain /10', '/10'], ['DASH / LEFS Score', ''], ['Grip Strength (kg)', 'kg']],
    fields: [F('budapest', 'Budapest Criteria Features'), F('mirrorTherapy', 'Mirror / Graded Motor Imagery Stage')] });
  TEMPLATES.phantomPain = T('Phantom Limb Pain Assessment', { rom: ROM.wholeBody, mmt: MMT.wholeBody, balance: true, circumference: 'Residual limb circumference (cm)',
    tests: ['Phantom Sensation', 'Stump Pain', 'Neuroma Tenderness', 'Mirror Therapy Response'],
    scales: [['VAS Phantom Pain /10', '/10'], ['Barthel Index /100', '/100']],
    fields: [F('amputation', 'Amputation Level / Date'), F('prosthesis', 'Prosthesis Use')] });
  TEMPLATES.amputation = T('Amputation Rehabilitation Assessment', { rom: ROM.hip.concat(ROM.knee), mmt: MMT.lowerLimb.concat(['Core / Abdominals']), balance: true, circumference: 'Residual limb circumference (cm)',
    tests: ['Stump Shape / Scar', 'Hip Flexion Contracture (Thomas)', 'Single Leg Balance', 'Transfers', 'Prosthetic Gait'],
    lengthTests: ['Thomas Test', '90-90 Hamstring Length'],
    scales: [['Barthel Index /100', '/100'], ['Berg Balance Scale /56', '/56'], ['Timed Up and Go (sec)', 'sec'], ['6 Minute Walk Distance (m)', 'm']],
    fields: [F('level', 'Amputation Level / Side / Date'), F('cause', 'Cause'), F('prosthesis', 'Prosthesis Type / Fit'), F('phantom', 'Phantom Pain'), F('skin', 'Skin / Wound')] });
  TEMPLATES.diabeticFoot = T('Diabetic Foot Assessment', { rom: ROM.foot, mmt: MMT.ankle, balance: true,
    tests: ['Monofilament Test', 'Vibration Sense', 'Pedal Pulses', 'Ulcer / Callus Check', 'Foot Deformity Check', 'Ankle Reflex'],
    scales: [['VAS Pain /10', '/10'], ['Berg Balance Scale /56', '/56']],
    fields: [F('ulcer', 'Ulcer Site / Grade'), F('hba1c', 'HbA1c / Diabetes Control'), F('offloading', 'Offloading / Footwear'), F('vascular', 'Vascular Status')] });
  TEMPLATES.lymphedema = T('Lymphedema Assessment', { rom: ROM.upperLimb.concat(ROM.lowerLimb), mmt: MMT.wholeBody, circumference: 'Limb circumference at marked levels (cm)',
    tests: ['Stemmer Sign', 'Pitting Edema Grade', 'Skin Changes', 'Cellulitis Screen'],
    scales: [['Limb Volume Difference %', '%'], ['VAS Heaviness /10', '/10']],
    fields: [F('cause', 'Cause / Surgery / Nodes Removed'), F('garment', 'Compression Garment'), F('skinCare', 'Skin Care')] });
  TEMPLATES.burns = T('Burns Rehabilitation Assessment', { rom: ROM.wholeBody, mmt: MMT.wholeBody, circumference: 'Limb circumference - edema (cm)',
    tests: ['Scar Assessment (Vancouver)', 'Contracture Check', 'Edema Check', 'Sensation'],
    scales: [['Vancouver Scar Scale', ''], ['VAS Pain /10', '/10'], ['Barthel Index /100', '/100']],
    fields: [F('burn', 'Burn Site / %TBSA / Depth / Date'), F('graft', 'Graft / Surgery'), F('splint', 'Splint / Pressure Garment'), F('itch', 'Itch')] });
  TEMPLATES.oncology = T('Oncology Rehabilitation Assessment', { side: false, rom: ROM.wholeBody, mmt: MMT.wholeBody, balance: true, circumference: 'Limb circumference - lymphedema (cm)',
    tests: ['Fatigue Screen', 'Lymphedema Check', 'Shoulder ROM (post breast surgery)', '6 Minute Walk Test', 'Balance Test'],
    scales: [['6 Minute Walk Distance (m)', 'm'], ['Fatigue /10', '/10'], ['Barthel Index /100', '/100'], ['Borg Dyspnea /10', '/10']],
    fields: [F('cancer', 'Cancer Type / Treatment Stage'), F('chemoRadio', 'Chemo / Radiotherapy'), F('precautionsOnco', 'Precautions (counts/bone mets)')] });


  /* ----- PDF special tests (special_test_of_all_joint__PT.pdf) -----
     Condition-specific: har patient ko sirf uski condition ke tests dikhte hain.
     Frozen Shoulder ke tests generic shoulder se alag hain. */
  TEMPLATES.shoulderFrozen.tests = ['Capsular Pattern (ER > Abd > IR loss)', 'Passive ER Loss vs Active', 'Apley Scratch', 'Hand Behind Back Level', 'Hand Behind Neck', 'Coracoid Tenderness', 'Painful End-Feel', 'Hawkins-Kennedy', 'Neer Impingement'];
  TEMPLATES.shoulderCuff.tests = ['Empty Can (Jobe)', 'Full Can', 'Drop Arm Test', 'External Rotation Lag Sign', 'Lift-off Test', 'Belly-Press Test', 'Bear Hug Test', 'Painful Arc', 'Neer Impingement', 'Hawkins-Kennedy'];
  TEMPLATES.shoulderImpingement.tests = ['Neer Impingement', 'Hawkins-Kennedy', 'Painful Arc', 'Posterior Internal Impingement', 'Empty Can (Jobe)', 'Scapular Assistance Test', 'Cross-Body Adduction (Scarf)'];
  TEMPLATES.shoulderInstability.tests = ['Anterior Apprehension (Crank)', 'Relocation Test', 'Posterior Apprehension', 'Anterior Drawer (shoulder)', 'Posterior Drawer (shoulder)', 'Sulcus Sign', 'Load and Shift', 'Clunk Test'];
  TEMPLATES.shoulderGeneric.tests = ['Neer Impingement', 'Hawkins-Kennedy', 'Empty Can (Jobe)', 'Speed Test', 'Yergason Test', 'Anterior Apprehension (Crank)', 'Apley Scratch', 'Cross-Body Adduction (Scarf)'];
  TEMPLATES.shoulderLabral = clone(TEMPLATES.shoulderGeneric, 'Shoulder Labral / SLAP Assessment', {
    tests: ["O'Brien Test (SLAP)", 'SLAP Prehension Test', 'Clunk Test', 'Crank Test', 'Biceps Load Test', 'Anterior Apprehension (Crank)', 'Speed Test'],
    fields: [F('mechanism', 'Mechanism (throwing/fall)'), F('clicking', 'Clicking / Catching'), F('sport', 'Sport / Overhead Activity')] });
  TEMPLATES.shoulderBiceps = clone(TEMPLATES.shoulderGeneric, 'Biceps Tendon Assessment', {
    tests: ['Speed Test', 'Yergason Test', 'Bicipital Groove Tenderness', "O'Brien Test (SLAP)", 'Upper Cut Test'],
    fields: [F('painLocation', 'Pain Location (front of shoulder)')] });
  TEMPLATES.shoulderAC = clone(TEMPLATES.shoulderGeneric, 'AC Joint Assessment', {
    tests: ['Cross-Body Adduction (Scarf)', 'AC Joint Tenderness', 'Paxinos Sign', 'Resisted AC Extension', "O'Brien Test (SLAP)"],
    fields: [F('mechanism', 'Mechanism (fall on shoulder)')] });
  TEMPLATES.thoracicOutlet = clone(TEMPLATES.cervical, 'Thoracic Outlet Assessment', {
    tests: ['Adson Test', 'Costoclavicular (Eden) Test', 'Wright Hyperabduction Test', 'Roos / EAST Test', 'ULTT Right', 'ULTT Left', 'Pulse / Colour Change'],
    fields: [F('symptoms', 'Arm Symptoms (tingling/heaviness)'), F('aggravating', 'Aggravating (overhead work)')] });
  TEMPLATES.lumbar.tests = ['SLR Right (deg)', 'SLR Left (deg)', 'Crossed / Well-Leg SLR', 'Sciatic Tension Sign', 'Bowstring / Cram Test', 'Slump Test', 'Femoral Nerve Traction (Prone Knee Bend)', 'Quadrant / Kemp Test', 'Valsalva', 'Prone Instability Test', 'Repeated Movement (centralisation)'];
  TEMPLATES.lumbarRadicular.tests = ['SLR Right (deg)', 'SLR Left (deg)', 'Crossed / Well-Leg SLR', 'Sciatic Tension Sign', 'Bowstring / Cram Test', 'Slump Test', 'Femoral Nerve Traction (Prone Knee Bend)', 'Kernig / Brudzinski (if indicated)', 'Heel Walk (L5)', 'Toe Walk (S1)'];
  TEMPLATES.lumbarStenosis.tests = ['Bicycle / van Gelderen Test', 'Two-Stage Treadmill / Walking Test', 'Stoop Test', 'SLR Right (deg)', 'SLR Left (deg)', 'Romberg'];
  TEMPLATES.siJoint = clone(TEMPLATES.lumbar, 'SI Joint Assessment', {
    tests: ['Thigh Thrust', 'Gaenslen Test', 'Sacral Thrust', 'SI Compression', 'SI Distraction', 'Standing Flexion Test (SI)', 'Sitting Flexion Test', 'Long Sitting Test', 'Patrick / FABER Test'],
    fields: [F('painLocation', 'Pain Location (buttock/PSIS)'), F('aggravating', 'Aggravating (standing/sitting)')] });
  TEMPLATES.cervical.tests = ['Spurling / Foraminal Compression', 'Distraction Test', 'Shoulder Abduction Relief (Bakody)', 'ULTT Median', 'ULTT Radial', 'ULTT Ulnar', 'Cervical Flexion-Rotation Test', 'Deep Neck Flexor Endurance (CCFT)', 'Vertebral Artery Test (caution - not definitive)', 'Hautant Test (caution)', 'Sharp-Purser (caution, if indicated)'];
  TEMPLATES.cervicalRadicular.tests = ['Spurling / Foraminal Compression', 'Distraction Test', 'Shoulder Abduction Relief (Bakody)', 'ULTT Median', 'ULTT Radial', 'ULTT Ulnar', 'Valsalva', 'Vertebral Artery Test (caution - not definitive)'];
  TEMPLATES.hipGeneric.tests = ['Patrick / FABER Test', 'FADIR Test', 'Trendelenburg Sign', 'Log Roll Test', 'Scour Test', 'Piriformis Test', 'Leg Length Check'];
  TEMPLATES.hipGeneric.lengthTests = ['Thomas Test', 'Ober Test', 'Ely Test', '90-90 Hamstring Length'];
  TEMPLATES.piriformis = clone(TEMPLATES.hipGeneric, 'Piriformis Syndrome Assessment', {
    tests: ['Piriformis Test', 'FAIR Test', 'Patrick / FABER Test', 'Seated Piriformis Stretch Pain', 'SLR Right (deg)', 'SLR Left (deg)'],
    fields: [F('painLocation', 'Pain Location (buttock)'), F('sittingPain', 'Sitting Pain')] });
  TEMPLATES.kneeGeneric.tests = ['McMurray Test', 'Apley Compression / Distraction', 'Lachman Test', 'Anterior Drawer', 'Posterior Drawer', 'Valgus Stress', 'Varus Stress', 'Clarke Sign', 'Patellar Tap / Ballotable', 'Patellar Apprehension', 'Effusion / Stroke Test'];
  TEMPLATES.kneeMeniscus.tests = ['McMurray Test', 'Apley Compression / Distraction', 'Thessaly Test', 'Joint Line Tenderness', 'Deep Squat Pain'];
  TEMPLATES.pfps.tests = ['Clarke Sign', 'Patellar Apprehension', 'Patellar Grind', 'Step Down Test', 'Single Leg Squat Quality'];
  TEMPLATES.ankleGeneric.tests = ['Anterior Drawer (ankle)', 'Talar Tilt / Kleiger Test', 'Thompson Test', 'Syndesmosis Squeeze Test', 'Homan Sign (caution - calf pain = DVT suspicion, refer urgently)', 'Knee-to-Wall Test', 'Single Leg Balance'];
  TEMPLATES.ankleSprain.tests = ['Anterior Drawer (ankle)', 'Talar Tilt / Kleiger Test', 'Syndesmosis Squeeze Test', 'Single Leg Balance Eyes Closed', 'Star Excursion / Y Balance', 'Homan Sign (caution - calf pain = DVT suspicion, refer urgently)'];
  TEMPLATES.footGeneric.tests = ['Feiss Line', 'Navicular Drop', 'Windlass Test', 'Single Leg Heel Raise', 'Too Many Toes Sign'];
  TEMPLATES.elbowGeneric.tests = ['Cozen Test (resisted wrist extension)', 'Mill Test', 'Maudsley Test', 'Golfer Elbow Test (resisted wrist flexion)', 'Valgus Stress (elbow)', 'Varus Stress (elbow)', 'Moving Valgus Stress', 'Pronator Teres Syndrome Test', 'Tinel at Cubital Tunnel', 'Elbow Flexion Test (ulnar nerve)'];
  TEMPLATES.elbowLateral.tests = ['Cozen Test (resisted wrist extension)', 'Mill Test', 'Maudsley Test', 'Resisted Supination', 'Chair Lift Test', 'Grip Strength Pain'];
  TEMPLATES.elbowMedial.tests = ['Golfer Elbow Test (resisted wrist flexion)', 'Resisted Pronation', 'Valgus Stress (elbow)', 'Moving Valgus Stress', 'Tinel at Cubital Tunnel', 'Elbow Flexion Test (ulnar nerve)'];
  TEMPLATES.wristGeneric.tests = ['Phalen Test', 'Reverse Phalen', 'Tinel Sign', 'Carpal Compression (Durkan)', 'Finkelstein / Eichhoff Test', 'Watson Scaphoid Shift', 'TFCC Load / Press Test', 'Piano Key Sign', 'Allen Test'];
  TEMPLATES.cts.tests = ['Phalen Test', 'Reverse Phalen', 'Tinel Sign', 'Carpal Compression (Durkan)', 'Thenar Wasting', 'Two-Point Discrimination', 'Froment Sign'];
  TEMPLATES.dequervain.tests = ['Finkelstein / Eichhoff Test', 'WHAT Test', 'Resisted Thumb Extension'];
  TEMPLATES.handGeneric.tests = ['Finkelstein / Eichhoff Test', 'Phalen Test', 'Tinel Sign', 'Froment Sign', 'Bunnell-Littler Test', 'Triggering / Locking', 'Two-Point Discrimination', 'Allen Test'];

  /* Formal hint: purpose of each special test. */
  var TEST_HINTS = [
    [/anterior drawer \(ankle\)|talar tilt|kleiger/i, 'Ankle ligament assessment'],
    [/capsular|passive er|apley scratch|hand behind|coracoid|end-feel/i, 'Capsular pattern assessment'],
    [/neer|hawkins|painful arc|internal impingement/i, 'Subacromial impingement assessment'],
    [/empty can|full can|drop arm|lag sign|lift-off|belly|bear hug/i, 'Rotator cuff strength assessment'],
    [/apprehension|relocation|sulcus|load and shift|drawer \(shoulder\)/i, 'Shoulder instability assessment'],
    [/o.brien|slap|clunk|crank|biceps load/i, 'Labral / SLAP assessment'],
    [/speed|yergason|bicipital|upper cut/i, 'Biceps tendon assessment'],
    [/cross-body|scarf|ac joint|paxinos/i, 'AC joint assessment'],
    [/adson|eden|costoclavicular|wright|roos|east/i, 'Thoracic outlet assessment'],
    [/slr|straight leg|crossed|sciatic|bowstring|cram|slump|femoral nerve|kernig|brudzinski/i, 'Neural tension assessment (record degrees)'],
    [/quadrant|kemp|valsalva|prone instability|centralisation/i, 'Lumbar joint / disc assessment'],
    [/bicycle|van gelderen|treadmill|stoop/i, 'Lumbar stenosis assessment'],
    [/thigh thrust|gaenslen|sacral|si compression|si distraction|standing flexion|sitting flexion|long sitting/i, 'Sacroiliac joint assessment'],
    [/spurling|foraminal|distraction|bakody|ulnt|ultt/i, 'Cervical nerve root assessment'],
    [/vertebral artery|hautant|sharp-purser/i, 'Caution: screening only, not definitive. Stop and refer if dizziness or vomiting occurs.'],
    [/flexion-rotation|ccft|deep neck/i, 'Upper cervical / deep neck flexor assessment'],
    [/faber|patrick|fadir|log roll|scour/i, 'Hip joint assessment'],
    [/trendelenburg/i, 'Hip abductor strength assessment'],
    [/thomas|ober|ely|90-90|hamstring length/i, 'Muscle length assessment'],
    [/piriformis|fair/i, 'Piriformis assessment'],
    [/leg length/i, 'Leg length comparison'],
    [/lachman|anterior drawer|pivot|lever/i, 'ACL integrity'],
    [/posterior drawer|posterior sag|quadriceps active/i, 'PCL integrity'],
    [/valgus/i, 'MCL integrity'],
    [/varus/i, 'LCL integrity'],
    [/collateral/i, 'Collateral ligament integrity'],
    [/mcmurray|apley compression|thessaly|joint line/i, 'Meniscus assessment'],
    [/clarke|patellar|kneecap/i, 'Patellofemoral joint assessment'],
    [/effusion|stroke test|ballotable|patellar tap/i, 'Joint swelling assessment'],
    [/thompson|achilles/i, 'Achilles tendon integrity'],
    [/squeeze|syndesmosis/i, 'Syndesmosis assessment'],
    [/homan/i, 'Caution: calf pain may indicate DVT. Stop exercise and refer urgently.'],
    [/feiss|navicular|windlass|too many toes/i, 'Foot arch assessment'],
    [/cozen|mill|maudsley|resisted supination|chair lift/i, 'Lateral elbow (tennis elbow) assessment'],
    [/golfer|resisted wrist flexion|resisted pronation|pronator/i, 'Medial elbow (golfer elbow) assessment'],
    [/phalen|durkan|carpal compression|thenar/i, 'Carpal tunnel assessment'],
    [/tinel|cubital|elbow flexion test/i, 'Nerve irritation assessment'],
    [/finkelstein|eichhoff|what test/i, 'Thumb tendon assessment (De Quervain)'],
    [/watson|scaphoid/i, 'Scaphoid assessment'],
    [/tfcc|piano key/i, 'TFCC assessment'],
    [/froment|bunnell/i, 'Hand intrinsic muscle assessment'],
    [/allen/i, 'Hand circulation assessment'],
    [/dix-hallpike|supine roll|head impulse/i, 'Vestibular (BPPV) assessment - perform with support'],
    [/romberg|single leg|tandem|gait|balance/i, 'Balance assessment'],
    [/heel walk|toe walk/i, 'Lower limb nerve / muscle strength (L5/S1)']
  ];
  function testHint(name) {
    for (var i = 0; i < TEST_HINTS.length; i++) if (TEST_HINTS[i][0].test(name)) return TEST_HINTS[i][1];
    return '';
  }

  /* ----- diagnosis -> template map (every diagnosis.js entry) ----- */
  var DIAGNOSIS_MAP = {
  "AC Joint Pain": "shoulderAC",
  "ACL Injury": "kneeACL",
  "ACL Reconstruction Rehabilitation": "aclRecon",
  "Abdominal Surgery Rehabilitation": "postOpGeneric",
  "Above Knee Amputation Rehabilitation": "amputation",
  "Achilles Repair Rehabilitation": "achilles",
  "Achilles Rupture Rehabilitation": "achilles",
  "Achilles Tendinopathy": "achilles",
  "Acute Pain": "painGeneric",
  "Adductor Strain": "groinStrain",
  "Adductor Tendinopathy": "groinStrain",
  "Adhesive Capsulitis": "shoulderFrozen",
  "Adolescent Idiopathic Scoliosis": "scoliosis",
  "Amputation Rehabilitation": "amputation",
  "Amputation Stump Rehabilitation": "amputation",
  "Ankle Arthritis": "ankleGeneric",
  "Ankle Fracture Rehabilitation": "fractureAnkle",
  "Ankle Impingement": "ankleGeneric",
  "Ankle Instability": "ankleSprain",
  "Ankle Ligament Reconstruction Rehabilitation": "ankleSprain",
  "Ankle Pain": "ankleGeneric",
  "Ankle Sprain": "ankleSprain",
  "Ankylosing Spondylitis": "inflammatoryAS",
  "Antenatal Rehabilitation": "antenatal",
  "Asthma Rehabilitation": "cardiopulmonary",
  "Autism Motor Rehabilitation": "pedsDev",
  "Avascular Necrosis Hip Rehabilitation": "hipOA",
  "Back Pain": "lumbar",
  "Baker Cyst": "kneeGeneric",
  "Balance Disorder Elderly": "fallRisk",
  "Balance Dysfunction": "balanceGait",
  "Bell's Palsy": "facialPalsy",
  "Below Knee Amputation Rehabilitation": "amputation",
  "Biceps Femoris Injury": "hamstringStrain",
  "Biceps Tendinopathy": "shoulderBiceps",
  "Biceps Tendon Rupture Rehabilitation": "shoulderSurgery",
  "Boutonniere Deformity Rehabilitation": "tendonHand",
  "Brachial Plexus Birth Injury": "pedsNeuro",
  "Brachial Plexus Injury Rehabilitation": "nerveInjury",
  "Breast Surgery Rehabilitation": "oncology",
  "Bronchiectasis Rehabilitation": "cardiopulmonary",
  "Burns Rehabilitation": "burns",
  "COPD Exacerbation Rehabilitation": "cardiopulmonary",
  "COPD Rehabilitation": "cardiopulmonary",
  "Calcaneum Fracture Rehabilitation": "fractureFoot",
  "Calcific Tendinitis Shoulder": "shoulderCuff",
  "Calf Strain": "calfStrain",
  "Cardiopulmonary Rehabilitation": "cardiopulmonary",
  "Carpal Tunnel Release Rehabilitation": "cts",
  "Carpal Tunnel Syndrome": "cts",
  "Cartilage Repair Rehabilitation": "kneeGeneric",
  "Cauda Equina Syndrome Rehabilitation": "neuroSCI",
  "Cellulitis Recovery Rehabilitation": "lymphedema",
  "Central Pain Syndrome": "neuroStroke",
  "Cerebellar Ataxia": "balanceGait",
  "Cerebral Palsy": "pedsCP",
  "Cerebral Palsy Adult Rehabilitation": "pedsCP",
  "Cervical Disc Prolapse": "cervicalRadicular",
  "Cervical Facet Pain": "cervical",
  "Cervical Instability": "cervical",
  "Cervical Myelopathy": "cervicalRadicular",
  "Cervical Pain": "cervical",
  "Cervical Radiculopathy": "cervicalRadicular",
  "Cervical Spondylosis": "cervical",
  "Cervicogenic Headache": "cervical",
  "Charcot Marie Tooth Rehabilitation": "neuropathy",
  "Chondromalacia Patella": "pfps",
  "Chronic Pain": "chronicPain",
  "Chronic Pelvic Pain": "pelvicFloor",
  "Chronic Widespread Pain": "fibromyalgia",
  "Clavicle Fracture Rehabilitation": "fractureShoulder",
  "Clubfoot / CTEV Rehabilitation": "pedsMSK",
  "Coccydynia": "lumbar",
  "Colles Fracture Rehabilitation": "fractureWrist",
  "Compartment Syndrome Rehabilitation": "runningInjury",
  "Complex Regional Pain Syndrome": "crps",
  "Concussion Return to Sport Rehabilitation": "concussion",
  "Cubital Tunnel Syndrome": "nerveInjury",
  "De Quervain's Tenosynovitis": "dequervain",
  "Deconditioning": "deconditioning",
  "Deep Vein Thrombosis Rehabilitation": "lymphedema",
  "Degenerative Disc Disease": "lumbar",
  "Dementia Mobility Rehabilitation": "geriatric",
  "Developmental Delay": "pedsDev",
  "Developmental Dysplasia of Hip": "pedsMSK",
  "Diabetes Exercise Rehabilitation": "deconditioning",
  "Diabetic Foot Rehabilitation": "diabeticFoot",
  "Diabetic Peripheral Neuropathy": "neuropathy",
  "Diastasis Recti Rehabilitation": "postnatal",
  "Distal Radius Fracture Rehabilitation": "fractureWrist",
  "Down Syndrome Rehabilitation": "pedsDev",
  "Dupuytren Contracture": "handGeneric",
  "Dystonia Rehabilitation": "parkinson",
  "Elbow Arthritis": "elbowGeneric",
  "Elbow Fracture Rehabilitation": "fractureElbow",
  "Elbow Pain": "elbowGeneric",
  "Elbow Stiffness": "elbowStiffness",
  "Encephalitis Sequelae Rehabilitation": "tbi",
  "Erb Palsy Rehabilitation": "pedsNeuro",
  "Essential Tremor Rehabilitation": "parkinson",
  "Extensor Tendon Injury Rehabilitation": "tendonHand",
  "External Fixator Rehabilitation": "fractureGeneric",
  "Facet Joint Pain": "lumbar",
  "Facial Palsy": "facialPalsy",
  "Fall Risk / Mobility Dysfunction": "fallRisk",
  "Femur Fracture Rehabilitation": "fractureHip",
  "Fibromyalgia": "fibromyalgia",
  "Finger Joint Stiffness": "handGeneric",
  "Flat Foot / Pes Planus": "footGeneric",
  "Flexor Tendon Injury Rehabilitation": "tendonHand",
  "Foot Drop": "neuropathy",
  "Foot Fracture Rehabilitation": "fractureFoot",
  "Foot Pain": "footGeneric",
  "Fracture Rehabilitation": "fractureGeneric",
  "Frailty Rehabilitation": "geriatric",
  "Frozen Shoulder": "shoulderFrozen",
  "Functional Neurological Disorder": "functionalWeakness",
  "Functional Weakness": "functionalWeakness",
  "Gait Dysfunction": "balanceGait",
  "Genu Valgum / Knock Knees": "kneeOA",
  "Genu Varum / Bow Legs": "kneeOA",
  "Geriatric Rehabilitation": "geriatric",
  "Golfer's Elbow": "elbowMedial",
  "Gout Rehabilitation": "inflammatoryRA",
  "Greater Trochanteric Pain Syndrome": "gtps",
  "Groin Strain": "groinStrain",
  "Growing Pains / Pediatric Knee Pain": "pedsMSK",
  "Guillain-Barre Syndrome Rehabilitation": "neuroGBS",
  "Hallux Valgus": "footGeneric",
  "Hammer Toe": "footGeneric",
  "Hamstring Strain": "hamstringStrain",
  "Hamstring Tendinopathy": "hamstringStrain",
  "Hand Arthritis": "handGeneric",
  "Hand Fracture Rehabilitation": "fractureHand",
  "Hand Pain": "handGeneric",
  "Hand Tendon Repair Rehabilitation": "tendonHand",
  "Head Neck Cancer Rehabilitation": "oncology",
  "Heart Failure Rehabilitation": "postCABG",
  "Hemiparesis": "neuroStroke",
  "Hemiplegia": "neuroStroke",
  "Hip Arthroscopy Rehabilitation": "hipGeneric",
  "Hip Bursitis": "gtps",
  "Hip Flexor Strain": "muscleStrain",
  "Hip Fracture Rehabilitation": "fractureHip",
  "Hip Joint Stiffness": "hipStiffness",
  "Hip Labral Tear": "hipGeneric",
  "Hip Osteoarthritis": "hipOA",
  "Hip Pain": "hipGeneric",
  "Humerus Fracture Rehabilitation": "fractureShoulder",
  "Huntington Disease Rehabilitation": "parkinson",
  "Hypermobility Syndrome": "hypermobility",
  "Hypertension Exercise Rehabilitation": "deconditioning",
  "Hypotonia Rehabilitation": "pedsDev",
  "Hysterectomy Rehabilitation": "pelvicFloor",
  "IT Band Syndrome": "itband",
  "Interstitial Lung Disease Rehabilitation": "cardiopulmonary",
  "Intertrochanteric Fracture Rehabilitation": "fractureHip",
  "Joint Pain": "jointPain",
  "Joint Stiffness": "jointStiffness",
  "Juvenile Idiopathic Arthritis": "inflammatoryRA",
  "Knee Bursitis": "kneeGeneric",
  "Knee Joint Stiffness": "kneeStiffness",
  "Knee Ligament Injury": "kneeLigament",
  "Knee Osteoarthritis": "kneeOA",
  "Knee Pain": "kneeGeneric",
  "Knee Synovitis / Effusion": "kneeGeneric",
  "Kyphosis": "scoliosis",
  "LCL Injury": "kneeCollateral",
  "Labral Repair Rehabilitation": "shoulderSurgery",
  "Leg Length Discrepancy": "hipGeneric",
  "Ligament Injury": "ligamentGeneric",
  "Low Back Pain": "lumbar",
  "Lumbar Canal Stenosis with Claudication": "lumbarStenosis",
  "Lumbar Disc Herniation": "lumbarRadicular",
  "Lumbar Disc Prolapse": "lumbarRadicular",
  "Lumbar Radiculopathy": "lumbarRadicular",
  "Lumbar Spondylosis": "lumbar",
  "Lymphedema": "lymphedema",
  "MCL Injury": "kneeCollateral",
  "MPFL Reconstruction Rehabilitation": "kneeGeneric",
  "Mallet Finger Rehabilitation": "tendonHand",
  "Mastitis / Breast Engorgement Physio": "postnatal",
  "Mechanical Low Back Pain": "lumbar",
  "Median Nerve Injury Rehabilitation": "nerveInjury",
  "Meningitis Sequelae Rehabilitation": "tbi",
  "Meniscectomy Rehabilitation": "meniscectomy",
  "Meniscus Injury": "kneeMeniscus",
  "Metacarpal Fracture Rehabilitation": "fractureHand",
  "Metatarsal Fracture Rehabilitation": "fractureFoot",
  "Metatarsalgia": "footGeneric",
  "Migraine Physiotherapy": "headache",
  "Mobility Dysfunction": "mobility",
  "Morton's Neuroma": "footGeneric",
  "Motor Neuron Disease Rehabilitation": "neuroMND",
  "Multiple Fracture Rehabilitation": "fractureGeneric",
  "Multiple Sclerosis Rehabilitation": "ms",
  "Muscle Contusion Rehabilitation": "muscleStrain",
  "Muscle Strain": "muscleStrain",
  "Muscle Weakness": "muscleWeakness",
  "Muscular Dystrophy Rehabilitation": "pedsNeuro",
  "Musculoskeletal Pain": "painGeneric",
  "Myasthenia Gravis Rehabilitation": "neuroMND",
  "Myofascial Pain Syndrome": "myofascial",
  "Neck Pain": "cervical",
  "Neck of Femur Fracture Rehabilitation": "fractureHip",
  "Neuropathic Pain Rehabilitation": "neuropathy",
  "Non Union / Delayed Union Fracture": "fractureGeneric",
  "ORIF Rehabilitation": "fractureGeneric",
  "Obesity Rehabilitation / Weight Management Exercise": "deconditioning",
  "Olecranon Bursitis": "elbowGeneric",
  "Olecranon Fracture Rehabilitation": "fractureElbow",
  "Oncology Rehabilitation": "oncology",
  "Osgood Schlatter Disease": "patellarTendinopathy",
  "Osteitis Pubis": "groinStrain",
  "Osteoarthritis Multiple Joints": "jointPain",
  "Osteoporosis Rehabilitation": "geriatric",
  "Overuse Injury": "overuse",
  "PCL Injury": "kneePCL",
  "PCL Reconstruction Rehabilitation": "kneePCL",
  "Paraplegia": "neuroSCI",
  "Parkinson's Disease Rehabilitation": "parkinson",
  "Patella Fracture Rehabilitation": "fractureKnee",
  "Patellar Dislocation Rehabilitation": "kneeGeneric",
  "Patellar Instability": "pfps",
  "Patellar Tendinopathy": "patellarTendinopathy",
  "Patellofemoral Pain Syndrome": "pfps",
  "Pediatric Flat Foot": "pedsMSK",
  "Pediatric Fracture Rehabilitation": "fractureGeneric",
  "Pediatric Gait Dysfunction": "pedsGait",
  "Pediatric Musculoskeletal Condition": "pedsMSK",
  "Pediatric Neurological Rehabilitation": "pedsNeuro",
  "Pediatric Torticollis": "pedsMSK",
  "Pelvic Floor Dysfunction": "pelvicFloor",
  "Pelvic Fracture Rehabilitation": "fractureHip",
  "Pelvic Organ Prolapse Rehabilitation": "pelvicFloor",
  "Peripheral Arterial Disease Rehabilitation": "cardiopulmonary",
  "Peripheral Neuropathy": "neuropathy",
  "Peroneal Nerve Injury Rehabilitation": "nerveInjury",
  "Peroneal Tendinopathy": "ankleGeneric",
  "Perthes Disease Rehabilitation": "pedsMSK",
  "Phalangeal Fracture Rehabilitation": "fractureHand",
  "Phantom Limb Pain": "phantomPain",
  "Piriformis Syndrome": "piriformis",
  "Plantar Fasciitis": "plantar",
  "Plica Syndrome": "kneeGeneric",
  "Polymyalgia Rheumatica Rehabilitation": "inflammatoryRA",
  "Post ACL Surgery Rehabilitation": "aclRecon",
  "Post CABG Rehabilitation": "postCABG",
  "Post COVID Rehabilitation": "cardiopulmonary",
  "Post Caesarean Rehabilitation": "postnatal",
  "Post Cast Removal Stiffness": "fractureGeneric",
  "Post Chemotherapy Weakness Rehabilitation": "oncology",
  "Post Discectomy Rehabilitation": "spineSurgery",
  "Post Fracture Rehabilitation": "fractureGeneric",
  "Post Herpetic Neuralgia Rehabilitation": "neuropathy",
  "Post Hip Fracture Geriatric Rehabilitation": "fractureHip",
  "Post ICU Weakness Rehabilitation": "deconditioning",
  "Post Joint Replacement Rehabilitation": "jointReplacement",
  "Post Laminectomy Rehabilitation": "spineSurgery",
  "Post Myocardial Infarction Rehabilitation": "postCABG",
  "Post Operative Rehabilitation": "postOpGeneric",
  "Post Pneumonia Rehabilitation": "cardiopulmonary",
  "Post Polio Syndrome Rehabilitation": "neuroStroke",
  "Post Spinal Fusion Rehabilitation": "spineSurgery",
  "Post Spine Surgery Rehabilitation": "spineSurgery",
  "Post Valve Replacement Rehabilitation": "postCABG",
  "Posterior Tibial Tendon Dysfunction": "footGeneric",
  "Postnatal Rehabilitation": "postnatal",
  "Postural Dysfunction": "posture",
  "Pregnancy Related Back Pain": "antenatal",
  "Prostate Surgery Rehabilitation": "pelvicFloor",
  "Proximal Humerus Fracture Rehabilitation": "fractureShoulder",
  "Psoriatic Arthritis Rehabilitation": "inflammatoryRA",
  "Quadriceps Strain": "quadricepsStrain",
  "Quadriceps Tendinopathy": "patellarTendinopathy",
  "Quadriplegia / Tetraplegia": "neuroSCI",
  "Radial Head Fracture Rehabilitation": "fractureElbow",
  "Radial Nerve Palsy": "nerveInjury",
  "Radial Tunnel Syndrome": "nerveInjury",
  "Radius Ulna Fracture Rehabilitation": "fractureWrist",
  "Reactive Arthritis Rehabilitation": "inflammatoryRA",
  "Rectus Femoris Injury": "quadricepsStrain",
  "Recurrent Falls Rehabilitation": "fallRisk",
  "Reduced Range of Motion": "functionalROM",
  "Rheumatoid Arthritis": "inflammatoryRA",
  "Rib Dysfunction / Costochondritis": "thoracic",
  "Rotator Cuff Injury": "shoulderCuff",
  "Rotator Cuff Repair Rehabilitation": "shoulderSurgery",
  "Rotator Cuff Tendinopathy": "shoulderCuff",
  "Runner's Knee": "pfps",
  "Running Injury": "runningInjury",
  "Sacroiliac Joint Dysfunction": "siJoint",
  "Sacroiliac Joint Pain": "siJoint",
  "Sarcopenia": "geriatric",
  "Scaphoid Fracture Rehabilitation": "fractureWrist",
  "Scheuermann Kyphosis": "scoliosis",
  "Sciatica": "lumbarRadicular",
  "Scoliosis": "scoliosis",
  "Sesamoiditis": "footGeneric",
  "Sever Disease": "pedsMSK",
  "Shin Splints": "runningInjury",
  "Shoulder Arthritis": "shoulderGeneric",
  "Shoulder Dislocation Rehabilitation": "shoulderInstability",
  "Shoulder Fracture Rehabilitation": "fractureShoulder",
  "Shoulder Impingement Syndrome": "shoulderImpingement",
  "Shoulder Instability": "shoulderInstability",
  "Shoulder Labral Tear": "shoulderLabral",
  "Shoulder Pain": "shoulderGeneric",
  "Skin Graft Rehabilitation": "burns",
  "Slipped Capital Femoral Epiphysis": "pedsMSK",
  "Snapping Hip Syndrome": "hipGeneric",
  "Soleus Strain": "calfStrain",
  "Spasticity": "neuroStroke",
  "Spina Bifida Rehabilitation": "pedsNeuro",
  "Spinal Cord Injury Rehabilitation": "neuroSCI",
  "Spinal Stenosis": "lumbarStenosis",
  "Spondylolisthesis": "lumbar",
  "Spondylolysis": "lumbar",
  "Sports Hernia / Athletic Pubalgia": "groinStrain",
  "Sports Injury Rehabilitation": "sportsGeneric",
  "Sports Rehabilitation": "sportsGeneric",
  "Stress Fracture Rehabilitation": "fractureGeneric",
  "Stroke Rehabilitation": "neuroStroke",
  "Subacromial Bursitis": "shoulderImpingement",
  "Supracondylar Fracture Rehabilitation": "fractureElbow",
  "Suprascapular Nerve Entrapment": "nerveInjury",
  "Swimmer Shoulder": "shoulderImpingement",
  "Syndesmosis Injury": "ankleSprain",
  "Systemic Lupus Erythematosus Rehabilitation": "inflammatoryRA",
  "TFCC Injury": "wristGeneric",
  "TMJ Dysfunction": "tmj",
  "Tarsal Tunnel Syndrome": "nerveInjury",
  "Tendon Injury": "tendonGeneric",
  "Tennis Elbow": "elbowLateral",
  "Tennis Leg / Medial Gastrocnemius Tear": "calfStrain",
  "Tension Type Headache": "headache",
  "Thoracic Back Pain": "thoracic",
  "Thoracic Disc Prolapse": "thoracic",
  "Thoracic Outlet Syndrome": "thoracicOutlet",
  "Thoracic Surgery Rehabilitation": "cardiopulmonary",
  "Throwing Shoulder Rehabilitation": "shoulderInstability",
  "Thumb Osteoarthritis": "handGeneric",
  "Tibia Fibula Fracture Rehabilitation": "fractureAnkle",
  "Tibial Plateau Fracture Rehabilitation": "fractureKnee",
  "Toe Walking": "pedsGait",
  "Torticollis": "cervical",
  "Total Hip Replacement Rehabilitation": "thr",
  "Total Knee Replacement": "tkr",
  "Total Knee Replacement Rehabilitation": "tkr",
  "Total Shoulder Replacement Rehabilitation": "shoulderSurgery",
  "Transverse Myelitis Rehabilitation": "neuroSCI",
  "Traumatic Brain Injury Rehabilitation": "tbi",
  "Trigeminal Neuralgia Rehabilitation": "facialPalsy",
  "Trigger Finger": "handGeneric",
  "Trigger Finger Release Rehabilitation": "handGeneric",
  "Trigger Point Pain": "myofascial",
  "Ulnar Nerve Entrapment Wrist": "nerveInjury",
  "Ulnar Nerve Injury Rehabilitation": "nerveInjury",
  "Upper Limb Amputation Rehabilitation": "amputation",
  "Urinary Incontinence Rehabilitation": "pelvicFloor",
  "Vaginismus / Dyspareunia Rehabilitation": "pelvicFloor",
  "Varicose Veins Rehabilitation": "lymphedema",
  "Vertebral Fracture Rehabilitation": "fractureSpine",
  "Vertigo / BPPV": "vertigo",
  "Vestibular Dysfunction": "vertigo",
  "Whiplash Injury": "cervical",
  "Winged Scapula": "nerveInjury",
  "Wrist Arthritis": "wristGeneric",
  "Wrist Fracture Rehabilitation": "fractureWrist",
  "Wrist Pain": "wristGeneric",
  "Wrist Stiffness": "wristStiffness"
};
  var KEYWORD_RULES = [
    [/frozen shoulder|adhesive capsulitis/, 'shoulderFrozen'],
    [/rotator cuff repair|shoulder replacement|labral repair|bankart/, 'shoulderSurgery'],
    [/biceps tendin|biceps tendon pain/, 'shoulderBiceps'],
    [/rotator cuff/, 'shoulderCuff'],
    [/impingement|subacromial|swimmer/, 'shoulderImpingement'],
    [/labral|slap/, 'shoulderLabral'],
    [/thoracic outlet/, 'thoracicOutlet'],
    [/ac joint|acromioclavicular/, 'shoulderAC'],
    [/shoulder instability|dislocation|throwing/, 'shoulderInstability'],
    [/shoulder/, 'shoulderGeneric'],
    [/tennis elbow|lateral epicondyl/, 'elbowLateral'],
    [/golfer|medial epicondyl/, 'elbowMedial'],
    [/elbow.*fracture|olecranon|radial head|supracondylar/, 'fractureElbow'],
    [/elbow stiff/, 'elbowStiffness'],
    [/elbow|cubital|radial tunnel/, 'elbowGeneric'],
    [/carpal tunnel/, 'cts'],
    [/de quervain/, 'dequervain'],
    [/scaphoid|colles|distal radius|radius ulna|forearm fracture|wrist fracture/, 'fractureWrist'],
    [/wrist stiff/, 'wristStiffness'],
    [/wrist|tfcc/, 'wristGeneric'],
    [/tendon.*(hand|finger)|mallet|boutonniere|flexor tendon|extensor tendon/, 'tendonHand'],
    [/metacarpal|phalangeal|hand fracture|finger fracture/, 'fractureHand'],
    [/hand|finger|thumb|dupuytren|trigger finger/, 'handGeneric'],
    [/total hip|hip replacement/, 'thr'],
    [/neck of femur|intertrochanteric|femur fracture|pelvic fracture|hip fracture/, 'fractureHip'],
    [/trochanteric|hip bursitis/, 'gtps'],
    [/hip.*(arthritis|osteoarthritis|avn|avascular)/, 'hipOA'],
    [/hip stiff/, 'hipStiffness'],
    [/piriformis/, 'piriformis'],
    [/hip|groin/, 'hipGeneric'],
    [/total knee|knee replacement/, 'tkr'],
    [/acl.*(reconstruction|surgery)|post acl/, 'aclRecon'],
    [/acl/, 'kneeACL'],
    [/pcl/, 'kneePCL'],
    [/mcl|lcl|collateral/, 'kneeCollateral'],
    [/meniscectomy/, 'meniscectomy'],
    [/meniscus|meniscal/, 'kneeMeniscus'],
    [/patellofemoral|runner|chondromalacia|patellar instability/, 'pfps'],
    [/it band|iliotibial/, 'itband'],
    [/patellar tendin|jumper|osgood|quadriceps tendin/, 'patellarTendinopathy'],
    [/patella fracture|tibial plateau/, 'fractureKnee'],
    [/knee.*(arthritis|osteoarthritis)/, 'kneeOA'],
    [/knee stiff/, 'kneeStiffness'],
    [/knee/, 'kneeGeneric'],
    [/achilles/, 'achilles'],
    [/plantar fasci/, 'plantar'],
    [/ankle.*fracture|tibia|fibula/, 'fractureAnkle'],
    [/ankle sprain|ankle instability|syndesmosis|high ankle/, 'ankleSprain'],
    [/ankle/, 'ankleGeneric'],
    [/calcaneum|metatarsal.*fracture|foot fracture/, 'fractureFoot'],
    [/foot|hallux|metatarsalgia|neuroma|flat foot|pes planus|hammer toe|sesamoid|sever/, 'footGeneric'],
    [/vertebral fracture|compression fracture|spine fracture/, 'fractureSpine'],
    [/fracture|cast removal|orif|external fixator|non union|delayed union/, 'fractureGeneric'],
    [/discectomy|laminectomy|spinal fusion|spine surgery/, 'spineSurgery'],
    [/ankylosing/, 'inflammatoryAS'],
    [/scoliosis|kyphosis|scheuermann/, 'scoliosis'],
    [/sciatica|lumbar radicul|lumbar disc|slipped disc|cauda equina/, 'lumbarRadicular'],
    [/stenosis|claudication/, 'lumbarStenosis'],
    [/cervical radicul|cervical disc|cervical myelopathy/, 'cervicalRadicular'],
    [/cervical|neck|whiplash|torticollis/, 'cervical'],
    [/thoracic|rib|costochondritis/, 'thoracic'],
    [/sacroiliac|si joint/, 'siJoint'],
    [/lumbar|low back|back pain|spondyl|coccydynia|facet/, 'lumbar'],
    [/postur/, 'posture'],
    [/stroke|hemipleg|hemipares|post polio|spasticity|central pain/, 'neuroStroke'],
    [/parapleg|quadripleg|tetrapleg|spinal cord|transverse myelitis|spina bifida/, 'neuroSCI'],
    [/parkinson|dystonia|tremor|huntington/, 'parkinson'],
    [/multiple sclerosis/, 'ms'],
    [/guillain/, 'neuroGBS'],
    [/motor neuron|myasthenia|als/, 'neuroMND'],
    [/brain injury|tbi|meningitis|encephalitis/, 'tbi'],
    [/bell|facial palsy|trigeminal/, 'facialPalsy'],
    [/bppv|vertigo|vestibular/, 'vertigo'],
    [/neuropathy|foot drop|charcot|post herpetic/, 'neuropathy'],
    [/nerve|plexus|erb|winged scapula/, 'nerveInjury'],
    [/ataxia|balance|gait/, 'balanceGait'],
    [/cerebral palsy/, 'pedsCP'],
    [/developmental|down syndrome|hypotonia|autism/, 'pedsDev'],
    [/pediatric|child|clubfoot|ctev|ddh|dysplasia of hip|perthes|toe walking|muscular dystrophy/, 'pedsMSK'],
    [/hamstring/, 'hamstringStrain'],
    [/quadriceps strain|rectus femoris/, 'quadricepsStrain'],
    [/calf|soleus|tennis leg|gastrocnemius/, 'calfStrain'],
    [/groin|adductor|osteitis pubis|sports hernia|athletic pubalgia/, 'groinStrain'],
    [/muscle strain|contusion/, 'muscleStrain'],
    [/concussion/, 'concussion'],
    [/shin splint|compartment|running/, 'runningInjury'],
    [/sport|overuse/, 'sportsGeneric'],
    [/copd|asthma|bronchiectasis|pneumonia|covid|lung|cardiopulmonary|pulmonary/, 'cardiopulmonary'],
    [/cabg|cardiac|myocardial|heart failure|valve/, 'postCABG'],
    [/pelvic floor|incontinence|prolapse|pelvic pain|vaginismus|prostate|hysterectomy/, 'pelvicFloor'],
    [/antenatal|pregnancy/, 'antenatal'],
    [/postnatal|postpartum|diastasis|caesarean|mastitis/, 'postnatal'],
    [/rheumatoid|psoriatic|gout|lupus|polymyalgia|juvenile.*arthritis|reactive arthritis/, 'inflammatoryRA'],
    [/hypermobility|ehlers/, 'hypermobility'],
    [/fibromyalgia|widespread pain/, 'fibromyalgia'],
    [/crps|complex regional/, 'crps'],
    [/phantom/, 'phantomPain'],
    [/amputation|stump/, 'amputation'],
    [/diabetic foot/, 'diabeticFoot'],
    [/lymphedema|lymphoedema|cellulitis|varicose|deep vein/, 'lymphedema'],
    [/burn|skin graft/, 'burns'],
    [/cancer|oncology|chemotherapy|mastectomy|breast surgery/, 'oncology'],
    [/tmj|jaw|temporomandibular/, 'tmj'],
    [/migraine|headache/, 'headache'],
    [/myofascial|trigger point/, 'myofascial'],
    [/geriatric|frailty|dementia|sarcopenia|osteoporosis/, 'geriatric'],
    [/fall/, 'fallRisk'],
    [/decondition|icu weakness|obesity|diabetes exercise|hypertension exercise/, 'deconditioning'],
    [/reduced range|rom restriction/, 'functionalROM'],
    [/joint stiffness|stiff/, 'jointStiffness'],
    [/mobility/, 'mobility'],
    [/weakness/, 'muscleWeakness'],
    [/joint pain|arthritis|osteoarthritis/, 'jointPain'],
    [/chronic pain/, 'chronicPain'],
    [/pain/, 'painGeneric'],
    [/post operative|postoperative|rehabilitation|rehab/, 'postOpGeneric']
  ];
  function resolveFamily(diagnosisText) {
    var raw = trim(diagnosisText);
    if (!raw) return null;
    var tokens = raw.split(',').map(function (s) { return trim(s); }).filter(Boolean);
    for (var i = 0; i < tokens.length; i++) {
      if (DIAGNOSIS_MAP[tokens[i]]) return DIAGNOSIS_MAP[tokens[i]];
    }
    var lower = raw.toLowerCase();
    for (var j = 0; j < KEYWORD_RULES.length; j++) {
      if (KEYWORD_RULES[j][0].test(lower)) return KEYWORD_RULES[j][1];
    }
    return null;
  }
  function getTemplate(family) { return TEMPLATES[family] || null; }

  /* ---------- assessment data helpers ---------- */
  function romValue(v) {
    if (v == null || v === '') return null;
    if (typeof v === 'object') return num(v.arom != null && v.arom !== '' ? v.arom : v.prom);
    return num(v);
  }
  function romGain(initial, latest) {
    var a = romValue(initial), b = romValue(latest);
    if (a === null || b === null) return null;
    return Math.round((b - a) * 10) / 10;
  }
  function pctImprovement(initial, latest) {
    var a = num(initial), b = num(latest);
    if (a === null || b === null || a === 0) return null;
    return Math.round(((a - b) / Math.abs(a)) * 100);
  }
  function hasAssessmentData(d) {
    if (!d) return false;
    function anyObj(o) { return o && Object.keys(o).some(function (k) { var v = o[k]; return v != null && v !== '' && v !== false && !(typeof v === 'object' && !Object.keys(v).some(function (kk) { return v[kk] != null && v[kk] !== '' && v[kk] !== false; })); }); }
    return anyObj(d.rom) || anyObj(d.tests) || anyObj(d.lengthTests) || anyObj(d.mmt) ||
      anyObj(d.scales) || anyObj(d.fields) || !!trim(d.notes) || !!trim(d.goals);
  }
  function summaryText(d) {
    if (!d) return '';
    var parts = [];
    if (d.diagnosis) parts.push(d.diagnosis);
    if (d.side) parts.push(d.side);
    var rom = d.rom || {};
    Object.keys(rom).slice(0, 4).forEach(function (k) {
      var v = romValue(rom[k]); if (v !== null) parts.push(k + ' ' + v + '°');
    });
    var tests = d.tests || {};
    var pos = Object.keys(tests).filter(function (k) { return /positive/i.test(tests[k]); });
    if (pos.length) parts.push('Positive: ' + pos.map(function (k) { return k + (d.testNotes && d.testNotes[k] ? ' (' + d.testNotes[k] + ')' : ''); }).join(', '));
    if (d.notes) parts.push(d.notes);
    return parts.join(' | ');
  }

  /* ---------- form rendering ---------- */
  var inputCls = 'ca-in';
  var labelCls = 'ca-label';
  function prevHint(prev, group, key) {
    if (!prev || !prev[group]) return '';
    var v = prev[group][key];
    if (v == null || v === '') return '';
    if (typeof v === 'object') v = (v.arom || '') + (v.prom ? ' / P' + v.prom : '');
    if (!trim(v)) return '';
    return '<span class="ca-prev">Prev: ' + esc(v) + '</span>';
  }
  function fieldInput(f, value) {
    var key = f[0], label = f[1], type = f[2], options = f[3];
    var v = value == null ? '' : value;
    if (type === 'select' && options) {
      return '<div class="ca-field"><label class="' + labelCls + '">' + esc(label) + '</label><select data-assess-field="' + esc(key) + '" class="' + inputCls + '">' +
        options.map(function (o) { return '<option value="' + esc(o) + '"' + (String(v) === String(o) ? ' selected' : '') + '>' + esc(o || 'Select') + '</option>'; }).join('') + '</select></div>';
    }
    if (type === 'textarea') {
      return '<div class="ca-field"><label class="' + labelCls + '">' + esc(label) + '</label><textarea rows="2" data-assess-field="' + esc(key) + '" class="' + inputCls + '">' + esc(v) + '</textarea></div>';
    }
    return '<div class="ca-field"><label class="' + labelCls + '">' + esc(label) + '</label><input type="' + (type === 'date' ? 'date' : type === 'number' ? 'number' : 'text') + '" data-assess-field="' + esc(key) + '" value="' + esc(v) + '" class="' + inputCls + '"></div>';
  }
  function testRow(name, group, value, prev, noteSource) {
    var vals = [['Positive', 'Pos'], ['Negative', 'Neg'], ['Not Done', 'ND']];
    var btns = vals.map(function (pair) {
      var v = pair[0], on = value === v;
      return '<button type="button" title="' + v + '" aria-pressed="' + (on ? 'true' : 'false') + '" data-assess-test="' + esc(group) + '" data-test-name="' + esc(name) + '" data-test-val="' + v + '" data-selected="' + (on ? '1' : '') + '"' + (on ? ' style="' + segInlineStyle(v) + '"' : '') + ' class="ca-seg-btn">' + pair[1] + '</button>';
    }).join('');
    var hint = testHint(name);
    var noteVal = (noteSource && noteSource.testNotes && noteSource.testNotes[name]) ? noteSource.testNotes[name] : ((prev && prev.testNotes && prev.testNotes[name]) ? prev.testNotes[name] : '');
    return '<div class="ca-test" title="' + esc(name + (hint ? ' - ' + hint : '')) + '"><span class="ca-test-name">' + esc(name) +
      (hint ? ' <span class="ca-hint">- ' + esc(hint) + '</span>' : '') + prevHint(prev, group, name) + '</span>' +
      '<span class="ca-seg">' + btns +
      '<input type="text" data-assess-test-note="' + esc(name) + '" value="' + esc(noteVal) + '" placeholder="Deg/Note" title="Optional: degree or short note (for example SLR 40 degrees)" class="ca-note"></span></div>';
  }
  function isVasScale(name) { return /^VAS\b/i.test(trim(name)); }
  function applyBaselineVas(data, vas) {
    if (!data || vas == null || vas === '' || isNaN(Number(vas))) return data;
    var t = getTemplate(data.family);
    var vasScale = t && t.scales.filter(function (sc) { return isVasScale(sc[0]); })[0];
    if (!data.scales) data.scales = {};
    data.scales[vasScale ? vasScale[0] : 'VAS Pain /10'] = String(Math.max(0, Math.min(10, Number(vas))));
    return data;
  }
  function renderFormHtml(family, opts) {
    injectCompactCss();
    opts = opts || {};
    /* Enrollment me VAS sirf Body Chart Baseline par hai; assessment
       (1st + 2nd block) me dobara nahi dikhega. Re-assessment modal
       (default mode) me VAS scale rehta hai. */
    var hideVas = opts.hideVas === true || opts.context === 'enrollment';
    var t = getTemplate(family);
    if (!t) return '';
    var prev = opts.previous || null;
    var val = opts.values || {};
    var showProm = showPromByDefault(family, t.title, val);
    var romRows = t.rom.map(function (r) {
      var name = r[0], normal = r[1];
      var cur = (val.rom && val.rom[name]) || {};
      if (typeof cur !== 'object') cur = { arom: cur };
      return '<div class="ca-rom-cell">' +
        '<span class="ca-move-row"><span class="ca-move" title="' + esc(name) + '">' + esc(name) + '</span>' +
        '<span class="ca-normal">N ~' + esc(normal) + '\u00b0</span></span>' + prevHint(prev, 'rom', name) +
        '<span class="ca-rom-inputs">' +
        '<input type="number" step="any" placeholder="AROM" aria-label="' + esc(name) + ' AROM" data-assess-rom="' + esc(name) + '" data-rom-part="arom" data-rom-normal="' + esc(normal) + '" value="' + esc(cur.arom == null ? '' : cur.arom) + '" class="ca-in ca-rom-in">' +
        '<label class="ca-prom-wrap ca-prom">' +
        '<input type="number" step="any" placeholder="PROM" aria-label="' + esc(name) + ' PROM" data-assess-rom="' + esc(name) + '" data-rom-part="prom" value="' + esc(cur.prom == null ? '' : cur.prom) + '" class="ca-in ca-rom-in ca-prom-in"></label>' +
        '<button type="button" title="Pain at end range" data-assess-endpain="' + esc(name) + '" data-selected="' + (cur.endPain ? '1' : '') + '" class="ca-pain">Pain</button></span></div>';
    }).join('');
    var mmtRows = t.mmt.map(function (m) {
      var cur = (val.mmt && val.mmt[m]) || '';
      var optsHtml = ['', '0', '1', '2', '3', '3+', '4', '4+', '5'].map(function (o) {
        return '<option value="' + o + '"' + (String(cur) === o ? ' selected' : '') + '>' + (o || 'MMT') + '</option>';
      }).join('');
      return '<div class="ca-field"><label class="ca-label">' + esc(m) + '</label><select data-assess-mmt="' + esc(m) + '" class="ca-in">' + optsHtml + '</select>' + prevHint(prev, 'mmt', m) + '</div>';
    }).join('');
    var scaleRows = t.scales.filter(function (sc) { return !(hideVas && isVasScale(sc[0])); }).map(function (sc) {
      var cur = (val.scales && val.scales[sc[0]]) || '';
      return '<div class="ca-field"><label class="ca-label">' + esc(sc[0]) + '</label><input type="text" inputmode="decimal" data-assess-scale="' + esc(sc[0]) + '" value="' + esc(cur) + '" class="ca-in">' + prevHint(prev, 'scales', sc[0]) + '</div>';
    }).join('');
    var fields = t.fields.map(function (f) { return fieldInput(f, val.fields && val.fields[f[0]]); }).join('');
    var neuro = '';
    if (t.neuroScreen) {
      neuro = '<p class="ca-sec">Neuro Screen</p><div class="ca-grid">' +
        fieldInput(F('dermatome', 'Dermatome / Sensation'), val.fields && val.fields.dermatome) +
        fieldInput(F('myotome', 'Myotome Weakness'), val.fields && val.fields.myotome) +
        fieldInput(F('reflexScreen', 'Reflexes'), val.fields && val.fields.reflexScreen) + '</div>';
    }
    var balance = '';
    if (t.balance) {
      balance = '<p class="ca-sec">Balance / Gait</p><div class="ca-grid">' +
        fieldInput(F('berg', 'Berg /56', 'number'), val.fields && val.fields.berg) +
        fieldInput(F('tug', 'TUG (sec)', 'number'), val.fields && val.fields.tug) +
        fieldInput(F('sls', 'Single Leg Stance (sec)', 'number'), val.fields && val.fields.sls) +
        fieldInput(F('gaitPattern', 'Gait Pattern'), val.fields && val.fields.gaitPattern) + '</div>';
    }
    var circ = t.circumference ? '<div class="ca-grid2" style="margin-top:6px">' +
      fieldInput(F('circumferenceAffected', t.circumference + ' - affected', 'number'), val.fields && val.fields.circumferenceAffected) +
      fieldInput(F('circumferenceOther', t.circumference + ' - other side', 'number'), val.fields && val.fields.circumferenceOther) + '</div>' : '';
    var grip = t.grip ? '<div class="ca-grid2" style="margin-top:6px">' +
      fieldInput(F('gripKg', 'Grip Strength (kg)', 'number'), val.fields && val.fields.gripKg) +
      fieldInput(F('pinchKg', 'Pinch Strength (kg)', 'number'), val.fields && val.fields.pinchKg) + '</div>' : '';
    var sideHtml = '';
    if (t.side) {
      sideHtml = '<div class="ca-side"><span class="ca-side-label">Side</span>' +
        ['Right', 'Left', 'Bilateral', 'NA'].map(function (o) {
          return '<button type="button" data-assess-side-chip="' + o + '" data-selected="' + ((val.side || '') === o ? '1' : '') + '" class="ca-chip">' + o + '</button>';
        }).join('') +
        '<input type="hidden" data-assess-side value="' + esc(val.side || '') + '"></div>';
    }
    var testsHtml = '';
    if (t.tests.length || t.lengthTests.length) {
      testsHtml = '<div class="ca-tests"><p class="ca-sec" style="margin-top:0">2. Special Tests <span style="text-transform:none;color:#64748b;font-weight:700">- Select Positive / Negative / Not Done</span></p>' +
        '<div class="ca-tests-grid">' + t.tests.map(function (x) { return testRow(x, 'tests', val.tests && val.tests[x], prev, val); }).join('') + '</div>' +
        (t.lengthTests.length ? '<p class="ca-sec">Muscle Length</p><div class="ca-tests-grid">' + t.lengthTests.map(function (x) { return testRow(x, 'lengthTests', val.lengthTests && val.lengthTests[x], prev, val); }).join('') + '</div>' : '') +
        '</div>';
    }
    return '<div class="assess-form ca-form' + (showProm ? ' ca-show-prom' : ' ca-hide-prom') + '" data-assess-family="' + esc(family) + '"' + (hideVas ? ' data-hide-vas="1"' : '') + '>' +
      '<div class="ca-head"><p class="ca-title">' + esc(t.title) + '</p><span style="display:flex;gap:5px;flex-wrap:wrap">' +
        (prev ? '<button type="button" data-assess-action="copy-prev" class="ca-btn">Copy Previous</button>' : '') +
        '<button type="button" data-assess-action="toggle-prom" class="ca-btn">' + (showProm ? 'Hide PROM' : '+ PROM') + '</button>' +
        '<button type="button" data-assess-action="rom-normal" class="ca-btn ca-btn-green">ROM = Normal</button>' +
      '</span></div>' +
      sideHtml +
      '<p class="ca-sec" style="margin-top:2px">1. Range of Motion (degrees)</p>' +
      '<div class="ca-rom" style="max-width:' + (Math.min(t.rom.length, 6) * 196) + 'px">' + romRows + '</div>' +
      testsHtml +
      neuro + balance +
      '<p class="ca-sec">Muscle Strength (MMT 0-5)</p><div class="ca-grid">' + mmtRows + '</div>' +
      (scaleRows ? '<p class="ca-sec">Functional Scales</p><div class="ca-grid">' + scaleRows + '</div>' : '') +
      '<details class="ca-extra"><summary>Extra details (optional) - condition, device, goals, notes</summary>' +
        (fields ? '<p class="ca-sec">Condition Details</p><div class="ca-grid2">' + fields + '</div>' : '') +
        circ + grip +
        '<div class="ca-grid" style="margin-top:6px">' +
          fieldInput(F('assistiveDevice', 'Assistive Device', 'select', ['', 'None', 'Stick', 'Crutch', 'Walker', 'Wheelchair', 'Orthosis / AFO', 'Sling', 'Brace']), val.fields && val.fields.assistiveDevice) +
          fieldInput(F('weightBearing', 'Weight Bearing', 'select', ['', 'Full', 'Partial', 'Touch', 'Non weight bearing', 'NA']), val.fields && val.fields.weightBearing) +
          fieldInput(F('adlLevel', 'ADL Level', 'select', ['', 'Independent', 'Minimal assist', 'Moderate assist', 'Maximal assist', 'Dependent']), val.fields && val.fields.adlLevel) +
        '</div>' +
        '<div class="ca-grid2" style="margin-top:6px">' +
          '<div class="ca-field"><label class="ca-label">Patient Goals</label><textarea rows="2" data-assess-goals class="ca-in">' + esc(val.goals || '') + '</textarea></div>' +
          '<div class="ca-field"><label class="ca-label">Precautions</label><textarea rows="2" data-assess-precautions class="ca-in">' + esc(val.precautions || '') + '</textarea></div>' +
        '</div>' +
        '<div class="ca-field" style="margin-top:6px"><label class="ca-label">Assessment Notes</label><textarea rows="2" data-assess-notes class="ca-in">' + esc(val.notes || '') + '</textarea></div>' +
      '</details></div>';
  }
  function collectForm(root, diagnosis) {
    if (!root) return null;
    var family = root.getAttribute('data-assess-family') || '';
    var d = { family: family, template: getTemplate(family) ? getTemplate(family).title : family,
      diagnosis: trim(diagnosis), side: '', rom: {}, tests: {}, lengthTests: {}, mmt: {}, scales: {}, fields: {},
      goals: '', precautions: '', notes: '' };
    var sideEl = root.querySelector('[data-assess-side]');
    if (sideEl) d.side = sideEl.value;
    root.querySelectorAll('[data-assess-rom]').forEach(function (el) {
      if (!trim(el.value)) return;
      var name = el.getAttribute('data-assess-rom');
      if (!d.rom[name]) d.rom[name] = {};
      d.rom[name][el.getAttribute('data-rom-part')] = el.value;
    });
    root.querySelectorAll('[data-assess-endpain][data-selected="1"]').forEach(function (el) {
      var name = el.getAttribute('data-assess-endpain');
      if (!d.rom[name]) d.rom[name] = {};
      d.rom[name].endPain = true;
    });
    root.querySelectorAll('[data-assess-test][data-selected="1"]').forEach(function (el) {
      d[el.getAttribute('data-assess-test')][el.getAttribute('data-test-name')] = el.getAttribute('data-test-val');
    });
    d.testNotes = {};
    root.querySelectorAll('[data-assess-test-note]').forEach(function (el) { if (trim(el.value)) d.testNotes[el.getAttribute('data-assess-test-note')] = trim(el.value); });
    root.querySelectorAll('[data-assess-mmt]').forEach(function (el) { if (trim(el.value)) d.mmt[el.getAttribute('data-assess-mmt')] = el.value; });
    root.querySelectorAll('[data-assess-scale]').forEach(function (el) { if (trim(el.value)) d.scales[el.getAttribute('data-assess-scale')] = el.value; });
    root.querySelectorAll('[data-assess-field]').forEach(function (el) { if (trim(el.value)) d.fields[el.getAttribute('data-assess-field')] = el.value; });
    var g = root.querySelector('[data-assess-goals]'); if (g) d.goals = trim(g.value);
    var p = root.querySelector('[data-assess-precautions]'); if (p) d.precautions = trim(p.value);
    var n = root.querySelector('[data-assess-notes]'); if (n) d.notes = trim(n.value);
    return d;
  }
  function bindForm(root, previous) {
    if (!root || root._assessBound) return;
    root._assessBound = true;
    root.addEventListener('click', function (e) {
      var sideChip = e.target.closest ? e.target.closest('[data-assess-side-chip]') : null;
      if (sideChip) {
        var wasSide = sideChip.getAttribute('data-selected') === '1';
        root.querySelectorAll('[data-assess-side-chip]').forEach(function (c) { c.setAttribute('data-selected', ''); });
        var sideInput = root.querySelector('[data-assess-side]');
        if (!wasSide) { sideChip.setAttribute('data-selected', '1'); if (sideInput) sideInput.value = sideChip.getAttribute('data-assess-side-chip'); }
        else if (sideInput) sideInput.value = '';
        return;
      }
      var testBtn = e.target.closest ? e.target.closest('[data-assess-test]') : null;
      if (testBtn) {
        e._caTestHandled = true;
        var group = testBtn.getAttribute('data-assess-test'), name = testBtn.getAttribute('data-test-name');
        var wasOn = testBtn.getAttribute('data-selected') === '1';
        root.querySelectorAll('[data-assess-test="' + group + '"]').forEach(function (b) {
          if (b.getAttribute('data-test-name') === name) {
            b.setAttribute('data-selected', '');
            b.setAttribute('aria-pressed', 'false');
            paintSegBtn(b);
          }
        });
        if (!wasOn) {
          testBtn.setAttribute('data-selected', '1');
          testBtn.setAttribute('aria-pressed', 'true');
          paintSegBtn(testBtn);
        }
        return;
      }
      var painBtn = e.target.closest ? e.target.closest('[data-assess-endpain]') : null;
      if (painBtn) {
        var on = painBtn.getAttribute('data-selected') === '1';
        painBtn.setAttribute('data-selected', on ? '' : '1');
        return;
      }
      var actionBtn = e.target.closest ? e.target.closest('[data-assess-action]') : null;
      if (actionBtn) {
        var action = actionBtn.getAttribute('data-assess-action');
        if (action === 'toggle-prom') {
          var hiding = root.classList.toggle('ca-hide-prom');
          root.classList.toggle('ca-show-prom', !hiding);
          actionBtn.textContent = hiding ? '+ PROM' : 'Hide PROM';
        }
        if (action === 'rom-normal') {
          root.querySelectorAll('[data-assess-rom][data-rom-part="arom"]').forEach(function (el) {
            var normal = el.getAttribute('data-rom-normal');
            if (normal && !isNaN(parseFloat(normal))) el.value = normal;
          });
        }
        if (action === 'copy-prev' && previous) {
          var family = root.getAttribute('data-assess-family');
          var parent = root.parentElement;
          if (parent) {
            parent.innerHTML = renderFormHtml(family, { previous: previous, values: previous, hideVas: root.getAttribute('data-hide-vas') === '1' });
            bindForm(parent.querySelector('.assess-form'), previous);
          }
        }
      }
    });
  }

  /* ---------- host app globals (safe access) ---------- */
  function host(name) {
    try { return eval(name); } catch (e) { return undefined; }
  }
  function toast(msg, type) {
    var fn = host('showToast');
    if (typeof fn === 'function') fn(msg, type || 'info');
  }
  function patientByName(name) {
    var map = host('patientLookup') || (typeof window !== 'undefined' ? window.patientLookup : null);
    return (map && name && map[name]) || null;
  }
  function currentPatientName() {
    return host('selectedPatientName') || (typeof window !== 'undefined' ? window._currentWorkspacePatient : null) || null;
  }
  function notesFor(patientId) {
    var notes = host('progressNotes') || {};
    var key = String(patientId || '').trim().toUpperCase();
    return notes[key] || notes[patientId] || [];
  }
  function structuredAssessments(patientId) {
    return notesFor(patientId).filter(function (n) { return n && n.structured; })
      .slice().sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
  }
  function nowIso() {
    var fn = host('getLocalISOString');
    return typeof fn === 'function' ? fn() : new Date().toISOString();
  }
  function fmtDate(d) {
    var fn = host('formatDateDMY');
    if (typeof fn === 'function' && d) { try { return fn(d); } catch (e) {} }
    return d ? String(d).slice(0, 10) : '';
  }

  function saveAssessment(patientId, patientName, data, type) {
    if (!patientId || !hasAssessmentData(data)) return null;
    var existing = structuredAssessments(patientId);
    var assessType = type || (existing.length ? 'Re-assessment' : 'Initial');
    var date = nowIso();
    var objective = summaryText(data);
    var plan = [data.goals ? 'Goals: ' + data.goals : '', data.precautions ? 'Precautions: ' + data.precautions : ''].filter(Boolean).join(' | ');
    var entry = {
      date: date, subjective: data.diagnosis || '', objective: objective,
      assessment: assessType + ' - ' + (data.template || data.family || ''),
      plan: plan, assessmentType: assessType, template: data.family || '', structured: data
    };
    var notes = host('progressNotes');
    if (notes) {
      var key = String(patientId).trim().toUpperCase();
      if (!notes[key]) notes[key] = [];
      notes[key].push(entry);
    }
    var sync = host('syncToBackend');
    if (typeof sync === 'function') {
      /* ASSESSFIX-20261216: enrollment fires several backend writes at
         once and they queue on one script lock, so this save could time
         out and the assessment (ROM / Special Tests / MMT) never reached
         the sheet. Retry with backoff; warn only if every try fails. */
      var payload = {
        action: 'saveAssessment', id: patientId, patientName: patientName || '', date: date,
        s: entry.subjective, o: entry.objective, a: entry.assessment, p: entry.plan,
        assessmentType: assessType, template: data.family || '',
        assessmentData: JSON.stringify(data)
      };
      var attempt = function (tries) {
        var retry = function () {
          if (tries < 9) setTimeout(function () { attempt(tries + 1); }, 5000);
          else toast('Assessment could not be saved to the sheet. Please save it again from Add ROM / Re-assessment.', 'warning');
        };
        try {
          var result = sync(payload);
          if (result && result.then) {
            result.then(function (res) {
              var body = (res && res.data) ? res.data : res;
              if (body && body.saved === false) retry();
            }).catch(retry);
          }
        } catch (e) { retry(); }
      };
      attempt(0);
    } else {
      toast('Assessment could not be saved to the sheet. Please save it again from Add ROM / Re-assessment.', 'warning');
    }
    return entry;
  }

  /* ---------- enrollment assessment UI ---------- */
  var enrollBlocks = [{ family: null, manual: false, source: null, values: {} }];
  function familyOptions(selected) {
    return '<option value="">Select assessment template</option>' + Object.keys(TEMPLATES).sort().map(function (k) {
      return '<option value="' + esc(k) + '"' + (k === selected ? ' selected' : '') + '>' + esc(TEMPLATES[k].title) + '</option>';
    }).join('');
  }
  var lastEnrollDiagnosis = '';
  function renderEnrollAssessment() {
    var mount = document.getElementById('en-assessment-mount');
    if (!mount) return;
    var diagEl = document.getElementById('en-condition');
    var diagnosis = diagEl ? diagEl.value : '';
    // Hidden by default: diagnosis select hone par hi assessment fetch hoga.
    var anyFamily = enrollBlocks.some(function (b) { return !!b.family; });
    if (!trim(diagnosis) && !anyFamily) {
      injectCompactCss();
      mount.innerHTML = '<p class="ca-placeholder">Select a diagnosis, or mark the body chart, to load the assessment and exercises.</p>';
      return;
    }
    mount.innerHTML = enrollBlocks.map(function (block, idx) {
      return '<div class="ca-block" data-enroll-assess-block="' + idx + '">' +
        '<div class="ca-block-head">' +
          (idx ? '<span class="ca-side-label">Second body part</span>' : '<span class="ca-side-label">Optional</span>') +
          '<select title="Change assessment template" data-enroll-assess-picker="' + idx + '" class="ca-picker">' + familyOptions(block.family) + '</select>' +
          (idx ? '<button type="button" data-enroll-assess-remove="' + idx + '" class="ca-remove">Remove</button>' : '') +
        '</div>' +
        (block.family
          ? '<div data-enroll-assess-form="' + idx + '">' + renderFormHtml(block.family, { values: block.values || {}, context: 'enrollment' }) + '</div>'
          : '<p class="ca-placeholder">Enter a diagnosis or mark the body chart. The assessment will load automatically, or select a template above.</p>') +
        '</div>';
    }).join('') +
    (enrollBlocks.length < 2
      ? '<button type="button" id="en-assess-add-second" class="ca-btn" style="margin-top:2px">+ 2nd Body Part Assessment</button>'
      : '');
    mount.querySelectorAll('[data-enroll-assess-form]').forEach(function (wrap) {
      bindForm(wrap.querySelector('.assess-form'), null);
    });
    mount.querySelectorAll('[data-enroll-assess-picker]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var idx = Number(sel.getAttribute('data-enroll-assess-picker'));
        collectEnrollBlocks(diagnosis);
        enrollBlocks[idx].family = sel.value || null;
        enrollBlocks[idx].manual = true;
        enrollBlocks[idx].source = 'manual';
        enrollBlocks[idx].values = {};
        renderEnrollAssessment();
      });
    });
    mount.querySelectorAll('[data-enroll-assess-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        enrollBlocks.splice(Number(btn.getAttribute('data-enroll-assess-remove')), 1);
        renderEnrollAssessment();
      });
    });
    var addBtn = document.getElementById('en-assess-add-second');
    if (addBtn) addBtn.addEventListener('click', function () {
      collectEnrollBlocks(diagnosis);
      enrollBlocks.push({ family: null, manual: true, values: {} });
      renderEnrollAssessment();
    });
  }
  function collectEnrollBlocks(diagnosis) {
    var mount = document.getElementById('en-assessment-mount');
    if (!mount) return;
    enrollBlocks.forEach(function (block, idx) {
      var wrap = mount.querySelector('[data-enroll-assess-form="' + idx + '"] .assess-form');
      if (wrap) block.values = collectForm(wrap, diagnosis);
    });
  }
  function onDiagnosisChanged() {
    var diagEl = document.getElementById('en-condition');
    if (!diagEl) return;
    var family = resolveFamily(diagEl.value);
    if (family && family !== enrollBlocks[0].family) {
      collectEnrollBlocks(diagEl.value);
      // Bhara hua assessment bina puche clear nahi hoga; do condition mix nahi hongi.
      if (enrollBlocks[0].family && hasAssessmentData(enrollBlocks[0].values) &&
          typeof confirm === 'function' &&
          !confirm('The diagnosis has changed. Clear the filled assessment and load the assessment for the new condition?')) {
        diagEl.value = lastEnrollDiagnosis;
        return;
      }
      enrollBlocks[0].family = family;
      enrollBlocks[0].manual = false;
      enrollBlocks[0].source = 'diagnosis';
      enrollBlocks[0].values = {};
      renderEnrollAssessment();
    } else if (family && family === enrollBlocks[0].family) {
      enrollBlocks[0].source = 'diagnosis';
    } else if (!family && !enrollBlocks[0].manual && enrollBlocks[0].source !== 'bodychart' && enrollBlocks[0].family && !trim(diagEl.value)) {
      enrollBlocks[0].family = null;
      enrollBlocks[0].values = {};
      renderEnrollAssessment();
    }
    lastEnrollDiagnosis = diagEl.value;
  }

  /* Body chart figure -> assessment auto-select. Marking a region loads
     that region's assessment immediately (no extra tap). A selected
     diagnosis, a manually chosen template, or a filled assessment is
     never overridden. Removing all markers clears only an untouched
     body-chart assessment. */
  var REGION_RULES = [
    [/knee|patella/i, 'kneeGeneric'],
    [/elbow/i, 'elbowGeneric'],
    [/hand|wrist|finger|thumb/i, 'wristGeneric'],
    [/foot|ankle|heel|toe/i, 'ankleGeneric'],
    [/calf|gastrocnemius|tibialis/i, 'calfStrain'],
    [/quadriceps/i, 'quadricepsStrain'],
    [/hamstring/i, 'hamstringStrain'],
    [/groin|hip flexor|glute|hip/i, 'hipGeneric'],
    [/lower back|erector|lumbar/i, 'lumbar'],
    [/upper back|trapezius|rhomboid|thoracic/i, 'thoracic'],
    [/neck|cervical|sternocleidomastoid/i, 'cervical'],
    [/shoulder|deltoid|rotator cuff/i, 'shoulderGeneric'],
    [/biceps|triceps|forearm|arm/i, 'elbowGeneric'],
    [/head|face/i, 'headache'],
    [/chest|pectoral|abdomin|oblique/i, 'muscleStrain']
  ];
  function regionFamily(region) {
    var r = trim(region);
    if (!r) return null;
    for (var i = 0; i < REGION_RULES.length; i++) if (REGION_RULES[i][0].test(r)) return REGION_RULES[i][1];
    return resolveFamily(r);
  }
  function onBodyChartEntriesChanged(list) {
    var diagEl = document.getElementById('en-condition');
    if (diagEl && trim(diagEl.value)) return; /* diagnosis wins */
    var block = enrollBlocks[0];
    if (!block || block.manual) return; /* manual template wins */
    collectEnrollBlocks(diagEl ? diagEl.value : '');
    if (hasAssessmentData(block.values)) return; /* filled assessment wins */
    var entries = Array.isArray(list) ? list : [];
    if (!entries.length) {
      if (block.source === 'bodychart' && block.family) {
        block.family = null; block.source = null; block.values = {};
        renderEnrollAssessment();
      }
      return;
    }
    var last = entries[entries.length - 1] || {};
    var family = regionFamily(last.region);
    if (!family) return;
    var side = /^left\b/i.test(trim(last.region)) ? 'Left' : (/^right\b/i.test(trim(last.region)) ? 'Right' : '');
    if (family === block.family && block.source === 'bodychart') {
      if (side && (!block.values || block.values.side !== side)) {
        block.values = { side: side };
        renderEnrollAssessment();
      }
      return;
    }
    if (block.family && block.source !== 'bodychart') return;
    block.family = family;
    block.manual = false;
    block.source = 'bodychart';
    block.values = side ? { side: side } : {};
    renderEnrollAssessment();
  }
  function saveEnrollAssessments(enrolledId, name) {
    var diagEl = document.getElementById('en-condition');
    var diagnosis = diagEl ? diagEl.value : '';
    collectEnrollBlocks(diagnosis);
    /* Enrollment assessment me VAS input nahi hai — Body Chart Baseline
       VAS (recorded ho to) assessment data ke VAS scale me sync karo,
       taaki Case Summary / re-assessment comparison me pain mile.
       Baseline recorded nahi hai to pain khaali rahega. Sirf pehle
       bhare hue block me (2nd body part me duplicate nahi). */
    var baselineVas = null;
    if (typeof window !== 'undefined' && typeof window.getEnrollBaselineVas === 'function') {
      try { baselineVas = window.getEnrollBaselineVas(host('entries') || []); } catch (e) { baselineVas = null; }
    }
    var vasSynced = false;
    enrollBlocks.forEach(function (block) {
      if (block.values && hasAssessmentData(block.values)) {
        if (!vasSynced && baselineVas != null) { applyBaselineVas(block.values, baselineVas); vasSynced = true; }
        saveAssessment(enrolledId, name, block.values, 'Initial');
      }
    });
  }
  function resetEnrollAssessment() {
    enrollBlocks = [{ family: null, manual: false, source: null, values: {} }];
    lastEnrollDiagnosis = '';
    renderEnrollAssessment();
  }

  /* ---------- patient detail + re-assessment ---------- */
  function profileHtml(p) {
    var extras = (typeof window !== 'undefined' && typeof window.getPatientEmrExtras === 'function')
      ? (window.getPatientEmrExtras(p) || {}) : {};
    var rows = [
      ['Chief Complaint', extras.chiefComplaint], ['Medical History', extras.medicalHistory],
      ['Surgical History', extras.surgicalHistory], ['Allergies', extras.allergies],
      ['Red Flags', Array.isArray(extras.redFlags) ? extras.redFlags.join(', ') : extras.redFlags]
    ].filter(function (r) { return trim(r[1]); });
    if (!rows.length) return '';
    injectCompactCss(); return '<div class="ca-card">' +
      '<p class="ca-label" style="color:#4f46e5;margin-bottom:5px">Clinical Profile</p>' +
      rows.map(function (r) {
        return '<p style="font-size:12px;font-weight:600;padding:2px 0;margin:0"><span class="ca-label" style="display:inline">' + esc(r[0]) + ':</span> ' + esc(r[1]) + '</p>';
      }).join('') + '</div>';
  }
  function latestSummaryHtml(p) {
    var list = structuredAssessments(p.id);
    var latest = list[list.length - 1];
    var initial = list[0];
    var body = '';
    if (latest) {
      var d = latest.structured;
      var romBits = Object.keys(d.rom || {}).slice(0, 5).map(function (k) {
        var v = romValue(d.rom[k]); var gain = initial && initial !== latest ? romGain(initial.structured.rom && initial.structured.rom[k], d.rom[k]) : null;
        return v === null ? '' : esc(k) + ' ' + v + '°' + (gain !== null && gain !== 0 ? ' (' + (gain > 0 ? '+' : '') + gain + '°)' : '');
      }).filter(Boolean).join(' · ');
      body = '<p class="text-xs font-bold text-slate-700 dark:text-slate-200">' + esc(latest.assessmentType || 'Assessment') + ' · ' + esc(fmtDate(latest.date)) + ' · ' + esc(d.template || d.family || '') + (d.side ? ' · ' + esc(d.side) : '') + '</p>' +
        (romBits ? '<p style="font-size:11px;font-weight:600;color:#64748b;margin:3px 0 0">' + romBits + '</p>' : '') +
        '<p style="font-size:10px;font-weight:700;color:#94a3b8;margin:3px 0 0">' + list.length + ' structured assessment(s) recorded</p>' +
        (list.length > 1 ? '<div class="mt-2 space-y-1">' + list.slice().reverse().map(function (n) {
          return '<p style="font-size:10px;font-weight:600;color:#64748b;margin:0">' + esc(fmtDate(n.date)) + ' — ' + esc(n.assessmentType || '') + ' · ' + esc((n.structured && (n.structured.template || n.structured.family)) || '') + '</p>';
        }).join('') + '</div>' : '');
    } else {
      body = '<p class="text-xs font-semibold text-slate-500 dark:text-slate-400">No structured assessment yet. Add ROM / re-assessment to start tracking.</p>';
    }
    injectCompactCss(); return '<div class="ca-card">' +
      '<div class="ca-head"><p class="ca-label" style="margin:0">Complete Assessment</p>' +
      '<button type="button" onclick="window.ClinicalAssessment && window.ClinicalAssessment.openReassessment()" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[9px] font-black uppercase cursor-pointer">Add ROM / Re-assessment</button></div>' +
      body + '</div>';
  }
  function renderPatientDetail(name, p) {
    if (!p) return;
    var profileMount = document.getElementById('pd-clinical-profile');
    if (profileMount) {
      var html = profileHtml(p);
      profileMount.innerHTML = html;
      profileMount.classList.toggle('hidden', !html);
    }
    var mount = document.getElementById('pd-clinical-assessment');
    if (mount) mount.innerHTML = latestSummaryHtml(p);
  }

  var reassessState = { name: null, patient: null, family: null, previous: null };
  function ensureReassessModal() {
    var modal = document.getElementById('reassessment-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'reassessment-modal';
    injectCompactCss(); modal.className = 'ca-modal-wrap hidden';
    modal.innerHTML = '<div class="ca-modal">' +
      '<div class="ca-head"><div><h3 style="font-size:15px;font-weight:900;margin:0">Add ROM / Re-assessment</h3>' +
      '<p id="reassess-patient-label" style="font-size:11px;font-weight:700;color:#94a3b8;margin:2px 0 0"></p></div>' +
      '<span style="display:flex;gap:6px;align-items:center"><select title="Change assessment template" id="reassess-picker" class="ca-picker" style="width:170px"></select>' +
      '<button type="button" id="reassess-close" class="ca-chip">\u00d7</button></span></div>' +
      '<div id="reassess-form-mount" class="ca-modal-scroll"></div>' +
      '<div style="display:flex;gap:8px;padding-top:10px;margin-top:10px;border-top:1px solid #e2e8f0">' +
      '<button type="button" id="reassess-cancel" class="ca-btn" style="flex:1;padding:8px">Cancel</button>' +
      '<button type="button" id="reassess-save" class="ca-btn" style="flex:2;padding:8px;background:#4f46e5;color:#fff;border-color:#4f46e5">Save Assessment</button></div></div>';
    document.body.appendChild(modal);
    function close() {
      modal.classList.add('hidden');
      /* UIFIX14: restore scroll lock taken on open, unless another
         top-layer modal (duplicate-session confirm) is still open.
         Log Session drawer itself does not lock body scroll. */
      var dup = document.getElementById('duplicate-session-modal');
      if (!(dup && !dup.classList.contains('hidden'))) {
        document.body.style.overflow = modal.dataset.prevBodyOverflow || '';
      }
    }
    modal.querySelector('#reassess-close').addEventListener('click', close);
    modal.querySelector('#reassess-cancel').addEventListener('click', close);
    modal.querySelector('#reassess-picker').addEventListener('change', function (e) {
      reassessState.family = e.target.value || null;
      renderReassessForm();
    });
    modal.querySelector('#reassess-save').addEventListener('click', function () {
      var p = reassessState.patient;
      if (!p) return;
      var form = modal.querySelector('#reassess-form-mount .assess-form');
      var data = collectForm(form, p.diag || '');
      if (!hasAssessmentData(data)) { toast('Please enter some assessment values first', 'warning'); return; }
      saveAssessment(p.id, reassessState.name || p.name, data);
      toast('Assessment saved', 'success');
      close();
      renderPatientDetail(reassessState.name, p);
    });
    return modal;
  }
  function renderReassessForm() {
    var modal = ensureReassessModal();
    var mount = modal.querySelector('#reassess-form-mount');
    if (!reassessState.family) {
      mount.innerHTML = '<p class="text-xs font-semibold text-slate-500">Please select a template.</p>';
      return;
    }
    mount.innerHTML = renderFormHtml(reassessState.family, { previous: reassessState.previous });
    bindForm(mount.querySelector('.assess-form'), reassessState.previous);
  }
  function openReassessment(name) {
    var patientName = name || currentPatientName() ||
      (document.getElementById('pd-name') && (document.getElementById('pd-name').dataset.fullName || document.getElementById('pd-name').innerText));
    var p = patientByName(patientName);
    if (!p) { toast('Please select a patient first', 'warning'); return; }
    var list = structuredAssessments(p.id);
    var latest = list[list.length - 1];
    reassessState = {
      name: patientName, patient: p,
      family: (latest && latest.structured && latest.structured.family) || resolveFamily(p.diag || '') || 'functionalROM',
      previous: latest ? latest.structured : null
    };
    var modal = ensureReassessModal();
    modal.querySelector('#reassess-patient-label').innerText = (p.name || patientName) + ' · ' + (p.id || '') + (p.diag ? ' · ' + p.diag : '');
    modal.querySelector('#reassess-picker').innerHTML = familyOptions(reassessState.family);
    renderReassessForm();
    /* UIFIX14: layer above the mobile Log Session drawer (z 9999).
       Move to <body> so no transformed ancestor can trap it, and lock
       body scroll while open; close() restores the previous value. */
    if (modal.parentElement !== document.body) document.body.appendChild(modal);
    if (modal.classList.contains('hidden')) {
      modal.dataset.prevBodyOverflow = document.body.style.overflow || '';
      document.body.style.overflow = 'hidden';
    }
    modal.classList.remove('hidden');
  }

  /* ---------- case summary (bill format, optional) ---------- */
  function chiefComplaintInvoiceHtml(p) {
    var extras = (typeof window !== 'undefined' && typeof window.getPatientEmrExtras === 'function')
      ? (window.getPatientEmrExtras(p) || {}) : {};
    var cc = trim(extras.chiefComplaint);
    if (!cc) return '';
    var short = cc.length > 140 ? cc.slice(0, 140).trim() + '...' : cc;
    return '<p class="section-label2" style="margin-top:10px">Chief Complaint</p>' +
      '<p class="editable" style="margin:0;font-size:12px;color:#334155">' + esc(short) + '</p>';
  }
  function splitModalities(v) {
    if (Array.isArray(v)) return v.map(trim).filter(Boolean);
    return String(v || '').split(/[,;]|\s\+\s/).map(trim).filter(function (m) {
      return m && !/^(-|none|nil|na|n\/a)$/i.test(m);
    });
  }
  function modalitiesAndVas(logs) {
    var mods = [], seen = {}, vasList = [];
    function addMods(list) {
      (list || []).forEach(function (m) {
        m = trim(m);
        var key = m.toLowerCase();
        if (m && !seen[key]) { seen[key] = 1; mods.push(m); }
      });
    }
    (logs || []).forEach(function (l) {
      var rowMods = [];
      if (typeof window !== 'undefined' && typeof window.getSessionModalities === 'function') {
        try { rowMods = window.getSessionModalities(l) || []; } catch (e) {}
      }
      if (!rowMods.length && l && !Array.isArray(l) && l.modalities != null) rowMods = splitModalities(l.modalities);
      if (!rowMods.length && Array.isArray(l) && l[21]) rowMods = splitModalities(l[21]);
      var note = '';
      if (Array.isArray(l)) note = String(l[6] || '');
      else if (l) note = String(l.note || l.notes || l[6] || '');
      if (!rowMods.length && note) {
        var mm = note.match(/Mod(?:ality|alities)?:\s*([^|\]]+)/i);
        if (mm) rowMods = splitModalities(mm[1]);
      }
      addMods(rowMods);
      var vas = null;
      if (l && !Array.isArray(l) && l.vas != null && l.vas !== '') vas = num(l.vas);
      if (vas === null && note) {
        var vm = note.match(/VAS[:\s]*(\d+(?:\.\d+)?)\s*(?:\/\s*10)?/i);
        if (vm) vas = Number(vm[1]);
      }
      if (vas !== null && !isNaN(vas)) vasList.push(vas);
    });
    return {
      modalities: mods, vasList: vasList, vasCount: vasList.length,
      vasFirst: vasList.length ? vasList[0] : null,
      vasLatest: vasList.length ? vasList[vasList.length - 1] : null
    };
  }
  function compareRows(initial, latest, group) {
    var keys = [];
    [initial, latest].forEach(function (d) {
      if (d && d[group]) Object.keys(d[group]).forEach(function (k) { if (keys.indexOf(k) === -1) keys.push(k); });
    });
    return keys;
  }
  function isGenericAdvice(text) {
    var t = trim(text).toLowerCase().replace(/\s+/g, ' ');
    if (!t) return true;
    return /proceed with (the )?initial treatment plan/.test(t) ||
      /initial treatment plan per findings/.test(t) ||
      /treatment (plan )?(as )?per (the )?findings/.test(t) ||
      /^(continue|proceed with) (the )?(initial )?treatment( plan)?\.?$/.test(t) ||
      /^(as advised|home exercises?|home exercise program|hep)\.?$/.test(t) ||
      /^continue home exercises?\.?$/.test(t);
  }
  function conditionPrecaution(family, diag) {
    var s = String(family || '') + ' ' + String(diag || '');
    if (/cuff|impingement/i.test(s)) return 'Avoid heavy overhead lifting and sleeping on the affected side; apply ice for 10-15 minutes if pain increases after activity.';
    if (/frozen/i.test(s)) return 'Do the stretching exercises daily; warmth before exercise helps. Avoid forceful jerking of the shoulder.';
    if (/shoulder|labral|biceps|acJoint|thoracicOutlet/i.test(s)) return 'Avoid heavy overhead lifting and forceful movements; increase load gradually as pain allows.';
    if (/lumbar|sciatica|spine|stenosis|spondyl/i.test(s)) return 'Avoid forward bending with weight lifting; keep the back straight while lifting, walk daily and avoid prolonged sitting.';
    if (/cervical|neck|posture/i.test(s)) return 'Maintain good neck posture, avoid prolonged mobile/laptop use in a bent position and use a pillow of suitable height.';
    if (/knee|acl|pcl|meniscus|patellar|itband|pfps/i.test(s)) return 'Avoid deep squatting, twisting on the loaded knee and heavy stair climbing until strength improves.';
    if (/hip|gtps|thr/i.test(s)) return 'Avoid sitting on very low chairs and crossing the legs; use support while walking if advised.';
    if (/ankle|foot|plantar|achilles|calf/i.test(s)) return 'Wear supportive footwear, avoid uneven ground without support and apply ice if swelling increases.';
    if (/elbow|wrist|hand|cts|carpal|dequervain|tendon/i.test(s)) return 'Avoid heavy gripping and repetitive strain; use the splint/support if advised.';
    if (/fracture|postOp|surgery|replacement|orif|cast/i.test(s)) return 'Follow the surgeon precautions and weight-bearing advice strictly; do not remove cast/splint without advice.';
    if (/stroke|neuro|parkinson|paraplegia|hemiplegia|gbs|multiple sclerosis|cerebral|peds/i.test(s)) return 'Practice exercises with support nearby to prevent falls; a family member should supervise initially.';
    if (/cardio|copd|cabg|respiratory/i.test(s)) return 'Stop exercise and seek medical advice immediately if chest pain, severe breathlessness or dizziness occurs.';
    if (/vertigo|bppv/i.test(s)) return 'Get up slowly from bed/chair and hold support while turning the head quickly.';
    if (/antenatal|postnatal|pelvic|pregnan/i.test(s)) return 'Avoid heavy lifting and exercises lying flat on the back for long periods; stop if pain or bleeding occurs and consult the doctor.';
    return 'Stay active within pain limits and increase activity gradually.';
  }
  function fallbackExercises(family, diag) {
    var s = String(family || '') + ' ' + String(diag || '');
    if (/cuff/i.test(s)) return ['Pendulum Exercises', 'Table Slide', 'Scapular Setting', 'Isometric External Rotation'];
    if (/shoulder|frozen/i.test(s)) return ['Pendulum Exercises', 'Wall Climbing', 'Table Slide', 'Scapular Setting'];
    if (/lumbar|sciatica|spine|back/i.test(s)) return ['Pelvic Tilts', 'Knee-to-Chest Stretch', 'Bridge Exercise', 'Daily Walking'];
    if (/cervical|neck/i.test(s)) return ['Chin Tucks', 'Neck Isometrics', 'Scapular Squeezes', 'Shoulder Rolls'];
    if (/knee|acl|meniscus/i.test(s)) return ['Quadriceps Sets', 'Straight Leg Raise', 'Heel Slides', 'Seated Knee Straightening'];
    if (/hip/i.test(s)) return ['Glute Sets', 'Heel Slides', 'Supported Standing Hip Abduction', 'Sit-to-Stand Practice'];
    if (/ankle|foot|calf/i.test(s)) return ['Ankle Pumps', 'Towel Stretch', 'Supported Balance Practice', 'Calf Raises (support)'];
    if (/elbow|wrist|hand|carpal/i.test(s)) return ['Wrist Stretches', 'Tendon Glides', 'Grip Squeezes', 'Finger Spread'];
    if (/stroke|neuro|parkinson|cerebral|peds/i.test(s)) return ['Sit-to-Stand Practice', 'Supported Standing Balance', 'Walking Practice', 'Ankle Pumps'];
    if (/fracture|surgery|postOp|replacement/i.test(s)) return ['Joint Movements as Advised', 'Muscle Setting Exercises', 'Elevation for Swelling', 'Walking as Advised'];
    if (/cardio|copd|cabg/i.test(s)) return ['Deep Breathing Exercises', 'Daily Walking as Tolerated', 'Ankle Pumps', 'Shoulder Rolls'];
    return ['Gentle Mobility Exercises', 'Daily Walking', 'Deep Breathing Exercises'];
  }
  function autoAdvice(diag, family) {
    var exBits = [];
    try {
      var rec = (typeof window !== 'undefined') ? window.ClinicalExerciseRecommender : null;
      if (rec && typeof rec.getSuggestedExercises === 'function' && trim(diag)) {
        var sug = rec.getSuggestedExercises(diag) || [];
        exBits = sug.slice(0, 5).map(function (e) {
          var dose = [trim(e.setsReps), trim(e.frequency)].filter(Boolean).join(', ');
          return trim(e.name) + (dose ? ' (' + dose + ')' : '');
        }).filter(Boolean);
      }
    } catch (e) { exBits = []; }
    if (!exBits.length) exBits = fallbackExercises(family, diag);
    return 'Continue home exercises daily: ' + exBits.join('; ') + '. ' +
      conditionPrecaution(family, diag) +
      ' Mild stretch discomfort is acceptable; stop and inform the clinic if pain increases beyond 2/10, or swelling/tingling increases.' +
      ' Review after 2 weeks, or earlier if pain, swelling, numbness or weakness increases.';
  }
  function caseConditionProfile(family, diag) {
    var s = String(family || '') + ' ' + String(diag || '');
    var out = {
      complaint: 'pain and difficulty in routine daily activities',
      findings: 'local tenderness, restricted movements and reduced functional ability were noted, with no neurological deficit',
      treatment: 'pain-relief modalities, joint mobilization, stretching and strengthening exercises',
      movement: 'Movement', moveBefore: 'Painful and restricted', moveAfter: 'Improved and easier',
      functionBefore: 'Difficult', functionAfter: 'Independent and easier',
      overallBefore: 'Painful and restricted', overallAfter: 'Stable and improved',
      precautions: 'Stay active within pain limits, avoid aggravating activities and increase activity gradually.',
      redFlags: 'pain, swelling, weakness or numbness increases'
    };
    function set(o) { Object.keys(o).forEach(function (k) { out[k] = o[k]; }); }
    if (/cardio|copd|cabg|respiratory|asthma|breath/i.test(s)) set({
      complaint: 'breathlessness and reduced exercise tolerance during daily activities',
      findings: 'reduced exercise tolerance and breathlessness on exertion were noted',
      treatment: 'breathing exercises, graded walking, endurance training and energy-conservation advice',
      movement: 'Exercise Tolerance', moveBefore: 'Reduced, breathlessness on exertion', moveAfter: 'Improved tolerance',
      precautions: 'Exercise within comfortable limits. Stop and seek medical advice immediately if chest pain, severe breathlessness or dizziness occurs.',
      redFlags: 'chest pain, severe breathlessness, dizziness or swelling increases'
    });
    else if (/antenatal|postnatal|pelvic|pregnan|women|diastasis|incontinence/i.test(s)) set({
      complaint: 'pelvic/back discomfort and reduced core and pelvic floor control during daily activities',
      findings: 'reduced core and pelvic floor activation with postural strain was noted',
      treatment: 'pelvic floor training, core activation, posture correction and graded strengthening exercises',
      movement: 'Core / Pelvic Control', moveBefore: 'Reduced activation', moveAfter: 'Improved control',
      precautions: 'Avoid heavy lifting and high-impact activity until advised. Stop and consult the doctor if pain, bleeding or dizziness occurs.',
      redFlags: 'pain, bleeding, dizziness or pelvic heaviness increases'
    });
    else if (/cerebral|peds|pediatric|developmental|torticollis|down syndrome|spina/i.test(s)) set({
      complaint: 'delayed/difficult movement and reduced functional mobility for age',
      findings: 'reduced muscle control, posture and functional mobility were noted',
      treatment: 'developmental therapy, positioning, stretching, strengthening and functional mobility training',
      movement: 'Mobility / Posture', moveBefore: 'Reduced control', moveAfter: 'Improved control',
      precautions: 'Practice activities only as advised and under adult supervision. Avoid forceful stretching.',
      redFlags: 'pain, unusual stiffness, fever or regression in activity is noticed'
    });
    else if (/stroke|hemiplegia|paraplegia|spinal cord|parkinson|multiple sclerosis|gbs|neuro|bell|facial|ataxia|balance|gait|neuropathy/i.test(s)) set({
      complaint: 'weakness, reduced balance and difficulty in walking and daily activities',
      findings: 'muscle weakness, reduced balance and impaired functional mobility were noted',
      treatment: 'neuro-rehabilitation, strengthening, balance and gait training, stretching and functional activity practice',
      movement: 'Balance / Mobility', moveBefore: 'Reduced and unsafe without support', moveAfter: 'Improved with better control',
      precautions: 'Practice with support nearby to prevent falls. A family member should supervise initially and assistive device should be used if advised.',
      redFlags: 'weakness, numbness, imbalance, fall or speech/swallowing difficulty increases'
    });
    else if (/fracture|cast|orif|fixation/i.test(s)) set({
      complaint: 'pain, stiffness and reduced movement following fracture',
      findings: 'local tenderness, swelling, stiffness and reduced joint movement and muscle strength were noted',
      treatment: 'edema management, joint mobilization, stretching, strengthening and graded functional training as per healing status',
      movement: 'Joint Movement', moveBefore: 'Stiff and restricted', moveAfter: 'Improved and easier',
      precautions: 'Follow weight-bearing and surgeon precautions strictly. Do not remove cast/splint or lift heavy weight without medical advice.',
      redFlags: 'pain, swelling, numbness, colour change or fever increases'
    });
    else if (/postOp|post operative|postoperative|surgery|replacement|arthroscopy|repair|reconstruction/i.test(s)) set({
      complaint: 'post-operative pain, stiffness and reduced strength and function',
      findings: 'post-operative stiffness, muscle weakness and reduced functional ability were noted',
      treatment: 'pain and edema management, joint mobilization, stretching, strengthening and graded functional rehabilitation',
      movement: 'Joint Movement', moveBefore: 'Stiff and restricted', moveAfter: 'Improved and easier',
      precautions: 'Follow surgeon precautions and weight-bearing advice strictly. Keep the operated area protected and avoid heavy loading until advised.',
      redFlags: 'pain, swelling, wound discharge, fever or numbness increases'
    });
    else if (/frozen|adhesive capsulitis/i.test(s)) set({
      complaint: 'shoulder pain and stiffness with difficulty in combing hair, dressing and overhead activity, with night pain',
      findings: 'global restriction of active and passive shoulder movements, more in external rotation, with painful end range was noted',
      treatment: 'moist heat, pain-relief modalities, joint mobilization, capsular stretching and strengthening exercises',
      movement: 'Shoulder Movement', moveBefore: 'Severely restricted', moveAfter: 'Improved, near functional range',
      precautions: 'Avoid heavy lifting with the affected arm and forceful jerking of the shoulder. Apply ice pack for 10-15 minutes if pain increases.',
      redFlags: 'pain, stiffness or swelling increases'
    });
    else if (/cuff|impingement/i.test(s)) set({
      complaint: 'shoulder pain, night pain and difficulty in overhead activity, combing hair and dressing',
      findings: 'anterolateral shoulder tenderness, painful arc in abduction, restricted active movements and rotator cuff weakness were noted, with no neurological deficit',
      treatment: 'moist heat, interferential therapy, ultrasound, joint mobilization and strengthening exercises',
      movement: 'Shoulder Movement', moveBefore: 'Painful and restricted', moveAfter: 'Improved and easier',
      precautions: 'Avoid heavy lifting and repeated overhead activity. Do not sleep on the painful shoulder. Apply ice pack for 10-15 minutes if pain increases.',
      redFlags: 'pain, swelling, weakness or numbness increases'
    });
    else if (/shoulder|labral|biceps|acJoint|thoracicOutlet|instability/i.test(s)) set({
      complaint: 'shoulder pain and difficulty in overhead and daily activities',
      findings: 'shoulder tenderness, painful restricted movements and reduced muscle strength were noted',
      treatment: 'pain-relief modalities, joint mobilization, stretching, strengthening and scapular control exercises',
      movement: 'Shoulder Movement',
      precautions: 'Avoid heavy overhead lifting, forceful movements and sleeping on the painful shoulder. Increase load gradually as pain allows.',
      redFlags: 'pain, swelling, instability, weakness or numbness increases'
    });
    else if (/lumbar|sciatica|spine|stenosis|spondyl|disc|back|siJoint|piriformis/i.test(s)) set({
      complaint: 'back pain with difficulty in bending, sitting, standing and routine daily activities',
      findings: 'lumbar tenderness, restricted spinal movements and reduced core muscle strength were noted',
      treatment: 'pain-relief modalities, spinal mobilization, stretching, core strengthening and posture correction',
      movement: 'Back Movement', moveBefore: 'Painful and restricted', moveAfter: 'Improved and easier',
      precautions: 'Avoid forward bending with weight lifting and prolonged sitting. Keep the back straight while lifting and walk daily within comfort.',
      redFlags: 'leg pain, numbness, weakness, bladder/bowel difficulty or severe back pain increases'
    });
    else if (/cervical|neck|posture|headache/i.test(s)) set({
      complaint: 'neck pain and stiffness with difficulty in turning the head and prolonged desk/mobile use',
      findings: 'cervical tenderness, restricted neck movements and reduced deep neck flexor strength were noted',
      treatment: 'pain-relief modalities, cervical mobilization, stretching, deep neck flexor and postural strengthening exercises',
      movement: 'Neck Movement',
      precautions: 'Maintain good neck posture, avoid prolonged mobile/laptop use in a bent position and use a pillow of suitable height.',
      redFlags: 'arm pain, numbness, weakness, dizziness or severe headache increases'
    });
    else if (/knee|acl|pcl|meniscus|patellar|itband|pfps|osteoarthritis/i.test(s)) set({
      complaint: 'knee pain and difficulty in walking, stair climbing and routine daily activities',
      findings: 'knee tenderness, restricted movement and quadriceps weakness were noted',
      treatment: 'pain-relief modalities, joint mobilization, stretching, quadriceps and hip strengthening and gait training',
      movement: 'Knee Movement',
      precautions: 'Avoid deep squatting, twisting on the loaded knee and heavy stair climbing until strength improves. Use support while walking if advised.',
      redFlags: 'pain, swelling, locking, giving way or numbness increases'
    });
    else if (/hip|gtps|groin|trochanter/i.test(s)) set({
      complaint: 'hip/groin pain and difficulty in walking, stair climbing and routine daily activities',
      findings: 'hip tenderness, restricted movements and gluteal muscle weakness were noted',
      treatment: 'pain-relief modalities, joint mobilization, stretching, gluteal strengthening and gait training',
      movement: 'Hip Movement',
      precautions: 'Avoid sitting on very low chairs, crossing the legs and heavy weight bearing on the painful side. Use support while walking if advised.',
      redFlags: 'pain, swelling, limp, weakness or numbness increases'
    });
    else if (/ankle|foot|plantar|achilles|calf|heel|shin/i.test(s)) set({
      complaint: 'ankle/foot pain and difficulty in walking and weight-bearing activities',
      findings: 'local tenderness, restricted ankle/foot movements and reduced calf muscle strength were noted',
      treatment: 'pain and edema management, joint mobilization, stretching, strengthening and balance training',
      movement: 'Ankle / Foot Movement',
      precautions: 'Wear supportive footwear, avoid uneven ground without support and apply ice pack if pain or swelling increases.',
      redFlags: 'pain, swelling, numbness, colour change or difficulty in weight bearing increases'
    });
    else if (/elbow|wrist|hand|cts|carpal|dequervain|tendon|trigger|ganglion/i.test(s)) set({
      complaint: 'pain and difficulty in gripping, lifting and routine hand activities',
      findings: 'local tenderness, restricted movements and reduced grip strength were noted',
      treatment: 'pain-relief modalities, joint mobilization, stretching, tendon gliding and graded grip strengthening exercises',
      movement: 'Elbow / Wrist Movement',
      precautions: 'Avoid heavy gripping and repetitive strain. Use splint/support if advised and apply ice pack if pain increases.',
      redFlags: 'pain, swelling, numbness, tingling or weakness increases'
    });
    else if (/geriatric|frailty|elderly|osteoporosis|sarcopenia/i.test(s)) set({
      complaint: 'general weakness, reduced balance and difficulty in walking and daily activities',
      findings: 'reduced muscle strength, balance and functional mobility were noted',
      treatment: 'strengthening, balance and gait training, mobility exercises and fall-prevention education',
      movement: 'Balance / Mobility', moveBefore: 'Reduced, fall risk present', moveAfter: 'Improved and safer',
      precautions: 'Use support while walking, keep the home pathway clear and practice exercises with a family member nearby to prevent falls.',
      redFlags: 'weakness, imbalance, fall, dizziness or pain increases'
    });
    else if (/rheumat|ankylosing|gout|inflammatory|fibromyalgia|crps/i.test(s)) set({
      complaint: 'joint pain, stiffness and difficulty in routine daily activities',
      findings: 'joint tenderness, stiffness, restricted movements and reduced muscle strength were noted',
      treatment: 'pain-relief modalities, gentle mobilization, stretching, strengthening and joint-protection education',
      movement: 'Joint Movement',
      precautions: 'Avoid overloading painful joints during flare. Continue gentle movements and prescribed medicines as advised by the treating doctor.',
      redFlags: 'joint swelling, redness, fever or severe pain increases'
    });
    else if (/vertigo|bppv|dizziness/i.test(s)) set({
      complaint: 'dizziness and imbalance during head movements and position changes',
      findings: 'positional dizziness and reduced balance confidence were noted',
      treatment: 'vestibular rehabilitation, balance training and graded head-movement exercises',
      movement: 'Balance', moveBefore: 'Dizziness on movement', moveAfter: 'Improved balance confidence',
      precautions: 'Get up slowly from bed/chair and hold support while turning the head quickly. Avoid driving during severe dizziness.',
      redFlags: 'severe dizziness, vomiting, weakness, speech difficulty or fall occurs'
    });
    else if (/pain|myofascial|strain|sprain|contusion|soft tissue/i.test(s)) set({
      complaint: 'pain and difficulty in routine daily activities',
      findings: 'local tenderness, restricted movements and reduced muscle strength were noted',
      treatment: 'pain-relief modalities, soft tissue release, stretching and graded strengthening exercises',
      precautions: 'Avoid aggravating activity and heavy loading until pain settles. Apply ice pack for 10-15 minutes if pain increases.'
    });
    return out;
  }
  function sentence(text) {
    var t = trim(text);
    if (!t) return '';
    return /[.!?]$/.test(t) ? t : t + '.';
  }
  function buildDischargeSummaryHtml(ctx) {
    ctx = ctx || {};
    var p = ctx.p || {};
    var extras = (typeof window !== 'undefined' && typeof window.getPatientEmrExtras === 'function')
      ? (window.getPatientEmrExtras(p) || {}) : {};
    var list = structuredAssessments(p.id);
    var initial = list[0] ? list[0].structured : null;
    var latest = list.length ? list[list.length - 1].structured : null;
    var dischargeData = list.length >= 2 ? latest : null;
    var family = (latest && latest.family) || (initial && initial.family) ||
      resolveFamily(p.diag || '') || 'functionalROM';
    var template = getTemplate(family) || getTemplate('functionalROM') || { rom: [], tests: [], scales: [] };
    var profile = caseConditionProfile(family, p.diag || '');
    var mv = modalitiesAndVas(ctx.logs || p.logs || []);
    function assessmentVas(d) {
      if (!d || !d.scales) return null;
      var key = Object.keys(d.scales).filter(isVasScale)[0];
      return key ? num(d.scales[key]) : null;
    }
    var patientLabel = ctx.billPatientName || p.name || 'The patient';
    var side = (latest && latest.side) || (initial && initial.side) || extras.side || p.side || '';
    var diagnosis = trim(p.diag) || 'Physiotherapy Rehabilitation';

    function section(title, inner) {
      return inner ? '<div style="margin-top:9px"><p class="section-label2" style="margin:0 0 4px">' + esc(title) + '</p>' + inner + '</div>' : '';
    }
    function table(headers, rows) {
      if (!rows.length) return '';
      return '<table style="width:100%;border-collapse:collapse;font-size:11.5px"><thead><tr style="background:#f8fafc;border-bottom:2px solid #e2e8f0">' +
        headers.map(function (h) { return '<th style="padding:3px 8px;text-align:left;font-size:10px;font-weight:800;letter-spacing:0.5px;color:#64748b;text-transform:uppercase">' + esc(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + rows.join('') + '</tbody></table>';
    }
    function cell(value, style) {
      return '<td class="editable" style="padding:3px 8px;line-height:1.35;color:#0f172a;' + (style || '') + '">' + esc(value == null || value === '' ? '-' : value) + '</td>';
    }
    /* Sheet ke raw short naam (flexn / extn) patient page par kabhi nahi:
       poora professional naam banao, Right/Left ko R/L short rakho. */
    function prettyName(name) {
      var t = String(name == null ? '' : name).replace(/_+/g, ' ')
        .replace(/([a-z])([A-Z])/g, '$1 $2').replace(/\s+/g, ' ').trim();
      var map = { flexn: 'Flexion', flexion: 'Flexion', extn: 'Extension', extension: 'Extension',
        abd: 'Abduction', abduction: 'Abduction', add: 'Adduction', adduction: 'Adduction',
        rot: 'Rotation', rotation: 'Rotation', lat: 'Lateral', lateral: 'Lateral',
        rt: 'R', right: 'R', lt: 'L', left: 'L', int: 'Internal', internal: 'Internal',
        ext: 'External', external: 'External', dorsiflexn: 'Dorsiflexion', plantarflexn: 'Plantarflexion' };
      return t.split(' ').map(function (w) {
        var key = w.toLowerCase().replace(/[^a-z]/g, '');
        if (map[key]) return map[key];
        return w.charAt(0).toUpperCase() + w.slice(1);
      }).join(' ');
    }
    function testValue(v) {
      var t = trim(v);
      if (!t || /^(not done|nd|not recorded|-|–)$/i.test(t)) return 'ND';
      if (/^positive$/i.test(t)) return 'Positive';
      if (/^negative$/i.test(t)) return 'Negative';
      return t;
    }
    function compactGrid(items) {
      if (!items.length) return '';
      return '<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 28px;font-size:11.5px;line-height:1.4;color:#0f172a">' +
        items.map(function (it) {
          return '<div class="editable" style="display:flex;justify-content:space-between;gap:10px;padding:2px 2px;border-bottom:1px solid #eef2f7">' +
            '<span style="font-weight:700">' + esc(it[0]) + '</span>' +
            '<span style="white-space:nowrap;color:#334155">' + it[1] + '</span></div>';
        }).join('') + '</div>';
    }
    function tr(cells) {
      return '<tr style="border-bottom:1px solid #eef2f7">' + cells.join('') + '</tr>';
    }

    /* Real assessment values only; no template table without assessment. */
    var romKeys = compareRows(initial, dischargeData, 'rom').filter(function (k) {
      return (initial && initial.rom && romValue(initial.rom[k]) !== null) ||
        (dischargeData && dischargeData.rom && romValue(dischargeData.rom[k]) !== null);
    });
    var bestGain = null;
    var romItems = romKeys.map(function (k) {
      var a = initial && initial.rom ? romValue(initial.rom[k]) : null;
      var b = dischargeData && dischargeData.rom ? romValue(dischargeData.rom[k]) : null;
      var gain = (a !== null && b !== null) ? Math.round((b - a) * 10) / 10 : null;
      if (gain !== null && gain > 0 && (!bestGain || gain > bestGain.gain)) bestGain = { name: prettyName(k), gain: gain };
      var left = a === null ? '-' : a + '°';
      var right;
      if (b !== null) {
        right = b + '°' + (gain !== null && gain > 0
          ? ' <span style="color:#059669;font-weight:800">(+' + gain + '°)</span>' : '');
      } else {
        right = '<span style="color:#059669;font-weight:800">Improved</span>';
      }
      return [prettyName(k), esc(left) + ' \u2192 ' + right];
    });
    var testKeys = compareRows(initial, dischargeData, 'tests').filter(function (k) {
      return trim(initial && initial.tests && initial.tests[k]) ||
        trim(dischargeData && dischargeData.tests && dischargeData.tests[k]);
    });
    var testItems = testKeys.map(function (k) {
      var a = testValue(initial && initial.tests && initial.tests[k]);
      var b = testValue(dischargeData && dischargeData.tests && dischargeData.tests[k]);
      var bHtml = b === 'Negative'
        ? '<span style="color:#059669;font-weight:800">Negative</span>'
        : esc(b);
      return [prettyName(k), esc(a) + ' \u2192 ' + bHtml];
    });
    var scaleKeys = compareRows(initial, dischargeData, 'scales').filter(function (k) {
      return !/vas/i.test(k) && (trim(initial && initial.scales && initial.scales[k]) ||
        trim(dischargeData && dischargeData.scales && dischargeData.scales[k]));
    }).slice(0, 2);

    /* Case summary paragraph — profile/real data first, condition auto-fill otherwise. */
    var complaint = trim(extras.chiefComplaint) || profile.complaint;
    var historyBits = [];
    if (trim(extras.medicalHistory)) historyBits.push('Medical history: ' + sentence(extras.medicalHistory));
    if (trim(extras.surgicalHistory)) historyBits.push('Surgical history: ' + sentence(extras.surgicalHistory));
    if (trim(extras.allergies)) historyBits.push('Allergies: ' + sentence(extras.allergies));
    var redFlags = Array.isArray(extras.redFlags) ? extras.redFlags.join(', ') : trim(extras.redFlags);
    if (redFlags && !/diabetes|hypertension/i.test(redFlags)) historyBits.push('Noted: ' + sentence(redFlags));
    if (!historyBits.length) historyBits.push('No significant medical or surgical history was reported.');
    var findings = profile.findings;
    if (initial) {
      var realFindings = [];
      romKeys.slice(0, 4).forEach(function (k) {
        var a = initial.rom ? romValue(initial.rom[k]) : null;
        if (a !== null) realFindings.push(k + ' ' + a + '°');
      });
      var positiveTests = testKeys.filter(function (k) {
        return /positive/i.test(trim(initial.tests && initial.tests[k]));
      }).slice(0, 3);
      if (realFindings.length) findings = 'initial range of motion was ' + realFindings.join(', ');
      if (positiveTests.length) findings += (realFindings.length ? '; ' : '') + positiveTests.join(', ') + ' test(s) were positive';
      if (!realFindings.length && !positiveTests.length) findings = profile.findings;
    }
    var treatment = mv.modalities.length ? mv.modalities.join(', ') : profile.treatment;
    var improvementBits = [];
    if (mv.vasCount >= 2 && mv.vasLatest < mv.vasFirst) {
      improvementBits.push('pain (VAS) reduced from ' + mv.vasFirst + '/10 to ' + mv.vasLatest + '/10');
    } else if (mv.vasCount < 2 && assessmentVas(initial) !== null && assessmentVas(dischargeData) !== null &&
        assessmentVas(dischargeData) < assessmentVas(initial)) {
      improvementBits.push('pain (VAS) reduced from ' + assessmentVas(initial) + '/10 to ' + assessmentVas(dischargeData) + '/10');
    } else {
      improvementBits.push('pain reduced');
    }
    if (bestGain) improvementBits.push(bestGain.name.toLowerCase() + ' range improved by ' + bestGain.gain + ' degrees');
    else improvementBits.push(profile.movement.toLowerCase() + ' became easier');
    improvementBits.push('daily activities improved');
    var mainFinding = positiveTestsSafe(initial, testKeys);
    function positiveTestsSafe(init, keys) {
      var pts = keys.filter(function (k) { return /positive/i.test(trim(init && init.tests && init.tests[k])); });
      return pts.length ? prettyName(pts[0]) + ' positive' : '';
    }
    var summaryParagraph =
      patientLabel + ' presented with ' + complaint.replace(/\.+$/, '') + '. ' +
      (mainFinding ? 'On examination, ' + mainFinding + '. ' : '') +
      'Completed ' + (ctx.billSessionCount || 0) + ' session(s) (' +
      (ctx.firstDate || ctx.dateStr || '') + ' to ' + (ctx.lastDate || ctx.dateStr || '') +
      ') under ' + (ctx.docName || 'the treating physiotherapist') + '. ' +
      'Treatment: ' + treatment.replace(/\.+$/, '') + '. ' +
      'Outcome: ' + improvementBits.slice(0, 2).join(', ') + '. Discharged in stable, improved condition.';

    /* Progress table — summary style, no blank cells. Pain: session-log
       VAS pehle, na ho to assessment VAS scale (enrollment baseline sync). */
    var assessVasFirst = assessmentVas(initial);
    var assessVasLatest = assessmentVas(dischargeData);
    var painBefore = mv.vasCount >= 1 ? mv.vasFirst + '/10'
      : (assessVasFirst !== null ? assessVasFirst + '/10' : 'Moderate pain present');
    var painAfter = mv.vasCount >= 2 ? mv.vasLatest + '/10'
      : (assessVasLatest !== null ? assessVasLatest + '/10' : 'Reduced');
    var functionBefore = profile.functionBefore;
    var functionAfter = profile.functionAfter;
    if (scaleKeys.length) {
      var sk = scaleKeys[0];
      var sa = trim(initial && initial.scales && initial.scales[sk]);
      var sb = trim(dischargeData && dischargeData.scales && dischargeData.scales[sk]);
      if (sa) functionBefore = sk + ' ' + sa;
      if (sb) functionAfter = sk + ' ' + sb;
      else if (sa) functionAfter = 'Improved';
    }
    var progressRows = [
      tr([cell('Pain', 'font-weight:700;'), cell(painBefore), cell(painAfter, 'color:#059669;font-weight:800;')]),
      tr([cell(profile.movement, 'font-weight:700;'), cell(profile.moveBefore),
        cell(bestGain ? 'Improved by ' + bestGain.gain + '° (' + bestGain.name + ')' : profile.moveAfter,
          'color:#059669;font-weight:800;')]),
      tr([cell('Daily Activities / Function', 'font-weight:700;'), cell(functionBefore),
        cell(functionAfter, 'color:#059669;font-weight:800;')]),
      tr([cell('Overall Condition', 'font-weight:700;'), cell(profile.overallBefore),
        cell(profile.overallAfter, 'color:#059669;font-weight:800;')])
    ];

    var precautions = profile.precautions;
    var historyText = (trim(extras.medicalHistory) + ' ' + redFlags).toLowerCase();
    if (/diabet/.test(historyText)) precautions += ' Maintain sugar control and regular medication as advised.';
    if (/hypertension|blood pressure|\bbp\b/.test(historyText)) precautions += ' Continue blood pressure medication and monitoring as advised.';
    if (latest && trim(latest.precautions) && precautions.indexOf(trim(latest.precautions)) === -1) {
      precautions += ' ' + sentence(latest.precautions);
    }
    precautions = precautions.split('. ').slice(0, 3).join('. ').replace(/\.?$/, '.');
    var followUp = 'Review after 2 weeks for reassessment. Report earlier if ' + profile.redFlags + '.';

    return '<div class="bill-page ' + (ctx.pageBreak ? 'page-break' : '') + '">' +
      (ctx.headerHtml || '') +
      '<h2 style="font-size:20px;font-weight:900;letter-spacing:0.5px;color:#0f172a;text-align:center;margin:0 0 2px;">CASE SUMMARY</h2>' +
      '<p style="text-align:center;font-size:11.5px;color:#64748b;margin:0 0 9px;">' + esc(ctx.dateStr || '') + '</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 28px;font-size:12px;line-height:1.4;color:#334155;margin-bottom:2px">' +
        '<p style="margin:0"><strong>Patient:</strong> <span class="editable">' + esc(patientLabel) + '</span></p>' +
        '<p style="margin:0"><strong>Clinical ID:</strong> <span class="editable">' + esc(p.id || '-') + '</span></p>' +
        '<p style="margin:0"><strong>Age / Gender:</strong> <span class="editable">' + esc((p.age || '-') + (p.age ? ' Y' : '') + ' / ' + (p.gender || '-')) + '</span></p>' +
        '<p style="margin:0"><strong>Treating Doctor:</strong> <span class="editable">' + esc(ctx.docName || 'Treating Physiotherapist') + '</span></p>' +
        '<p style="margin:0"><strong>Treatment Period:</strong> <span class="editable">' + esc((ctx.firstDate || ctx.dateStr || 'First visit') + ' to ' + (ctx.lastDate || ctx.dateStr || 'Last visit')) + '</span></p>' +
        '<p style="margin:0"><strong>Total Sessions:</strong> <span class="editable">' + esc(ctx.billSessionCount || 0) + '</span></p>' +
        '<p style="margin:0;grid-column:1 / -1"><strong>Diagnosis:</strong> <span class="editable">' + esc(diagnosis + (trim(side) ? ' (' + trim(side) + ')' : '')) + '</span></p>' +
      '</div>' +
      section('Case Summary',
        '<p class="editable" style="font-size:12px;line-height:1.55;color:#334155;text-align:justify;margin:0">' +
        esc(summaryParagraph) + '</p>') +
      section('Progress at Discharge', table(['Parameter', 'At Presentation', 'At Discharge'], progressRows)) +
      (romItems.length ? section('Range of Motion (Initial \u2192 Discharge)', compactGrid(romItems)) : '') +
      (testItems.length ? section('Special Tests (Initial \u2192 Discharge)', compactGrid(testItems)) : '') +
      section('Precautions',
        '<p class="editable" style="font-size:12px;line-height:1.5;color:#334155;margin:0">' + esc(precautions) + '</p>') +
      section('Follow-up',
        '<p class="editable" style="font-size:12px;line-height:1.5;color:#334155;margin:0">' + esc(followUp) + '</p>') +
      /* Inner doctor/computer-generated block nahi — wahi cheez bill
         footer (QR + Certification & Authorization + Authorized
         Signatory) me already aati hai, duplicate ho raha tha. */
      (ctx.footerHtml || '') +
      '</div>';
  }

  /* ---------- init / hooks ---------- */
  function init() {
    if (typeof document === 'undefined') return;
    /* UIFIX-20261214: safety net so Pos/Neg/ND always respond, even if a
       form was rendered without bindForm. Bound forms mark the event
       handled, so this never double-toggles. */
    if (!document._caTestFallback) {
      document._caTestFallback = true;
      document.addEventListener('click', function (e) {
        if (e._caTestHandled || !e.target.closest) return;
        var btn = e.target.closest('[data-assess-test]');
        if (!btn) return;
        var form = btn.closest('.assess-form');
        if (form && form._assessBound) return;
        var group = btn.getAttribute('data-assess-test'), name = btn.getAttribute('data-test-name');
        var wasOn = btn.getAttribute('data-selected') === '1';
        var scope = form || document;
        scope.querySelectorAll('[data-assess-test="' + group + '"]').forEach(function (b) {
          if (b.getAttribute('data-test-name') === name) {
            b.setAttribute('data-selected', '');
            b.setAttribute('aria-pressed', 'false');
            paintSegBtn(b);
          }
        });
        if (!wasOn) {
          btn.setAttribute('data-selected', '1');
          btn.setAttribute('aria-pressed', 'true');
          paintSegBtn(btn);
        }
      });
    }
    renderEnrollAssessment();
    var diagEl = document.getElementById('en-condition');
    if (diagEl && !diagEl._assessBound) {
      diagEl._assessBound = true;
      var timer = null;
      diagEl.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(onDiagnosisChanged, 250); });
      diagEl.addEventListener('change', onDiagnosisChanged);
    }
    /* Body chart save/remove calls window.onBodyChartEntriesChanged
       from renderFindings() in the HTML, so the matching assessment
       loads immediately when a marker is saved. */
    if (typeof window !== 'undefined') window.onBodyChartEntriesChanged = onBodyChartEntriesChanged;
    if (typeof window !== 'undefined') {
      if (typeof window.captureAndSaveEnrollmentExtras === 'function' && !window.captureAndSaveEnrollmentExtras._assessWrapped) {
        var origCapture = window.captureAndSaveEnrollmentExtras;
        window.captureAndSaveEnrollmentExtras = function (enrolledId, name, dateStr, sessions) {
          var result = origCapture.apply(this, arguments);
          try { saveEnrollAssessments(enrolledId, name); } catch (e) { console.warn('Assessment save notice:', e); }
          return result;
        };
        window.captureAndSaveEnrollmentExtras._assessWrapped = true;
      }
      if (typeof window.resetEnrollExtrasUI === 'function' && !window.resetEnrollExtrasUI._assessWrapped) {
        var origReset = window.resetEnrollExtrasUI;
        window.resetEnrollExtrasUI = function () {
          var result = origReset.apply(this, arguments);
          try { resetEnrollAssessment(); } catch (e) {}
          return result;
        };
        window.resetEnrollExtrasUI._assessWrapped = true;
      }
      if (typeof window.renderDetailModalClinicalUpgrades === 'function' && !window.renderDetailModalClinicalUpgrades._assessWrapped) {
        var origDetail = window.renderDetailModalClinicalUpgrades;
        window.renderDetailModalClinicalUpgrades = function (name, p) {
          var result = origDetail.apply(this, arguments);
          try { renderPatientDetail(name, p); } catch (e) { console.warn('Assessment detail notice:', e); }
          return result;
        };
        window.renderDetailModalClinicalUpgrades._assessWrapped = true;
      }
    }
  }

  var api = {
    templates: TEMPLATES, diagnosisMap: DIAGNOSIS_MAP, testHint: testHint,
    resolveFamily: resolveFamily, getTemplate: getTemplate,
    renderFormHtml: renderFormHtml, collectForm: collectForm, bindForm: bindForm,
    isVasScale: isVasScale, applyBaselineVas: applyBaselineVas,
    renderEnrollAssessment: renderEnrollAssessment, onDiagnosisChanged: onDiagnosisChanged,
    regionFamily: regionFamily, onBodyChartEntriesChanged: onBodyChartEntriesChanged,
    hasAssessmentData: hasAssessmentData, summaryText: summaryText,
    romGain: romGain, pctImprovement: pctImprovement,
    saveAssessment: saveAssessment, structuredAssessments: structuredAssessments,
    openReassessment: openReassessment, renderPatientDetail: renderPatientDetail,
    buildDischargeSummaryHtml: buildDischargeSummaryHtml,
    chiefComplaintInvoiceHtml: chiefComplaintInvoiceHtml,
    modalitiesAndVas: modalitiesAndVas, isGenericAdvice: isGenericAdvice,
    autoAdvice: autoAdvice, init: init
  };
  if (typeof window !== 'undefined') {
    window.ClinicalAssessment = api;
    window.openLogSessionAssessment = function () { openReassessment(); };
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
      else init();
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
