/* exercise-search.js — Prism Physiotherapy Hindi / Roman-Hindi exercise search
   833-exercise library ke liye. PMS search box me "ghutna", "kamar dard",
   "baccha", "pregnancy", "computer", "cricket", "घुटना" — sab chalega.
   Koi dependency nahi; exercises.js ke baad load karein. */
(function () {
    'use strict';
    var GROUPS = [
        ['knee', 'ghutna', 'ghutne', 'घुटना', 'घुटने'],
        ['lumbar', 'kamar', 'कमर'],
        ['back', 'peeth', 'पीठ', 'thoracic'],
        ['cervical', 'neck', 'gardan', 'गर्दन'],
        ['shoulder', 'kandha', 'kandhe', 'कंधा', 'कंधे'],
        ['hip', 'kulha', 'कुल्हा', 'कूल्हा'],
        ['ankle', 'takhna', 'टखना'],
        ['heel', 'edi', 'एड़ी', 'एडी'],
        ['elbow', 'kohni', 'कोहनी'],
        ['wrist', 'kalai', 'कलाई'],
        ['hand', 'haath', 'हाथ'],
        ['finger', 'ungli', 'उंगली'],
        ['thumb', 'angutha', 'अंगूठा'],
        ['foot', 'pair', 'पैर', 'feet'],
        ['calf', 'pindli', 'पिंडली'],
        ['thigh', 'jaangh', 'जांघ', 'quadriceps', 'quad'],
        ['core', 'pet', 'पेट', 'abdomen', 'abdominal'],
        ['spine', 'reedh', 'रीढ़'],
        ['chest', 'chhati', 'छाती'],
        ['breathing', 'saans', 'सांस', 'respiratory', 'lung'],
        ['balance', 'santulan', 'संतुलन'],
        ['swelling', 'sujan', 'सूजन', 'drainage', 'lymphedema'],
        ['vertigo', 'chakkar', 'चक्कर', 'dizziness', 'vestibular'],
        ['pediatric', 'child', 'baccha', 'bacche', 'बच्चा', 'बच्चे', 'baby'],
        ['women', 'mahila', 'महिला', 'woman'],
        ['pregnancy', 'pregnant', 'garbh', 'गर्भ', 'antenatal', 'prenatal'],
        ['postnatal', 'delivery', 'prasav', 'प्रसव'],
        ['elderly', 'buzurg', 'बुजुर्ग', 'geriatric', 'frailty'],
        ['sports', 'khel', 'खेल', 'athlete'],
        ['desk', 'computer', 'office'],
        ['running', 'daud', 'दौड़', 'runner'],
        ['eye', 'aankh', 'आंख', 'आँख'],
        ['headache', 'sir', 'सिर'],
        ['joint', 'jod', 'जोड़'],
        ['stiffness', 'jakdan', 'जकड़न', 'akdan'],
        ['strength', 'taakat', 'ताकत', 'strengthening'],
        ['weakness', 'kamzori', 'कमजोरी'],
        ['stair', 'seedhi', 'सीढ़ी', 'stairs'],
        ['chair', 'kursi', 'कुर्सी'],
        ['wall', 'deewar', 'दीवार'],
        ['ball', 'gend', 'गेंद'],
        ['lying', 'let', 'लेट'],
        ['sitting', 'seated', 'baith', 'बैठ'],
        ['standing', 'khade', 'खड़े', 'stand'],
        ['surgery', 'operation', 'ऑपरेशन'],
        ['frozen'],
        ['sciatica'],
        ['cricket'],
        ['football'],
        ['gym']
    ];
    var STOP = { ke: 1, ka: 1, ki: 1, me: 1, mein: 1, wala: 1, wali: 1, wale: 1, liye: 1, aur: 1, exercise: 1, exercises: 1, vyayam: 1, 'व्यायाम': 1, for: 1, the: 1, and: 1 };
    var OPTIONAL = { pain: 1, dard: 1, 'दर्द': 1 };

    function tokens(query) {
        var raw = String(query || '').toLowerCase().split(/[^a-z0-9\u0900-\u097F]+/).filter(Boolean);
        var toks = raw.filter(function (t) { return !STOP[t]; });
        if (toks.length > 1) toks = toks.filter(function (t) { return !OPTIONAL[t]; });
        return toks;
    }
    function alternatives(token) {
        for (var i = 0; i < GROUPS.length; i++) {
            if (GROUPS[i].indexOf(token) !== -1) return GROUPS[i];
        }
        return [token];
    }
    /* ex: {name, steps_hi}, region/category strings. Query khaali ho to true. */
    function matches(ex, region, category, query) {
        var toks = tokens(query);
        if (!toks.length) return true;
        var head = ((ex && ex.name || '') + ' ' + (region || '') + ' ' + (category || '')).toLowerCase();
        return toks.every(function (t) {
            return alternatives(t).some(function (alt) { return head.indexOf(alt) !== -1; });
        });
    }
    function score(ex, region, category, query) {
        var name = (ex && ex.name || '').toLowerCase();
        var head = (name + ' ' + (region || '') + ' ' + (category || '')).toLowerCase();
        var s = 0;
        tokens(query).forEach(function (t) {
            alternatives(t).forEach(function (alt) {
                if (name.indexOf(alt) !== -1) s += 10;
                else if (head.indexOf(alt) !== -1) s += 4;
            });
        });
        return s;
    }
    function search(query, limit) {
        var lib = (typeof EXERCISE_LIBRARY !== 'undefined' && EXERCISE_LIBRARY) ||
            (typeof window !== 'undefined' && window.EXERCISE_LIBRARY) || {};
        var out = [];
        Object.keys(lib).forEach(function (region) {
            Object.keys(lib[region] || {}).forEach(function (cat) {
                (lib[region][cat] || []).forEach(function (ex) {
                    if (matches(ex, region, cat, query)) {
                        out.push({ name: ex.name, steps: ex.steps || '', steps_hi: ex.steps_hi || '',
                            video: ex.video || '', region: region, category: cat,
                            _score: score(ex, region, cat, query) });
                    }
                });
            });
        });
        out.sort(function (a, b) { return b._score - a._score; });
        out.forEach(function (e) { delete e._score; });
        return limit ? out.slice(0, limit) : out;
    }
    var api = { matches: matches, search: search, score: score, tokens: tokens, GROUPS: GROUPS };
    if (typeof window !== 'undefined') window.PrismExerciseSearch = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
