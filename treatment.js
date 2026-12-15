/* ============================================================
   treatment.js — EMRASSESS-20261213
   Searchable treatment library for Log Session / Edit Session.
   Selected treatments save in the existing modalities format
   ([Mod: ...] / session modalities column) — backward compatible.
   Suggested = doctor taps to select, never auto-prescribed.
   ============================================================ */
(function () {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function trim(s) { return String(s == null ? '' : s).trim(); }

  var LIBRARY = {
    'Electrotherapy': ['IFT', 'TENS', 'NMES', 'FES', 'Russian Current', 'Ultrasound', 'Laser Therapy', 'Shockwave Therapy', 'Short Wave Diathermy', 'Microwave Diathermy', 'Biofeedback', 'Galvanic Stimulation', 'Faradic Stimulation', 'High Voltage Pulsed Current', 'Microcurrent Therapy', 'Pulsed Electromagnetic Field', 'Iontophoresis', 'Electrical Muscle Stimulation'],
    'Thermal': ['Thermotherapy', 'Hot Pack', 'Wax Bath', 'Cryotherapy', 'Cold Pack', 'Contrast Bath', 'Infrared Radiation', 'Hydrocollator Pack', 'Ice Massage', 'Fluidotherapy'],
    'Manual Therapy': ['Manual Therapy', 'Joint Mobilisation Grade I-II', 'Joint Mobilisation Grade III-IV', 'Spinal Manipulation', 'Myofascial Release', 'Trigger Point Release', 'IASTM / Graston', 'Cupping', 'Dry Needling', 'Neural Mobilisation', 'Mulligan Mobilisation with Movement', 'Maitland Mobilisation', 'Kaltenborn Mobilisation', 'Soft Tissue Mobilisation', 'Deep Transverse Friction Massage', 'Muscle Energy Technique', 'Positional Release Technique', 'Strain Counterstrain', 'Lymphatic Drainage Massage', 'Scar Mobilisation', 'Visceral Mobilisation'],
    'Exercise Therapy': ['Therapeutic Exercise', 'Range of Motion Exercises', 'Passive ROM', 'Active Assisted ROM', 'Stretching', 'Strengthening Exercises', 'Isometric Exercises', 'Isotonic Exercises', 'Eccentric Training', 'Concentric Training', 'Closed Chain Exercises', 'Open Chain Exercises', 'Proprioception Training', 'Balance Training', 'Core Stabilisation', 'Pilates Based Exercise', 'Yoga Based Exercise', 'Aerobic Conditioning', 'Resistance Band Training', 'Plyometric Training', 'Agility Training', 'Coordination Exercises', 'Postural Correction Exercises', 'Scapular Stabilisation', 'Rotator Cuff Strengthening', 'Quadriceps Strengthening', 'Gluteal Strengthening', 'Calf Strengthening', 'Grip Strengthening', 'Hand Therapy Exercises', 'Finger Ladder / Shoulder Pulley', 'Wand Exercises', 'Codman Pendulum Exercises', 'Heel Slides', 'Straight Leg Raise Training', 'Bridging Exercises', 'McKenzie Exercises', 'Williams Flexion Exercises', 'Chin Tuck Exercises', 'Nerve Gliding Exercises', 'Tendon Gliding Exercises', 'Intrinsic Foot Exercises', 'Ankle Alphabet Exercises', 'Wobble Board Training', 'Theraball Exercises', 'Aquatic Therapy / Hydrotherapy'],
    'Traction & Decompression': ['Traction', 'Cervical Traction', 'Lumbar Traction', 'Spinal Decompression', 'Manual Traction', 'Inversion Therapy'],
    'Taping, Bracing & Splinting': ['Kinesio Taping', 'Rigid Taping', 'McConnell Taping', 'Bracing', 'Splinting', 'Orthosis Fitting', 'Compression Bandaging', 'Elastic Bandage', 'Cervical Collar Advice', 'Lumbar Belt Advice', 'Knee Brace Advice', 'Ankle Brace Advice', 'Wrist Splint Advice', 'AFO Fitting'],
    'Gait & Functional Training': ['Gait Training', 'Balance and Coordination Training', 'Sit to Stand Training', 'Stair Climbing Training', 'Transfer Training', 'Wheelchair Training', 'Functional Mobility Training', 'ADL Training', 'Fall Prevention Training', 'Walking Aid Training', 'Prosthetic Gait Training', 'Endurance Walking Program'],
    'Neuro Rehabilitation': ['Bobath / NDT', 'PNF', 'Task Specific Training', 'Constraint Induced Movement Therapy', 'Mirror Therapy', 'Graded Motor Imagery', 'Coordination Training', 'Spasticity Management', 'Positioning and Handling', 'Sensory Re-education', 'Vestibular Rehabilitation', 'Epley Manoeuvre', 'Canalith Repositioning', 'Facial Exercises', 'Speech and Swallowing Support', 'Cognitive Motor Training', 'Dual Task Training', 'Treadmill Training', 'Body Weight Supported Training'],
    'Cardiorespiratory': ['Breathing Exercises', 'Diaphragmatic Breathing', 'Pursed Lip Breathing', 'Incentive Spirometry', 'Airway Clearance Techniques', 'Postural Drainage', 'Percussion and Vibration', 'Active Cycle of Breathing', 'Graded Walking Program', 'Cardiac Rehabilitation Exercise', 'Thoracic Expansion Exercises', 'Cough Training'],
    'Pediatrics': ['Developmental Therapy', 'Play Based Therapy', 'Tummy Time Training', 'Sitting Balance Training', 'Standing Frame Training', 'Pediatric Gait Training', 'Sensory Integration Support', 'Stretching for Contracture Prevention', 'Parent Handling Training'],
    "Women's Health": ['Pelvic Floor Exercises', 'Kegel Training', 'Diastasis Recti Exercises', 'Antenatal Exercises', 'Postnatal Exercises', 'Bladder Training Advice', 'Perineal Care Advice'],
    'Post-Fracture & Post-Op Rehab': ['Edema Management', 'Elevation and Compression', 'Early Mobilisation', 'Weight Bearing Progression', 'Adjacent Joint ROM', 'Isometric Quadriceps Sets', 'Ankle Pumps', 'Scar Management', 'Desensitisation', 'Graft Protection Training', 'Sternal Precaution Training', 'Hip Precaution Training'],
    'Education & Home Program': ['Patient Education', 'Home Exercise Program', 'Ergonomic Advice', 'Posture Education', 'Activity Modification Advice', 'Pain Neuroscience Education', 'Sleep Hygiene Advice', 'Weight Management Advice', 'Return to Sport Guidance', 'Return to Work Guidance', 'Fall Prevention Home Advice', 'Footwear Advice']
  };
  var ALL = [];
  Object.keys(LIBRARY).forEach(function (cat) {
    LIBRARY[cat].forEach(function (name) { ALL.push({ name: name, category: cat }); });
  });

  /* Suggested treatments by assessment family (doctor selects) */
  var SUGGESTED = {
    shoulderFrozen: ['Thermotherapy', 'Joint Mobilisation Grade III-IV', 'Codman Pendulum Exercises', 'Wand Exercises', 'Finger Ladder / Shoulder Pulley', 'Stretching', 'IFT', 'Ultrasound'],
    shoulderCuff: ['Rotator Cuff Strengthening', 'Scapular Stabilisation', 'Cryotherapy', 'TENS', 'Eccentric Training', 'Postural Correction Exercises'],
    shoulderImpingement: ['Scapular Stabilisation', 'Rotator Cuff Strengthening', 'Manual Therapy', 'Kinesio Taping', 'Cryotherapy', 'Postural Correction Exercises'],
    shoulderInstability: ['Rotator Cuff Strengthening', 'Proprioception Training', 'Closed Chain Exercises', 'Scapular Stabilisation', 'Kinesio Taping'],
    lumbar: ['IFT', 'Thermotherapy', 'McKenzie Exercises', 'Core Stabilisation', 'Manual Therapy', 'Traction', 'Posture Education'],
    lumbarRadicular: ['Traction', 'Neural Mobilisation', 'McKenzie Exercises', 'IFT', 'Nerve Gliding Exercises', 'Core Stabilisation'],
    cervical: ['Cervical Traction', 'Chin Tuck Exercises', 'IFT', 'Thermotherapy', 'Manual Therapy', 'Postural Correction Exercises'],
    kneeOA: ['Quadriceps Strengthening', 'Thermotherapy', 'IFT', 'Closed Chain Exercises', 'Balance Training', 'Weight Management Advice', 'Knee Brace Advice'],
    tkr: ['Cryotherapy', 'Heel Slides', 'Isometric Quadriceps Sets', 'Ankle Pumps', 'Gait Training', 'Stair Climbing Training', 'NMES'],
    aclRecon: ['Cryotherapy', 'Quadriceps Strengthening', 'Proprioception Training', 'Closed Chain Exercises', 'Balance Training', 'Agility Training'],
    neuroStroke: ['Bobath / NDT', 'Task Specific Training', 'Gait Training', 'FES', 'Mirror Therapy', 'Positioning and Handling', 'Balance Training'],
    neuroSCI: ['Transfer Training', 'Wheelchair Training', 'Strengthening Exercises', 'Stretching for Contracture Prevention', 'Positioning and Handling', 'FES'],
    parkinson: ['Gait Training', 'Balance Training', 'Dual Task Training', 'Treadmill Training', 'Postural Correction Exercises', 'Fall Prevention Training'],
    vertigo: ['Epley Manoeuvre', 'Canalith Repositioning', 'Vestibular Rehabilitation', 'Balance Training', 'Gaze Stabilisation Exercises'],
    cardiopulmonary: ['Breathing Exercises', 'Incentive Spirometry', 'Airway Clearance Techniques', 'Graded Walking Program', 'Thoracic Expansion Exercises'],
    postCABG: ['Breathing Exercises', 'Incentive Spirometry', 'Graded Walking Program', 'Sternal Precaution Training', 'Cardiac Rehabilitation Exercise'],
    pelvicFloor: ['Pelvic Floor Exercises', 'Kegel Training', 'Bladder Training Advice', 'Biofeedback'],
    antenatal: ['Antenatal Exercises', 'Breathing Exercises', 'Postural Correction Exercises', 'Pelvic Floor Exercises'],
    postnatal: ['Postnatal Exercises', 'Diastasis Recti Exercises', 'Pelvic Floor Exercises', 'Core Stabilisation'],
    pedsCP: ['Developmental Therapy', 'Stretching for Contracture Prevention', 'Sitting Balance Training', 'Standing Frame Training', 'Parent Handling Training', 'Play Based Therapy'],
    amputation: ['Prosthetic Gait Training', 'Desensitisation', 'Scar Management', 'Balance Training', 'Strengthening Exercises', 'Mirror Therapy'],
    lymphedema: ['Lymphatic Drainage Massage', 'Compression Bandaging', 'Elevation and Compression', 'Range of Motion Exercises', 'Skin Care Advice'],
    burns: ['Scar Management', 'Stretching', 'Splinting', 'Desensitisation', 'Range of Motion Exercises', 'Edema Management']
  };
  var FAMILY_GROUP_SUGGESTIONS = [
    [/^fracture/, ['Edema Management', 'Adjacent Joint ROM', 'Isometric Exercises', 'Weight Bearing Progression', 'Cryotherapy', 'Gait Training', 'Scar Management']],
    [/^knee|^pfps|^itband|^patellar|^meniscectomy/, ['Quadriceps Strengthening', 'Cryotherapy', 'Closed Chain Exercises', 'Balance Training', 'Kinesio Taping', 'IFT']],
    [/^shoulder/, ['Thermotherapy', 'Joint Mobilisation Grade I-II', 'Rotator Cuff Strengthening', 'Scapular Stabilisation', 'Stretching']],
    [/^elbow/, ['Cryotherapy', 'Eccentric Training', 'Stretching', 'Ultrasound', 'Rigid Taping', 'Grip Strengthening']],
    [/^wrist|^hand|^cts|^dequervain|^tendonHand/, ['Wax Bath', 'Tendon Gliding Exercises', 'Grip Strengthening', 'Splinting', 'Edema Management', 'Ultrasound']],
    [/^hip|^gtps|^thr/, ['Gluteal Strengthening', 'Gait Training', 'Balance Training', 'Thermotherapy', 'Stretching', 'Hip Precaution Training']],
    [/^ankle|^achilles|^plantar|^foot/, ['Cryotherapy', 'Proprioception Training', 'Calf Strengthening', 'Wobble Board Training', 'Ankle Alphabet Exercises', 'Balance Training']],
    [/^lumbar|^thoracic|^scoliosis|^posture|^spineSurgery/, ['IFT', 'Thermotherapy', 'Core Stabilisation', 'Manual Therapy', 'Posture Education', 'Stretching']],
    [/^cervical|^headache|^tmj/, ['Cervical Traction', 'Chin Tuck Exercises', 'Thermotherapy', 'Manual Therapy', 'Postural Correction Exercises']],
    [/^neuro|^ms$|^balanceGait|^muscleWeakness|^tbi|^facialPalsy|^neuropathy|^nerveInjury/, ['Task Specific Training', 'Gait Training', 'Balance Training', 'PNF', 'Strengthening Exercises', 'Coordination Training']],
    [/^peds/, ['Developmental Therapy', 'Play Based Therapy', 'Parent Handling Training', 'Stretching for Contracture Prevention']],
    [/Strain$|^muscleStrain|^tendonGeneric|^ligamentGeneric|^sportsGeneric|^runningInjury|^overuse|^concussion/, ['Cryotherapy', 'Eccentric Training', 'Stretching', 'Proprioception Training', 'Return to Sport Guidance', 'Kinesio Taping']],
    [/^inflammatory|^fibromyalgia|^chronicPain|^painGeneric|^myofascial|^crps|^hypermobility|^jointPain/, ['Thermotherapy', 'TENS', 'Graded Exercise', 'Pain Neuroscience Education', 'Activity Modification Advice', 'Hydrotherapy']],
    [/^geriatric|^fallRisk|^deconditioning|^mobility|^functional/, ['Balance Training', 'Sit to Stand Training', 'Gait Training', 'Fall Prevention Training', 'Strengthening Exercises', 'ADL Training']],
    [/^postOp|^jointReplacement/, ['Cryotherapy', 'Early Mobilisation', 'Edema Management', 'Gait Training', 'Scar Management', 'Home Exercise Program']]
  ];
  // A few suggested names must exist in library; add aliases as real items if missing.
  ['Gaze Stabilisation Exercises', 'Graded Exercise', 'Skin Care Advice', 'Hydrotherapy'].forEach(function (name) {
    if (!ALL.some(function (t) { return t.name === name; })) {
      LIBRARY['Exercise Therapy'].push(name);
      ALL.push({ name: name, category: 'Exercise Therapy' });
    }
  });
  function suggestedFor(diagnosis, family) {
    var fam = family || null;
    if (!fam && typeof window !== 'undefined' && window.ClinicalAssessment) {
      try { fam = window.ClinicalAssessment.resolveFamily(diagnosis || ''); } catch (e) {}
    }
    if (!fam) {
      var d = String(diagnosis || '').toLowerCase();
      if (/frozen|adhesive capsulitis/.test(d)) fam = 'shoulderFrozen';
      else if (/stroke|hemipleg/.test(d)) fam = 'neuroStroke';
      else if (/fracture/.test(d)) fam = 'fractureGeneric';
      else if (/sciatica|lumbar/.test(d)) fam = 'lumbarRadicular';
      else if (/knee/.test(d)) fam = 'kneeOA';
      else if (/cervical|neck/.test(d)) fam = 'cervical';
      else if (/shoulder/.test(d)) fam = 'shoulderGeneric';
    }
    var list = [];
    if (fam && SUGGESTED[fam]) list = SUGGESTED[fam].slice();
    if (!list.length && fam) {
      for (var i = 0; i < FAMILY_GROUP_SUGGESTIONS.length; i++) {
        if (FAMILY_GROUP_SUGGESTIONS[i][0].test(fam)) { list = FAMILY_GROUP_SUGGESTIONS[i][1].slice(); break; }
      }
    }
    return list.filter(function (name) { return ALL.some(function (t) { return t.name === name; }); });
  }
  function searchTreatments(query, category) {
    var q = trim(query).toLowerCase();
    return ALL.filter(function (t) {
      if (category && t.category !== category) return false;
      if (!q) return true;
      return t.name.toLowerCase().indexOf(q) !== -1 || t.category.toLowerCase().indexOf(q) !== -1;
    });
  }

  /* ---------- contraindication extension ---------- */
  function extendedContraindication(extras, modality) {
    var result = { blocked: false, severity: null, reason: '' };
    if (!extras || !modality) return result;
    var flags = Array.isArray(extras.redFlags) ? extras.redFlags.map(function (f) { return String(f).toLowerCase(); }) : [];
    var mod = String(modality).trim().toLowerCase();
    var hasPacemaker = flags.some(function (f) { return f.indexOf('pacemaker') !== -1; });
    var hasMetal = flags.some(function (f) { return f.indexOf('metal') !== -1; });
    var hasPregnancy = flags.some(function (f) { return f.indexOf('pregnan') !== -1; });
    var hasOsteo = flags.some(function (f) { return f.indexOf('osteoporosis') !== -1; });
    var electro = ['nmes', 'fes', 'russian current', 'galvanic', 'faradic', 'high voltage', 'microcurrent', 'electrical muscle', 'biofeedback', 'iontophoresis', 'pulsed electromagnetic'];
    var deepHeat = ['short wave diathermy', 'microwave diathermy', 'diathermy', 'shockwave', 'laser'];
    function anyOf(list) { return list.some(function (x) { return mod.indexOf(x) !== -1; }); }
    if (hasPacemaker && (anyOf(electro) || anyOf(deepHeat))) {
      return { blocked: true, severity: 'critical', reason: 'CONTRAINDICATION: ' + modality + ' is unsafe / needs cardiology clearance for patients with a Cardiac Pacemaker!' };
    }
    if (hasMetal && (mod.indexOf('diathermy') !== -1 || mod.indexOf('shockwave') !== -1)) {
      return { blocked: true, severity: 'critical', reason: 'CONTRAINDICATION: ' + modality + ' must not be applied over Metal Implants!' };
    }
    if (hasMetal && (mod.indexOf('laser') !== -1 || mod.indexOf('pulsed electromagnetic') !== -1)) {
      return { blocked: false, severity: 'warning', reason: 'PRECAUTION (Metal Implants): Avoid ' + modality + ' directly over the implant area.' };
    }
    if (hasPregnancy && (anyOf(electro) || anyOf(deepHeat) || mod.indexOf('traction') !== -1 || mod.indexOf('dry needling') !== -1 || mod.indexOf('cupping') !== -1)) {
      return { blocked: false, severity: 'warning', reason: 'PRECAUTION (Pregnancy): Avoid ' + modality + ' over lumbar, abdominal, or pelvic regions; confirm safety first.' };
    }
    if (hasOsteo && (mod.indexOf('manipulation') !== -1 || mod.indexOf('traction') !== -1 || mod.indexOf('shockwave') !== -1 || mod.indexOf('grade iii') !== -1)) {
      return { blocked: false, severity: 'warning', reason: 'PRECAUTION (Osteoporosis): Use gentle graded force with ' + modality + '; avoid high-velocity thrust.' };
    }
    return result;
  }


  /* COMPACT UI: self-contained CSS, no Tailwind dependency */
  function injectTxCss() {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function' || !document.getElementById || document.getElementById('tx-compact-css')) return;
    var st = document.createElement('style');
    st.id = 'tx-compact-css';
    st.textContent = [
      '.tx-wrap{display:flex;flex-direction:column;gap:6px;margin-bottom:7px}.tx-wrap *{box-sizing:border-box}',
      '.tx-row{display:flex;gap:6px;flex-wrap:wrap}',
      '.tx-in{flex:1;min-width:170px;height:32px;padding:5px 9px;background:#fff;border:1px solid #cbd5e1;border-radius:9px;font-weight:700;font-size:11.5px;color:#1e293b;outline:none}',
      '.tx-in:focus{border-color:#6366f1}.tx-custom{border-style:dashed}',
      '.tx-cat{height:32px;max-width:190px;padding:5px 7px;background:#fff;border:1px solid #cbd5e1;border-radius:9px;font-weight:700;font-size:11.5px;color:#1e293b;outline:none;cursor:pointer}',
      '.tx-add{padding:5px 13px;border:none;border-radius:9px;background:#4f46e5;color:#fff;font-size:10.5px;font-weight:900;text-transform:uppercase;cursor:pointer}',
      '.tx-label{font-size:9px;font-weight:900;text-transform:uppercase;color:#059669;margin:0 0 3px}',
      '.tx-chips{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px}',
      '.tx-grid{display:flex;flex-wrap:wrap;gap:5px;max-height:150px;overflow-y:auto;padding-right:3px}',
      '.tx-chip{padding:4px 10px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#475569;font-size:10.5px;font-weight:800;cursor:pointer}',
      '.tx-chip-sug{border-color:#6ee7b7;background:#ecfdf5;color:#047857}',
      '.tx-chip[data-selected="1"]{background:#4f46e5;border-color:#4f46e5;color:#fff;font-weight:900}',
      '.tx-chip.tx-blocked{background:#e11d48!important;border-color:#e11d48!important;color:#fff!important}',
      '.tx-empty{font-size:11px;font-weight:700;color:#94a3b8;margin:2px 0}',
      'body.dark-mode .tx-in,.dark .tx-in,body.dark-mode .tx-cat,.dark .tx-cat,body.dark-mode .tx-chip,.dark .tx-chip{background:#0f172a;border-color:#334155;color:#e2e8f0}',
      'body.dark-mode .tx-chip[data-selected="1"],.dark .tx-chip[data-selected="1"]{background:#4f46e5;color:#fff}'
    ].join('');
    (document.head || document.documentElement).appendChild(st);
  }
  injectTxCss();

  /* ---------- picker UI ---------- */
  function host(name) { try { return eval(name); } catch (e) { return undefined; } }
  function currentPatient() {
    var name = host('selectedPatientName') || (typeof window !== 'undefined' ? window._currentWorkspacePatient : null);
    var map = host('patientLookup') || (typeof window !== 'undefined' ? window.patientLookup : null);
    return name && map ? map[name] : null;
  }
  function recentForPatient(p) {
    if (!p || !Array.isArray(p.logs)) return [];
    var counts = {};
    p.logs.forEach(function (l) {
      var mods = [];
      if (typeof window !== 'undefined' && typeof window.getSessionModalities === 'function') {
        try { mods = window.getSessionModalities(l) || []; } catch (e) {}
      }
      if (!mods.length && l && l[21]) mods = String(l[21]).split(',').map(trim).filter(Boolean);
      mods.forEach(function (m) { counts[m] = (counts[m] || 0) + 1; });
    });
    return Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 8);
  }
  var chipOn = 'tx-chip';
  var chipOff = 'tx-chip';
  function makePicker(cfg) {
    var grid = document.getElementById(cfg.gridId);
    if (!grid || grid._treatmentPicker) return null;
    var state = { selected: [], query: '', category: '', patientKey: '' };
    var wrap = document.createElement('div');
    injectTxCss(); wrap.className = 'tx-wrap';
    wrap.innerHTML =
      '<div class="tx-row">' +
        '<input type="text" placeholder="Search treatment (e.g. laser, mobilis, balance)..." data-tx-search class="tx-in">' +
        '<select data-tx-category class="tx-cat">' +
          '<option value="">All Categories (' + ALL.length + ')</option>' +
          Object.keys(LIBRARY).map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + ' (' + LIBRARY[c].length + ')</option>'; }).join('') +
        '</select></div>' +
      '<div data-tx-suggested></div>' +
      '<div class="tx-row">' +
        '<input type="text" placeholder="Add custom treatment..." data-tx-custom class="tx-in tx-custom">' +
        '<button type="button" data-tx-custom-add class="tx-add">Add</button>' +
      '</div>';
    grid.parentElement.insertBefore(wrap, grid);
    grid.className = 'tx-grid';
    function patient() { return cfg.patient ? cfg.patient() : currentPatient(); }
    function render() {
      var p = patient();
      var suggested = p ? suggestedFor(p.diag || '') : [];
      var recent = p ? recentForPatient(p).filter(function (m) { return suggested.indexOf(m) === -1; }) : [];
      var sugEl = wrap.querySelector('[data-tx-suggested]');
      function sugChips(list, label) {
        if (!list.length) return '';
        return '<p class="tx-label">' + label + '</p>' +
          '<div class="tx-chips">' + list.map(function (name) {
            var on = state.selected.indexOf(name) !== -1;
            return '<button type="button" data-tx-chip="' + esc(name) + '" class="' + cfg.chipClass + ' ' + (on ? chipOn : 'tx-chip tx-chip-sug') + '" data-modality="' + esc(name) + '"' + (on ? ' data-selected="1"' : '') + '>' + esc(name) + '</button>';
          }).join('') + '</div>';
      }
      sugEl.innerHTML = sugChips(suggested, 'Suggested for ' + (p && p.diag ? p.diag : 'this patient') + ' - tap to select') + sugChips(recent, 'Recent / Frequent for this patient');
      // Hidden by default: patient/diagnosis select hone par hi suggestion;
      // bina patient ke generic list dump nahi hogi (search se add kar sakte ho).
      var showLibrary = !!(p && p.diag) || !!state.query || !!state.category;
      var results = showLibrary ? searchTreatments(state.query, state.category)
        .filter(function (t) { return state.selected.indexOf(t.name) === -1; })
        .slice(0, state.query || state.category ? 80 : 36) : [];
      var selectedChips = state.selected.map(function (name) {
        return '<button type="button" data-tx-chip="' + esc(name) + '" class="' + cfg.chipClass + ' ' + chipOn + '" data-modality="' + esc(name) + '" data-selected="1">' + esc(name) + ' ×</button>';
      }).join('');
      grid.innerHTML = selectedChips + (!showLibrary && !state.selected.length
        ? '<p class="tx-empty">Select a patient to load treatment suggestions for the diagnosis. You can also search and add treatments.</p>' : '') + results.map(function (t) {
        return '<button type="button" data-tx-chip="' + esc(t.name) + '" title="' + esc(t.category) + '" class="' + cfg.chipClass + ' ' + chipOff + '" data-modality="' + esc(t.name) + '">' + esc(t.name) + '</button>';
      }).join('') + (!results.length && !state.selected.length ? '<p class="tx-empty">No treatment found. Add a custom treatment.</p>' : '');
      var countEl = document.getElementById(cfg.countId);
      if (countEl) countEl.innerText = state.selected.length + ' selected';
      if (cfg.onRender) cfg.onRender(state.selected.slice());
    }
    function toggle(name) {
      var idx = state.selected.indexOf(name);
      if (idx !== -1) { state.selected.splice(idx, 1); render(); return; }
      state.selected.push(name);
      render();
      // Contraindication warning (same style as existing red-flag guard)
      var p = patient();
      if (p && typeof window !== 'undefined' && typeof window.getPatientEmrExtras === 'function' &&
          typeof window.checkElectrotherapyContraindication === 'function') {
        try {
          var check = window.checkElectrotherapyContraindication(window.getPatientEmrExtras(p), name);
          if (check && check.severity) {
            var toastFn = host('showToast');
            if (typeof toastFn === 'function') toastFn(check.reason, check.severity === 'critical' ? 'error' : 'warning');
            if (check.blocked) {
              grid.querySelectorAll('[data-tx-chip]').forEach(function (b) {
                if (b.getAttribute('data-tx-chip') === name) b.className = cfg.chipClass + ' tx-chip tx-blocked';
              });
            }
          }
        } catch (e) {}
      }
    }
    wrap.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('[data-tx-chip]') : null;
      if (chip) { toggle(chip.getAttribute('data-tx-chip')); return; }
      if (e.target.closest && e.target.closest('[data-tx-custom-add]')) {
        var input = wrap.querySelector('[data-tx-custom]');
        var name = trim(input.value);
        if (name && state.selected.indexOf(name) === -1) state.selected.push(name);
        input.value = '';
        render();
      }
    });
    grid.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('[data-tx-chip]') : null;
      if (chip) toggle(chip.getAttribute('data-tx-chip'));
    });
    wrap.querySelector('[data-tx-search]').addEventListener('input', function (e) { state.query = e.target.value; render(); });
    wrap.querySelector('[data-tx-category]').addEventListener('change', function (e) { state.category = e.target.value; render(); });
    wrap.querySelector('[data-tx-custom]').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); wrap.querySelector('[data-tx-custom-add]').click(); }
    });
    var picker = {
      state: state, render: render,
      getSelected: function () { return state.selected.slice(); },
      setSelected: function (list) { state.selected = (list || []).slice(); render(); },
      clear: function () { state.selected = []; state.query = ''; var s = wrap.querySelector('[data-tx-search]'); if (s) s.value = ''; render(); },
      refreshPatient: function () {
        var p = patient();
        var key = p ? String(p.id || p.name || '') : '';
        if (key !== state.patientKey) { state.patientKey = key; render(); }
      }
    };
    grid._treatmentPicker = picker;
    render();
    return picker;
  }

  var sessionPicker = null, editPicker = null;
  function init() {
    if (typeof document === 'undefined') return;
    if (typeof window !== 'undefined' && typeof window.checkElectrotherapyContraindication === 'function' &&
        !window.checkElectrotherapyContraindication._txWrapped) {
      var origCheck = window.checkElectrotherapyContraindication;
      window.checkElectrotherapyContraindication = function (extras, modality) {
        var first = origCheck(extras, modality);
        if (first && first.severity) return first;
        return extendedContraindication(extras, modality);
      };
      window.checkElectrotherapyContraindication._txWrapped = true;
    }
    sessionPicker = makePicker({ gridId: 'session-modalities-grid', countId: 'session-mod-count', chipClass: 'session-mod-chip' });
    editPicker = makePicker({
      gridId: 'es-modalities-grid', countId: 'es-mod-count', chipClass: 'edit-session-mod-chip',
      patient: function () {
        return (typeof window !== 'undefined' && window._editSessionContext && window._editSessionContext.patient) || currentPatient();
      },
      onRender: function () {
        var other = document.getElementById('es-modalities-other');
        if (other && other.value) other.value = '';
      }
    });
    if (typeof window !== 'undefined') {
      if (typeof window.getSelectedSessionModalities === 'function' && !window.getSelectedSessionModalities._txWrapped) {
        var origGet = window.getSelectedSessionModalities;
        window.getSelectedSessionModalities = function () {
          if (sessionPicker) return sessionPicker.getSelected();
          return origGet();
        };
        window.getSelectedSessionModalities._txWrapped = true;
      }
      if (typeof window.resetSessionClinicalExtras === 'function' && !window.resetSessionClinicalExtras._txWrapped) {
        var origReset = window.resetSessionClinicalExtras;
        window.resetSessionClinicalExtras = function () {
          var result = origReset.apply(this, arguments);
          if (sessionPicker) sessionPicker.clear();
          return result;
        };
        window.resetSessionClinicalExtras._txWrapped = true;
      }
      if (typeof window.openEditSessionModal === 'function' && !window.openEditSessionModal._txWrapped) {
        var origOpen = window.openEditSessionModal;
        window.openEditSessionModal = function (name, p, logData) {
          var result = origOpen.apply(this, arguments);
          if (editPicker && logData) {
            var mods = [];
            if (typeof window.getSessionModalities === 'function') {
              try { mods = window.getSessionModalities(logData) || []; } catch (e) {}
            }
            editPicker.setSelected(mods);
          }
          return result;
        };
        window.openEditSessionModal._txWrapped = true;
      }
      if (typeof window.renderWorkspaceClinicalUpgrades === 'function' && !window.renderWorkspaceClinicalUpgrades._txWrapped) {
        var origWs = window.renderWorkspaceClinicalUpgrades;
        window.renderWorkspaceClinicalUpgrades = function () {
          var result = origWs.apply(this, arguments);
          if (sessionPicker) sessionPicker.refreshPatient();
          return result;
        };
        window.renderWorkspaceClinicalUpgrades._txWrapped = true;
      }
    }
    // Patient selection can change through several paths; light refresh check.
    if (typeof setInterval === 'function' && typeof document !== 'undefined') {
      setInterval(function () { if (sessionPicker) sessionPicker.refreshPatient(); }, 1500);
    }
  }

  var api = {
    library: LIBRARY, all: ALL, count: ALL.length,
    search: searchTreatments, suggestedFor: suggestedFor,
    extendedContraindication: extendedContraindication,
    getSessionPicker: function () { return sessionPicker; },
    getEditPicker: function () { return editPicker; },
    init: init
  };
  if (typeof window !== 'undefined') {
    window.ClinicalTreatment = api;
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
      else init();
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
