/**
 * ============================================================================
 * PRISM CLINICAL AI - ADVANCED PATIENT HEALTHCARE CHATBOT & REHAB COMPANION
 * ============================================================================
 * Comprehensive Clinical Knowledge Base | Structured Concise Answers (With Limits)
 * Detailed "Know Your Doctor" Directory | Multilingual English, Hindi & Hinglish
 * Patient Context Awareness | Voice I/O | Optional Google Gemini Integration
 * ============================================================================
 */

(function () {
    "use strict";

    // Clean initialization guard
    if (window.PrismAIInitialized) {
        const existing = document.getElementById('prism-ai-widget');
        if (existing) existing.remove();
        const existingStyles = document.getElementById('prism-ai-styles');
        if (existingStyles) existingStyles.remove();
    }
    window.PrismAIInitialized = true;

    /* ========================================================================
     * 1. DETAILED DOCTOR PROFILES ("KNOW YOUR DOCTOR")
     * ======================================================================== */

    const DOCTORS_DIRECTORY = [
        {
            id: "dr_ravi",
            name: "Dr. Ravi Kumar, PT",
            designation: "Founder Director & Lead Consultant Physiotherapist",
            designationHi: "संस्थापक निदेशक एवं मुख्य फिजियोथेरेपिस्ट",
            degrees: "BPT, CDNT, CMTP, MIAP, MPT (Neurology)",
            registrationNo: "1045",
            experience: "10+ Years of Advanced Clinical Experience",
            image: "drRavi.jpeg",
            fallbackImage: "doctor.png",
            specialties: [
                "Advanced Neurological Rehabilitation (Stroke, SCI, Parkinson's)",
                "Severe Spine Disorders (Slip Disc, Sciatica, Cervical Spondylosis)",
                "Certified Dry Needling (CDNT) & Cupping Therapy (CMTP)",
                "Neuro-Developmental Treatment (NDT) & PNF Movement Science",
                "High-Velocity Manual Manipulation & Spinal Care"
            ],
            specialtiesHi: [
                "एडवांस न्यूरोलॉजिकल रिहैबिलिटेशन (स्ट्रोक, लकवा, स्पाइनल इंजरी)",
                "गंभीर रीढ़ की हड्डी के विकार (स्लिप डिस्क, सायटिका, सर्वाइकल)",
                "सर्टिफाइड ड्राई नीडलिंग (CDNT) एवं कपिंग थेरेपी (CMTP)",
                "एनडीटी (NDT) एवं पीएनएफ (PNF) तकनीक",
                "मैनुअल थेरेपी एवं स्पाइनल मोबिलाइजेशन"
            ],
            bio: "Dr. Ravi Kumar is an acclaimed lead physiotherapist in Bihar renowned for evidence-based clinical reasoning and transformative functional recovery. Formerly associated with premier multi-specialty hospitals in Delhi-NCR and Patna, he specializes in stroke paralysis, motor recovery, and non-surgical management of complex spinal conditions.",
            bioHi: "डॉ. रवि कुमार बिहार के प्रतिष्ठित फिजियोथेरेपिस्ट हैं, जो साक्ष्य-आधारित उपचार और सटीक रिकवरी के लिए जाने जाते हैं। दिल्ली-एनसीआर और पटना के प्रमुख अस्पतालों में कार्य कर चुके डॉ. रवि स्ट्रोक (लकवा) और गंभीर स्लिप डिस्क के गैर-शल्य चिकित्सा उपचार के विशेषज्ञ हैं।",
            clinicLocations: "Begusarai (HQ) & Patna Units (Gola Road & Kanti Factory Road)",
            timings: "Mon–Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM",
            whatsappMsg: "Hello Dr. Ravi Kumar, I would like to schedule a clinical consultation at Prism Healthcare.",
            phone: "+919708059081"
        },
        {
            id: "dr_supriya",
            name: "Dr. Supriya, PT",
            designation: "Consultant Physiotherapist — Women's Health & Orthopedics",
            designationHi: "कंसलटेंट फिजियोथेरेपिस्ट — महिला स्वास्थ्य एवं ऑर्थोपेडिक्स",
            degrees: "BPT (Women's Health & Ortho Rehab Specialist)",
            registrationNo: "1048",
            experience: "6+ Years of Dedicated Clinical Practice",
            image: "DrSupriya.jpeg",
            fallbackImage: "women.png",
            specialties: [
                "Women's Health & Pelvic Floor Muscle Rehabilitation",
                "Post-Natal Core & Diastasis Recti Functional Restoration",
                "Pre & Post-Operative Joint Replacement (TKR / THR Rehab)",
                "Chronic Knee Osteoarthritis, Frozen Shoulder & Spine Care",
                "Ergonomic Pain Management & Postural Correction"
            ],
            specialtiesHi: [
                "महिला स्वास्थ्य एवं पेल्विक फ्लोर मांसपेशी पुनर्वास",
                "प्रसव के बाद पेट की मांसपेशियों का सुधार (Diastasis Recti)",
                "घुटना व कूल्हा प्रत्यारोपण के बाद रिकवरी (TKR / THR)",
                "घुटनों का ऑस्टियोआर्थराइटिस, फ्रोजन शोल्डर एवं कमर दर्द",
                "पोस्चर सुधार एवं एर्गोनोमिक पेन मैनेजमेंट"
            ],
            bio: "Dr. Supriya is an expert physiotherapist with extensive clinical background at Paras Hospital, Patna. She champions women's functional physical health across all life stages, specialized pelvic floor therapy, and comprehensive orthopedic post-surgical recovery.",
            bioHi: "डॉ. सुप्रिया पारस हॉस्पिटल पटना की पूर्व फिजियोथेरेपिस्ट हैं। वे महिला स्वास्थ्य, प्रसव उपरांत रिहैबिलिटेशन, जोड़ों के ऑपरेशन के बाद तेजी से चलने-फिरने की थेरेपी तथा ऑर्थोपेडिक पेन केयर में विशेष रूप से दक्ष हैं।",
            clinicLocations: "Patna Unit (Orthocare Hospital, Gola Road & Kanti Factory Road)",
            timings: "Mon–Sat: 10:00 AM – 6:30 PM",
            whatsappMsg: "Hello Dr. Supriya, I would like to consult regarding physiotherapy & rehabilitation.",
            phone: "+919708059081"
        },
        {
            id: "dr_puja",
            name: "Dr. Puja, PT",
            designation: "Senior Consultant — Pediatric & Neuro-Developmental Rehab",
            designationHi: "सीनियर कंसलटेंट — बाल रोग एवं न्यूरो पुनर्वास",
            degrees: "BPT (Pediatric & Neurological Rehabilitation Specialist)",
            registrationNo: "1052",
            experience: "7+ Years of Focused Pediatric & Neuro Rehabilitation",
            image: "Dr.puja best physiotherapist.jpeg",
            fallbackImage: "pedia.png",
            specialties: [
                "Cerebral Palsy (CP) — Spastic, Diplegic & Quadriplegic Management",
                "Autism Spectrum Disorder (ASD) & Sensory Integration Therapy",
                "Delayed Motor Milestones (Head Control, Rolling, Sitting, Walking)",
                "ADHD, Down Syndrome, Muscular Dystrophy & Clubfoot Rehab",
                "Pediatric Gait Training, Postural Control & Balance Therapy"
            ],
            specialtiesHi: [
                "सेरेब्रल पाल्सी (CP - मस्तिष्क पक्षाघात) पुनर्वास",
                "ऑटिज्म (ASD) एवं संवेदी एकीकरण (Sensory Integration) थेरेपी",
                "बच्चों में देरी से विकास (गर्दन संभालना, बैठना, चलना)",
                "डाउन सिंड्रोम, मस्कुलर डिस्ट्रॉफी एवं क्लबफुट सुधार",
                "बच्चों के चलने-फिरने का संतुलन एवं मुद्रा सुधार"
            ],
            bio: "Dr. Puja possesses specialized expertise in pediatric neurological and motor rehabilitation from prestigious multi-specialty centers. She applies compassionate sensory-integration techniques and multidisciplinary family-guided protocols to help children reach developmental independence.",
            bioHi: "डॉ. पूजा बच्चों के न्यूरोलॉजिकल और शारीरिक विकास की वरिष्ठ विशेषज्ञ हैं। वे सेरेब्रल पाल्सी, ऑटिज्म और विकास में देरी वाले बच्चों को चलने-फिरने और स्वतंत्र बनाने के लिए आधुनिक सेंसरी और मोटर थेरेपी प्रदान करती हैं।",
            clinicLocations: "Patna Unit & Begusarai Center",
            timings: "Mon–Sat: 9:30 AM – 6:00 PM",
            whatsappMsg: "Hello Dr. Puja, I would like to schedule a pediatric physiotherapy assessment.",
            phone: "+919708059081"
        }
    ];

    /* ========================================================================
     * 2. EXPANDED CLINICAL DATA ENGINE (HUNDREDS OF MEDICAL CONCEPTS)
     * ======================================================================== */

    const CLINICAL_KB = {
        // Red flag emergencies
        redFlags: [
            {
                pattern: /(cauda|bladder|bowel|incontinence|saddle|numb.*groin|numb.*private|loss of stool|can't hold urine|urine leak|peshab.*ruk|peshab.*chhoot)/i,
                urgency: "CRITICAL_EMERGENCY",
                title: "⚠️ Immediate Emergency Alert (Cauda Equina Compression)",
                titleHi: "⚠️ तत्काल आपातकालीन चेतावनी (रीढ़ की गंभीर तंत्रिका पर दबाव)",
                en: "**URGENT MEDICAL WARNING:** Loss of bowel/bladder control, inability to urinate, or numbness in the saddle/groin region are hallmarks of acute spinal cord or Cauda Equina compression. **This is a medical emergency requiring hospital neurosurgical evaluation within hours to prevent permanent paralysis.** Stop all home exercises and go immediately to the nearest hospital emergency department or call Dr. Ravi Kumar.",
                hi: "**गंभीर आपातकालीन चेतावनी:** पेशाब या शौच पर नियंत्रण न रहना, या कमर व जांघों के बीच सुन्नता गंभीर तंत्रिका दबाव (Cauda Equina Syndrome) का लक्षण है। **इसे तुरंत नजदीकी बड़े अस्पताल के इमरजेंसी विभाग में दिखाना अनिवार्य है ताकि स्थायी तंत्रिका क्षति से बचा जा सके।** घर पर कोई कसरत न करें।"
            },
            {
                pattern: /(chest pain|angina|left arm pain|shortness of breath|breathless.*pain|crushing pain in chest|cold sweat.*pain|chhati me dard)/i,
                urgency: "CRITICAL_EMERGENCY",
                title: "🚨 Urgent Cardiac Alert (Chest Pain / Angina)",
                titleHi: "🚨 तत्काल आपातकालीन चेतावनी (हृदय संबंधी संकेत)",
                en: "Chest tightness, crushing chest pressure, pain radiating to the left arm or jaw, or unexplained shortness of breath can indicate a cardiac event. **Do not delay. Call ambulance emergency services (112 / 108) or visit the emergency room immediately.**",
                hi: "सीने में दबाव, बाईं बांह या जबड़े तक जाने वाला दर्द और सांस फूलना दिल से जुड़ी समस्या हो सकती है। **तुरंत आपातकालीन नंबर (112 या 108) पर संपर्क करें या नजदीकी अस्पताल के इमरजेंसी में जाएं।**"
            },
            {
                pattern: /(calf.*swelling|calf.*red.*hot|dvt|blood clot|one leg swollen after surgery|pindli me sujan)/i,
                urgency: "HIGH_ALERT",
                title: "⚠️ Deep Vein Thrombosis (DVT) Warning",
                titleHi: "⚠️ डीप वेन थ्रोम्बोसिस (DVT) चेतावनी",
                en: "Sudden pain, severe tenderness, heat, and swelling in one calf (especially following surgery, trauma, or prolonged bed rest) may signal Deep Vein Thrombosis (DVT). **Do NOT massage or rub the calf.** Seek immediate Doppler ultrasound evaluation at a hospital or contact our clinic.",
                hi: "पैर की पिंडली में अचानक तेज दर्द, लालिमा, गर्मी और सूजन DVT (खून का थक्का जमना) हो सकता है। **पिंडली की मालिश बिल्कुल न करें।** तुरंत डॉक्टर से जांच कराएं।"
            }
        ],

        // Thermal Guidelines
        thermal: {
            ice: {
                en: "**❄️ Cryotherapy (Cold / Ice Pack Rules):**\n" +
                    "• **When to use:** First 24–72 hours of any new injury, acute sprain/strain, red swollen joints, sharp flare-ups, or immediately after therapy if heated.\n" +
                    "• **How to use:** Wrap ice pack in a clean damp cotton towel (never apply bare ice directly to skin).\n" +
                    "• **Duration:** Apply for **12–15 minutes** every 3–4 hours.\n" +
                    "• **Precaution:** Remove if numbness occurs. Never use on numb areas or poor circulation.",
                hi: "**❄️ बर्फ की सिकाई (Ice Pack) के नियम:**\n" +
                    "• **कब करें:** चोट या दर्द के शुरुआती 24 से 72 घंटों में, ताज़ी सूजन, मोच या कसरत के बाद दर्द बढ़ने पर।\n" +
                    "• **कैसे करें:** बर्फ या जेल पैक को सूती कपड़े में लपेटकर लगाएं (सीधे त्वचा पर बर्फ न रखें)।\n" +
                    "• **समय:** **12 से 15 मिनट** तक दिन में 2–3 बार।\n" +
                    "• **सावधानी:** सुन्न होने पर तुरंत हटा लें। घाव पर न लगाएं।"
            },
            heat: {
                en: "**🔥 Thermotherapy (Warm Compress / Hot Water Bag Rules):**\n" +
                    "• **When to use:** Chronic muscle aching, morning spinal stiffness, old spasms, osteoarthritis stiffness, or 10 minutes *before* stretching.\n" +
                    "• **How to use:** Use a warm water bag or electric heating pad covered in cloth at a safe, soothing temperature.\n" +
                    "• **Duration:** Apply for **15–20 minutes**.\n" +
                    "• **Precaution:** NEVER apply heat to fresh swelling, acute trauma, bleeding, or active joint infections.",
                hi: "**🔥 गर्म पानी की सिकाई (Hot Fermentation) के नियम:**\n" +
                    "• **कब करें:** पुराना मांसपेशियों का दर्द, सुबह उठने पर कमर/गर्दन की जकड़न, आर्थराइटिस या कसरत शुरू करने से पहले।\n" +
                    "• **कैसे करें:** गर्म पानी की थैली या हीटिंग पैड पर कपड़ा लपेटकर सिकाई करें।\n" +
                    "• **समय:** **15 से 20 मिनट** तक।\n" +
                    "• **सावधानी:** ताज़ी सूजन, लाल जोड़ों या नई चोट पर गर्म सिकाई कभी न करें।"
            }
        },

        // Detailed Conditions Database (Formatted with strict limits)
        conditions: [
            // 1. Lumbar Spine & Sciatica (LSRN & PIVD)
            {
                match: /(low back|lower back|back pain|lumbar|sciatica|slip disc|slipped disc|disc bulge|herniation|spondylosis|kamar dard|kamar me dard|\blsrn\b|\bpivd\b|lumbosacral)/i,
                title: "Low Back Pain, Lumbar Disc & Sciatica (LSRN / PIVD)",
                titleHi: "कमर दर्द, स्लिप डिस्क, एलएसआरएन (LSRN) एवं सायटिका केयर",
                en: `**Clinical Summary:** Lumbar pain, disc prolapse (PIVD), and lumbosacral radiculopathy (LSRN) stem from intervertebral disc herniation, facet joint stress, or nerve root compression.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Do:** Sleep side-lying with a pillow between knees, or supine with a pillow under knees to unload spine.\n` +
                    `• **Don't:** Avoid forward bending at the waist and lifting heavy objects. Always bend from knees.\n` +
                    `• **Sitting:** Sit on an ergonomic chair with lumbar roll support; stand every 40 mins.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Supine Pelvic Tilts:* Flatten lower back against floor, hold 5s (10 reps).\n` +
                    `2. *Gentle Knee-to-Chest:* Hug one knee to chest gently without strain (10 reps each leg).\n` +
                    `3. *Prone Extension:* Lie on stomach on elbows (McKenzie press-up) ONLY if pain does not shoot down legs.\n` +
                    `4. *Bridging:* Lift hips upward, engage glutes, hold 5s (10 reps).\n\n` +
                    `**Doctor Advice:** Stop immediately if pain shoots below the knee. Supervised by **Dr. Ravi Kumar, PT**.`,
                hi: `**चिकित्सकीय सारांश:** कमर दर्द, स्लिप डिस्क (PIVD) और एलएसआरएन (LSRN) रीढ़ की डिस्क खिसकने या नसों पर दबाव के कारण होता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **सोने की मुद्रा:** करवट लेकर घुटनों के बीच तकिया रखें, या पीठ के बल घुटनों के नीचे तकिया लगाएं।\n` +
                    `• **झुकने से बचें:** कमर से आगे झुककर सामान न उठाएं; सामान उठाते समय घुटने मोड़ें।\n` +
                    `• **बैठना:** कुर्सी पर कमर के पीछे तकिया रखें; 40 मिनट से अधिक लगातार न बैठें।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *पेल्विक टिल्ट:* पीठ को जमीन पर सटाकर पेट की मांसपेशियां 5 सेकंड सिकोड़ें (10 बार)।\n` +
                    `2. *नी-टू-चेस्ट:* एक-एक पैर छाती की ओर मोड़ें (10 बार)।\n` +
                    `3. *भुजंगासन मुद्रा:* पेट के बल लेटकर कोहनी पर शरीर उठाएं (दर्द न होने पर)।\n` +
                    `4. *सेतुबंध (Bridging):* पीठ के बल लेटकर कूल्हे ऊपर उठाएं (10 बार)।\n\n` +
                    `**डॉक्टर सलाह:** यदि दर्द पैर में नीचे की ओर भागे तो तुरंत रुकें। **डॉ. रवि कुमार** से परामर्श लें।`
            },

            // 2. Cervical Spine & Neck (CSRN & Taut Bands)
            {
                match: /(cervical|cervial|neck pain|neck stiffness|gardan dard|gardan me dard|radiculopathy|\bcsrn\b|arm radiating|tech neck|trapezitis|taut band)/i,
                title: "Cervical Spondylosis, CSRN & Postural Neck Strain",
                titleHi: "गर्दन दर्द, सीएसआरएन (CSRN) एवं सर्वाइकल केयर",
                en: `**Clinical Summary:** Cervical spondylotic radiculopathy (CSRN), neck pain, and myofascial taut bands arise from disc compression, nerve irritation, and prolonged downward head posture.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Screen Ergonomics:** Raise mobile and laptop screens exactly to eye level.\n` +
                    `• **Pillow:** Use a contoured cervical pillow supporting the hollow of your neck. Avoid thick double pillows.\n` +
                    `• **Avoid:** Never crack your neck forcefully or roll your head in 360° circles.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Chin Tucks:* Draw chin straight back (making a double chin), hold 5s (10 reps).\n` +
                    `2. *Isometric Neck Holds:* Gently press hand against forehead, temples, and back of head without head moving (hold 5s each, 10 reps).\n` +
                    `3. *Scapular Squeezes:* Squeeze shoulder blades together and down, hold 5s (15 reps).\n\n` +
                    `**Doctor Advice:** If experiencing hand tingling or numbness, seek clinical nerve assessment under **Dr. Ravi Kumar, PT**.`,
                hi: `**चिकित्सकीय सारांश:** सर्वाइकल दर्द, सीएसआरएन (CSRN) और गर्दन की जकड़न नसों पर दबाव या मोबाइल पर नीचे झुककर काम करने से होती है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **स्क्रीन की ऊंचाई:** फोन या लैपटॉप को हमेशा आंखों के समानांतर (Eye Level) रखें।\n` +
                    `• **तकिया:** बहुत ऊंचा तकिया न लें। गर्दन के प्राकृतिक घुमाव को सहारा देने वाला तकिया प्रयोग करें।\n` +
                    `• **सावधानी:** गर्दन को झटके से न मरोड़ें और गोल-गोल न घुमाएं।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *चिन टक्स (Chin Tucks):* ठुड्डी को सीधे पीछे की ओर खींचें, 5 सेकंड रोकें (10 बार)।\n` +
                    `2. *आइसोमेट्रिक कसरत:* सिर को बिना हिलाए माथे, सिर के पीछे व अगल-बगल हाथ से 5 सेकंड दबाव दें (10 बार)।\n` +
                    `3. *कंधों का खिंचाव:* कंधों के ब्लेड्स को पीछे की ओर सिकोड़ें (15 बार)।\n\n` +
                    `**डॉक्टर सलाह:** यदि हाथ में झनझनाहट या सुन्नपन हो तो **डॉ. रवि कुमार** से क्लिनिकल जांच कराएं।`
            },

            // 3. Knee Osteoarthritis & Knee Pain
            {
                match: /(knee|ghutna|osteoarthritis|oa knee|knee oa|knee pain|meniscus|patella|acl|chondromalacia|ghutne me dard)/i,
                title: "Knee Osteoarthritis & Ligament Care",
                titleHi: "घुटनों का दर्द एवं ऑस्टियोआर्थराइटिस केयर",
                en: `**Clinical Summary:** Knee OA involves cartilage thinning and joint friction, requiring quadriceps strengthening to unload the joint.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Protection:** Avoid deep squatting, sitting cross-legged (palathi) on the floor, and Indian toilets.\n` +
                    `• **Footwear:** Wear well-cushioned shoes. Do not walk barefoot on hard marble floors.\n` +
                    `• **Thermal:** Ice if swollen after walking; warm compress before morning stretches.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Isometric Quads:* Place rolled towel under knee, press down firmly into bed for 5s (15 reps).\n` +
                    `2. *Straight Leg Raise (SLR):* Lock knee straight, lift 30 degrees, hold 5s (10 reps each leg).\n` +
                    `3. *Short Arc Quads:* Towel roll under knee, straighten lower leg upwards slowly (15 reps).\n` +
                    `4. *Hamstring Stretch:* Gentle seated stretch with back straight.\n\n` +
                    `**Doctor Advice:** Consult **Dr. Supriya, PT** or **Dr. Ravi Kumar, PT** for advanced knee therapy.`,
                hi: `**चिकित्सकीय सारांश:** घुटने का घिसना (OA Knee) कार्टिलेज कम होने से होता है; जांघ की मांसपेशियों को मजबूत कर इसे ठीक किया जाता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **बचाव:** जमीन पर पालथी मारकर (चौकड़ी) न बैठें और उकड़ू न बैठें। वेस्टर्न टॉयलेट का उपयोग करें।\n` +
                    `• **जूते:** सख्त फर्श पर नंगे पैर न चलें; कुशन वाले आरामदायक जूते या चप्पल पहनें।\n` +
                    `• **सिकाई:** यदि सूजन हो तो बर्फ लगाएं; जकड़न हो तो गर्म पानी की सिकाई करें।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *आइसोमेट्रिक क्वैड्स:* घुटने के नीचे तौलिया मोड़कर दबाएं, 5 सेकंड रोकें (15 बार)।\n` +
                    `2. *पैर सीधा उठाना (SLR):* घुटना सीधा रखकर पैर 30 डिग्री उठाएं, 5 सेकंड रोकें (10 बार)।\n` +
                    `3. *पंजे चलाना:* पंजे आगे-पीछे चलाएं ताकि रक्त संचार बना रहे।\n\n` +
                    `**डॉक्टर सलाह:** विशेष परामर्श के लिए **डॉ. सुप्रिया** या **डॉ. रवि कुमार** से संपर्क करें।`
            },

            // 4A. Frozen Shoulder & Adhesive Capsulitis
            {
                match: /(frozen shoulder|adhesive capsulitis|shoulder stiffness|kandha jam)/i,
                title: "Frozen Shoulder (Adhesive Capsulitis)",
                titleHi: "कंधे की जकड़न (Frozen Shoulder / Adhesive Capsulitis)",
                en: `**Clinical Summary:** Frozen shoulder causes joint capsule contracture and restricted reach in all directions.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Pre-Heat:** Always apply warm compress for 15 minutes BEFORE stretches to relax periarticular tissues.\n` +
                    `• **Gentle Progression:** Never force or jerk the arm aggressively; progress gradually within tolerability.\n` +
                    `• **Sleeping:** Sleep on the unaffected side or back with a pillow supporting the affected elbow.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Codman's Pendulum:* Lean forward, let affected arm dangle loose, gently swing in circles.\n` +
                    `2. *Wall Walking:* Walk fingers up the wall forwards and sideways slowly (10 reps).\n` +
                    `3. *Towel / Wand Stretch:* Use a stick or towel to gently assist arm upwards.\n\n` +
                    `**Doctor Advice:** Book mobilization therapy with **Dr. Ravi Kumar, PT** or **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** कंधे का जोड़ जाम होने से हाथ ऊपर या पीठ के पीछे ले जाना बेहद कष्टदायी हो जाता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **कसरत से पहले गर्म सिकाई:** 15 मिनट गर्म पानी की सिकाई करें ताकि जोड़ लचीला हो सके।\n` +
                    `• **झटके से बचें:** हाथ को कभी भी झटके से ऊपर न खींचें; धीरे-धीरे खिंचाव दें।\n` +
                    `• **सोते समय:** स्वस्थ करवट सोएं और प्रभावित हाथ के नीचे तकिया रखकर सहारा दें।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *पेंडुलम कसरत:* झुककर हाथ को ढीला छोड़ें और गोल-गोल झुलाएं।\n` +
                    `2. *दीवार पर उंगलियां चढ़ाना (Wall Walk):* उंगलियों के सहारे हाथ को धीरे-धीरे दीवार पर ऊपर ले जाएं।\n` +
                    `3. *तौलिए या छड़ी से सहारा:* दूसरे हाथ से सहारा देकर हाथ को धीरे-धीरे उठाएं।\n\n` +
                    `**डॉक्टर सलाह:** क्लिनिक में एडवांस्ड शोल्डर मोबिलाइजेशन के लिए **डॉ. रवि कुमार** या **डॉ. सुप्रिया** से मिलें।`
            },

            // 4B. Supraspinatus Tear & Rotator Cuff Tendinopathy
            {
                match: /(supraspinatus|rotator cuff|shoulder tear|shoulder sprain|shoulder tendinopathy|tendinopathy|kandha dard|shoulder pain)/i,
                title: "Supraspinatus Tear & Rotator Cuff Tendinopathy",
                titleHi: "सुप्रास्पिनैटस टियर एवं रोटेटर कफ इंजरी केयर",
                en: `**Clinical Summary:** Rotator cuff tendinopathy or supraspinatus tears cause severe anterolateral shoulder pain, especially during overhead reaching, sleeping on the affected arm, or lifting.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Avoid Overhead Elevation:** Strictly do not lift arm above 90 degrees or carry heavy loads with the injured shoulder.\n` +
                    `• **Sleeping:** Sleep on your unaffected side or supine with a pillow propping up the affected forearm to prevent humeral head sag.\n` +
                    `• **Thermal Care:** Warm compress for 12 mins before mobility; ice for 15 mins if throbbing after daily activity.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Codman's Passive Pendulum:* Bend forward 45°, let arm dangle naturally, gently circle 10 times in clockwise and counter-clockwise direction.\n` +
                    `2. *Isometric External/Internal Rotators:* Press forearm against doorway or wall with elbow tucked into ribs at 90°, hold 5s without moving (10 reps).\n` +
                    `3. *Scapular Retraction & Depression:* Squeeze shoulder blades backward and downward, hold 5s (12 reps).\n` +
                    `4. *Table Slides:* Sit at table, place hands on a small towel, gently slide forward into comfortable range.\n\n` +
                    `**Doctor Advice:** Comprehensive rotator cuff rehabilitation directed by **Dr. Ravi Kumar, PT** and **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** सुप्रास्पिनैटस मांसपेशी या रोटेटर कफ में खिंचाव/फटन होने से हाथ ऊपर उठाने, कंघी करने या करवट सोने पर कंधे में तेज दर्द होता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **हाथ ऊपर न उठाएं:** हाथ को 90 डिग्री से ऊपर उठाने, झटके देने या भारी बाल्टी/सामान उठाने से पूरी तरह बचें।\n` +
                    `• **सोने का नियम:** दर्द वाले कंधे पर दबाव देकर न सोएं; स्वस्थ करवट सोएं और आगे तकिया लगाकर हाथ को सहारा दें।\n` +
                    `• **सिकाई:** कसरत से पहले 12 मिनट गर्म पानी की सिकाई करें; दर्द बढ़ने पर 15 मिनट बर्फ लगाएं।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *पेंडुलम कसरत (Codman's):* आगे झुककर हाथ को ढीला छोड़ें और धीरे-धीरे गोल घुमाएं (10 बार)।\n` +
                    `2. *आइसोमेट्रिक शोल्डर होल्ड्स:* कोहनी 90 डिग्री मोड़कर दीवार पर हल्के दबाव के साथ 5 सेकंड रोकें (10 बार)।\n` +
                    `3. *कंधे के ब्लेड्स सिकोड़ना:* कंधों को पीछे और नीचे की ओर खींचें (12 बार)।\n` +
                    `4. *टेबल पर हाथ सरकाना:* टेबल पर तौलिया रखकर हाथ धीरे-धीरे आगे सरकाएं।\n\n` +
                    `**डॉक्टर सलाह:** रोटेटर कफ की विशेष रिकवरी हेतु **डॉ. रवि कुमार** एवं **डॉ. सुप्रिया** से उपचार लें।`
            },

            // 5A. Bell's Palsy & Facial Nerve Rehabilitation
            {
                match: /(bell'?s palsy|facial palsy|facial paralysis|chehre ka lakwa|chehra tedha|muh tedha|facial nerve|seventh nerve|facial weakness)/i,
                title: "Bell's Palsy & Facial Nerve Rehabilitation",
                titleHi: "बेल्स पाल्सी एवं चेहरे का पक्षाघात (Facial Nerve Rehab)",
                en: `**Clinical Summary:** Bell's palsy is an acute 7th cranial nerve dysfunction leading to sudden facial muscle weakness and incomplete eye closure.\n\n` +
                    `**CRITICAL EYE PROTECTION (Highest Priority):**\n` +
                    `• **Daytime:** Use preservative-free lubricating artificial tear drops every 2 hours to prevent corneal drying.\n` +
                    `• **Nighttime:** Apply lubricating eye ointment and wear an eye patch or tape the eyelid shut with surgical tape.\n` +
                    `• **Outdoors:** Wear wrap-around sunglasses to protect against dust, glare, and direct wind.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Warm Compress:** Apply moist warm towel behind ear and cheek for 10-15 minutes BEFORE facial exercises.\n` +
                    `• **Avoid Cold Exposure:** Keep cheek and ear covered; do not sit in direct AC or fan drafts.\n` +
                    `• **Chewing:** Chew food on the unaffected side to prevent cheek biting; rinse mouth after meals.\n\n` +
                    `**Key Safe Facial Exercises (Mirror Biofeedback, 5-10 Reps, 2-3x Daily):**\n` +
                    `1. *Upward Facial Stroking:* Gently massage the cheek upwards towards temples with clean fingers.\n` +
                    `2. *Forehead & Eyebrow Raise:* Gently lift eyebrows looking surprised (assist with finger if needed).\n` +
                    `3. *Gentle Eye Squeeze:* Close eye gently without forcing (assist eyelid with fingertip).\n` +
                    `4. *Smile with Teeth Showing:* Practice symmetrical smiling in front of a mirror.\n` +
                    `5. *Lip Pucker & Balloon Blowing:* Pucker lips as if whistling; blow gently into a straw or small balloon.\n` +
                    `6. *Cheek Puffing:* Fill mouth with air, hold for 5 seconds without air leaking.\n\n` +
                    `**Prognosis:** High recovery rate within 3 to 8 weeks with structured neuromuscular re-education under **Dr. Ravi Kumar, PT (MPT Neurology)**.`,
                hi: `**चिकित्सकीय सारांश:** बेल्स पाल्सी (Bell's Palsy) 7वीं फेशियल नर्व में सूजन के कारण चेहरे की एक तरफ की मांसपेशियों में कमजोरी या मुंह टेढ़ा होना है।\n\n` +
                    `**आंख की सुरक्षा (सर्वोच्च प्राथमिकता):**\n` +
                    `• **दिन में:** आंख सूखने से बचाने के लिए हर 2 घंटे पर लुब्रिकेटिंग आई-ड्रॉप (Artificial Tears) डालें।\n` +
                    `• **रात में सोते समय:** डॉक्टर द्वारा निर्देशित आई-ऑइंटमेंट लगाएं और आंख पर आई-पैच (Eye Patch) लगाएं।\n` +
                    `• **बाहर जाते समय:** धूल और तेज हवा से बचाव के लिए हमेशा धूप का चश्मा (Sunglasses) पहनें।\n\n` +
                    `**प्रमुख सावधानियां एवं सिकाई:**\n` +
                    `• **सिकाई:** कसरत से पहले कान के पीछे और गाल पर 10-15 मिनट **हल्के गर्म पानी की सिकाई** करें।\n` +
                    `• **ठंड से बचाव:** चेहरे पर सीधे पंखे या एसी की हवा न लगने दें; बाहर जाते समय स्कार्फ से कान ढकें।\n` +
                    `• **खाना खाना:** भोजन स्वस्थ तरफ से चबाएं ताकि गाल न कटे।\n\n` +
                    `**शीशे के सामने करने योग्य सुरक्षित व्यायाम (दिन में 2-3 बार, 5-10 रेप्स):**\n` +
                    `1. *चेहरे की मसाज:* साफ उंगलियों से गाल को नीचे से ऊपर (कनपटी की ओर) हल्के हाथों से सहलाएं।\n` +
                    `2. *माथा सिकोड़ना व भौहें उठाना:* भौहों को ऊपर उठाएं (आवश्यक हो तो उंगली से सहारा दें)।\n` +
                    `3. *आंख बंद करना:* आंख को धीरे-धीरे बंद करने का प्रयास करें।\n` +
                    `4. *दांत दिखाकर मुस्कुराना:* शीशे में देखकर दोनों तरफ समान मुस्कान लाने की कोशिश करें।\n` +
                    `5. *होंठ गोल करना (सीटी बजाना):* होंठों को गोल करके फूंक मारने का अभ्यास करें या गुब्बारा फुलाएं।\n` +
                    `6. *गाल फुलाना:* मुंह में हवा भरकर 5 सेकंड रोकें।\n\n` +
                    `**रिकवरी:** नियमित न्यूरो-फिजियोथेरेपी से 3 से 8 हफ्तों में उत्कृष्ट सुधार होता है। क्लिनिक में **डॉ. रवि कुमार (MPT Neurology)** से परामर्श लें।`
            },

            // 5B. Stroke, Hemiplegia & Paralysis
            {
                match: /(stroke|paralysis|hemiplegia|lakwa|falij|brain stroke|infarct|hemorrhage|neuro rehab)/i,
                title: "Stroke & Hemiplegia Neuro-Rehabilitation",
                titleHi: "स्ट्रोक, पक्षाघात (लकवा) एवं न्यूरो पुनर्वास",
                en: `**Clinical Summary:** Neurological stroke recovery relies on neuroplasticity, repetitive task training, and preventing joint subluxation.\n\n` +
                    `**Essential Guidelines:**\n` +
                    `• **Shoulder Protection:** NEVER pull the paralyzed arm during transfers. Support the arm with an arm sling when standing and a pillow on lap when sitting.\n` +
                    `• **Early Weight-Bearing:** Practice symmetric weight-bearing on both feet with therapist assistance to retrain brain circuits.\n` +
                    `• **Spasticity Positioning:** Maintain extension positions for fingers and wrist; prevent foot drop with ankle splint (AFO).\n\n` +
                    `**Clinical Modalities:** NDT (Bobath), PNF, Task-Oriented Gait Retraining under Director **Dr. Ravi Kumar, PT (MPT Neurology)**.`,
                hi: `**चिकित्सकीय सारांश:** स्ट्रोक (लकवा) के बाद मस्तिष्क के नए न्यूरल कनेक्शन विकसित करने के लिए सघन फिजियोथेरेपी अनिवार्य है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **कंधे की सुरक्षा:** मरीज को उठाते समय कमजोर हाथ को कभी न खींचें। खड़े होते समय आर्म स्लिंग (Sling) लगाएं ताकि कंधा न उतरे।\n` +
                    `• **वजन देना (Weight Bearing):** दोनों पैरों पर बराबर वजन रखकर खड़े होने का अभ्यास करें।\n` +
                    `• **हाथ-पैर की मुद्रा:** उंगलियों और कलाई को सीधा रखें; पैर का पंजा लटकने (Foot Drop) से बचाने के लिए स्प्लिंट का प्रयोग करें।\n\n` +
                    `**क्लिनिकल नेतृत्व:** हमारे निदेशक **डॉ. रवि कुमार (MPT Neurology)** के मार्गदर्शन में क्लिनिक में आधुनिक न्यूरो रिहैब उपलब्ध है।`
            },

            // 5C. Parkinson's Disease & Movement Disorders
            {
                match: /(parkinson|parkinsonism|tremor|rigidity|shaking hand|bradykinesia|festinating gait|hath kapna)/i,
                title: "Parkinson's Disease & Mobility Retraining",
                titleHi: "पार्किंसंस रोग एवं गतिशीलता पुनर्वास",
                en: `**Clinical Summary:** Parkinson's requires high-amplitude movement training (LSVT BIG principles) to combat stiffness and bradykinesia.\n\n` +
                    `**Key Strategies:**\n` +
                    `• **Big Steps & High Knees:** Consciously take long strides with heel strike first; avoid shuffling.\n` +
                    `• **Rhythmic Auditory Cues:** Use counting (1-2-1-2) or music rhythms to overcome freezing of gait.\n` +
                    `• **Spinal Extension:** Daily chest opener stretches and posture corrections to prevent stooped forward posture.\n\n` +
                    `**Consultant Lead:** **Dr. Ravi Kumar, PT (MPT Neurology)**.`,
                hi: `**चिकित्सकीय सारांश:** पार्किंसंस में मांसपेशियों की अकड़न और चाल के धीमेपन को रोकने के लिए विशेष न्यूरो-एक्सरसाइज आवश्यक हैं।\n\n` +
                    `**प्रमुख रणनीतियां:**\n` +
                    `• **बड़े कदम उठाना:** घुटने ऊपर उठाकर लंबे कदम रखें; पैरों को घसीटकर न चलें।\n` +
                    `• **लयबद्ध गिनती (Rhythmic Cueing):** चलने में रुकावट (Freezing) आने पर मन में 1-2-1-2 गिनकर आगे बढ़ें।\n` +
                    `• **रीढ़ सीधा रखना:** आगे झुकने से बचने के लिए छाती फैलाने वाली कसरत रोज करें।\n\n` +
                    `**कंसलटेंट:** **डॉ. रवि कुमार (MPT Neurology)**।`
            },

            // 6. Pediatric Physiotherapy (CP, Autism, Milestones, Diplegia)
            {
                match: /(pediatric|child|baby|cerebral palsy|cp|diaplagia|diplegia|autism|milestones|delayed milestone|bacche ka vikas|bachha)/i,
                title: "Pediatric Rehabilitation (Cerebral Palsy, Autism & Milestones)",
                titleHi: "बाल रोग फिजियोथेरेपी (सेरेब्रल पाल्सी, ऑटिज्म एवं विकास)",
                en: `**Clinical Summary:** Pediatric physiotherapy facilitates motor milestones, sensory integration, and functional movement in children.\n\n` +
                    `**Conditions Treated:** Cerebral Palsy (CP / Diplegia), Autism Spectrum Disorder, Delayed Walking, Down Syndrome, Clubfoot.\n\n` +
                    `**Core Therapeutic Focus:**\n` +
                    `• Head and neck control facilitation via prone tummy time on wedge.\n` +
                    `• Trunk balance and sitting stability on peanut/physio balls.\n` +
                    `• Sensory diet and motor planning for coordination and focus.\n\n` +
                    `**Specialist Consultant:** **Dr. Puja, PT** (Pediatric & Neurological Rehab Specialist).`,
                hi: `**चिकित्सकीय सारांश:** बाल रोग फिजियोथेरेपी बच्चों में गर्दन संभालना, बैठना, चलना और संतुलन सिखाने में मदद करती है।\n\n` +
                    `**प्रमुख उपचार:** सेरेब्रल पाल्सी (CP / Diplegia), ऑटिज्म (ASD), चलने में देरी, डाउन सिंड्रोम, क्लबफुट।\n\n` +
                    `**थेरेपी के मुख्य बिंदु:**\n` +
                    `• टमी टाइम (Tummy Time) और वेज पर गर्दन संभालने का अभ्यास।\n` +
                    `• फिजियो बॉल पर संतुलन और बैठने का प्रशिक्षण।\n` +
                    `• संवेदी एकीकरण (Sensory Integration) द्वारा मोटर कोऑर्डिनेशन।\n\n` +
                    `**विशेषज्ञ चिकित्सक:** **डॉ. पूजा (सीनियर पीडियाट्रिक कंसलटेंट)**।`
            },

            // 7. Women's Health, Pelvic Floor & Post-Natal Care
            {
                match: /(women|female|pelvic|postnatal|post natal|pregnancy|diastasis|kegel|delivery|garbh|mahila)/i,
                title: "Women's Health, Pelvic Floor & Post-Natal Recovery",
                titleHi: "महिला स्वास्थ्य, पेल्विक फ्लोर एवं प्रसव उपरांत देखभाल",
                en: `**Clinical Summary:** Specialized rehabilitation for pelvic floor integrity, core strengthening, and postpartum musculoskeletal recovery.\n\n` +
                    `**Core Guidelines:**\n` +
                    `• **Diastasis Recti:** Avoid standard crunches or sit-ups which worsen abdominal separation. Use transverse abdominis drawing-in.\n` +
                    `• **Kegel Exercises:** Contract pelvic floor muscles (as if stopping urine flow), hold 5s, relax completely for 5s (10 reps, 3x daily).\n` +
                    `• **Posture:** Maintain pelvic neutral during breastfeeding and baby-lifting.\n\n` +
                    `**Specialist Consultant:** **Dr. Supriya, PT** (Women's Health & Pelvic Floor Specialist).`,
                hi: `**चिकित्सकीय सारांश:** प्रसव के बाद पेट की मांसपेशियों का ठीक होना (Diastasis Recti) और पेल्विक फ्लोर को मजबूत करना आवश्यक है।\n\n` +
                    `**प्रमुख निर्देश:**\n` +
                    `• **क्रंचेस से बचें:** सामान्य सिट-अप्स या आगे झुकने वाली कसरत न करें, इससे पेट की मांसपेशियों में दरार बढ़ सकती है।\n` +
                    `• **कीगल व्यायाम (Kegel):** पेल्विक मांसपेशियों को 5 सेकंड ऊपर की ओर सिकोड़ें और 5 सेकंड ढीला छोड़ें (दिन में 3 बार 10 रेप्स)।\n` +
                    `• **शिशु को उठाते समय:** पीठ सीधी रखें और वजन घुटनों से उठाएं।\n\n` +
                    `**विशेषज्ञ चिकित्सक:** **डॉ. सुप्रिया (महिला स्वास्थ्य विशेषज्ञ)**।`
            },

            // 8. Plantar Fasciitis, Ankle, Calcaneal Spur & Heel Pain
            {
                match: /(plantar|heel pain|ankle|foot pain|edi me dard|pair me dard|calcaneal spur|calcaneal|spur|hip pathology|sprain)/i,
                title: "Plantar Fasciitis, Calcaneal Spur & Ankle Sprain",
                titleHi: "एड़ी का दर्द (Plantar Fasciitis / Calcaneal Spur) एवं टखने की मोच",
                en: `**Clinical Summary:** Plantar fasciitis and calcaneal spurs cause sharp first-step morning heel pain due to micro-tears and traction stress on the plantar fascia.\n\n` +
                    `**Essential Guidelines:**\n` +
                    `• **Frozen Bottle Roll:** Roll arch of foot over a frozen water bottle for 8–10 minutes.\n` +
                    `• **Calf & Toe Stretch:** Before getting out of bed, pull toes backward toward your shin for 30s.\n` +
                    `• **Footwear:** Never walk barefoot on hard floors. Use silicone heel cups or arch supports.\n` +
                    `• **Ankle Sprain:** Apply RICE protocol (Rest, Ice, Compression, Elevation) immediately.`,
                hi: `**चिकित्सकीय सारांश:** सुबह बिस्तर से उठते ही एड़ी में तेज चुभन होना प्लांटर फैसीआइटिस (Plantar Fasciitis) या कैल्केनियल स्पर (हड्डी बढ़ना) का मुख्य लक्षण है।\n\n` +
                    `**प्रमुख उपाय:**\n` +
                    `• **बर्फ की बोतल से मसाज:** जमी हुई पानी की बोतल पर पैर का तलवा रखकर 8-10 मिनट आगे-पीछे घुमाएं।\n` +
                    `• **पंजों का खिंचाव:** सुबह उठने से पहले पंजों को अपनी ओर तौलिए से खींचें (30 सेकंड रोकें)।\n` +
                    `• **जूते:** नंगे पैर न चलें; सिलिकॉन हील कुशन या आर्च सपोर्ट वाली चप्पल पहनें।\n` +
                    `• **टखने की मोच:** मोच आने पर तुरंत बर्फ लगाएं और पैर को ऊंचाई पर रखें।`
            },

            // 9. Post-Operative Joint Replacement (TKR & THR)
            {
                match: /(tkr|thr|replacement|surgery|post op|post-operative|fracture stiffness|operation ke baad)/i,
                title: "Post-Operative Rehabilitation (TKR, THR & Fracture Rehab)",
                titleHi: "ऑपरेशन उपरांत पुनर्वास (घुटना/कूल्हा रिप्लेसमेंट)",
                en: `**Clinical Summary:** Post-operative rehabilitation restores range of motion, muscle strength, and independent gait while protecting surgical implants.\n\n` +
                    `**Crucial Surgical Precautions:**\n` +
                    `• **Total Hip Replacement (THR):** Do NOT cross legs, do NOT bend hip past 90 degrees, do NOT twist inward.\n` +
                    `• **Total Knee Replacement (TKR):** Target full knee extension (flat on bed) and gradual flexion to 90–110°.\n` +
                    `• **Ankle Pumps:** Perform 20 ankle pumps every hour while awake to prevent DVT blood clots.\n\n` +
                    `**Specialists:** Supervised by **Dr. Ravi Kumar, PT** and **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** घुटने या कूल्हे के ऑपरेशन के बाद सही समय पर थेरेपी से जोड़ कभी जाम नहीं होता और चलना आसान होता है।\n\n` +
                    `**महत्वपूर्ण सावधानियां:**\n` +
                    `• **कूल्हा रिप्लेसमेंट (THR):** पैर पर पैर चढ़ाकर न बैठें, आगे 90 डिग्री से अधिक न झुकें, कूल्हे को अंदर की ओर न मरोड़ें।\n` +
                    `• **घुटना रिप्लेसमेंट (TKR):** घुटने को पूरी तरह सीधा करने का अभ्यास करें और धीरे-धीरे 90 से 110 डिग्री तक मोड़ें।\n` +
                    `• **पंजों की कसरत:** खून का थक्का जमने (DVT) से बचने के लिए हर घंटे 20 बार पंजे आगे-पीछे चलाएं।\n\n` +
                    `**विशेषज्ञ:** **डॉ. रवि कुमार** एवं **डॉ. सुप्रिया**।`
            },

            // 10. Specialized Care Modalities from Prism Healthcare Site
            {
                match: /(dry needling|cupping|ift|tens|ultrasound therapy|traction|kinesio|modality|modalities|machine|iastm|combo therapy|mckenzie|mulligan|manual therapy|services|service|facilities|suvidha|elaj ki vidhi|kaun kaun sa ilaaj|site data|data from site|clinic treatments|what treatments|available treatments)/i,
                title: "Specialized Clinical Care Modalities at Prism Healthcare",
                titleHi: "प्रिज्म हेल्थकेयर में उपलब्ध आधुनिक क्लिनिकल मोडैलिटीज",
                en: `**Specialized Evidence-Based Modalities at Prism Healthcare:**\n\n` +
                    `1. **Advanced Dry Needling (CDNT):** Certified trigger point deactivation using fine filament needles to release deep muscular knots, alleviate nerve entrapment, and cure chronic spasms.\n\n` +
                    `2. **Myofascial Cupping Therapy (CMTP):** Negative pressure decompression that draws fresh blood flow into ischemic tissue, accelerating soft-tissue repair and sports recovery.\n\n` +
                    `3. **IASTM (Instrument-Assisted Soft Tissue Mobilization):** Specialized stainless-steel ergonomic tools designed to break down dense scar tissue, fascial cross-links, and chronic adhesions.\n\n` +
                    `4. **Combo Therapy (Ultrasound + IFT/TENS):** Synchronized acoustic cavitation and electrotherapy to resolve joint effusion, reduce cellular edema, and provide immediate analgesic pain relief.\n\n` +
                    `5. **Kinesiology Taping:** Elastic therapeutic taping for joint offloading, lymphatic drainage, and dynamic muscle facilitation.\n\n` +
                    `6. **McKenzie (MDT) & Mulligan Manual Therapy:** Mechanical assessment protocols to centralize spinal disc bulges and restore joint glide without surgery.\n\n` +
                    `**Director Clinical Oversight:** All procedures directed by **Dr. Ravi Kumar, PT (MPT Neurology)**.`,
                hi: `**प्रिज्म हेल्थकेयर में उपलब्ध उन्नत चिकित्सकीय पद्धतियां (Specialized Modalities):**\n\n` +
                    `1. **एडवांस्ड ड्राई नीडलिंग (CDNT):** अत्यंत बारीक सुइयों द्वारा मांसपेशियों की गहरी गांठों (Trigger Points) को खोलकर नसों के दर्द व पुरानी जकड़न से त्वरित राहत।\n\n` +
                    `2. **कपिंग थेरेपी (Myofascial Cupping):** वैक्यूम प्रेशर द्वारा ऊतकों में ताजा रक्त संचार बढ़ाकर मांसपेशियों की रिकवरी तेज करना।\n\n` +
                    `3. **आईएएसटीएम (IASTM):** विशेष मेडिकल ग्रेड टूल्स द्वारा सर्जरी या चोट के बाद बने कड़े स्कार टिशू और फेशियल खिंचाव को ठीक करना।\n\n` +
                    `4. **कॉम्बो थेरेपी (Ultrasound + IFT):** अल्ट्रासाउंड और आईएफटी का संयुक्त प्रभाव जो अंदरूनी जोड़ों की सूजन व दर्द को तुरंत शांत करता है।\n\n` +
                    `5. **काइनेसियोलॉजी टेपिंग (K-Taping):** जोड़ों को सहारा देने और लिम्फैटिक ड्रेनेज के लिए विशेष मेडिकल टेप।\n\n` +
                    `6. **मैकेन्जी (MDT) एवं मुलिगन मैनुअल थेरेपी:** बिना ऑपरेशन रीढ़ की खिसकी डिस्क को प्राकृतिक स्थान पर लाने की विश्व-प्रसिद्ध विधि।\n\n` +
                    `**क्लिनिकल नेतृत्व:** यह सभी उन्नत प्रक्रियाएं हमारे संस्थापक निदेशक **डॉ. रवि कुमार (MPT Neurology)** के कुशल मार्गदर्शन में की जाती हैं।`
            },

            // 11. Ankylosing Spondylitis (AS) & Axial SpA
            {
                match: /(ankylosing|spondylitis|bamboo spine|hla.*b27|bechterew|morning stiffness.*spine)/i,
                title: "Ankylosing Spondylitis & Axial Spondyloarthritis",
                titleHi: "एंकाइलोजिंग स्पॉन्डिलाइटिस एवं रीढ़ की जकड़न",
                en: `**Clinical Summary:** Ankylosing Spondylitis causes progressive inflammatory fusion of spinal and sacroiliac joints with severe morning stiffness.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Posture:** Sleep on a firm mattress with a thin pillow or no pillow; lie prone (on stomach) 20 mins daily.\n` +
                    `• **Movement:** Do NOT remain immobile. Morning hot shower followed immediately by mobility exercises.\n` +
                    `• **Avoid:** Contact sports and high-impact spine jarring activities.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Chest Expansion Breathing:* Deep diaphragmatic inhalation with arm abduction (10 reps, 3x daily).\n` +
                    `2. *Thoracic Spine Extensions:* Foam roller / chair back extension to prevent kyphotic stoop (10 reps).\n` +
                    `3. *Prone Cobra Extension:* Lie on stomach, lift upper chest off bed, hold 5s (10 reps).\n\n` +
                    `**Doctor Advice:** Supervised spinal mobility protocol under **Dr. Ravi Kumar, PT (MPT Neuro)**.`,
                hi: `**चिकित्सकीय सारांश:** एंकाइलोजिंग स्पॉन्डिलाइटिस (AS) रीढ़ और कूल्हों के जोड़ों में सूजन व जकड़न पैदा करता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **सोने की मुद्रा:** सख्त गद्दे पर सोएं, बहुत मोटा तकिया न लें। दिन में 20 मिनट पेट के बल (Prone) जरूर लेटें।\n` +
                    `• **सवेरे की दिनचर्या:** सुबह उठकर गर्म पानी से स्नान करें और तुरंत रीढ़ का व्यायाम करें।\n` +
                    `• **बचाव:** भारी वजन उठाने और रीढ़ को आगे झुकाने वाले काम न करें।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *सीने का विस्तार (Deep Breathing):* हाथ फैलाकर गहरी सांस लें ताकि फेफड़ों की क्षमता बनी रहे (10 बार)।\n` +
                    `2. *भुजंगासन (Cobra Stretch):* पेट के बल लेटकर सीना ऊपर उठाएं, 5 सेकंड रोकें (10 बार)।\n` +
                    `3. *रीढ़ का खिंचाव:* दीवार से सटकर खड़े होकर सिर, कंधे व एड़ी दीवार पर सटाने का अभ्यास करें।\n\n` +
                    `**डॉक्टर सलाह:** रीढ़ को मुड़ने से बचाने के लिए **डॉ. रवि कुमार** से नियमित मोबिलाइजेशन थेरेपी लें।`
            },

            // 12. Carpal Tunnel Syndrome & Wrist RSI (De Quervain's Tenosynovitis)
            {
                match: /(carpal tunnel|cts|wrist pain|median nerve|de quervain|tenosynovitis|radial styloid|kalaai|finger numbness|haath me jhanjhanahat)/i,
                title: "Carpal Tunnel Syndrome, De Quervain's & Wrist Tendonitis",
                titleHi: "कार्पल टनल, डी-क्वेरवेन (De Quervain) एवं कलाई का दर्द",
                en: `**Clinical Summary:** Median nerve compression (Carpal Tunnel) or abductor/extensor tendon sheath inflammation (De Quervain's tenosynovitis) causing wrist, thumb, and finger pain.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Splinting:** Wear a neutral wrist cock-up or thumb spica splint, particularly during nighttime sleep.\n` +
                    `• **Ergonomics:** Keep wrists straight while typing; avoid resting wrists against sharp desk edges or forceful pinching.\n` +
                    `• **Thermal:** Apply cold pack for 10-12 mins if swollen after work.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Median Nerve Glides:* Sequence of finger extension, wrist extension, thumb stretch (5 reps, gently).\n` +
                    `2. *Tendon Gliding Drills:* Straight hand -> hook fist -> full fist -> tabletop fist (10 reps).\n` +
                    `3. *Gentle Wrist Flexor Stretch:* Extend elbow, pull fingers backward with other hand for 15s (5 reps).\n\n` +
                    `**Doctor Advice:** If experiencing thumb muscle weakness or dropping objects, consult **Dr. Ravi Kumar, PT**.`,
                hi: `**चिकित्सकीय सारांश:** कलाई में नस (Median Nerve) दबने या अंगूठे की नसों में सूजन (De Quervain's Tenosynovitis) से कलाई और उंगलियों में झनझनाहट व दर्द होता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **कलाई का स्प्लिंट:** रात को सोते समय कलाई सीधा रखने वाला रिस्ट/थंब ब्रेस (Splint) पहनें।\n` +
                    `• **कीबोर्ड पर काम:** टाइपिंग करते समय कलाई को ज्यादा न मोड़ें; अंगूठे से ज्यादा जोर न लगाएं।\n` +
                    `• **सिकाई:** काम के बाद सूजन होने पर 10-12 मिनट बर्फ लगाएं।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *नर्व ग्लाइडिंग (Nerve Glides):* उंगलियों और कलाई को धीरे-धीरे पीछे खींचने का नर्व स्ट्रेच (5 बार)।\n` +
                    `2. *उंगलियों की कसरत:* हाथ सीधा रखकर उंगलियों को मुट्ठी बांधने और खोलने का अभ्यास (10 बार)।\n` +
                    `3. *कलाई का खिंचाव:* हाथ सामने सीधा कर दूसरे हाथ से उंगलियों को धीरे-धीरे पीछे की ओर मोड़ें।\n\n` +
                    `**डॉक्टर सलाह:** हाथ से चीजें छूटने या कमजोरी आने पर तुरंत **डॉ. रवि कुमार** से क्लिनिकल जांच कराएं।`
            },

            // 13. Tennis Elbow & Golfer's Elbow
            {
                match: /(tennis elbow|golfer.*elbow|golfers elbow|medial epicondylitis|epicondylitis|elbow pain|kohni dard|kohni me dard)/i,
                title: "Tennis Elbow (Lateral Epicondylitis) & Golfer's Elbow",
                titleHi: "टेनिस एल्बो एवं कोहनी का खिंचाव",
                en: `**Clinical Summary:** Overuse tendinopathy of the forearm muscles at the elbow origin, aggravated by gripping, lifting, or typing.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Bracing:** Wear an epicondylitis counterforce strap 2 inches below the elbow crease during tasks.\n` +
                    `• **Lifting Technique:** Lift objects with palms facing up (supinated) rather than palms down.\n` +
                    `• **Rest & Ice:** Ice for 12 minutes after heavy gripping.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Wrist Extensor Stretch:* Elbow straight, gently flex wrist downwards with opposite hand, hold 20s (4 reps).\n` +
                    `2. *Eccentric Wrist Extension:* Support forearm, lift small weight up with both hands, lower down slowly with affected wrist only (3 sets of 10).\n` +
                    `3. *Soft Ball Squeezes:* Squeeze sponge ball gently (10 reps).\n\n` +
                    `**Doctor Advice:** Book Dry Needling & Manual Release with **Dr. Ravi Kumar, PT** or **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** कोहनी के बाहरी हिस्से की नसों में खिंचाव या सूजन आने से सामान उठाने या मुट्ठी बांधने में तेज दर्द होता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **एल्बो ब्रेस (Strap):** काम करते समय कोहनी से 2 इंच नीचे टेनिस एल्बो बेल्ट पहनें।\n` +
                    `• **सामान उठाने का तरीका:** सामान उठाते समय हथेली ऊपर की ओर रखें, हथेली नीचे रखकर न उठाएं।\n` +
                    `• **बर्फ की सिकाई:** भारी काम के बाद कोहनी के बाहरी हिस्से पर 12 मिनट बर्फ लगाएं।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *कलाई का नीचे की ओर खिंचाव:* कोहनी सीधी कर दूसरे हाथ से पंजे को नीचे की ओर दबाएं (20 सेकंड रोकें)।\n` +
                    `2. *धीरे-धीरे वजन छोड़ना (Eccentric):* आधा किलो की बोतल हाथ में लेकर ऊपर उठाएं और धीरे-धीरे नीचे लाएं (10 बार)।\n` +
                    `3. *स्पंज बॉल दबाना:* नर्म रबर की गेंद को हल्के से दबाने का अभ्यास।\n\n` +
                    `**डॉक्टर सलाह:** पुराने दर्द में ड्राई नीडलिंग (CDNT) तकनीक द्वारा त्वरित लाभ हेतु **डॉ. रवि कुमार** से मिलें।`
            },

            // 14. Vertigo, BPPV & Vestibular Balance
            {
                match: /(vertigo|bppv|dizziness|chakkar|spinning head|vestibular|epley)/i,
                title: "Vertigo, BPPV & Vestibular Balance Rehabilitation",
                titleHi: "वर्टिगो, चक्कर आना एवं संतुलन पुनर्वास",
                en: `**Clinical Summary:** BPPV occurs when calcium carbonate otoconia crystals dislodge into semicircular canals, triggering room-spinning vertigo upon head movement.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Safety:** Do NOT drive or climb stairs during active dizzy episodes. Sit immediately if head spins.\n` +
                    `• **Bed Positioning:** Sleep elevated on two pillows; avoid rapid head turning or looking straight up to ceilings.\n` +
                    `• **Hydration:** Drink adequate fluids.\n\n` +
                    `**Clinical Maneuvers & Exercises:**\n` +
                    `1. *Canalith Repositioning (Epley Maneuver):* Performed in-clinic by our vestibular specialist to clear crystals.\n` +
                    `2. *Brandt-Daroff Exercises:* Sit upright -> drop rapidly to side -> hold 30s -> sit up -> drop to other side (5 reps, 2x daily).\n` +
                    `3. *Gaze Stabilization (VOR):* Focus on a thumb letter while rotating head slowly left and right (1 min).\n\n` +
                    `**Doctor Advice:** Book diagnostic vestibular assessment with Director **Dr. Ravi Kumar, PT (MPT Neuro)**.`,
                hi: `**चिकित्सकीय सारांश:** सिर घुमाने, करवट लेने या बिस्तर से उठने पर कमरा गोल घूमता हुआ महसूस होना वर्टिगो (BPPV) का संकेत है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **सुरक्षा:** चक्कर आने पर तुरंत बैठ जाएं, वाहन न चलाएं और सीढ़ियां अकेले न चढ़ें।\n` +
                    `• **सोने की स्थिति:** थोड़ा ऊंचा तकिया लगाकर सोएं और झटके से सिर ऊपर या अगल-बगल न घुमाएं।\n` +
                    `• **पर्याप्त पानी:** दिनभर में पर्याप्त पानी और तरल पदार्थ लें।\n\n` +
                    `**पुनर्वास तकनीक एवं कसरत:**\n` +
                    `1. *एपले प्रक्रिया (Epley Maneuver):* क्लिनिक में डॉक्टर द्वारा सिर को विशेष कोणों में घुमाकर कान के क्रिस्टल सही किए जाते हैं।\n` +
                    `2. *ब्रांट-डारॉफ व्यायाम:* बिस्तर पर बैठकर एक तरफ करवट लेटें (30 सेकंड रुकें), फिर उठकर दूसरी तरफ लेटें (5 बार)।\n` +
                    `3. *आंखों की स्थिरता अभ्यास:* अंगूठे को देखते हुए सिर को धीरे-धीरे बाएं-दाएं हिलाएं।\n\n` +
                    `**डॉक्टर सलाह:** सही डायग्नोसिस और एपले मैनूवर के लिए हमारे न्यूरो विशेषज्ञ **डॉ. रवि कुमार** से परामर्श लें।`
            },

            // 15. Spinal Canal Stenosis & Neurogenic Claudication
            {
                match: /(spinal stenosis|canal stenosis|canal narrow|claudication|shopping cart|chalne par pair me dard)/i,
                title: "Lumbar Spinal Stenosis & Neurogenic Claudication",
                titleHi: "स्पाइनल स्टेनोसिस एवं चलने पर पैरों में भारीपन",
                en: `**Clinical Summary:** Narrowing of the spinal canal compresses cauda equina nerves, causing bilateral leg heaviness/cramping relieved only by bending forward (Shopping Cart Sign).\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Flexion Bias:** Bending slightly forward opens spinal canals and relieves leg pain. Use a walker or shopping cart.\n` +
                    `• **Avoid:** Prolonged backward spine bending (extensions) which narrows the canal further.\n` +
                    `• **Aerobics:** Stationary cycling is much better tolerated than treadmill walking.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Double Knee to Chest:* Lie supine, hug both knees into chest for 20s (6 reps) to open lumbar foramen.\n` +
                    `2. *Seated Forward Flexion:* Sit on chair, gently slump forward bringing hands towards feet, hold 15s (8 reps).\n` +
                    `3. *Stationary Recumbent Bike:* 10-15 minutes at low resistance in forward-leaning posture.\n\n` +
                    `**Doctor Advice:** Evaluated by spine neuro-rehab specialist **Dr. Ravi Kumar, PT**.`,
                hi: `**चिकित्सकीय सारांश:** रीढ़ की नली (Canal) संकरी होने से थोड़ी दूर चलने पर दोनों पैरों में भारीपन, दर्द और जकड़न होती है जो आगे झुककर बैठने पर ठीक होती है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **आगे झुकने से राहत:** आगे झुकने पर नस की नली खुलती है। चलते समय ट्रॉली या वॉकर का सहारा लेना आरामदायक रहता है।\n` +
                    `• **पीछे झुकने से बचें:** कमर को पीछे की ओर मोड़ने से नस पर दबाव बढ़ता है, इससे बचें।\n` +
                    `• **साइकिल चलाना:** जमीन पर चलने की तुलना में स्टेशनरी साइकिल चलाना अधिक सुरक्षित और दर्दमुक्त रहता है।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *दोनों घुटने छाती से लगाना:* पीठ के बल लेटकर दोनों घुटने छाती की ओर मोड़ें, 20 सेकंड रोकें (6 बार)।\n` +
                    `2. *कुर्सी पर झुकना:* कुर्सी पर बैठकर कमर को ढीला छोड़ते हुए आगे पैरों की ओर झुकें (15 सेकंड रोकें)।\n` +
                    `3. *पेल्विक टिल्ट:* कमर की मांसपेशियों को मजबूत करने के लिए पीठ जमीन पर दबाएं।\n\n` +
                    `**डॉक्टर सलाह:** बिना ऑपरेशन के राहत पाने हेतु **डॉ. रवि कुमार** के विशेष स्टेनोसिस प्रोटोकॉल से जुड़ें।`
            },

            // 16. ACL / Knee Ligament Rehab & Sports Return
            {
                match: /(acl|mcl|pcl|ligament tear|meniscus tear|sports injury|knee twist|running pain)/i,
                title: "ACL, Meniscus & Knee Ligament Rehabilitation",
                titleHi: "एसीएल (ACL) एवं लिगामेंट इंजरी केयर",
                en: `**Clinical Summary:** Knee ligament and meniscus injuries require phased neuromuscular stability, progressive quadriceps/hamstring loading, and proprioceptive control.\n\n` +
                    `**Essential Phase Guidelines:**\n` +
                    `• **Phase 1 (0–4 Wks):** Full knee extension (0°) is priority #1. Ice 15 mins every 3 hrs. Avoid open-chain resisted knee kicking.\n` +
                    `• **Phase 2 (4–12 Wks):** Closed kinetic chain strengthening (mini squats, leg press, bridges).\n` +
                    `• **Return to Sport:** Only after passing Single-Leg Hop Test and 90%+ quadriceps limb symmetry index (LSI).\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Prone Hangs / Towel Extensions:* Regain full straight extension.\n` +
                    `2. *Wall Sits & Mini Squats:* 30-45 degree knee bends holding 20s (5 reps).\n` +
                    `3. *Single-Leg Balance Drills:* Balance on affected leg with soft knee (30s hold, 5 reps).\n\n` +
                    `**Doctor Advice:** Monitored by sports therapists **Dr. Ravi Kumar, PT** and **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** घुटने का मुड़ना या लिगामेंट (ACL/Meniscus) का खिंचाव सही फिजियोथेरेपी से बिना सर्जरी या सर्जरी के बाद पूरी तरह ठीक होता है।\n\n` +
                    `**प्रमुख चरणबद्ध सावधानियां:**\n` +
                    `• **पहला चरण:** घुटने को पूरी तरह सीधा (0 डिग्री) रखना सबसे जरूरी है। सूजन पर नियमित बर्फ लगाएं।\n` +
                    `• **दूसरा चरण:** दीवार के सहारे हल्के उठक-बैठक (Mini Squats) और जांघ की मांसपेशियों को मजबूत करना।\n` +
                    `• **खेल में वापसी:** डॉक्टर द्वारा संतुलन और ताकत की जांच (Hop Test) पास करने के बाद ही दौड़ना शुरू करें।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *घुटना सीधा दबाना (Quad Sets):* घुटने के नीचे तौलिया रखकर 5 सेकंड दबाएं (20 बार)।\n` +
                    `2. *दीवार के सहारे आधा बैठना (Wall Sit):* पीठ दीवार पर टिकाकर घुटने हल्के मोड़ें, 20 सेकंड रुकें।\n` +
                    `3. *एक पैर पर संतुलन:* प्रभावित पैर पर 30 सेकंड खड़े रहने का अभ्यास करें।\n\n` +
                    `**डॉक्टर सलाह:** खेल चोटों की रिकवरी के लिए **डॉ. रवि कुमार** या **डॉ. सुप्रिया** से विशेष स्पोर्ट्स रिहैब लें।`
            },

            // 17. Geriatric Fall Prevention & Elderly Balance
            {
                match: /(elderly|geriatric|geriatrics|fall|balance problem|purane log|buzurg|ladkhadana|walker)/i,
                title: "Geriatric Balance, Mobility & Fall Prevention",
                titleHi: "बुजुर्गों के लिए संतुलन एवं गिरने से बचाव",
                en: `**Clinical Summary:** Age-related sarcopenia, sensory changes, and vestibular decline increase fall risks. Structured balance exercises cut fall rates by over 40%.\n\n` +
                    `**Essential Safety Precautions:**\n` +
                    `• **Home Safety:** Remove loose scatter rugs, install bathroom grab bars, and ensure bright night lighting.\n` +
                    `• **Footwear:** Firm, non-skid rubber soled shoes; never walk in slippery socks.\n` +
                    `• **Walking Aids:** Correctly sized walker/stick (handle level with wrist crease when standing).\n\n` +
                    `**Key Safe Balance Exercises:**\n` +
                    `1. *Sit-to-Stand Drill:* Stand up from a sturdy dining chair without using arm rests if safe (10 reps, 2 sets).\n` +
                    `2. *Tandem & Semi-Tandem Stance:* Stand with one foot directly in front of other holding kitchen counter (hold 20s).\n` +
                    `3. *Heel-to-Toe Steps:* Walk a straight line holding a hallway rail (10 steps).\n\n` +
                    `**Doctor Advice:** Schedule a comprehensive Geriatric Assessment with **Dr. Ravi Kumar, PT**.`,
                hi: `**चिकित्सकीय सारांश:** उम्र बढ़ने के साथ संतुलन कमजोर होना और लड़खड़ाना सामान्य है, लेकिन सही कसरत से गिरने (Falls) का खतरा 40% तक कम हो जाता है।\n\n` +
                    `**घर में सुरक्षा के उपाय:**\n` +
                    `• **फर्श से कालीन हटाएं:** मुड़े हुए पायदान हटाएं, बाथरूम में पकड़ने वाले हैंडल (Grab bars) लगवाएं और रात में जीरो वाट का बल्ब जलाकर रखें।\n` +
                    `• **जूते-चप्पल:** रबर ग्रिप वाली चप्पल पहनें, चिकने मोजे पहनकर संगमरमर के फर्श पर न चलें।\n` +
                    `• **लाठी/वॉकर की ऊंचाई:** छड़ी की ऊंचाई कलाई के स्तर तक होनी चाहिए।\n\n` +
                    `**संतुलन के सुरक्षित व्यायाम:**\n` +
                    `1. *कुर्सी से उठना-बैठना (Sit to Stand):* बिना हाथ का सहारा लिए मजबूत कुर्सी से 10 बार खड़े हों और बैठें।\n` +
                    `2. *एक सीध में खड़े होना:* एक पैर के आगे दूसरा पैर रखकर रेलिंग पकड़कर 20 सेकंड खड़े रहें।\n` +
                    `3. *पंजों और एड़ी पर उठना:* दीवार पकड़कर पंजों पर शरीर ऊपर उठाएं (15 बार)।\n\n` +
                    `**डॉक्टर सलाह:** बुजुर्गों के लिए क्लिनिक या होम विजिट थेरेपी हेतु **डॉ. रवि कुमार** से संपर्क करें।`
            },

            // 18. Post-Fracture Joint Stiffness (Radius / Humerus / Scaphoid / Patella / Pelvis / Elbow)
            {
                match: /(fracture|distal radius|radius fracture|colles|humerus|humrus|head of humerus|scaphoid|pelvis fracture|elbow fracture|r elbow|patella fracture|plaster ke baad|haddi tootne|post fracture|haddi jam)/i,
                title: "Post-Fracture Joint Stiffness & Bone Trauma Rehabilitation",
                titleHi: "प्लास्टर कटने के बाद जोड़ की जकड़न एवं फ्रैक्चर रिहैब",
                en: `**Clinical Summary:** Prolonged cast immobilization or post-fracture recovery (radius, humerus, scaphoid, elbow, patella) causes periarticular contracture, muscle atrophy, and joint hypomobility. Careful progressive mobilization is critical.\n\n` +
                    `**Essential Precautions:**\n` +
                    `• **No Forceful Manipulation:** NEVER allow forceful sudden cracking or violent twisting of post-fracture joints (risks refracture or myositis ossificans).\n` +
                    `• **Warm Contrast Bath:** Soak joint in warm water for 10-12 mins before starting active stretches to soften adhesions.\n` +
                    `• **Edema Control:** Elevate limb on a pillow above heart level if swelling persists at the end of the day.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Active-Assisted Range of Motion (AAROM):* Gently guide joint through its available pain-free range with opposite hand.\n` +
                    `2. *Sustained Low-Load End-Range Holds:* Reach end-range and hold gently for 20-30s without bouncing.\n` +
                    `3. *Isometric Muscle Sets:* Contract muscles around the fracture site without moving the joint (hold 5s, 10 reps).\n\n` +
                    `**Doctor Advice:** Book manual joint mobilization with **Dr. Ravi Kumar, PT** and **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** हड्डी जुड़ने के बाद प्लास्टर कटने पर (कलाई, कोहनी, हाथ, पैर या घुटना) जोड़ का जाम होना सामान्य है। इसे सही वैज्ञानिक तरीके से खोलना अनिवार्य है।\n\n` +
                    `**अति-महत्वपूर्ण सावधानियां:**\n` +
                    `• **झटके से न मरोड़ें:** किसी से भी जोड़ को झटके से न खिंचवाएं, इससे हड्डी में दोबारा चोट या मांसपेशी में पथरी (Myositis) बन सकती है।\n` +
                    `• **सिकाई:** कसरत से पहले 10-12 मिनट गुनगुने पानी में सेंक करें।\n` +
                    `• **सूजन:** शाम को सूजन आने पर हाथ या पैर को तकिए पर ऊंचा रखें।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *सहारे से जोड़ मोड़ना:* दूसरे स्वस्थ हाथ से सहारा देकर जोड़ को धीरे-धीरे मोड़ें और सीधा करें।\n` +
                    `2. *खिंचाव को रोकना (Sustained Stretch):* जहां तक जोड़ मुड़े, वहां 20-30 सेकंड धीरे से रोककर रखें (झटका न दें)।\n` +
                    `3. *हल्की मालिश व पंजे चलाना:* रक्त संचार बढ़ाने के लिए उंगलियां और पंजे लगातार चलाते रहें।\n\n` +
                    `**डॉक्टर सलाह:** सुरक्षित जोड़ मोबिलाइजेशन के लिए क्लिनिक में **डॉ. रवि कुमार** या **डॉ. सुप्रिया** से उपचार कराएं।`
            },

            // 19. Ergonomic Posture, Upper Crossed Syndrome & WFH Spine
            {
                match: /(posture|upper crossed|slouching|hunchback|desk work|work from home|ergonomics|jhuk kar baithna)/i,
                title: "Ergonomic Posture & Upper Crossed Syndrome",
                titleHi: "पोस्चर सुधार एवं डेस्क वर्क एर्गोनॉमिक्स",
                en: `**Clinical Summary:** Forward head posture, rounded shoulders, and anterior pelvic tilt develop from hours of hunching over desks and phones.\n\n` +
                    `**Essential Ergonomic Checklist:**\n` +
                    `• **20-20-20 Rule:** Every 20 minutes, stand up or look 20 feet away for 20 seconds.\n` +
                    `• **Monitor Height:** Eye level must hit top third of monitor; elbows at 90 degrees supported by armrests.\n` +
                    `• **Lumbar Support:** Place a lumbar roll in the small of your lower back.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Doorway Pectoral Stretch:* Place arms on door frame, step forward gently to stretch chest (hold 20s, 4 reps).\n` +
                    `2. *Scapular Retraction & Depress:* Pull shoulder blades back and down as if putting them in back pockets (15 reps).\n` +
                    `3. *Prone Y-T-W Drills:* Lie on stomach, lift arms into Y, T, and W shapes engaging mid-back (10 reps each).\n\n` +
                    `**Doctor Advice:** Book an Ergonomic Postural Assessment with **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** घंटों कंप्यूटर या मोबाइल पर झुककर काम करने से गर्दन आगे निकल जाती है, कंधे झुक जाते हैं और पीठ में जकड़न होती है।\n\n` +
                    `**एर्गोनॉमिक्स के नियम:**\n` +
                    `• **20-20-20 का नियम:** हर 20 मिनट में 20 सेकंड के लिए खड़े हों या दूर देखें।\n` +
                    `• **स्क्रीन की सही ऊंचाई:** कंप्यूटर स्क्रीन बिल्कुल आंखों के सामने हो, कोहनी 90 डिग्री पर कुर्सी के हत्थे पर टिकी हो।\n` +
                    `• **कमर के पीछे तकिया:** कुर्सी पर पीठ के निचले हिस्से में छोटा तकिया (Lumbar Roll) लगाएं।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *दरवाजे में सीने का खिंचाव:* दरवाजे के दोनों किनारों पर हाथ रखकर सीना आगे की ओर निकालें (20 सेकंड रोकें)।\n` +
                    `2. *कंधों को पीछे खींचना:* कंधों के दोनों ब्लेड्स को पीछे की ओर सिकोड़ें और 5 सेकंड रोकें (15 बार)।\n` +
                    `3. *चिन टक्स:* ठुड्डी को सीधे पीछे ले जाकर गर्दन की गहरी मांसपेशियों को मजबूत करें।\n\n` +
                    `**डॉक्टर सलाह:** व्यक्तिगत पोस्चरल जांच के लिए हमारी विशेषज्ञ **डॉ. सुप्रिया** से परामर्श लें।`
            },

            // 20. Fibromyalgia, Myofascial Pain & Periscapular Pain
            {
                match: /(fibromyalgia|myofascial|periscapular|scapular pain|rhomboid|trigger point|pure sharir me dard|body ache|chronic fatigue)/i,
                title: "Fibromyalgia, Myofascial Pain & Periscapular Spasm",
                titleHi: "मांसपेशियों का दर्द (Periscapular / Myofascial Pain)",
                en: `**Clinical Summary:** Characterized by musculoskeletal trigger points, rhomboid spasms, periscapular tension, and altered pain processing.\n\n` +
                    `**Essential Guidelines:**\n` +
                    `• **Pacing:** Avoid boom-and-bust cycles. Divide daily physical chores into manageable, paced intervals.\n` +
                    `• **Thermal:** Soothing warm moist heat packs for 15 minutes over aching periscapular, neck, and back muscles.\n` +
                    `• **Sleep Hygiene:** Maintain consistent sleep hours in a dark, quiet room.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Scapular Retraction & Squeezes:* Squeeze shoulder blades together, hold 5s (12 reps).\n` +
                    `2. *Doorway Pectoral Stretch:* Open tight anterior chest muscles (hold 20s, 3 reps).\n` +
                    `3. *Gentle Cat-Camel Spinal Stretches:* On hands and knees, slowly arch and round spine (10 reps).\n` +
                    `4. *Diaphragmatic Box Breathing:* 4s inhale, 4s hold, 4s exhale, 4s hold (5 mins to calm sympathetic nervous system).\n\n` +
                    `**Doctor Advice:** Clinical Dry Needling (CDNT) & myofascial trigger point release under **Dr. Ravi Kumar, PT**.`,
                hi: `**चिकित्सकीय सारांश:** पीठ के ऊपरी हिस्से (Periscapular) और कंधों के बीच मांसपेशियों में गांठें (Trigger Points) और पुराना खिंचाव मायोफेशियल पेन कहलाता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **पेसिंग (Pacing):** लगातार झुककर काम न करें; बीच-बीच में आराम लेकर रीढ़ सीधी करें।\n` +
                    `• **गर्म पानी से सिकाई:** पीठ और कंधों पर 15 मिनट गर्म पानी की सिकाई करें।\n` +
                    `• **नींद का नियम:** समय पर सोएं और मोबाइल को बिस्तर से दूर रखें।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *कंधे के ब्लेड्स सिकोड़ना:* दोनों ब्लेड्स को पीछे सिकोड़कर 5 सेकंड रोकें (12 बार)।\n` +
                    `2. *सीने का खिंचाव:* दरवाजे पर हाथ रखकर सीना आगे की ओर फैलाएं (20 सेकंड रोकें)।\n` +
                    `3. *कैट-कैमल स्ट्रेच:* घुटनों और हाथों के बल आकर पीठ को धीरे-धीरे ऊपर और नीचे करें (10 बार)।\n` +
                    `4. *गहरी सांस लेने का अभ्यास:* पेट से गहरी सांस लें और धीरे-धीरे छोड़ें।\n\n` +
                    `**डॉक्टर सलाह:** मांसपेशियों की गहरी गांठों को खोलने हेतु **डॉ. रवि कुमार** से ड्राई नीडलिंग (CDNT) व मैनुअल थेरेपी लें।`
            },

            // 21. Trigger Finger (Stenosing Tenosynovitis)
            {
                match: /(trigger finger|anguli atakna|finger lock|pulley entrapment)/i,
                title: "Trigger Finger (Stenosing Tenosynovitis)",
                titleHi: "ट्रिगर फिंगर (उंगली अटकना / Tenosynovitis)",
                en: `**Clinical Summary:** Thickening of the A1 flexor pulley causes painful locking, catching, or snapping when bending and straightening the finger.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Avoid Sustained Forceful Gripping:** Do not tightly clench tools, bags, or steering wheels.\n` +
                    `• **Warm Soak:** Soak hand in warm water with gentle finger extension for 10 minutes every morning.\n` +
                    `• **Night Splint:** Wear a resting finger extension splint at night to keep the tendon from bunching.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Tendon Gliding Exercises:* Hook fist -> Straight fist -> Full fist (10 reps, 3x daily).\n` +
                    `2. *Finger Extension Resistance:* Place a rubber band around outside of fingers and open hand outward against resistance (10 reps).\n` +
                    `3. *Palmar Massage:* Gently massage the base of the affected finger with thumb to soften the nodule.\n\n` +
                    `**Doctor Advice:** Book clinical ultrasound and manual release with **Dr. Ravi Kumar, PT**.`,
                hi: `**चिकित्सकीय सारांश:** उंगली मोड़ने और सीधा करने में कड़ापन होना या उंगली का झटके से अटकना (Trigger Finger) फ्लेक्सर टेंडन में सूजन के कारण होता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **सख्त पकड़ से बचें:** किसी भी चीज को बहुत कसकर न पकड़ें और भारी वजन उंगलियों पर न लटकाएं।\n` +
                    `• **सुबह गर्म पानी की सिकाई:** सुबह उठकर 10 मिनट गुनगुने पानी में हाथ डालकर उंगलियां धीरे-धीरे सीधी करें।\n` +
                    `• **रात में स्प्लिंट:** रात को उंगली सीधी रखने वाली पत्ती (Splint) बांधकर सोएं।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *टेंडन ग्लाइडिंग:* उंगलियों को धीरे-धीरे मोड़ें और पूरी तरह सीधा फैलाएं (10 बार)।\n` +
                    `2. *रबर बैंड से कसरत:* उंगलियों के चारों ओर रबर बैंड लगाकर बाहर की ओर फैलाने का अभ्यास (10 बार)।\n` +
                    `3. *हथेली की हल्की मालिश:* प्रभावित उंगली की जड़ में अंगूठे से गोल-गोल हल्की मालिश करें।\n\n` +
                    `**डॉक्टर सलाह:** बिना सर्जरी राहत पाने के लिए क्लिनिक में **डॉ. रवि कुमार** से फिजियोथेरेपी परामर्श लें।`
            },

            // 22. Quadriceps Strain & Thigh Muscle Pull
            {
                match: /(quadriceps strain|quad strain|muscle strain|muscle pull|thigh pain|jangh me dard)/i,
                title: "Quadriceps Strain & Muscle Pull Rehabilitation",
                titleHi: "क्वाड्रिसेप्स स्ट्रेन एवं जांघ की मांसपेशियों का खिंचाव",
                en: `**Clinical Summary:** Muscle fiber micro-tearing in the anterior thigh caused by sudden acceleration, kicking, or deceleration.\n\n` +
                    `**Essential Do's & Don'ts:**\n` +
                    `• **Acute Care (First 48-72h):** Strict PRICE protocol (Protection, Rest, Ice pack 15 mins every 3 hrs, Compression wrap, Elevation). Avoid heat on fresh tear.\n` +
                    `• **Avoid:** Sudden sprinting, heavy squats, or aggressive stretching during acute healing.\n\n` +
                    `**Key Safe Exercises:**\n` +
                    `1. *Isometric Quad Sets:* Gently tighten front thigh muscle without moving knee, hold 5s (15 reps).\n` +
                    `2. *Supine Heel Slides:* Slowly slide heel along bed bending knee gently up to pain tolerance (10 reps).\n` +
                    `3. *Prone Knee Bends:* Lie on stomach, bend knee slowly toward glutes (10 reps).\n\n` +
                    `**Doctor Advice:** Monitored sports recovery under **Dr. Ravi Kumar, PT** and **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** जांघ की अगली मांसपेशी (Quadriceps) में अचानक खिंचाव या रेशे फटने से चलने और पैर मोड़ने में तेज दर्द होता है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **शुरुआती 48 घंटे:** दर्द वाले हिस्से पर हर 3 घंटे में 15 मिनट **बर्फ** लगाएं और क्रेप बैंडेज बांधें। गर्म सिकाई न करें।\n` +
                    `• **बचाव:** दौड़ने, कूदने या भारी वजन उठाने से बचें।\n\n` +
                    `**सुरक्षित व्यायाम:**\n` +
                    `1. *आइसोमेट्रिक कसरत:* पैर सीधा रखकर जांघ की मांसपेशी 5 सेकंड सिकोड़ें और ढीला छोड़ें (15 बार)।\n` +
                    `2. *एड़ी सरकाना (Heel Slides):* बिस्तर पर लेटकर एड़ी को धीरे-धीरे अपनी ओर खींचें (10 बार)।\n` +
                    `3. *हल्का खिंचाव:* पेट के बल लेटकर घुटने को धीरे-धीरे मोड़ें।\n\n` +
                    `**डॉक्टर सलाह:** खेल चोटों की सुरक्षित रिकवरी के लिए **डॉ. रवि कुमार** या **डॉ. सुप्रिया** से संपर्क करें।`
            },

            // 23. Spinal Cord Injury (SCI) & Neurogenic Rehabilitation
            {
                match: /(\bsci\b|spinal cord injury|paraplegia|tetraplegia|quadriplegia)/i,
                title: "Spinal Cord Injury (SCI) & Neuro-Rehabilitation",
                titleHi: "स्पाइनल कॉर्ड इंजरी (SCI) एवं न्यूरो पुनर्वास",
                en: `**Clinical Summary:** Comprehensive multidisciplinary rehabilitation to optimize neural plasticity, prevent joint contractures, promote functional transfers, and manage spasticity.\n\n` +
                    `**Critical Safety Protocols:**\n` +
                    `• **Pressure Relief:** Perform weight shifts or repositioning every 15–20 minutes while seated to prevent pressure ulcers (bedsores).\n` +
                    `• **Autonomic Dysreflexia Awareness:** For injuries at or above T6, sudden headache, sweating, or hypertension warrants immediate upright sitting and checking bladder/bowel lines.\n` +
                    `• **Skin Inspection:** Perform daily head-to-toe skin checks over all bony prominences.\n\n` +
                    `**Core Therapeutic Focus:**\n` +
                    `1. *Passive & Active-Assisted Joint ROM:* Daily full-range motion for hips, knees, ankles, and upper extremities to eliminate contractures.\n` +
                    `2. *Trunk Balance & Core Stabilization:* Seated balance exercises with mirror visual feedback.\n` +
                    `3. *Transfer Training & Adaptive Mobility:* Independent bed-to-wheelchair transfers, wheelchair propulsion, and tilt-table standing.\n\n` +
                    `**Lead Clinical Consultant:** Directed by **Dr. Ravi Kumar, PT (MPT Neurology)**.`,
                hi: `**चिकित्सकीय सारांश:** स्पाइनल कॉर्ड इंजरी (रीढ़ की मज्जा चोट) के बाद मरीज को आत्मनिर्भर बनाने और जोड़ों को जाम होने से बचाने के लिए सघन न्यूरो-थेरेपी आवश्यक है।\n\n` +
                    `**अति-महत्वपूर्ण सावधानियां:**\n` +
                    `• **बेडसोर (Bed Sore) से बचाव:** व्हीलचेयर या बिस्तर पर हर 15-20 मिनट में करवट बदलें या शरीर का दबाव हटाएं।\n` +
                    `• **त्वचा की दैनिक जांच:** कूल्हों, एड़ियों और रीढ़ की हड्डी की त्वचा पर लाली या छाले रोज देखें।\n` +
                    `• **रक्तचाप निगरानी:** अचानक सिरदर्द या पसीना आने पर मरीज को तुरंत सीधा बिठाएं।\n\n` +
                    `**पुनर्वास के मुख्य अंग:**\n` +
                    `1. *जोड़ों को लचीला रखना (Passive ROM):* सभी जोड़ों को दिन में 2 बार पूरा मोड़ें और सीधा करें ताकि वे जाम न हों।\n` +
                    `2. *धड़ का संतुलन (Trunk Balance):* शीशे के सामने बैठकर संतुलन बनाने का अभ्यास।\n` +
                    `3. *ट्रांसफर ट्रेनिंग:* बिस्तर से व्हीलचेयर पर आने-जाने का सुरक्षित प्रशिक्षण।\n\n` +
                    `**क्लिनिकल नेतृत्व:** हमारे न्यूरो विशेषज्ञ **डॉ. रवि कुमार (MPT Neurology)** द्वारा विशेष रिहैब।`
            },

            // 24. Septic Arthritis & Post-Infection Joint Recovery
            {
                match: /(septic arthritis|joint infection|post infection)/i,
                title: "Post-Infectious Joint & Septic Arthritis Rehabilitation",
                titleHi: "सेप्टिक आर्थराइटिस एवं इन्फेक्शन उपरांत जोड़ पुनर्वास",
                en: `**Clinical Summary:** After infection resolution and clearance by your orthopedic physician, progressive gentle rehabilitation is essential to restore joint cartilage gliding and prevent fibrous ankylosis.\n\n` +
                    `**Essential Guidelines:**\n` +
                    `• **Medical Clearance:** Active physical therapy begins only after systemic fever and infectious lab markers have fully normalized.\n` +
                    `• **Gentle Progression:** Never force or aggressively manipulate post-infectious joints; progress through gentle pain-free active-assisted movement.\n` +
                    `• **Thermal:** Lukewarm moist wraps before mobility; ice pack if reactionary joint heat develops.\n\n` +
                    `**Doctor Advice:** Closely monitored by **Dr. Ravi Kumar, PT** and **Dr. Supriya, PT**.`,
                hi: `**चिकित्सकीय सारांश:** जोड़ के इन्फेक्शन (सेप्टिक आर्थराइटिस) के ठीक होने के बाद जोड़ को जाम होने से बचाने और प्राकृतिक गति लौटाने हेतु सावधानीपूर्वक थेरेपी की जाती है।\n\n` +
                    `**प्रमुख सावधानियां:**\n` +
                    `• **डॉक्टर की अनुमति:** बुखार पूरी तरह उतरने और मुख्य चिकित्सक की अनुमति के बाद ही कसरत शुरू करें।\n` +
                    `• **झटके न दें:** जोड़ को कभी भी झटके से न मोड़ें; धीरे-धीरे और दर्द-रहित सीमा में ही गति दें।\n` +
                    `• **सिकाई:** कसरत से पहले हल्के गुनगुने पानी का सेंक करें।\n\n` +
                    `**डॉक्टर सलाह:** विशेष मार्गदर्शन के लिए **डॉ. रवि कुमार** या **डॉ. सुप्रिया** से क्लिनिकल जांच कराएं।`
            }
        ],

        // General Clinic FAQs
        faqs: [
            {
                match: /(login|log in|patient id|pid|password|unlock|forgot|portal kaise|id kahan|login nahi|access denied)/i,
                en: "**🔑 How to Log In & Find Your Patient ID:**\n• **Step 1:** In the first field, enter your registered 10-digit Mobile Number (or registered full name).\n• **Step 2:** In the second field, enter your 4-digit Patient ID (e.g. `1062` or full ID `PHC26/1062`).\n• **Where is your ID?** Your Patient ID is printed at the top of your physical prescription slip, on your billing receipts, or sent to your WhatsApp at registration.\n• **Need Help?** If you cannot find your ID, contact reception or Dr. Ravi directly via WhatsApp at **+91 97080 59081**.",
                hi: "**🔑 पोर्टल लॉगिन एवं पेशेंट आईडी (Patient ID) प्राप्त करने का तरीका:**\n• **पहला चरण:** पहले बॉक्स में अपना 10 अंकों का रजिस्टर्ड मोबाइल नंबर (या पूरा नाम) लिखें।\n• **दूसरा चरण:** दूसरे बॉक्स में अपनी 4 अंकों की पेशेंट आईडी (जैसे `1062` या `PHC26/1062`) दर्ज करें।\n• **आईडी कहाँ मिलेगी?** पेशेंट आईडी आपके पर्चे (Prescription) के ऊपर, रसीद पर या क्लिनिक से आए व्हाट्सएप मैसेज में लिखी होती है।\n• **सहायता:** यदि आईडी न मिले, तो **+91 97080 59081** पर व्हाट्सएप या कॉल करके तुरंत प्राप्त करें।"
            },
            {
                match: /(timing|hours|open|schedule|samay|kab khulta)/i,
                en: "**⏰ Clinic Working Hours:**\n• **Monday to Saturday:** 9:00 AM – 8:00 PM\n• **Sunday:** 10:00 AM – 2:00 PM\n• **Patna Units:** Gola Road & Kanti Factory Road\n• **Begusarai Unit:** Main Road, Begusarai HQ\n• **Helpline:** +91 97080 59081",
                hi: "**⏰ क्लिनिक का समय:**\n• **सोमवार से शनिवार:** सुबह 9:00 बजे से रात 8:00 बजे तक\n• **रविवार:** सुबह 10:00 बजे से दोपहर 2:00 बजे तक\n• **पटना:** गोला रोड एवं कांटी फैक्ट्री रोड\n• **बेगूसराय:** मेन रोड, बेगूसराय\n• **हेल्पलाइन:** +91 97080 59081"
            },
            {
                match: /(fee|cost|charge|price|kitna paisa|consultation fee|charges)/i,
                en: "**💳 Consultation & Treatment Charges:**\n• **Clinical Assessment:** ₹500 (Detailed physical evaluation)\n• **Therapy Sessions:** Customized based on modalities (Manual Therapy, Neuro Rehab, Dry Needling, Cupping)\n• **Packages:** 10 & 20 session discounted cards available with live digital passbook tracking\n• **Payment:** Cash, UPI, Cards",
                hi: "**💳 परामर्श एवं उपचार शुल्क:**\n• **क्लिनिकल जांच (Consultation):** ₹500\n• **सेशन थेरेपी:** बीमारी और थेरेपी के अनुसार निर्धारित\n• **रियायती पैकेज:** 10 एवं 20 सेशन के पैकेज उपलब्ध हैं जिसमें लाइव पासबुक मिलती है।\n• **भुगतान:** नकद, यूपीआई (GPay/PhonePe), कार्ड"
            },
            {
                match: /(home visit|ghar par|home therapy|home service)/i,
                en: "**🏠 Home Visit Physiotherapy:**\n• Dedicated home rehabilitation is provided for stroke, post-operative, geriatric, and bedridden patients across Patna and Begusarai.\n• **Bookings:** Call **+91 97080 59081** to schedule a therapist visit.",
                hi: "**🏠 घर पर फिजियोथेरेपी (Home Visit):**\n• जो मरीज क्लिनिक आने में असमर्थ हैं (स्ट्रोक, ऑपरेशन के बाद या बुजुर्ग), उनके लिए पटना और बेगूसराय में होम सर्विस उपलब्ध है।\n• **बुकिंग:** **+91 97080 59081** पर कॉल करें।"
            },
            {
                match: /(soreness|pain after exercise|exercise ke baad dard|dard badh gaya|normal hai kya)/i,
                en: "**🩺 Post-Therapy Soreness (DOMS):**\n• **Normal:** Mild muscle aching for 24–48 hours after starting new rehabilitation exercises is completely normal and indicates muscle adaptation.\n• **Action:** Apply warm compress for 15 minutes, do gentle stretching, and drink water.\n• **Abnormal:** Sharp, shooting, or swollen joint pain is not normal. Contact our clinic immediately.",
                hi: "**🩺 कसरत के बाद दर्द होना (DOMS):**\n• **सामान्य:** नई कसरत शुरू करने पर 24 से 48 घंटे तक हल्की मांसपेशियों में खिंचाव पूरी तरह सामान्य है।\n• **उपाय:** 15 मिनट गर्म सिकाई करें और पानी पिएं।\n• **असामान्य:** यदि तेज चुभन या सूजन हो तो कसरत बंद करके डॉक्टर को बताएं।"
            },
            {
                match: /(medicine|dawa|tablet|painkiller|goli|kaun si dawa)/i,
                en: "**💊 Medication Guidance & Advisory:**\n• Physiotherapists at Prism specialize in physical rehabilitation, exercise prescription, and biomechanical correction.\n• We do not alter or prescribe systemic oral pharmaceutical medications without your primary medical physician's consent.\n• Please continue prescribed pain or nerve medications as directed by your physician.",
                hi: "**💊 दवाओं के संबंध में सलाह:**\n• प्रिज्म फिजियोथेरेपी में हम शारीरिक कसरत और बायोमैकेनिकल उपचार द्वारा दर्द ठीक करते हैं।\n• हम बिना डॉक्टर की अनुमति के दवाओं में बदलाव नहीं करते। कृपया अपने मुख्य चिकित्सक द्वारा दी गई दवाएं समय पर लें।"
            },
            {
                match: /(what to wear|clothes|dress|kapde|pehankar|outfit)/i,
                en: "**👕 What to Wear for Your Therapy Session:**\n• Wear loose, comfortable athletic or stretchable clothing (track pants, t-shirt).\n• Ensure easy physical access to the affected joint (e.g. knee, shoulder, neck).\n• Avoid rigid jeans or tight belts during spinal assessment.",
                hi: "**👕 थेरेपी के लिए कपड़े (What to wear):**\n• ढीले, आरामदायक और लचीले कपड़े पहनें (जैसे लोअर/ट्रैक पैंट और टी-शर्ट)।\n• प्रभावित जोड़ (घुटना, कंधा, गर्दन) की आसानी से जांच हो सके ऐसे कपड़े उपयुक्त रहते हैं।\n• कमर या घुटने की जांच के समय टाइट जींस न पहनें।"
            },
            {
                match: /(how many sessions|kitne din|kitna session|recovery time|theek hone me kitna)/i,
                en: "**🗓️ Expected Sessions & Recovery Timeline:**\n• **Acute Strains/Sprains:** 5–8 focused sessions.\n• **Disc Bulges & Sciatica:** 10–15 sessions for spine stabilization and centralization.\n• **Stroke & Neurological Rehab:** 1–3 months of intensive neuro-rehabilitation.\n• **TKR/THR Joint Replacement:** 3–6 weeks for functional gait independence.",
                hi: "**🗓️ ठीक होने में कितना समय व कितने सेशन लगेंगे:**\n• **ताज़ी मोच या खिंचाव:** 5 से 8 सेशन।\n• **स्लिप डिस्क व सायटिका:** 10 से 15 सेशन (नस का दबाव हटाने व कमर मजबूत करने हेतु)।\n• **स्ट्रोक व लकवा:** 1 से 3 महीने का नियमित न्यूरो रिहैब।\n• **घुटना/कूल्हा ऑपरेशन (TKR/THR):** 3 से 6 सप्ताह में स्वतंत्र चलना।"
            }
        ]
    };

    /* ========================================================================
     * 3. PATIENT CONTEXT DETECTION & HELPERS
     * ======================================================================== */

    const toNum = (v) => {
        if (typeof v === 'number') return isNaN(v) ? 0 : v;
        const n = parseFloat(String(v || '').replace(/[^0-9.-]/g, ''));
        return isNaN(n) ? 0 : n;
    };

    const formatSheetDate = (dStr) => {
        if (!dStr) return '';
        try {
            const d = new Date(dStr);
            if (isNaN(d.getTime())) return String(dStr);
            return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
        } catch(e) {
            return String(dStr);
        }
    };

    function getActivePatientContext() {
        let p = null;
        let logs = [];
        let balance = null;
        let exercises = [];
        let instructions = [];
        let bills = [];
        let assessmentRows = [];
        let clinicalExtras = null;
        let doctor = "Dr. Ravi Kumar, PT";
        let doctorRegNo = "1045";
        let remainingSessions = null;
        let walletBalance = null;
        let outstandingDue = null;

        // 1. Try window global variables first (exposed by Patient Login.html)
        if (window.loggedInPatient && typeof window.loggedInPatient === 'object') {
            p = window.loggedInPatient;
        }
        if (Array.isArray(window.patientLogs) && window.patientLogs.length > 0) {
            logs = window.patientLogs;
        }
        if (window.patientBalance && typeof window.patientBalance === 'object') {
            balance = window.patientBalance;
        }
        if (Array.isArray(window.currentPatientExercises)) {
            exercises = window.currentPatientExercises;
        }
        if (Array.isArray(window.currentPatientInstructions)) {
            instructions = window.currentPatientInstructions;
        }
        if (Array.isArray(window.currentPatientBills)) {
            bills = window.currentPatientBills;
        }
        if (window.currentTreatingDoctor) {
            doctor = window.currentTreatingDoctor;
        }
        // UIFIX40: full assessment for AI summary (own rows filtered later)
        if (Array.isArray(window.assessmentDataRows)) assessmentRows = window.assessmentDataRows;
        if (window.clinicalExtrasData) clinicalExtras = window.clinicalExtrasData;

        // 2. Try localStorage cache fallback
        try {
            const cachedStr = localStorage.getItem('prism_patient_cache');
            if (cachedStr) {
                const cached = JSON.parse(cachedStr);
                if (!p && cached.patient) p = cached.patient;
                if ((!logs || logs.length === 0) && Array.isArray(cached.patientLogs)) logs = cached.patientLogs;
                if (!balance && cached.patientBalance) balance = cached.patientBalance;
                if ((!assessmentRows || !assessmentRows.length) && Array.isArray(cached.assessmentDataRows)) assessmentRows = cached.assessmentDataRows;
                if (!clinicalExtras && cached.clinicalExtrasData) clinicalExtras = cached.clinicalExtrasData;

                // Fallback exercise and instruction extraction if not already set
                if ((!exercises || exercises.length === 0) && Array.isArray(cached.exerciseData) && p) {
                    const pName = (p.name || '').trim().toLowerCase();
                    const pId = (p.id || '').trim().toLowerCase();
                    const pRecords = cached.exerciseData.filter(ex => {
                        const rowId = String(ex[0] || '').trim().toLowerCase();
                        const rowName = String(ex[1] || '').trim().toLowerCase();
                        return (pId && (rowId === pId || rowId.endsWith(pId.slice(-4)) || rowName === pId)) ||
                               (pName && (rowName === pName || rowId === pName));
                    });

                    const isInstructionRow = (ex) => {
                        const name = String(ex[2] || '').toLowerCase();
                        const cat = String(ex[3] || '').toLowerCase();
                        const instr = String(ex[4] || '').trim();
                        return name.includes('instruction') || name.includes('precaution') || cat.includes('directive') || cat.includes('instruction') || (!name && instr);
                    };

                    exercises = pRecords.filter(ex => !isInstructionRow(ex));
                    if (!instructions || instructions.length === 0) {
                        instructions = pRecords.filter(ex => isInstructionRow(ex) && String(ex[4] || '').trim().length > 0);
                    }
                }

                // Fallback bills extraction if not already set
                if ((!bills || bills.length === 0) && Array.isArray(cached.billsData) && p) {
                    const patIdLower = String(p.id || '').trim().toLowerCase();
                    const patNameLower = String(p.name || '').trim().toLowerCase();
                    const seenStmts = new Set();
                    cached.billsData.forEach(b => {
                        const stmt = String(b[1] || b.billNo || '').trim();
                        if (!stmt || stmt.toLowerCase() === 'bill no') return;
                        const bPid = String(b[2] || b.patientId || '').trim().toLowerCase();
                        const bName = String(b[3] || b.patientName || '').trim().toLowerCase();
                        if (((patIdLower && bPid === patIdLower) || (patNameLower && bName === patNameLower)) && !seenStmts.has(stmt)) {
                            seenStmts.add(stmt);
                            bills.push({
                                stmt: stmt,
                                date: b[0] || b.date,
                                fee: toNum(b[6] || b.fee),
                                paid: toNum(b[7] || b.amountPaid),
                                balance: toNum(b[8] || b.balance),
                                mode: b[9] || b.paymentMode || 'Cash',
                                token: String(b[11] || b.billToken || '').trim(),
                                billUrl: String(b[15] || b.billUrl || '').trim()
                            });
                        }
                    });
                }
            }
        } catch (e) {
            console.warn("PrismAI cache parse notice:", e);
        }

        // 3. Fallback to DOM elements if p is still missing or partially filled
        if (!p) {
            const domName = document.getElementById('p-name')?.innerText?.trim();
            const domId = document.getElementById('p-id-badge')?.innerText?.trim();
            const domDiag = document.getElementById('p-diag')?.innerText?.trim();
            if (domName && domName !== '—') {
                p = {
                    name: domName,
                    id: domId || 'Unknown ID',
                    diag: domDiag && domDiag !== '—' ? domDiag : 'Rehabilitation Protocol',
                    phone: document.getElementById('p-phone')?.innerText?.trim() || '',
                    age: document.getElementById('p-age-gender')?.innerText?.split('Y')[0]?.trim() || '',
                    gender: document.getElementById('p-age-gender')?.innerText?.split('/')[1]?.trim() || ''
                };
            }
        }

        // 4. Doctor detection & Registration number
        const domDoc = document.getElementById('p-doctor')?.innerText?.trim();
        if (domDoc && domDoc !== '—') doctor = domDoc;
        const domDocReg = document.getElementById('p-doctor-reg')?.innerText?.trim();
        if (domDocReg && domDocReg.includes(':')) {
            doctorRegNo = domDocReg.split(':')[1].trim();
        } else if (doctor.toLowerCase().includes('ravi')) {
            doctorRegNo = '1045';
        } else if (doctor.toLowerCase().includes('supriya')) {
            doctorRegNo = '3412';
        } else if (doctor.toLowerCase().includes('puja')) {
            doctorRegNo = '2890';
        }

        // 5. Compute attended session statistics from logs
        const attendedRows = (logs || []).filter(r => {
            const fee = toNum(r[9]);
            const type = String(r[7] || '').trim().toLowerCase();
            return fee > 0 && !['package added', 'bill issued', 'case closed', 'case restarted'].includes(type);
        });

        const sortedAttended = [...attendedRows].sort((a, b) => new Date(b[8] || b[0]) - new Date(a[8] || a[0]));
        const attendedCount = attendedRows.length;

        // Earliest and latest visit dates
        let firstVisitDate = '';
        let latestVisitDate = '';
        if (sortedAttended.length > 0) {
            latestVisitDate = formatSheetDate(sortedAttended[0][8] || sortedAttended[0][0]);
            firstVisitDate = formatSheetDate(sortedAttended[sortedAttended.length - 1][8] || sortedAttended[sortedAttended.length - 1][0]);
        } else {
            const enrollRow = (logs || []).find(r => String(r[7] || '').toLowerCase().includes('enroll'));
            if (enrollRow) {
                firstVisitDate = formatSheetDate(enrollRow[8] || enrollRow[0]);
                latestVisitDate = firstVisitDate;
            }
        }

        // Per-session fee rate
        let sessionRate = 300;
        if (sortedAttended.length > 0 && toNum(sortedAttended[0][9]) > 0) {
            sessionRate = toNum(sortedAttended[0][9]);
        } else {
            const anyFee = (logs || []).find(r => toNum(r[9]) > 0);
            if (anyFee) sessionRate = toNum(anyFee[9]);
        }

        // Case status
        let caseStatus = "Active Rehabilitation";
        const closedRow = (logs || []).find(r => String(r[7] || '').toLowerCase() === 'case closed');
        const restartRow = (logs || []).find(r => String(r[7] || '').toLowerCase() === 'case restarted');
        if (closedRow && (!restartRow || new Date(closedRow[8] || closedRow[0]) > new Date(restartRow[8] || restartRow[0]))) {
            caseStatus = "Case Closed";
        }

        // Balance & Sessions Remaining
        const remEl = document.getElementById('p-rem-sessions');
        if (remEl && remEl.innerText && remEl.innerText !== '—') {
            remainingSessions = remEl.innerText.trim();
        } else if (balance && typeof balance.sessionsRemaining === 'number') {
            remainingSessions = String(balance.sessionsRemaining);
        }

        const balEl = document.getElementById('p-advance');
        if (balEl && balEl.innerText && balEl.innerText !== '—') {
            walletBalance = balEl.innerText.trim();
        } else if (balance && typeof balance.walletBalance === 'number') {
            walletBalance = `₹${Math.round(balance.walletBalance).toLocaleString('en-IN')}`;
        }

        const dueEl = document.getElementById('p-due');
        if (dueEl && dueEl.innerText && dueEl.innerText !== '—') {
            outstandingDue = dueEl.innerText.trim();
        } else if (balance && typeof balance.outstandingDue === 'number') {
            outstandingDue = `₹${Math.round(balance.outstandingDue).toLocaleString('en-IN')}`;
        }

        // Payments & advances extraction from logs
        const paymentList = [];
        (logs || []).forEach(r => {
            const adv = toNum(r[11]);
            const amtPaid = toNum(r[15]);
            const type = String(r[7] || '').trim();
            const dateStr = formatSheetDate(r[8] || r[0]);
            const mode = r[13] || r[15] || 'Cash';
            if (adv > 0) {
                paymentList.push({
                    amount: adv,
                    date: dateStr,
                    type: type || 'Advance Deposit',
                    mode: mode
                });
            } else if (amtPaid > 0 && !type.toLowerCase().includes('rehab')) {
                paymentList.push({
                    amount: amtPaid,
                    date: dateStr,
                    type: type || 'Payment',
                    mode: mode
                });
            }
        });

        return {
            isLoggedIn: Boolean(p && p.name),
            patient: p,
            name: p ? p.name : null,
            id: p ? p.id : null,
            diagnosis: p ? (p.diag || "Rehabilitation Protocol") : null,
            age: p ? p.age : null,
            gender: p ? p.gender : null,
            phone: p ? p.phone : null,
            address: p ? p.address : null,
            doctor: doctor,
            doctorRegNo: doctorRegNo,
            exercises: exercises || [],
            instructions: instructions || [],
            bills: bills || [],
            rawLogs: logs || [],
            attendedRows: sortedAttended,
            attendedCount: attendedCount,
            firstVisitDate: firstVisitDate,
            latestVisitDate: latestVisitDate,
            caseStatus: caseStatus,
            balanceCaseStatus: balance ? String(balance.caseStatus || balance.status || '') : '',
            balanceClosed: balance ? balance.closed : undefined,
            sessionRate: sessionRate,
            remainingSessions: remainingSessions || "Regular",
            walletBalance: walletBalance || "₹0",
            outstandingDue: outstandingDue || "₹0",
            payments: paymentList,
            assessmentRows: assessmentRows || [],
            clinicalExtras: clinicalExtras || null
        };
    }

    /* ========================================================================
     * 4. NATURAL LANGUAGE PROCESSOR (WITH RESPONSE LENGTH & FORMAT LIMITS)
     * ======================================================================== */

    function isQueryInHindi(query) {
        if (!query) return false;
        const devanagariCount = (query.match(/[\u0900-\u097F]/g) || []).length;
        if (devanagariCount > 3) return true;

        const hinglishPattern = /\b(dard|kamar|gardan|ghutna|kandha|sikai|garam|thanda|barf|kaise|kya|batao|bataiye|kitna|bacha|hai|kare|karte|doctor|lakwa|chot|sujan|theek|thik|ilaaj|paani|kon|koun)\b/i;
        return hinglishPattern.test(query);
    }


    // UIFIX27: simple condition details for the patient's own diagnosis.
    // Knowledge only — UI and behaviour unchanged.
    const CLINIC_CONTACT = {
        phoneDisplay: "+91 97080 59081",
        call: "tel:+919708059081",
        whatsapp: "https://wa.me/919708059081",
        website: "https://prismhealthcare.in",
        review: "https://g.page/r/CbjaRxUysOqhEBM/review"
    };
    function contactActions(isHi) {
        return [
            { label: isHi ? "📞 क्लिनिक को कॉल करें" : "📞 Call Clinic", href: CLINIC_CONTACT.call },
            { label: isHi ? "💬 व्हाट्सएप करें" : "💬 WhatsApp Clinic", href: CLINIC_CONTACT.whatsapp }
        ];
    }

    /* UIFIX34: AI tells ONLY prescribed exercises. Condition info and
       precautions remain allowed; generic exercise lists are stripped. */
    /* UIFIX41: AI must NEVER tell exercises on its own — only prescribed.
       Robust section stripper + final output filter on every bot answer. */
    function prismStripExerciseSections(text) {
        const lines = String(text || '').split('\n');
        const out = [];
        let skipping = false;
        for (const line of lines) {
            const isHeading = /^\s*\*\*[^*]+\*\*\s*:?\s*$/.test(line) || /^\s*\*\*[^*]+:\*\*\s*$/.test(line);
            if (isHeading) {
                skipping = /(exercise|exercises|व्यायाम|कसरत)/i.test(line) && !/(precaution|सावधान|advice|सलाह|prescribed|निर्धारित)/i.test(line);
                if (skipping) continue;
            }
            if (skipping) continue;
            out.push(line);
        }
        return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    }
    function prismExtractPrecautionSections(text) {
        const clean = prismStripExerciseSections(text);
        const parts = clean.split(/(?=^\s*\*\*[^*]+\*\*)/m).filter(x => x.trim());
        const keep = parts.filter(part => {
            const head = (part.match(/^\s*\*\*([^*]+)\*\*/) || [])[1] || '';
            return /(do'?s|don'?ts|precaution|protection|critical|eye|thermal|सावधान|बचाव|सुरक्षा|सिकाई)/i.test(head);
        });
        return (keep.length ? keep.join('\n\n') : clean).replace(/\n{3,}/g, '\n\n').trim();
    }
    let _prismLibNamesCache = null;
    function prismLibraryExerciseNames() {
        if (_prismLibNamesCache) return _prismLibNamesCache;
        const names = [];
        try {
            const lib = (typeof EXERCISE_LIBRARY !== 'undefined') ? EXERCISE_LIBRARY
                : (typeof window !== 'undefined' ? window.EXERCISE_LIBRARY : null);
            if (lib) for (const cat of Object.values(lib)) for (const subs of Object.values(cat || {}))
                for (const e of (subs || [])) if (e && e.name) names.push(String(e.name));
        } catch (e) {}
        _prismLibNamesCache = names;
        return names;
    }
    const PRISM_EXERCISE_ALIASES = [
        /pendulum/i, /chin\s*tucks?/i, /heel\s*slides?/i, /wall\s*walk(ing)?/i,
        /glute\s*bridge|bridging/i, /pelvic\s*tilts?/i, /knee[-\s]to[-\s]chest/i,
        /straight\s*leg\s*raise/i, /quad\s*sets?/i, /ankle\s*pumps?/i, /cat[-\s]cow/i,
        /bird\s*dog/i, /clamshell/i, /finger\s*walks?/i, /wall\s*squats?/i,
        /scapular\s*(squeezes?|retraction|strengthening)/i, /calf\s*stretch/i,
        /hamstring\s*stretch/i, /wrist\s*stretch/i, /assisted\s*stretch/i,
        /mobility\s*exercise/i, /facial\s*exercises?/i, /breathing\s*exercises?/i,
        /balance\s*(training|exercises?)/i, /quadriceps\s*strengthening/i,
        /cuff\s*strengthening/i, /glute\s*strengthening/i, /calf\s*strengthening/i,
        /thoracic\s*mobility/i, /big\s*steps?\s*practice/i, /ice\s*bottle\s*roll/i,
        /towel\s*(\/\s*wand\s*)?stretch/i, /wand\s*stretch/i, /table\s*slides?/i,
        /codman/i, /nerve\s*glide/i, /isometric\s*(neck|shoulder|quads?|exercise|holds?)/i,
        /stretching\s*(daily|routine|exercises?)/i, /(daily|regular)\s*stretching/i,
        /पेंडुलम/, /चिन\s*टक/, /पिंडली\s*खिंचाव/, /कलाई\s*खिंचाव/,
        /सहारा\s*लेकर\s*खिंचाव/, /गति\s*व्यायाम/, /चेहरे\s*(के\s*)?व्यायाम/,
        /सांस\s*व्यायाम/, /संतुलन\s*(अभ्यास|व्यायाम)/, /बड़े\s*कदम\s*अभ्यास/,
        /मजबूती\s*(व्यायाम|करें)/, /जांघ\s*की\s*मजबूती/, /नितंब\s*मजबूती/,
        /पिंडली\s*मजबूती/, /कफ\s*मजबूती/, /पीठ\s*गति/
    ];
    function prismNormName(v) {
        return String(v || '').toLowerCase().replace(/[^a-z0-9\u0900-\u097F]+/g, ' ').replace(/\s+/g, ' ').trim();
    }
    function prismClauseHasNonPrescribedExercise(clause, prescribedNorm) {
        const cNorm = ' ' + prismNormName(clause) + ' ';
        for (const pn of prescribedNorm) if (pn && cNorm.includes(' ' + pn + ' ')) return false;
        for (const name of prismLibraryExerciseNames()) {
            const nn = prismNormName(name);
            if (nn.length < 5) continue;
            if (prescribedNorm.some(pn => pn === nn || pn.includes(nn) || nn.includes(pn))) continue;
            if (cNorm.includes(' ' + nn + ' ')) return true;
        }
        for (const rx of PRISM_EXERCISE_ALIASES) {
            if (!rx.test(clause)) continue;
            const core = prismNormName(clause.match(rx)[0]);
            if (prescribedNorm.some(pn => pn.includes(core) || core.includes(pn))) continue;
            return true;
        }
        return false;
    }
    function prismFilterAnswerText(text, ctx) {
        try {
            if (!text) return text;
            let out = prismStripExerciseSections(String(text));
            const prescribedNorm = prismPrescribedNames(ctx).map(prismNormName).filter(Boolean);
            const lines = out.split('\n').map(line => {
                if (!line.trim()) return line;
                // split into clauses so mixed precaution+exercise lines keep precautions
                if (/^\s*\d+[.)]\s/.test(line)) {
                    return prismClauseHasNonPrescribedExercise(line, prescribedNorm) ? '' : line;
                }
                const clauses = line.split(/(?<=[।.!?])\s+|;\s*|,\s+/);
                if (clauses.length <= 1) {
                    return prismClauseHasNonPrescribedExercise(line, prescribedNorm) ? '' : line;
                }
                const kept = clauses.filter(c => !prismClauseHasNonPrescribedExercise(c, prescribedNorm));
                if (kept.length === clauses.length) return line;
                if (!kept.length) return '';
                let joined = kept.join(', ').replace(/\s+([।.!?])/g, '$1').trim();
                if (/[।.!?]$/.test(line.trim()) && !/[।.!?]$/.test(joined)) joined += line.trim().slice(-1);
                return joined;
            }).filter(l => l.trim() !== '' || true);
            out = lines.join('\n')
                .replace(/^\s*[•\-]\s*$/gm, '')
                .replace(/\n{3,}/g, '\n\n').trim();
            return out;
        } catch (e) { return text; }
    }
    function prismPrescribedNames(ctx) {
        try { return smartExerciseRows(ctx).map(r => r.name).filter(Boolean); } catch (e) { return []; }
    }
    function prismNonPrescribedExerciseAsk(query, ctx) {
        // Detect (never explain) a named library exercise that is not prescribed.
        try {
            const lib = (typeof EXERCISE_LIBRARY !== 'undefined') ? EXERCISE_LIBRARY : null;
            if (!lib) return null;
            const words = String(query || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(w => w.length > 2);
            if (!words.length) return null;
            const prescribed = prismPrescribedNames(ctx).map(n => n.toLowerCase());
            let best = null, bestScore = 0;
            for (const cat of Object.values(lib)) for (const subs of Object.values(cat)) for (const e of subs) {
                const name = String(e.name || '');
                if (prescribed.some(pn => pn === name.toLowerCase())) continue;
                const nw = name.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(w => w.length > 2);
                let score = 0; nw.forEach(w => { if (words.includes(w)) score += 2; });
                if (score >= 4 && score > bestScore) { bestScore = score; best = name; }
            }
            return best;
        } catch (e) { return null; }
    }
    function prismPrescribedOnlyAnswer(query, ctx, isHi) {
        if (!ctx || !ctx.isLoggedIn) return null;
        if (prismIsRedFlagQuery(query)) return null;
        const q = String(query || '');
        const t = ' ' + q.toLowerCase() + ' ';
        const names = prismPrescribedNames(ctx);
        const L = (en, hi) => isHi ? hi : en;
        const listText = names.length
            ? L(`\n\n**Your prescribed exercises (${names.length}):**\n` + names.map((n, i) => `${i + 1}. ${n}`).join('\n'),
                `\n\n**आपके निर्धारित व्यायाम (${names.length}):**\n` + names.map((n, i) => `${i + 1}. ${n}`).join('\n'))
            : L('\n\n**No exercises are prescribed for you yet.** Please contact the clinic so your physiotherapist can prescribe your home exercise plan.',
                '\n\n**अभी आपके लिए कोई व्यायाम निर्धारित नहीं है।** कृपया क्लिनिक से संपर्क करें ताकि आपके फिजियोथेरेपिस्ट आपका घरेलू व्यायाम कार्यक्रम निर्धारित कर सकें।');
        const contact = L('\n\n**Clinic Contact:** +91 97080 59081 (call / WhatsApp).',
                          '\n\n**क्लिनिक संपर्क:** +91 97080 59081 (कॉल / व्हाट्सएप)।');
        const actions = [
            { label: L('🏋️ My Prescribed Exercises', '🏋️ मेरे निर्धारित व्यायाम'), onclick: "PrismAI.ask('Explain my prescribed exercises')" },
            { label: L('📞 Contact Clinic', '📞 क्लिनिक संपर्क'), href: 'tel:+919708059081' },
            { label: L('💬 WhatsApp Clinic', '💬 व्हाट्सएप क्लिनिक'), href: 'https://wa.me/919708059081' }
        ];
        const wantsNew = /(aur exercise|new exercise|nayi exercise|naya exercise|extra exercise|add.*exercise|exercise add|suggest.*exercise|exercise suggest|recommend.*exercise|exercise recommend|koi exercise batao|exercise batao|kaunsi exercise karu|konsi exercise karu|which exercise should i do|what exercise should i do|exercise for my|exercises for my|exercise for (knee|back|shoulder|neck|hip|ankle|elbow|wrist)|और व्यायाम|नया व्यायाम|व्यायाम बताओ|कौन सा व्यायाम करूँ|कौनसा व्यायाम)/i.test(q);
        if (wantsNew) {
            return { title: L('🏋️ Only Your Prescribed Exercises', '🏋️ केवल आपके निर्धारित व्यायाम'),
                text: L('I can only guide you on the exercises prescribed for you by your physiotherapist. Please do only your prescribed exercises, and ask the clinic before adding any new exercise — a wrong exercise can increase pain or delay recovery.',
                        'मैं केवल उन्हीं व्यायामों के बारे में मार्गदर्शन दे सकता हूँ जो आपके फिजियोथेरेपिस्ट ने आपके लिए निर्धारित किए हैं। कृपया केवल अपने निर्धारित व्यायाम करें, और कोई नया व्यायाम जोड़ने से पहले क्लिनिक से पूछें — गलत व्यायाम दर्द बढ़ा सकता है या रिकवरी धीमी कर सकता है।')
                    + listText + contact,
                actions };
        }
        const named = prismNonPrescribedExerciseAsk(q, ctx);
        const exerciseIntent = /(exercise|kaise|how|karu|kare|steps|video|batao|explain|व्यायाम|कैसे)/i.test(q) || q.trim().split(/\s+/).length <= 5;
        if (named && exerciseIntent) {
            return { title: L('🏋️ Not in Your Prescribed Plan', '🏋️ आपके निर्धारित कार्यक्रम में नहीं है'),
                text: L(`That exercise is not in your prescribed exercise plan, so please do not start it on your own. Do only your prescribed exercises. If you feel a new exercise should be added, please ask the clinic at your next session or on WhatsApp — your physiotherapist will decide after checking your progress.`,
                        `वह व्यायाम आपके निर्धारित व्यायाम कार्यक्रम में नहीं है, इसलिए कृपया इसे अपने आप शुरू न करें। केवल अपने निर्धारित व्यायाम करें। यदि आपको लगता है कि नया व्यायाम जुड़ना चाहिए, तो अगले सेशन में या व्हाट्सएप पर क्लिनिक से पूछें — आपकी प्रगति जांचकर आपके फिजियोथेरेपिस्ट निर्णय लेंगे।`)
                    + listText + contact,
                actions };
        }
        const asksList = /(my exercises|prescribed exercises|explain my.*exercise|meri exercise|mere exercise|mera exercise|exercise list|exercise batao|व्यायाम सूची|मेरे व्यायाम)/i.test(q);
        if (asksList && !names.length) {
            return { title: L('🏋️ No Exercises Prescribed Yet', '🏋️ अभी कोई व्यायाम निर्धारित नहीं है'),
                text: L('No home exercises are prescribed for you yet. Please contact the clinic so your physiotherapist can prescribe your exercise plan after checking you.',
                        'अभी आपके लिए कोई घरेलू व्यायाम निर्धारित नहीं है। कृपया क्लिनिक से संपर्क करें ताकि आपकी जांच के बाद आपके फिजियोथेरेपिस्ट आपका व्यायाम कार्यक्रम निर्धारित कर सकें।')
                    + contact,
                actions };
        }
        return null;
    }
    function simpleConditionAnswer(kind, ctx, isHi) {
        const diag = (ctx && ctx.diagnosis) ? String(ctx.diagnosis) : "";
        const cond = CLINICAL_KB.conditions.find(c => diag && c.match.test(diag)) || null;
        const condTitle = cond ? (isHi ? cond.titleHi : cond.title) : diag;
        const contactLine = isHi
            ? `\n\n**क्लिनिक संपर्क:** Prism Physiotherapy — **${CLINIC_CONTACT.phoneDisplay}** (कॉल / व्हाट्सएप)। अपनी स्थिति के बारे में व्यक्तिगत सलाह के लिए क्लिनिक से संपर्क करें।`
            : `\n\n**Clinic Contact:** Prism Physiotherapy — **${CLINIC_CONTACT.phoneDisplay}** (call / WhatsApp). For personal advice about your condition, please contact the clinic.`;
        if (kind === 'contact') {
            return {
                title: isHi ? "📞 क्लिनिक संपर्क" : "📞 Clinic Contact",
                text: isHi
                    ? `**Prism Physiotherapy**\n• **फोन / व्हाट्सएप:** ${CLINIC_CONTACT.phoneDisplay}\n• **वेबसाइट:** prismhealthcare.in\n• अपॉइंटमेंट, व्यायाम या दर्द से जुड़े किसी भी प्रश्न के लिए कॉल या व्हाट्सएप करें।\n• यदि अनुभव अच्छा रहा हो, तो Google पर समीक्षा भी दे सकते हैं: ${CLINIC_CONTACT.review}`
                    : `**Prism Physiotherapy**\n• **Phone / WhatsApp:** ${CLINIC_CONTACT.phoneDisplay}\n• **Website:** prismhealthcare.in\n• Call or WhatsApp us for appointments, exercise doubts, or any pain-related question.\n• If your experience was good, you may also review us on Google: ${CLINIC_CONTACT.review}`,
                actions: contactActions(isHi)
            };
        }
        if (!cond) {
            const _grp = (typeof conditionGroupOf === 'function') ? conditionGroupOf(diag) : null;
            if (_grp) {
                const gtext = {
                    about: isHi ? `आपकी दर्ज स्थिति **${diag}** है। ${_grp.hi}\n\n**फिजियोथेरेपी कैसे मदद करती है:** दर्द और जकड़न कम करना, गति और ताकत बढ़ाना, रोज़ के काम आसान बनाना।\n\n**सावधानियां:** ${_grp.precHi}\n\n**समय:** ${_grp.recHi} **2 सप्ताह बाद** समीक्षा के लिए आएं।`
                                : `Your recorded condition is **${diag}**. ${_grp.en}\n\n**How physiotherapy helps:** reduce pain and stiffness, improve movement and strength, and make daily activities easier.\n\n**Precautions:** ${_grp.precEn}\n\n**Recovery:** ${_grp.recEn} Please come for **review after 2 weeks**.`,
                    why: isHi ? `**${diag}** में फिजियोथेरेपी दर्द कम करने, गति बढ़ाने और मांसपेशियां मजबूत करने में मदद करती है। ${_grp.hi}\n\n**सावधानियां:** ${_grp.precHi}`
                              : `In **${diag}**, physiotherapy helps reduce pain, improve movement, and strengthen muscles. ${_grp.en}\n\n**Precautions:** ${_grp.precEn}`,
                    precaution: isHi ? `**${diag} के लिए सावधानियां:** ${_grp.precHi}\n\nदर्द 2/10 से अधिक बढ़े तो व्यायाम रोक दें। **तुरंत संपर्क करें** यदि दर्द तेज़ी से बढ़े, सुन्नता/कमज़ोरी आए, या पेशाब-शौच में समस्या हो। **2 सप्ताह बाद** समीक्षा के लिए आएं।`
                                     : `**Precautions for ${diag}:** ${_grp.precEn}\n\nStop exercise if pain rises above 2 out of 10. **Contact us immediately** if pain increases sharply, numbness or weakness appears, or there is bladder/bowel problem. Please come for **review after 2 weeks**.`
                };
                return { title: isHi ? `ℹ️ ${diag}` : `ℹ️ ${diag}`, text: gtext[kind] + contactLine, actions: contactActions(isHi) };
            }
            const generic = {
                about: isHi
                    ? `आपकी दर्ज स्थिति **${diag || 'आपकी स्थिति'}** है। फिजियोथेरेपी में दर्द कम करना, जोड़ों की गति बढ़ाना, मांसपेशियां मजबूत करना और रोज़ के काम आसान बनाना मुख्य लक्ष्य होता है। नियमित सत्र और घर पर बताए गए व्यायाम से धीरे-धीरे सुधार होता है।`
                    : `Your recorded condition is **${diag || 'your condition'}**. In physiotherapy, the main goals are to reduce pain, improve joint movement, strengthen muscles, and make daily activities easier. Regular sessions and your home exercises bring gradual improvement.`,
                why: isHi
                    ? `फिजियोथेरेपी **${diag || 'आपकी स्थिति'}** में दर्द और जकड़न कम करने, गति और ताकत बढ़ाने तथा रोज़ के काम बिना दर्द के करने में मदद करती है। यह दवा के बिना, व्यायाम और विशेष तकनीकों से शरीर को ठीक होने में सहारा देती है।`
                    : `Physiotherapy helps in **${diag || 'your condition'}** by reducing pain and stiffness, improving movement and strength, and helping you do daily work with less pain. It supports healing through exercise and specialised techniques, without depending only on medicines.`,
                precaution: isHi
                    ? `**सावधानियां:**\n• केवल बताए गए व्यायाम करें, दर्द 2/10 से अधिक बढ़े तो रुक जाएं।\n• भारी सामान उठाने और अचानक झटके वाले काम से बचें।\n• **तुरंत संपर्क करें** यदि दर्द तेज़ी से बढ़े, सुन्नता/कमज़ोरी आए, या पेशाब-शौच में समस्या हो।\n• **2 सप्ताह बाद** समीक्षा (review) के लिए आएं।`
                    : `**Precautions:**\n• Do only the exercises prescribed for you. Stop if pain rises above 2 out of 10.\n• Avoid heavy lifting and sudden jerky movements.\n• **Contact us immediately** if pain increases sharply, numbness or weakness appears, or there is any bladder/bowel problem.\n• Please come for **review after 2 weeks**.`
            };
            return {
                title: isHi ? `ℹ️ ${diag || 'आपकी स्थिति'}` : `ℹ️ ${diag || 'Your Condition'}`,
                text: generic[kind] + contactLine,
                actions: contactActions(isHi)
            };
        }
        const detail = kind === 'precaution'
            ? prismExtractPrecautionSections(isHi ? cond.hi : cond.en)
            : prismStripExerciseSections(isHi ? cond.hi : cond.en);
        const intro = {
            about: isHi
                ? `आपकी दर्ज स्थिति **${diag}** है। नीचे इसकी सरल जानकारी दी गई है।\n\n`
                : `Your recorded condition is **${diag}**. Here is simple information about it.\n\n`,
            why: isHi
                ? `**${diag}** में फिजियोथेरेपी दर्द कम करने, गति बढ़ाने और मांसपेशियां मजबूत करने में मदद करती है। नीचे आपकी स्थिति से जुड़ी जानकारी है।\n\n`
                : `In **${diag}**, physiotherapy helps reduce pain, improve movement, and strengthen muscles. Here is information related to your condition.\n\n`,
            precaution: isHi
                ? `**${diag}** के लिए सावधानियां नीचे दी गई हैं। दर्द 2/10 से अधिक बढ़े तो व्यायाम रोक दें। **2 सप्ताह बाद** समीक्षा के लिए आएं।\n\n`
                : `Precautions for **${diag}** are given below. Stop exercise if pain rises above 2 out of 10. Please come for **review after 2 weeks**.\n\n`
        };
        return {
            title: `ℹ️ ${condTitle}`,
            text: intro[kind] + detail + contactLine,
            actions: contactActions(isHi)
        };
    }
    function conditionIntentOf(q) {
        const t = String(q || '').toLowerCase();
        if (/(book|appointment|contact|phone|whatsapp|call clinic|clinic number|review on google|google review|संपर्क|अपॉइंटमेंट|कॉल करें|फोन नंबर)/.test(t) && !/(exercise|precaution|condition|disease|bimari)/.test(t)) return 'contact';
        if (/(why physiotherapy|physiotherapy.*(help|benefit|fayda|फायदा)|फिजियोथेरेपी.*(मदद|फायदा|क्यों))/.test(t)) return 'why';
        if (/(precaution|savdhani|सावधानी|परहेज|when should i contact|kab sampark|कब संपर्क|red flag)/.test(t)) return 'precaution';
        if (/(about my condition|my condition|my disease|meri bimari|मेरी बीमारी|मेरी स्थिति|condition details|bimari ke bare|बीमारी के बारे|what is my (condition|diagnosis|problem))/.test(t)) return 'about';
        return null;
    }

    /* ========================================================================
     * UIFIX28 SMART LAYER — better understanding, context answers, memory.
     * UI unchanged. Replies: formal English or Hindi (Devanagari) only.
     * Hinglish is understood as INPUT only.
     * ======================================================================== */
    const prismSmartMemory = { topic: null, exercise: null, lastIntent: null };

    function smartNorm(q) {
        let t = ' ' + String(q || '').toLowerCase().replace(/[?!.,;:'"()]/g, ' ') + ' ';
        const syn = [
            [/\b(dard|dardh|pain|ache|dukhta|dukh raha|takleef)\b/g, ' pain '],
            [/\b(sujan|soojan|swelling|swollen|phula|phoola)\b/g, ' swelling '],
            [/\b(akad|akdan|jakdan|stiffness|stiff|jam gaya|jam)\b/g, ' stiffness '],
            [/\b(kamzori|kamjori|weakness|weak|taakat nahi)\b/g, ' weakness '],
            [/\b(sunn|sunapan|numbness|numb|jhunjhunahat|tingling|cheenti)\b/g, ' numbness '],
            [/\b(bukhar|fever|tap)\b/g, ' fever '],
            [/\b(gir gaya|gir gayi|fall|fell|chot lag|injury ho)\b/g, ' fall injury '],
            [/\b(sek|sikai|garam|thanda|baraf|barf|ice|heat)\b/g, ' sek '],
            [/\b(dawai|dawa|medicine|tablet|goli)\b/g, ' medicine '],
            [/\b(kasrat|vyayam|exercise|exercises|workout)\b/g, ' exercise '],
            [/\b(kitne session|kitna session|sessions bache|session bache|remaining session)\b/g, ' sessions left '],
            [/\b(balance|wallet|due|paisa|payment|fees|fee|package|charge)\b/g, ' money '],
            [/\b(appointment|booking|book|kab aau|kab aaun|visit kab|timing|time kya)\b/g, ' appointment '],
            [/\b(report|reports|xray|x-ray|mri|scan)\b/g, ' report '],
            [/\b(aur batao|aur bataiye|more|detail me|vistar se|samjhao)\b/g, ' more '],
            [/\b(kitne din|kab theek|kab thik|recovery time|theek hone me|thik hone me)\b/g, ' recovery time '],
            [/\b(badh gaya|badh gayi|zyada ho gaya|increase|increased|worse)\b/g, ' increased '],
            [/\b(subah|morning)\b/g, ' morning '],
            [/\b(chest|chhati|saans|breath|breathless)\b/g, ' chest breath ']
        ];
        const dev = [[/सुन्नता|झुनझुनाहट/g,' numbness '],[/कमज़ोरी|कमजोरी/g,' weakness '],[/दर्द/g,' pain '],[/सूजन/g,' swelling '],[/जकड़न/g,' stiffness '],[/बुखार/g,' fever '],[/दवा/g,' medicine '],[/व्यायाम/g,' exercise '],[/बढ़ गया|बढ़ गई/g,' increased '],[/सुबह/g,' morning '],[/सीने|सांस/g,' chest breath '],[/सेंक/g,' sek ']];
        dev.forEach(([r, v]) => { t = t.replace(r, v); });
        syn.forEach(([r, v]) => { t = t.replace(r, v); });
        return t.replace(/\s+/g, ' ').trim();
    }

    function smartActions(isHi, list) {
        const map = {
            condition: { label: isHi ? 'ℹ️ मेरी स्थिति' : 'ℹ️ About My Condition', onclick: "PrismAI.ask('About my condition')" },
            precaution: { label: isHi ? '⚠️ सावधानियां' : '⚠️ Precautions for Me', onclick: "PrismAI.ask('Precautions for me')" },
            exercises: { label: isHi ? '🏋️ मेरे व्यायाम' : '🏋️ My Exercises', onclick: "PrismAI.ask('Explain my prescribed exercises')" },
            sessions: { label: isHi ? '📅 सेशन कितने बचे' : '📅 Sessions Left', onclick: "PrismAI.ask('How many sessions are left?')" },
            contact: { label: isHi ? '📞 क्लिनिक संपर्क' : '📞 Contact Clinic', onclick: "PrismAI.ask('Book / Contact clinic')" },
            pain: { label: isHi ? '🩺 दर्द बढ़ गया' : '🩺 Pain Increased', onclick: "PrismAI.ask('My pain has increased')" },
            sek: { label: isHi ? '❄️ गरम या ठंडा सेंक' : '❄️ Ice or Heat', onclick: "PrismAI.ask('When to use ice vs warm water bag?')" }
        };
        return list.map(k => map[k]).filter(Boolean).slice(0, 3);
    }

    function smartExerciseRows(ctx) {
        return (ctx && ctx.exercises ? ctx.exercises : []).map(ex => {
            if (Array.isArray(ex)) return { name: String(ex[2] || '').trim(), steps: String(ex[4] || '').trim(), freq: String(ex[6] || '').trim() };
            return { name: String(ex.name || '').trim(), steps: String(ex.steps || ex.instructions || '').trim(), freq: String(ex.frequency || ex.freq || '').trim() };
        }).filter(e => e.name);
    }

    function smartFindExercise(qNorm, ctx) {
        const rows = smartExerciseRows(ctx);
        const words = qNorm.split(' ').filter(w => w.length > 2);
        let best = null, bestScore = 0;
        rows.forEach(r => {
            const nameWords = r.name.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(w => w.length > 2);
            let score = 0;
            nameWords.forEach(nw => { if (words.includes(nw)) score += 2; else if (words.some(w => nw.startsWith(w) || w.startsWith(nw))) score += 1; });
            if (score > bestScore) { bestScore = score; best = r; }
        });
        if (best && bestScore >= 2) return best;
        // UIFIX34: prescribed exercises only - no library suggestions.
        return bestScore >= 2 ? best : null;
    }

    function smartAnswer(query, ctx, isHi) {
        const raw = String(query || '');
        const t = smartNorm(raw);
        const diag = (ctx && ctx.diagnosis) ? String(ctx.diagnosis) : '';
        const contactLine = isHi
            ? `\n\n**क्लिनिक संपर्क:** ${CLINIC_CONTACT.phoneDisplay} (कॉल / व्हाट्सएप)।`
            : `\n\n**Clinic Contact:** ${CLINIC_CONTACT.phoneDisplay} (call / WhatsApp).`;
        const done = (intent, title, text, acts) => {
            prismSmartMemory.lastIntent = intent;
            return { title, text, actions: smartActions(isHi, acts || ['condition', 'exercises', 'contact']) };
        };

        // Critical red flags -> existing triage handles (return null)
        if (/(chest breath|bladder|bowel|peshab|urine|cauda|saddle)/.test(t) && /(pain|breath|ruk|leak|numb|control)/.test(t)) return null;

        // Follow-up: "aur batao / more / kitne din lagega / ye kaise karu"
        if (/^(more|aur|detail|samjhao)/.test(t) || t === 'more') {
            if (prismSmartMemory.exercise && prismPrescribedNames(ctx).some(n => n.toLowerCase() === String(prismSmartMemory.exercise.name || '').toLowerCase())) {
                const e = prismSmartMemory.exercise;
                return done('exercise', `🏋️ ${e.name}`,
                    (isHi ? `**${e.name}** धीरे-धीरे और नियंत्रण के साथ करें। दर्द 2/10 से अधिक बढ़े तो रुक जाएं। वीडियो देखने के लिए नीचे **Exercises** टैब में **Watch Video** दबाएं।`
                          : `Do **${e.name}** slowly and with control. Stop if pain rises above 2 out of 10. To watch the video, open the **Exercises** tab below and tap **Watch Video**.`) + contactLine,
                    ['exercises', 'precaution', 'contact']);
            }
            if (prismSmartMemory.topic === 'condition' || prismSmartMemory.topic === 'precaution') {
                return simpleConditionAnswer(prismSmartMemory.topic === 'precaution' ? 'why' : 'precaution', ctx, isHi);
            }
            return simpleConditionAnswer('about', ctx, isHi);
        }
        if (/recovery time/.test(t)) {
            prismSmartMemory.topic = 'condition';
            return done('recovery', isHi ? '⏳ ठीक होने में समय' : '⏳ Recovery Time',
                (isHi ? `**${diag || 'आपकी स्थिति'}** में सुधार धीरे-धीरे होता है। नियमित सत्र और घर पर व्यायाम करने से आमतौर पर कुछ सप्ताहों में दर्द और गति में सुधार दिखता है। हर मरीज़ की गति अलग होती है, इसलिए **2 सप्ताह बाद** समीक्षा में आपकी प्रगति देखकर आगे की योजना बनेगी। यदि दर्द बढ़ता जाए या नई कमज़ोरी/सुन्नता आए तो तुरंत संपर्क करें।`
                      : `Recovery in **${diag || 'your condition'}** is gradual. With regular sessions and home exercises, pain and movement usually improve over a few weeks. Every patient recovers at a different speed, so at your **review after 2 weeks** we will check your progress and plan the next step. Contact us immediately if pain keeps increasing or new weakness/numbness appears.`) + contactLine,
                ['precaution', 'exercises', 'contact']);
        }

        // Symptom guidance
        if (/fever/.test(t)) return done('symptom', isHi ? '🌡️ बुखार' : '🌡️ Fever',
            (isHi ? `बुखार हो तो उस दिन व्यायाम और सत्र से आराम करें, पानी पर्याप्त पिएं। बुखार 2 दिन से अधिक रहे, तेज़ हो, या दर्द वाली जगह लाल/गर्म हो तो तुरंत डॉक्टर या क्लिनिक से संपर्क करें। दवा की खुराक के लिए डॉक्टर से ही पूछें।`
                  : `If you have fever, rest from exercises and sessions that day and drink enough water. If fever lasts more than 2 days, is high, or the painful area is red and hot, contact a doctor or the clinic immediately. Please ask a doctor for medicine dosage.`) + contactLine,
            ['contact', 'precaution']);
        if (/fall injury/.test(t)) return done('symptom', isHi ? '⚠️ गिरना / चोट' : '⚠️ Fall / Injury',
            (isHi ? `गिरने या नई चोट के बाद व्यायाम रोक दें। सूजन हो तो ठंडा सेंक करें और उस हिस्से को आराम दें। तेज़ दर्द, सूजन बढ़ना, हिलाने में असमर्थता या सुन्नता हो तो तुरंत क्लिनिक या अस्पताल जाएं, एक्स-रे की ज़रूरत पड़ सकती है।`
                  : `Stop exercises after a fall or new injury. If there is swelling, apply a cold pack and rest the part. If there is severe pain, increasing swelling, inability to move, or numbness, visit the clinic or hospital immediately — an X-ray may be needed.`) + contactLine,
            ['contact', 'sek']);
        if (/numbness|weakness/.test(t)) return done('symptom', isHi ? '⚠️ सुन्नता / कमज़ोरी' : '⚠️ Numbness / Weakness',
            (isHi ? `नई सुन्नता, झुनझुनाहट या कमज़ोरी को हल्के में न लें। व्यायाम रोककर क्लिनिक को बताएं। यदि कमज़ोरी बढ़ रही हो, पेशाब-शौच में समस्या हो, या दोनों पैरों में सुन्नता हो तो **तुरंत अस्पताल** जाएं।`
                  : `Do not ignore new numbness, tingling, or weakness. Stop the exercise and inform the clinic. If weakness is increasing, there is bladder/bowel difficulty, or numbness in both legs, go to **hospital immediately**.`) + contactLine,
            ['contact', 'precaution']);
        if (/swelling/.test(t)) return done('symptom', isHi ? '🧊 सूजन' : '🧊 Swelling',
            (isHi ? `सूजन हो तो उस हिस्से को आराम दें, ऊपर उठाकर रखें और दिन में 2-3 बार 10-15 मिनट ठंडा सेंक करें। मालिश न करें। सूजन तेज़ी से बढ़े, जगह लाल/गर्म हो, या पिंडली में दर्द के साथ सूजन हो तो तुरंत संपर्क करें।`
                  : `For swelling, rest the part, keep it raised, and apply a cold pack for 10-15 minutes, 2-3 times a day. Do not massage. Contact us immediately if swelling increases fast, the area is red/hot, or there is calf pain with swelling.`) + contactLine,
            ['sek', 'contact']);
        if (/pain/.test(t) && /(increased|exercise|morning|stiffness|zyada|bad)/.test(t)) return done('symptom', isHi ? '🩺 दर्द बढ़ गया' : '🩺 Pain Increased',
            (isHi ? `व्यायाम के बाद हल्का दर्द कुछ घंटों में ठीक हो जाना चाहिए। यदि दर्द **2/10 से अधिक** बढ़ा है या अगले दिन भी बना है, तो अगली बार व्यायाम की मात्रा आधी कर दें और दर्द बढ़ाने वाला व्यायाम रोक दें। ठंडा सेंक मदद कर सकता है। दर्द लगातार बढ़े, रात में नींद खराब करे, या सुन्नता/कमज़ोरी आए तो क्लिनिक से संपर्क करें।`
                  : `Mild pain after exercise should settle within a few hours. If pain has increased **above 2 out of 10** or stays the next day, halve the exercise amount next time and stop the exercise that increases pain. A cold pack may help. Contact the clinic if pain keeps increasing, disturbs sleep, or numbness/weakness appears.`) + contactLine,
            ['sek', 'precaution', 'contact']);
        if (/stiffness/.test(t)) return done('symptom', isHi ? '🦴 जकड़न' : '🦴 Stiffness',
            (isHi ? `सुबह की जकड़न आमतौर पर हल्की गति से कम होती है। बताए गए व्यायाम धीरे-धीरे करें, ज़बरदस्ती न खींचें। गरम सेंक जकड़न में मदद कर सकता है, लेकिन नई सूजन हो तो ठंडा सेंक करें। जकड़न बढ़ती जाए तो समीक्षा में बताएं।`
                  : `Morning stiffness usually reduces with gentle movement. Do your prescribed exercises slowly, do not force the stretch. Warm pack can help stiffness, but use cold pack if there is fresh swelling. Tell us at review if stiffness keeps increasing.`) + contactLine,
            ['sek', 'exercises', 'contact']);
        if (/medicine/.test(t)) return done('medicine', isHi ? '💊 दवा' : '💊 Medicine',
            (isHi ? `दवा की खुराक या दवा बदलने की सलाह मैं नहीं दे सकता — इसके लिए अपने डॉक्टर या क्लिनिक से पूछें। फिजियोथेरेपी के साथ दवा केवल डॉक्टर के निर्देश अनुसार ही लें।`
                  : `I cannot advise medicine dosage or change your medicine — please ask your doctor or the clinic for that. Take medicine only as directed by your doctor, along with physiotherapy.`) + contactLine,
            ['contact', 'condition']);
        if (/sek/.test(t)) return null; // existing ice/heat guide handles

        // Sessions / money / appointment / report from real context
        if (/sessions left/.test(t) || (/session/.test(t) && /(left|remaining|bache|kitne)/.test(t))) {
            const rem = ctx.remainingSessions, att = ctx.attendedCount || 0, last = ctx.latestVisitDate || '';
            return done('sessions', isHi ? '📅 आपके सेशन' : '📅 Your Sessions',
                (isHi ? `आपके **${att} सेशन** हो चुके हैं। **बचे हुए सेशन: ${rem}**।${last ? ` अंतिम सेशन: **${last}**।` : ''} नियमित आते रहें, और **2 सप्ताह बाद** समीक्षा के लिए आएं।`
                      : `You have completed **${att} sessions**. **Sessions remaining: ${rem}**.${last ? ` Last session: **${last}**.` : ''} Please attend regularly and come for **review after 2 weeks**.`) + contactLine,
                ['exercises', 'contact']);
        }
        if (/money/.test(t)) {
            const wal = ctx.walletBalance || '₹0', due = ctx.outstandingDue || '₹0', rem = ctx.remainingSessions;
            return done('money', isHi ? '💳 बैलेंस / पैकेज' : '💳 Balance / Package',
                (isHi ? `आपका **वॉलेट बैलेंस: ${wal}** है और **बकाया (due): ${due}** है। बचे हुए सेशन: **${rem}**। पूरी जानकारी **Billing** टैब में पासबुक में देखें। भुगतान या पैकेज के प्रश्न के लिए क्लिनिक से संपर्क करें।`
                      : `Your **wallet balance is ${wal}** and **outstanding due is ${due}**. Sessions remaining: **${rem}**. See full details in the passbook under the **Billing** tab. For payment or package questions, please contact the clinic.`) + contactLine,
                ['sessions', 'contact']);
        }
        if (/appointment/.test(t)) return simpleConditionAnswer('contact', ctx, isHi);
        if (/report/.test(t)) return done('report', isHi ? '📄 रिपोर्ट' : '📄 Reports',
            (isHi ? `अपनी रिपोर्ट (एक्स-रे / MRI) क्लिनिक में साथ लाएं या व्हाट्सएप पर भेज दें, डॉक्टर देखकर बताएंगे। रिपोर्ट के आधार पर इलाज में बदलाव समीक्षा में होगा।`
                  : `Please bring your report (X-ray / MRI) to the clinic or send it on WhatsApp; the doctor will review it. Any treatment change based on the report will be decided at your review.`) + contactLine,
            ['contact', 'condition']);

        // Exercise-specific help
        const ex = smartFindExercise(t, ctx);
        if (ex && /(exercise|kaise|how|karu|kare|steps|video|batao|explain)/.test(t) || (ex && t.split(' ').length <= 5 && ex.name.toLowerCase().split(' ').some(w => w.length > 3 && t.includes(w)))) {
            prismSmartMemory.exercise = ex; prismSmartMemory.topic = 'exercise';
            const steps = isHi && ex.steps_hi ? ex.steps_hi : (ex.steps || '');
            return done('exercise', `🏋️ ${ex.name}`,
                `**${ex.name}**${ex.freq ? ` — ${ex.freq}` : ''}\n${steps || (isHi ? 'कदम देखने के लिए Exercises टैब खोलें।' : 'Open the Exercises tab to see the steps.')}\n\n` +
                (isHi ? `वीडियो देखने के लिए नीचे **Exercises** टैब में इस व्यायाम पर **Watch Video** दबाएं। दर्द 2/10 से अधिक बढ़े तो रुक जाएं।`
                      : `To watch the video, open the **Exercises** tab below and tap **Watch Video** on this exercise. Stop if pain rises above 2 out of 10.`) + contactLine,
                ['exercises', 'precaution', 'contact']);
        }
        if (/exercise/.test(t) && /(kab|kitni|frequency|times a day|din me|daily|roz)/.test(t)) {
            const rows = smartExerciseRows(ctx);
            return done('exercise', isHi ? '🏋️ व्यायाम कितनी बार' : '🏋️ Exercise Frequency',
                (isHi ? `आपके बताए गए व्यायाम **${rows.length}** हैं। हर व्यायाम उतनी ही बार करें जितना उस पर लिखा है, आमतौर पर दिन में 1-2 बार। दर्द 2/10 से अधिक बढ़े तो मात्रा कम कर दें। सूची **Exercises** टैब में देखें।`
                      : `You have **${rows.length} prescribed exercises**. Do each one as many times as written on it, usually 1-2 times a day. Reduce the amount if pain rises above 2 out of 10. See the list in the **Exercises** tab.`) + contactLine,
                ['exercises', 'precaution']);
        }
        return null;
    }


    /* ========================================================================
     * UIFIX29 SMART LAYER ROUND 2 — category coverage, progress intelligence,
     * lifestyle intents, multi-intent, clarification, deeper memory.
     * UI unchanged. Replies formal English / Hindi (Devanagari) only.
     * ======================================================================== */
    const CONDITION_GROUPS = [
        { match: /(plantar|fasciitis|heel pain|calcaneal|spur|edi|एड़ी)/i, en: "Plantar fasciitis is irritation of the thick band under the foot, causing heel pain, worst with first morning steps.", hi: "प्लांटर फैसिआइटिस में पैर के तलवे की मोटी परत में जलन होती है, जिससे एड़ी में दर्द होता है, सुबह पहले कदम पर सबसे अधिक।", precEn: "Wear soft cushioned footwear, avoid barefoot walking on hard floor, calf stretching daily, ice bottle roll for heel pain.", precHi: "नरम गद्देदार जूते पहनें, कठोर फर्श पर नंगे पैर न चलें, रोज़ पिंडली खिंचाव करें, एड़ी दर्द पर बर्फ की बोतल घुमाएँ।", recEn: "Usually improves over 6-12 weeks with stretching and footwear care.", recHi: "आमतौर पर 6-12 सप्ताह में खिंचाव और जूते की देखभाल से सुधार होता है।" },
        { match: /(tennis elbow|lateral epicondyl|golfer|medial epicondyl|elbow tendin)/i, en: "Tennis/golfer's elbow is tendon irritation at the elbow from repeated gripping or wrist work, causing pain on lifting and gripping.", hi: "टेनिस/गोल्फर एल्बो में कोहनी की नस (टेंडन) में बार-बार पकड़ने या कलाई के काम से जलन होती है, सामान उठाने और पकड़ने में दर्द होता है।", precEn: "Avoid heavy gripping, twisting and lifting with palm down; use the other hand; wrist stretching and gradual strengthening as prescribed.", precHi: "भारी पकड़, मरोड़ने और हथेली नीचे करके उठाने से बचें; दूसरा हाथ उपयोग करें; कलाई खिंचाव और धीरे-धीरे मजबूती व्यायाम करें।", recEn: "Often needs 6-12 weeks of load management and progressive exercise.", recHi: "अक्सर 6-12 सप्ताह भार प्रबंधन और धीरे-धीरे व्यायाम की ज़रूरत होती है।" },
        { match: /(acl|anterior cruciate|meniscus|ligament.*knee|knee.*ligament|mcl|lcl|pcl)/i, en: "Knee ligament/meniscus injury makes the knee painful, swollen or unstable, especially on turning, stairs and sports movements.", hi: "घुटने के लिगामेंट/मेनिस्कस चोट से घुटने में दर्द, सूजन या अस्थिरता होती है, विशेषकर मुड़ने, सीढ़ी और खेल की गति में।", precEn: "Avoid pivoting, deep squatting and running until cleared; brace if advised; quadriceps strengthening and balance training are key.", precHi: "मंज़ूरी मिलने तक मुड़ने, गहरे बैठने और दौड़ने से बचें; सलाह हो तो ब्रेस पहनें; जांघ की मजबूती और संतुलन अभ्यास मुख्य है।", recEn: "Recovery is staged over weeks to months depending on injury/surgery and strength milestones.", recHi: "रिकवरी चोट/ऑपरेशन और ताकत के चरणों के अनुसार सप्ताहों से महीनों में होती है।" },
        { match: /(frozen shoulder|adhesive capsulitis)/i, en: "Frozen shoulder is stiffness of the shoulder capsule, limiting lifting and rotating the arm, often painful at night.", hi: "फ्रोजन शोल्डर में कंधे का कैप्सूल कड़ा हो जाता है, हाथ उठाना और घुमाना कठिन होता है, रात में दर्द अधिक होता है।", precEn: "Keep moving within pain limit, pendulum and assisted stretching daily, avoid sudden jerky lifting, heat before exercise helps.", precHi: "दर्द सीमा में गति बनाए रखें, रोज़ पेंडुलम और सहारा लेकर खिंचाव करें, अचानक झटके से न उठाएँ, व्यायाम से पहले गरम सेंक मदद करता है।", recEn: "Improves gradually over months; regular stretching is essential.", recHi: "महीनों में धीरे-धीरे सुधार होता है; नियमित खिंचाव आवश्यक है।" },
        { match: /(rotator cuff|supraspinatus|shoulder impingement|subacromial|biceps tendin|labral|slap|ac joint|shoulder pain)/i, en: "Rotator cuff/shoulder tendon problems cause pain on lifting the arm overhead and weakness, often from overuse or degeneration.", hi: "रोटेटर कफ/कंधे की नस की समस्या में हाथ ऊपर उठाने में दर्द और कमज़ोरी होती है, अक्सर अधिक उपयोग या घिसाव से।", precEn: "Avoid overhead heavy lifting and sleeping on painful side; posture correction and cuff strengthening as prescribed.", precHi: "सिर के ऊपर भारी उठाने और दर्द वाले कंधे पर सोने से बचें; मुद्रा सुधार और कफ मजबूती व्यायाम करें।", recEn: "Usually 6-12 weeks of progressive exercise for good improvement.", recHi: "अच्छे सुधार के लिए आमतौर पर 6-12 सप्ताह धीरे-धीरे व्यायाम चाहिए।" },
        { match: /(cervical|neck|csrn|trapezitis|tech neck|gardan)/i, en: "Cervical/neck problems arise from disc, joint or muscle strain and poor posture, sometimes with arm tingling.", hi: "गर्दन/सर्वाइकल समस्या डिस्क, जोड़ या मांसपेशी तनाव और खराब मुद्रा से होती है, कभी बांह में झुनझुनाहट भी होती है।", precEn: "Screen at eye level, thin neck-support pillow, avoid long downward phone use, chin tucks daily.", precHi: "स्क्रीन आँख के स्तर पर रखें, पतला गर्दन सहारा तकिया लें, लंबे समय नीचे देखकर फोन न चलाएँ, रोज़ चिन टक करें।", recEn: "Often improves in 4-8 weeks with posture care and exercise.", recHi: "अक्सर 4-8 सप्ताह में मुद्रा देखभाल और व्यायाम से सुधार होता है।" },
        { match: /(lumbar|sciatica|disc|pivd|lsrn|back pain|kamar|spondylolisthesis|stenosis)/i, en: "Low back/disc/sciatica problems involve disc, joint or nerve irritation, causing back pain sometimes travelling down the leg.", hi: "कमर/डिस्क/सायटिका समस्या में डिस्क, जोड़ या नस में जलन होती है, दर्द कभी पैर तक जाता है।", precEn: "Avoid forward bending and heavy lifting, bend knees to lift, walk daily, sit with back support and stand every 40 minutes.", precHi: "आगे झुकने और भारी उठाने से बचें, घुटने मोड़कर उठाएँ, रोज़ चलें, पीठ सहारे से बैठें और हर 40 मिनट खड़े हों।", recEn: "Many cases improve in 4-8 weeks; nerve pain may take longer.", recHi: "कई मामले 4-8 सप्ताह में सुधरते हैं; नस दर्द में अधिक समय लग सकता है।" },
        { match: /(knee oa|osteoarthritis|knee arthritis|ghutna|chondromalacia|patellofemoral|runner)/i, en: "Knee osteoarthritis/patellofemoral pain is joint wear or kneecap overload causing pain on stairs, squatting and walking.", hi: "घुटने का ऑस्टियोआर्थराइटिस/कटोरी दर्द जोड़ घिसाव या कटोरी पर अधिक भार से होता है, सीढ़ी, बैठने और चलने में दर्द होता है।", precEn: "Quadriceps strengthening, weight control, avoid deep squatting and floor sitting, use railing on stairs.", precHi: "जांघ की मजबूती, वजन नियंत्रण, गहरे बैठने और फर्श पर बैठने से बचें, सीढ़ी पर रेलिंग पकड़ें।", recEn: "Strength and pain usually improve over 6-12 weeks of regular exercise.", recHi: "नियमित व्यायाम से 6-12 सप्ताह में ताकत और दर्द में सुधार होता है।" },
        { match: /(hip|groin|piriformis|si joint|sacroiliac|bursitis|trochanteric|labral hip|fai)/i, en: "Hip/SI joint problems cause groin, side-hip or buttock pain and difficulty walking, sitting or climbing stairs.", hi: "कूल्हे/SI जोड़ समस्या में जांघ के जोड़, कूल्हे के किनारे या नितंब में दर्द होता है, चलने, बैठने या सीढ़ी में कठिनाई होती है।", precEn: "Avoid sitting cross-legged and low chairs, glute strengthening, do not sleep on painful side without pillow between knees.", precHi: "पालथी और नीची कुर्सी से बचें, नितंब मजबूती करें, घुटनों के बीच तकिए बिना दर्द वाले कूल्हे पर न सोएँ।", recEn: "Often improves over 6-10 weeks with strengthening.", recHi: "अक्सर 6-10 सप्ताह मजबूती से सुधार होता है।" },
        { match: /(ankle sprain|ankle|achilles|foot|toe|metatarsal|peroneal)/i, en: "Ankle/foot problems include sprain, tendon irritation and joint stiffness causing pain, swelling and balance difficulty.", hi: "टखने/पैर समस्या में मोच, नस जलन और जोड़ जकड़न होती है, दर्द, सूजन और संतुलन कठिनाई होती है।", precEn: "Supportive footwear, ice for fresh swelling, balance and calf strengthening, avoid uneven ground early.", precHi: "सहारा देने वाले जूते, ताज़ी सूजन पर बर्फ, संतुलन और पिंडली मजबूती, शुरुआत में ऊबड़-खाबड़ जगह से बचें।", recEn: "Sprains often improve in 3-6 weeks; tendon pain may need longer loading program.", recHi: "मोच अक्सर 3-6 सप्ताह में सुधरती है; नस दर्द में लंबा कार्यक्रम चाहिए।" },
        { match: /(carpal|wrist|hand|finger|trigger|de quervain|thumb)/i, en: "Wrist/hand tendon or nerve problems cause pain, tingling or weak grip with typing, lifting and household work.", hi: "कलाई/हाथ की नस या तंत्रिका समस्या में टाइपिंग, उठाने और घर के काम में दर्द, झुनझुनाहट या पकड़ कमज़ोरी होती है।", precEn: "Wrist neutral while typing, frequent breaks, avoid tight gripping, splint only if advised.", precHi: "टाइपिंग में कलाई सीधी रखें, बार-बार विराम लें, कसकर पकड़ने से बचें, स्प्लिंट केवल सलाह पर।", recEn: "Often 4-8 weeks with load change and exercises.", recHi: "अक्सर 4-8 सप्ताह भार बदलाव और व्यायाम से सुधार होता है।" },
        { match: /(stroke|hemiplegia|paralysis|lakwa|brain)/i, en: "After stroke, weakness, stiffness and balance problems need daily practice to relearn movement and walking safely.", hi: "स्ट्रोक के बाद कमज़ोरी, जकड़न और संतुलन समस्या में रोज़ अभ्यास से गति और सुरक्षित चलना फिर सीखना होता है।", precEn: "Fall precautions at home, support while walking, regular position change, family-assisted practice as taught.", precHi: "घर में गिरने से बचाव, चलने में सहारा, नियमित स्थिति बदलाव, सिखाए अनुसार परिवार सहायता अभ्यास।", recEn: "Recovery continues over months; early regular therapy gives best gains.", recHi: "रिकवरी महीनों चलती है; जल्दी नियमित थेरेपी से सबसे अच्छा लाभ होता है।" },
        { match: /(parkinson|tremor)/i, en: "Parkinson's affects movement speed, stiffness, balance and walking; large-amplitude exercise and cueing help.", hi: "पार्किंसन में गति धीमी, जकड़न, संतुलन और चलना प्रभावित होता है; बड़े आकार के व्यायाम और संकेत मदद करते हैं।", precEn: "Remove trip hazards, walk with support if needed, big steps practice, medicine timing as doctor advised.", precHi: "ठोकर वाली चीज़ें हटाएँ, ज़रूरत पर सहारे से चलें, बड़े कदम अभ्यास, दवा समय डॉक्टर अनुसार।", recEn: "Ongoing therapy maintains mobility and reduces fall risk.", recHi: "निरंतर थेरेपी गतिशीलता बनाए रखती है और गिरने का खतरा घटाती है।" },
        { match: /(cerebral palsy|pediatric|child|autism|milestone|developmental)/i, en: "Children's therapy builds sitting, standing, walking, hand use and play skills through guided practice and family training.", hi: "बच्चों की थेरेपी मार्गदर्शित अभ्यास और परिवार प्रशिक्षण से बैठना, खड़ा होना, चलना, हाथ उपयोग और खेल कौशल बनाती है।", precEn: "Daily home practice as taught, safe play area, correct sitting support, regular review of milestones.", precHi: "सिखाए अनुसार रोज़ घर अभ्यास, सुरक्षित खेल जगह, सही बैठने का सहारा, नियमित प्रगति समीक्षा।", recEn: "Progress is gradual over months with consistent practice.", recHi: "नियमित अभ्यास से महीनों में धीरे-धीरे प्रगति होती है।" },
        { match: /(fracture|post.?op|post operative|tkr|thr|replacement|surgery|orif|cast)/i, en: "After fracture/surgery, stiffness, weakness and swelling are common; graded movement restores joint range and strength safely.", hi: "फ्रैक्चर/ऑपरेशन के बाद जकड़न, कमज़ोरी और सूजन सामान्य है; क्रमिक गति से जोड़ की गति और ताकत सुरक्षित लौटती है।", precEn: "Follow weight-bearing instructions strictly, keep limb raised for swelling, report fever/redness/wound discharge immediately.", precHi: "वजन डालने के निर्देश सख्ती से मानें, सूजन के लिए अंग ऊपर रखें, बुखार/लालिमा/घाव रिसाव तुरंत बताएँ।", recEn: "Milestones progress over 6-12 weeks or longer after major surgery.", recHi: "बड़े ऑपरेशन के बाद चरण 6-12 सप्ताह या अधिक में बढ़ते हैं।" },
        { match: /(vertigo|bppv|dizziness|vestibular|chakkar)/i, en: "Vertigo/BPPV causes spinning sensation with head position change; specific repositioning and balance exercises help.", hi: "वर्टिगो/BPPV में सिर की स्थिति बदलने पर चक्कर घूमता है; विशेष स्थिति अभ्यास और संतुलन व्यायाम मदद करते हैं।", precEn: "Rise slowly, avoid driving during severe vertigo, support while walking, do only taught manoeuvres.", precHi: "धीरे उठें, तेज़ चक्कर में गाड़ी न चलाएँ, चलने में सहारा लें, केवल सिखाए अभ्यास करें।", recEn: "Often improves in days to a few weeks with correct manoeuvres.", recHi: "अक्सर सही अभ्यास से दिनों से कुछ सप्ताह में सुधार होता है।" },
        { match: /(bell|facial palsy|face)/i, en: "Bell's palsy is facial nerve weakness causing one-sided face droop and incomplete eye closure; eye care is important.", hi: "बेल्स पाल्सी में चेहरे की तंत्रिका कमज़ोरी से एक ओर चेहरा लटकता है और आँख पूरी बंद नहीं होती; आँख देखभाल ज़रूरी है।", precEn: "Protect the eye, use drops/patch only as doctor advised, gentle facial exercises, avoid forceful massage.", precHi: "आँख की रक्षा करें, ड्रॉप/पैच केवल डॉक्टर सलाह पर, हल्के चेहरे व्यायाम, ज़ोरदार मालिश न करें।", recEn: "Many recover over weeks; follow-up is important.", recHi: "कई लोग सप्ताहों में ठीक होते हैं; फॉलो-अप ज़रूरी है।" },
        { match: /(ankylosing|spondylitis|rheumatoid|arthritis|fibromyalgia|crps|chronic pain)/i, en: "Inflammatory/chronic pain conditions cause stiffness and pain flares; regular movement, posture and pacing are central.", hi: "सूजन/पुराने दर्द की स्थिति में जकड़न और दर्द बढ़ना होता है; नियमित गति, मुद्रा और गति संतुलन मुख्य है।", precEn: "Daily mobility exercise, avoid long rest, heat for stiffness, report hot swollen joint or fever.", precHi: "रोज़ गति व्यायाम, लंबा आराम न करें, जकड़न पर गरम सेंक, गर्म सूजा जोड़ या बुखार बताएँ।", recEn: "Long-term management; function improves with consistent exercise.", recHi: "दीर्घकालिक प्रबंधन; नियमित व्यायाम से कार्य क्षमता सुधरती है।" },
        { match: /(pelvic|postnatal|antenatal|pregnancy|postpartum|incontinence)/i, en: "Pelvic floor/pregnancy-related problems need gentle strengthening, breathing and posture care with safety first.", hi: "पेल्विक फ्लोर/गर्भावस्था संबंधित समस्या में हल्की मजबूती, सांस और मुद्रा देखभाल सुरक्षा के साथ चाहिए।", precEn: "Avoid heavy lifting and breath-holding strain; stop and contact clinic for bleeding, severe pain or reduced baby movement.", precHi: "भारी उठाना और सांस रोककर ज़ोर लगाने से बचें; रक्तस्राव, तेज़ दर्द या बच्चे की गति कम हो तो तुरंत संपर्क करें।", recEn: "Gradual improvement over weeks with guided program.", recHi: "मार्गदर्शित कार्यक्रम से सप्ताहों में धीरे-धीरे सुधार होता है।" },
        { match: /(spinal cord|sci|myelopathy|neuropathy|diabetic foot|amputation|burn|lymphedema|swelling limb)/i, en: "This condition needs careful skin, circulation, strength and mobility care with regular monitoring.", hi: "इस स्थिति में त्वचा, रक्त प्रवाह, ताकत और गतिशीलता की सावधान देखभाल व नियमित निगरानी चाहिए।", precEn: "Daily skin/foot check, pressure relief, report wound/redness/fever immediately, assistive device as advised.", precHi: "रोज़ त्वचा/पैर जांच, दबाव राहत, घाव/लालिमा/बुखार तुरंत बताएँ, सलाह अनुसार सहायक उपकरण।", recEn: "Long-term rehabilitation with staged goals.", recHi: "चरणबद्ध लक्ष्यों के साथ दीर्घकालिक पुनर्वास।" },
        { match: /(respiratory|copd|asthma|breathing|cardiac|heart)/i, en: "Breathing/cardiac rehabilitation improves stamina with graded walking, breathing exercises and energy pacing.", hi: "सांस/हृदय पुनर्वास क्रमिक चलना, सांस व्यायाम और ऊर्जा संतुलन से सहनशक्ति बढ़ाता है।", precEn: "Stop and seek urgent care for chest pain, severe breathlessness or dizziness; follow doctor medicine advice.", precHi: "सीने दर्द, तेज़ सांस फूलना या चक्कर पर रुककर तुरंत चिकित्सा लें; डॉक्टर की दवा सलाह मानें।", recEn: "Stamina builds over 6-12 weeks of graded activity.", recHi: "क्रमिक गतिविधि से 6-12 सप्ताह में सहनशक्ति बनती है।" },
        { match: /(thoracic|posture|upper back|kyphosis|scoliosis|desk|ergonomic)/i, en: "Thoracic/posture problems cause mid-back stiffness and shoulder ache from prolonged sitting and weak back muscles.", hi: "पीठ के ऊपरी भाग/मुद्रा समस्या में लंबे बैठने और कमज़ोर पीठ मांसपेशियों से जकड़न और कंधे दर्द होता है।", precEn: "Desk/screen ergonomics, stand and move every 40 minutes, thoracic mobility and scapular strengthening.", precHi: "डेस्क/स्क्रीन व्यवस्था, हर 40 मिनट खड़े होकर चलें, पीठ गति और कंधे की हड्डी मजबूती।", recEn: "Often improves in 4-8 weeks with posture habits.", recHi: "अक्सर 4-8 सप्ताह मुद्रा आदतों से सुधार होता है।" },
        { match: /(muscle strain|sprain|contusion|quad strain|hamstring|calf strain|groin strain)/i, en: "Muscle strain/sprain is fibre injury from sudden load, causing pain, swelling and weakness in the part.", hi: "मांसपेशी खिंचाव/मोच अचानक भार से रेशे चोट है, उस हिस्से में दर्द, सूजन और कमज़ोरी होती है।", precEn: "Ice and rest first 48 hours, then gradual loading; avoid stretching aggressively early.", precHi: "पहले 48 घंटे बर्फ और आराम, फिर धीरे-धीरे भार; शुरुआत में ज़ोरदार खिंचाव न करें।", recEn: "Mild strains improve in 2-4 weeks; larger tears take longer.", recHi: "हल्का खिंचाव 2-4 सप्ताह में सुधरता है; बड़ा फटाव अधिक समय लेता है।" },
        { match: /(tmj|jaw)/i, en: "Jaw/TMJ problems cause jaw pain, clicking and difficulty opening the mouth or chewing.", hi: "जबड़े/TMJ समस्या में जबड़े दर्द, आवाज़ और मुंह खोलने/चबाने में कठिनाई होती है।", precEn: "Soft diet, avoid wide yawning and gum chewing, jaw rest position tongue on palate.", precHi: "नरम भोजन, बड़ा मुंह खोलने और च्युइंग गम से बचें, जीभ तालु पर रखकर जबड़ा आराम स्थिति।", recEn: "Often improves in 4-6 weeks with habits and exercises.", recHi: "अक्सर 4-6 सप्ताह आदतों और व्यायाम से सुधार होता है।" }
    ];
    function conditionGroupOf(diag) {
        return CONDITION_GROUPS.find(g => diag && g.match.test(diag)) || null;
    }

    const prismSmart2Memory = { symptom: null, topic: null, pendingClarify: null };

    function smart2Norm(q) {
        let t = smartNorm(q);
        const extra = [
            [/\b(neend|sona|sone|sleep|sleeping|takiya|pillow|karwat)\b/g, ' sleep '],
            [/\b(seedhi|seedhiyan|stairs|stair|chadhna|utarna)\b/g, ' stairs '],
            [/\b(wazan|bhaari|bhari|weight uthana|lifting|lift karna|saman uthana)\b/g, ' lifting '],
            [/\b(drive|driving|gaadi|gadi|bike|scooter|car chalana)\b/g, ' driving '],
            [/\b(desk|office|computer|laptop|kursi|chair|baithna|baith kar|posture)\b/g, ' desk posture '],
            [/\b(tel|oil|maalish|malish|massage)\b/g, ' massage '],
            [/\b(belt|collar|support|brace|bandage|crepe)\b/g, ' support belt '],
            [/\b(khana|diet|protein|calcium|vitamin|doodh|anda|paneer)\b/g, ' diet '],
            [/\b(cigarette|smoking|sharab|alcohol|tambaku)\b/g, ' smoking alcohol '],
            [/\b(pregnant|pregnancy|garbh|bachcha pet)\b/g, ' pregnancy '],
            [/\b(progress|pragati|improvement|sudhar|behtar ho raha|fayda ho raha)\b/g, ' progress '],
            [/\b(aaj kya|today plan|aaj ka plan|kya karu aaj|routine batao)\b/g, ' today plan '],
            [/\b(badhau|badhaun|increase karu|progression|level up|zyada karu exercise)\b/g, ' progression '],
            [/\b(miss ho gaya|missed|chhoot gaya|nahi aa paya|session miss|gap ho gaya)\b/g, ' missed session '],
            [/\b(package khatm|package khatam|renew|renewal|package finish|session khatm)\b/g, ' package ending '],
            [/\b(uske liye|iske liye|for that|usme kya)\b/g, ' for that '],
            [/\b(nahi hai|nahi ho raha|no pain|dard nahi)\b/g, ' no pain '],
            [/\b(sirf|only|bas)\b/g, ' only ']
        ];
        extra.forEach(([r, v]) => { t = t.replace(r, v); });
        return t.replace(/\s+/g, ' ').trim();
    }

    function smart2Answer(query, ctx, isHi) {
        const raw = String(query || '');
        const t = smart2Norm(raw);
        const diag = (ctx && ctx.diagnosis) ? String(ctx.diagnosis) : '';
        const grp = conditionGroupOf(diag);
        const contactLine = isHi
            ? `\n\n**क्लिनिक संपर्क:** ${CLINIC_CONTACT.phoneDisplay} (कॉल / व्हाट्सएप)।`
            : `\n\n**Clinic Contact:** ${CLINIC_CONTACT.phoneDisplay} (call / WhatsApp).`;
        const done = (intent, title, text, acts) => {
            prismSmartMemory.lastIntent = intent;
            prismSmart2Memory.topic = intent;
            return { title, text, actions: smartActions(isHi, acts || ['condition', 'exercises', 'contact']) };
        };
        const L = (en, hi) => isHi ? hi : en;

        if (/(chest breath|bladder|bowel|peshab|urine|saddle)/.test(t) && /(pain|breath|ruk|leak|numb|control)/.test(t)) return null;

        // Multi-intent: split on aur/and/also when two known intents present
        const parts = raw.split(/\s+(?:aur|and|also|plus)\s+/i).map(s => s.trim()).filter(s => s.length > 3);
        if (parts.length >= 2 && !prismSmart2Memory._inMulti) {
            const answers = [];
            prismSmart2Memory._inMulti = true;
            try {
                for (const p of parts.slice(0, 2)) {
                    const ci = conditionIntentOf(p);
                    const a = ci ? simpleConditionAnswer(ci, ctx, isHi) : (smart2Answer(p, ctx, isHi) || smartAnswer(p, ctx, isHi));
                    if (a && a.text) answers.push(a);
                }
            } catch (e) {}
            prismSmart2Memory._inMulti = false;
            if (answers.length >= 2) {
                return { title: L('ℹ️ Your Questions', 'ℹ️ आपके प्रश्न'), text: answers.map(a => a.text).join('\n\n---\n\n'), actions: smartActions(isHi, ['exercises', 'precaution', 'contact']) };
            }
        }

        // Clarification answer follow-up
        if (prismSmart2Memory.pendingClarify && /(subah|morning|raat|night|exercise ke baad|after exercise|chalne|walking|baithne|sitting|hamesha|always)/.test(t)) {
            const when = t;
            prismSmart2Memory.pendingClarify = null;
            prismSmart2Memory.symptom = 'pain';
            return done('symptom', L('🩺 Pain Guidance', '🩺 दर्द मार्गदर्शन'),
                L(`Thank you for telling. Pain mainly ${/morning/.test(when) ? 'in the morning usually means stiffness — gentle movement and warm pack help' : /exercise/.test(when) ? 'after exercise — keep pain within 2 out of 10 and halve the amount next time' : 'with activity — pace your work, take breaks, and do your prescribed exercises'}. ${grp ? grp.precEn : 'Do only prescribed exercises and avoid heavy loading.'} Contact the clinic if pain keeps increasing, disturbs sleep, or numbness/weakness appears.`,
                  `बताने के लिए धन्यवाद। ${/morning/.test(when) ? 'सुबह का दर्द आमतौर पर जकड़न होता है — हल्की गति और गरम सेंक मदद करता है।' : /exercise/.test(when) ? 'व्यायाम के बाद दर्द — दर्द 2/10 के अंदर रखें और अगली बार मात्रा आधी करें।' : 'गतिविधि के साथ दर्द — काम धीरे करें, विराम लें और बताए गए व्यायाम करें।'} ${grp ? grp.precHi : 'केवल बताए गए व्यायाम करें और भारी भार से बचें।'} दर्द बढ़ता रहे, नींद खराब हो, या सुन्नता/कमज़ोरी आए तो क्लिनिक से संपर्क करें।`) + contactLine,
                ['sek', 'precaution', 'contact']);
        }

        // Negation: no pain, only stiffness etc.
        if (/no pain/.test(t) && /stiffness/.test(t)) {
            prismSmart2Memory.symptom = 'stiffness';
            return done('symptom', L('🦴 Stiffness Without Pain', '🦴 बिना दर्द जकड़न'),
                L(`Good that there is no pain — only stiffness means the joint/muscle needs regular gentle movement. Do your prescribed mobility exercises daily, warm pack before exercise can help, and do not force the stretch. ${grp ? grp.precEn : ''}`,
                  `अच्छा है कि दर्द नहीं है — केवल जकड़न का मतलब है जोड़/मांसपेशी को नियमित हल्की गति चाहिए। रोज़ बताए गए गति व्यायाम करें, व्यायाम से पहले गरम सेंक मदद कर सकता है, ज़बरदस्ती न खींचें। ${grp ? grp.precHi : ''}`) + contactLine,
                ['exercises', 'sek', 'contact']);
        }

        // Vague pain -> clarification chips
        if (/^(pain hai|pain|dard hai|dard ho raha hai|pain ho raha hai)$/.test(t) || (t.split(' ').length <= 3 && /pain/.test(t) && !/(increased|morning|exercise|chest)/.test(t))) {
            prismSmart2Memory.pendingClarify = 'pain';
            return { title: L('🩺 Tell Me More', '🩺 थोड़ा और बताइए'),
                text: L(`I understand you have pain. To guide you correctly, please tell me: is the pain more in the morning, after exercise, while walking, or while sitting? Tap an option below or type your answer.`,
                        `समझ गया, आपको दर्द है। सही मार्गदर्शन के लिए बताइए: दर्द सुबह अधिक है, व्यायाम के बाद, चलते समय, या बैठते समय? नीचे विकल्प दबाएँ या लिखकर भेजें।`),
                actions: [
                    { label: L('🌅 Morning', '🌅 सुबह'), onclick: "PrismAI.ask('Pain is more in the morning')" },
                    { label: L('🏋️ After Exercise', '🏋️ व्यायाम के बाद'), onclick: "PrismAI.ask('Pain after exercise')" },
                    { label: L('🚶 While Walking', '🚶 चलते समय'), onclick: "PrismAI.ask('Pain while walking')" }
                ] };
        }

        // Personal progress / today plan / progression / missed / package ending
        if (/\bprogress\b/.test(t) && !/progression/.test(t)) {
            const att = ctx.attendedCount || 0, rem = ctx.remainingSessions, last = ctx.latestVisitDate || '';
            const rows = smartExerciseRows(ctx);
            return done('progress', L('📈 Your Progress', '📈 आपकी प्रगति'),
                L(`For **${diag || 'your condition'}**, you have completed **${att} sessions**${last ? `, last session on **${last}**` : ''}. **Sessions remaining: ${rem}**. You have **${rows.length} prescribed home exercises** — doing them daily is the biggest reason for progress. ${grp ? grp.recEn : 'Improvement is gradual over weeks.'} Please come for **review after 2 weeks** so we can measure pain, movement and strength and update your plan. Tell me: is your pain less than before, same, or more?`,
                  `**${diag || 'आपकी स्थिति'}** के लिए आपके **${att} सेशन** हो चुके हैं${last ? `, अंतिम सेशन **${last}**` : ''}। **बचे हुए सेशन: ${rem}**। आपके **${rows.length} घरेलू व्यायाम** बताए गए हैं — रोज़ करना ही प्रगति का सबसे बड़ा कारण है। ${grp ? grp.recHi : 'सुधार सप्ताहों में धीरे-धीरे होता है।'} **2 सप्ताह बाद** समीक्षा में दर्द, गति और ताकत मापकर योजना आगे बढ़ाएँगे। बताइए: दर्द पहले से कम है, उतना ही है, या अधिक?`) + contactLine,
                ['exercises', 'sessions', 'contact']);
        }
        if (/today plan/.test(t)) {
            const rows = smartExerciseRows(ctx);
            const list = rows.slice(0, 6).map((r, i) => `${i + 1}. ${r.name}${r.freq ? ' — ' + r.freq : ''}`).join('\n');
            return done('today', L('✅ Today\'s Plan', '✅ आज की योजना'),
                L(`**Today for ${diag || 'your condition'}:**\n1. Check your pain (0-10) before starting.\n2. Do your exercises slowly:\n${list || 'Open the Exercises tab to see your list.'}\n3. ${grp ? grp.precEn : 'Avoid heavy loading and sudden jerky movements.'}\n4. Walk gently for 10-20 minutes if pain allows.\nStop any exercise if pain rises above 2 out of 10.`,
                  `**आज ${diag || 'आपकी स्थिति'} के लिए:**\n1. शुरू करने से पहले दर्द (0-10) देखें।\n2. व्यायाम धीरे-धीरे करें:\n${list || 'सूची के लिए Exercises टैब खोलें।'}\n3. ${grp ? grp.precHi : 'भारी भार और अचानक झटके से बचें।'}\n4. दर्द अनुमति दे तो 10-20 मिनट हल्का चलें।\nदर्द 2/10 से अधिक बढ़े तो वह व्यायाम रोक दें।`) + contactLine,
                ['exercises', 'precaution', 'contact']);
        }
        if (/progression/.test(t) || (/exercise/.test(t) && /(increase|badhana|level)/.test(t))) {
            return done('progression', L('📶 Increasing Exercise', '📶 व्यायाम बढ़ाना'),
                L(`Increase exercise only when: pain during exercise stays within 2 out of 10, no extra pain/swelling next morning, and the current level feels easy for 3-4 days. Then increase slowly — a few more repetitions or slightly more resistance, one change at a time. Do not jump levels on your own after surgery/fracture; progression will be decided at your **review after 2 weeks** or in session.`,
                  `व्यायाम तभी बढ़ाएँ जब: व्यायाम में दर्द 2/10 के अंदर रहे, अगली सुबह अतिरिक्त दर्द/सूजन न हो, और वर्तमान स्तर 3-4 दिन आसान लगे। फिर धीरे बढ़ाएँ — कुछ बार अधिक या हल्का अधिक प्रतिरोध, एक बार में एक बदलाव। ऑपरेशन/फ्रैक्चर के बाद अपने आप स्तर न बढ़ाएँ; प्रगति **2 सप्ताह बाद** समीक्षा या सेशन में तय होगी।`) + contactLine,
                ['exercises', 'precaution', 'contact']);
        }
        if (/missed session/.test(t)) {
            return done('missed', L('📅 Missed Session', '📅 सेशन छूट गया'),
                L(`No problem — one missed session does not spoil recovery. Continue home exercises gently, do not double the exercise to compensate, and come for your next session as planned. If you have missed many days, inform the clinic on WhatsApp so we can reschedule and check your progress.`,
                  `कोई बात नहीं — एक सेशन छूटने से रिकवरी खराब नहीं होती। घर के व्यायाम हल्के जारी रखें, भरपाई के लिए दोगुना व्यायाम न करें, और अगले सेशन पर आएं। कई दिन छूट गए हों तो व्हाट्सएप पर क्लिनिक को बताएँ ताकि समय बदलकर प्रगति देख सकें।`) + contactLine,
                ['contact', 'exercises']);
        }
        if (/package ending|money ending|money khatm/.test(t)) {
            const rem = ctx.remainingSessions, wal = ctx.walletBalance || '₹0', due = ctx.outstandingDue || '₹0';
            return done('package', L('💳 Package Renewal', '💳 पैकेज नवीनीकरण'),
                L(`Your **sessions remaining: ${rem}**, wallet **${wal}**, due **${due}**. Do not stop treatment suddenly when the package ends — at your review we will check progress and suggest whether you need more sessions, a maintenance home program, or discharge. For renewal and current offers, call or WhatsApp the clinic.`,
                  `आपके **बचे हुए सेशन: ${rem}**, वॉलेट **${wal}**, बकाया **${due}**। पैकेज खत्म होते ही इलाज अचानक न रोकें — समीक्षा में प्रगति देखकर बताएंगे कि और सेशन चाहिए, घर का रखरखाव कार्यक्रम, या छुट्टी। नवीनीकरण और वर्तमान ऑफर के लिए क्लिनिक को कॉल या व्हाट्सएप करें।`) + contactLine,
                ['contact', 'sessions']);
        }
        if (/pain/.test(t) && /(kab kam|kam kab|when.*reduce|reduce kab|theek kab)/.test(t)) {
            return done('recovery', L('⏳ When Will Pain Reduce', '⏳ दर्द कब कम होगा'),
                L(`In **${diag || 'your condition'}**, ${grp ? grp.recEn : 'pain usually reduces gradually over a few weeks with regular sessions and home exercises.'} Pain often reduces first at rest, then during activity. Keep exercises within 2 out of 10 pain and come for **review after 2 weeks**. If pain is increasing week by week, contact the clinic earlier.`,
                  `**${diag || 'आपकी स्थिति'}** में, ${grp ? grp.recHi : 'नियमित सेशन और घर व्यायाम से दर्द आमतौर पर कुछ सप्ताहों में धीरे-धीरे कम होता है।'} दर्द पहले आराम में, फिर गतिविधि में कम होता है। व्यायाम दर्द 2/10 के अंदर रखें और **2 सप्ताह बाद** समीक्षा पर आएं। दर्द सप्ताह दर सप्ताह बढ़े तो पहले संपर्क करें।`) + contactLine,
                ['precaution', 'exercises', 'contact']);
        }

        // Lifestyle intents
        if (/sleep/.test(t)) return done('sleep', L('🛏️ Sleeping Position', '🛏️ सोने की मुद्रा'),
            L(`For **${diag || 'your condition'}**: ${grp ? grp.precEn : 'Sleep on a firm mattress with a pillow that keeps neck and spine straight.'} Generally: side-lying with pillow between knees helps back/hip; back-lying with pillow under knees unloads the spine; avoid sleeping on the painful shoulder; use a thin neck-support pillow, not double pillows. Morning pain/stiffness that eases in 30 minutes is common; night pain that keeps worsening should be told at review.`,
              `**${diag || 'आपकी स्थिति'}** के लिए: ${grp ? grp.precHi : 'मज़बूत गद्दे पर सोएं, तकिया गर्दन और रीढ़ सीधी रखे।'} सामान्यतः: करवट लेकर घुटनों के बीच तकिया कमर/कूल्हे में मदद करता है; पीठ के बल घुटनों के नीचे तकिया रीढ़ का भार घटाता है; दर्द वाले कंधे पर न सोएं; पतला गर्दन सहारा तकिया लें, दोहरा तकिया नहीं। सुबह दर्द/जकड़न 30 मिनट में घटे तो सामान्य है; रात दर्द बढ़ता रहे तो समीक्षा में बताएँ।`) + contactLine,
            ['precaution', 'contact']);
        if (/stairs/.test(t)) return done('stairs', L('🪜 Stairs', '🪜 सीढ़ी'),
            L(`Use the railing, go one step at a time, and lead with the stronger leg going up and the painful leg first coming down, unless your therapist taught otherwise. Avoid carrying heavy loads on stairs. If knee/hip pain rises above 2 out of 10, reduce stair trips and tell us at review.`,
              `रेलिंग पकड़ें, एक-एक सीढ़ी चलें, ऊपर जाते समय मज़बूत पैर पहले और नीचे आते समय दर्द वाला पैर पहले रखें, जब तक थेरेपिस्ट ने अलग न सिखाया हो। सीढ़ी पर भारी सामान न ले जाएं। घुटने/कूल्हे दर्द 2/10 से अधिक बढ़े तो सीढ़ी कम करें और समीक्षा में बताएँ।`) + contactLine,
            ['precaution', 'exercises']);
        if (/lifting/.test(t)) return done('lifting', L('🏋️ Lifting Weight', '🏋️ वजन उठाना'),
            L(`Avoid heavy lifting until cleared. For light objects: keep them close to the body, bend knees not waist, do not twist while lifting, and split load into smaller parts. Stop if pain shoots or rises above 2 out of 10.`,
              `मंज़ूरी तक भारी वजन न उठाएँ। हल्की चीज़ों के लिए: शरीर के पास रखें, कमर नहीं घुटने मोड़ें, उठाते समय न मुड़ें, भार छोटे हिस्सों में बाँटें। दर्द दौड़े या 2/10 से अधिक बढ़े तो रुक जाएं।`) + contactLine,
            ['precaution', 'contact']);
        if (/driving/.test(t)) return done('driving', L('🚗 Driving', '🚗 गाड़ी चलाना'),
            L(`Drive only when you can sit comfortably, turn to check mirrors, and react quickly without severe pain. Start with short drives, keep seat support for your back/neck, and take breaks every 30-40 minutes. Do not drive with severe vertigo, strong sedating medicine, or after surgery until your doctor clears you.`,
              `गाड़ी तभी चलाएँ जब आराम से बैठ सकें, शीशा देखने मुड़ सकें और तेज़ दर्द बिना तुरंत प्रतिक्रिया दे सकें। छोटी दूरी से शुरू करें, पीठ/गर्दन सहारा रखें, हर 30-40 मिनट विराम लें। तेज़ चक्कर, नींद वाली दवा, या ऑपरेशन के बाद डॉक्टर मंज़ूरी बिना गाड़ी न चलाएँ।`) + contactLine,
            ['precaution', 'contact']);
        if (/desk posture/.test(t)) return done('posture', L('💺 Desk Posture', '💺 डेस्क मुद्रा'),
            L(`Screen at eye level, feet flat, back supported, elbows near body at about 90 degrees, and stand/walk for 2 minutes every 40 minutes. Keep phone at eye level instead of bending the neck down. ${grp ? grp.precEn : ''}`,
              `स्क्रीन आँख के स्तर पर, पैर सपाट, पीठ सहारा, कोहनी शरीर के पास लगभग 90 डिग्री, और हर 40 मिनट 2 मिनट खड़े होकर चलें। गर्दन झुकाने की जगह फोन आँख के स्तर पर रखें। ${grp ? grp.precHi : ''}`) + contactLine,
            ['exercises', 'precaution']);
        if (/sek/.test(t) && /(garam|thanda|ice|heat|warm|cold|kaunsa|which|better)/.test(t)) return null; // existing detailed ice/heat guide
        if (/massage/.test(t)) return done('massage', L('💆 Oil / Massage', '💆 तेल / मालिश'),
            L(`Gentle oil application for comfort is fine, but avoid deep/forceful massage on a fresh injury, swollen joint, fracture area, calf swelling, or numb area. Massage does not replace exercise and strengthening. Stop if pain or swelling increases after massage.`,
              `आराम के लिए हल्का तेल लगाना ठीक है, लेकिन ताज़ी चोट, सूजे जोड़, फ्रैक्चर जगह, पिंडली सूजन या सुन्न जगह पर गहरी/ज़ोरदार मालिश न करें। मालिश व्यायाम और मजबूती का विकल्प नहीं है। मालिश बाद दर्द/सूजन बढ़े तो रोक दें।`) + contactLine,
            ['sek', 'precaution']);
        if (/support belt/.test(t)) return done('support', L('🦺 Belt / Collar / Support', '🦺 बेल्ट / कॉलर / सपोर्ट'),
            L(`Belt, collar or brace should be used only for the time and purpose advised — usually short-term during activity, not all day, because muscles become weak with continuous support. Remove it for exercises unless told otherwise, and tell us at review if you feel dependent on it.`,
              `बेल्ट, कॉलर या ब्रेस केवल बताए समय और उद्देश्य के लिए उपयोग करें — आमतौर पर गतिविधि में थोड़े समय, पूरे दिन नहीं, क्योंकि लगातार सहारे से मांसपेशियां कमज़ोर होती हैं। अलग निर्देश न हो तो व्यायाम समय उतार दें, और निर्भरता लगे तो समीक्षा में बताएँ।`) + contactLine,
            ['precaution', 'contact']);
        if (/diet/.test(t)) return done('diet', L('🥗 Diet for Recovery', '🥗 रिकवरी के लिए भोजन'),
            L(`General guidance: enough protein (dal, paneer, egg, milk, soya, chicken/fish if you eat), calcium sources (milk, curd, ragi, sesame), vitamin D from sunlight and food, fruits/vegetables and enough water. Avoid excess sugar and smoking/alcohol, which slow healing. This is general information, not a personal diet prescription — for diabetes, kidney or other medical diet needs, ask your doctor.`,
              `सामान्य मार्गदर्शन: पर्याप्त प्रोटीन (दाल, पनीर, अंडा, दूध, सोया, खाते हों तो चिकन/मछली), कैल्शियम स्रोत (दूध, दही, रागी, तिल), धूप और भोजन से विटामिन D, फल/सब्ज़ी और पर्याप्त पानी। अधिक चीनी और धूम्रपान/शराब से बचें, ये ठीक होना धीमा करते हैं। यह सामान्य जानकारी है, व्यक्तिगत आहार निर्देश नहीं — मधुमेह, गुर्दा या अन्य चिकित्सा आहार के लिए डॉक्टर से पूछें।`) + contactLine,
            ['condition', 'contact']);
        if (/smoking alcohol/.test(t)) return done('habit', L('🚭 Smoking / Alcohol', '🚭 धूम्रपान / शराब'),
            L(`Smoking and excess alcohol slow bone, tendon and wound healing and can increase pain sensitivity. Reducing or stopping, especially after fracture/surgery, clearly helps recovery. If you need help to quit, tell the clinic or your doctor.`,
              `धूम्रपान और अधिक शराब हड्डी, नस और घाव ठीक होना धीमा करते हैं और दर्द संवेदनशीलता बढ़ा सकते हैं। कम करना या छोड़ना, विशेषकर फ्रैक्चर/ऑपरेशन बाद, रिकवरी में स्पष्ट मदद करता है। छोड़ने में मदद चाहिए तो क्लिनिक या डॉक्टर को बताएँ।`) + contactLine,
            ['contact', 'condition']);
        if (/pregnancy/.test(t)) return done('pregnancy', L('🤰 Pregnancy Caution', '🤰 गर्भावस्था सावधानी'),
            L(`In pregnancy, do only exercises specifically advised for you, avoid heavy lifting, breath-holding strain and lying flat on the back for long if uncomfortable. Stop and contact your doctor/clinic immediately for bleeding, severe abdominal/back pain, dizziness, or reduced baby movement.`,
              `गर्भावस्था में केवल विशेष रूप से बताए व्यायाम करें, भारी उठाना, सांस रोककर ज़ोर और असहज हो तो लंबे समय पीठ के बल लेटना टालें। रक्तस्राव, तेज़ पेट/कमर दर्द, चक्कर, या बच्चे की गति कम हो तो तुरंत डॉक्टर/क्लिनिक से संपर्क करें।`) + contactLine,
            ['contact', 'precaution']);

        // Follow-up referring to last symptom/topic: "uske liye kya karu"
        if (/for that/.test(t) || /^(kya karu|what should i do|uske liye kya karu)$/.test(t)) {
            if (prismSmart2Memory.symptom === 'stiffness') return done('symptom', L('🦴 For Stiffness', '🦴 जकड़न के लिए'),
                L(`For stiffness: gentle daily mobility exercises, warm pack before exercise, keep moving in small amounts through the day, and avoid long sitting. ${grp ? grp.precEn : ''}`,
                  `जकड़न के लिए: रोज़ हल्के गति व्यायाम, व्यायाम से पहले गरम सेंक, दिन भर थोड़ी-थोड़ी गति, लंबे बैठने से बचें। ${grp ? grp.precHi : ''}`) + contactLine, ['exercises', 'sek']);
            if (prismSmartMemory.exercise) return smartAnswer('more', ctx, isHi);
            return simpleConditionAnswer('precaution', ctx, isHi);
        }
        return null;
    }


    /* ========================================================================
     * UIFIX30 SMART LAYER ROUND 3 — intent scoring, daily coach, pain
     * check-in, condition phases, myths, report terms, emotional support,
     * short/detail, smart fallback. UI unchanged. Replies formal English /
     * Hindi (Devanagari) only; Hinglish understood as INPUT only.
     * ======================================================================== */
    const prismSmart3Memory = { lastAnswer: null, pendingPainCheck: false, lastPain: null, exerciseDoneToday: false };

    function smart3Norm(q) {
        let t = ' ' + smart2Norm(q) + ' ';
        const spell = [
            [/\b(exersize|excercise|exercize|exercies|kasarat|vyayaam)\b/g, ' exercise '],
            [/\b(physiotherpy|physiotherapi|fiziotherapy|physio therapy)\b/g, ' physiotherapy '],
            [/\b(precautionn|precausions|savdhani|savdhaniya|parhez|parhej)\b/g, ' precaution '],
            [/\b(sesions|sessons|sesion)\b/g, ' sessions '],
            [/\b(appointement|apointment|appoinment)\b/g, ' appointment '],
            [/\b(sholder|shouler|kandhe)\b/g, ' shoulder '],
            [/\b(ghutane|ghutno|knees|kne)\b/g, ' knee '],
            [/\b(kammar|kamr|peeth)\b/g, ' back '],
            [/\b(gardhan|gardan me|neckk)\b/g, ' neck '],
            [/\b(sujan|sujn|sweling|swellng)\b/g, ' swelling '],
            [/\b(stifness|stiffnes|akdan|jakdan)\b/g, ' stiffness '],
            [/\b(numbnes|sunapan|sunnata)\b/g, ' numbness '],
            [/\b(weekness|kamzori|kamjori)\b/g, ' weakness '],
            [/\b(mri|emri)\b/g, ' mri report '],
            [/\b(xray|x rey)\b/g, ' xray report '],
            [/\b(acl)\b/g, ' acl knee ligament '],
            [/\b(oa)\b/g, ' osteoarthritis knee oa '],
            [/\b(rom)\b/g, ' range of motion rom '],
            [/\b(vas)\b/g, ' pain score vas '],
            [/\b(tkr)\b/g, ' total knee replacement tkr '],
            [/\b(thr)\b/g, ' total hip replacement thr '],
            [/\b(pivd|lsrn|csrn)\b/g, ' disc nerve '],
            [/\b(bppv)\b/g, ' vertigo bppv ']
        ];
        spell.forEach(([r, v]) => { t = t.replace(r, v); });
        return t.replace(/\s+/g, ' ').trim();
    }

    // Weighted multi-signal intent scoring (not first-match).
    const SMART3_INTENTS = [
        { id: 'short', signals: [[/\b(short|chhota|chota|brief|2 line|do line|sankshep)\b/, 3], [/(short me|chhota batao|brief me)/, 3]] },
        { id: 'detail', signals: [[/\b(detail|vistar|vistaar|elaborate|full batao|poora batao|pura batao)\b/, 3], [/(detail me|vistar se)/, 3]] },
        { id: 'paincheck', signals: [[/दर्द जांच|दर्द जाँच/, 5], [/(pain check|dard check|pain score|vas|dard kitna hai check|mera dard check)/, 4], [/\b(check karo|check kar do)\b.*\b(pain|dard)\b/, 3]] },
        { id: 'exdone', signals: [[/(exercise kar liya|exercise kar li|exercise ho gaya|exercise done|workout done|vyayam kar liya|exercise complete|kar liya exercise)/, 5]] },
        { id: 'coach', signals: [[/(daily coach|coach|aaj ka plan|today plan|aaj kya karu|aaj kya karna|routine batao)/, 4], [/\b(good morning|good afternoon|good evening|namaste|namaskar|hello|hi|hey)\b/, 2]] },
        { id: 'phases', signals: [[/(phase|stage|early stage|middle stage|late stage|shuruaat me kya|baad me kya hoga)/, 3], [/(do s and don|dos and dont|kya karu kya na karu|kya kare kya na kare|milestone|timeline)/, 4]] },
        { id: 'myth', signals: [[/(myth|galatfehmi|bhram|suna hai ki|sach hai kya|zaroori hai kya|jaruri hai kya)/, 3], [/(bed rest|operation hi|mri zaroori|mri jaruri|exercise se dard badhega|dard badhe to band|band kar du exercise)/, 4]] },
        { id: 'reportterm', signals: [[/(disc bulge|bulge|osteophyte|effusion|tear grade|grade 1|grade 2|grade 3|vitamin d|vitamin b12|b12|degenerative|desiccation|stenosis|protrusion|extrusion|synovitis|bursitis report|report me likha|report mein likha|mri me|mri mein|xray me|xray mein)/, 4]] },
        { id: 'emotion', signals: [[/परेशान|मन नहीं|डर लग|चिंता|थक गया|थक गई|हार गया|उदास|रो रहा|रो रही|निराश/, 4], [/(pareshan|frustrated|frustration|demotivated|motivation nahi|mann nahi|man nahi|thak gaya|thak gayi|haar gaya|darr lag|dar lag|scared|afraid|chinta|tension ho|udaas|depressed|rone|ro raha|ro rahi|give up|chhod du|chod du|fayda nahi ho raha|koi fayda nahi)/, 4]] },
        { id: 'abbrev', signals: [[/(acl|tkr|thr|rom|vas|osteoarthritis).*(kya hai|matlab|meaning|full form|samjhao|what is)/, 4], [/(kya hai|matlab|meaning).*(acl|tkr|thr|rom|vas)/, 4]] }
    ];
    function smart3ScoreIntents(t) {
        return SMART3_INTENTS.map(it => {
            let score = 0;
            it.signals.forEach(([re, w]) => { if (re.test(t)) score += w; });
            return { id: it.id, score };
        }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
    }

    function smart3DaysSince(dateStr) {
        if (!dateStr) return null;
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return null;
        const now = new Date(); now.setHours(0, 0, 0, 0); d.setHours(0, 0, 0, 0);
        return Math.round((now - d) / 86400000);
    }

    function smart3Answer(query, ctx, isHi) {
        const raw = String(query || '');
        const t = smart3Norm(raw);
        const diag = (ctx && ctx.diagnosis) ? String(ctx.diagnosis) : '';
        const grp = (typeof conditionGroupOf === 'function') ? conditionGroupOf(diag) : null;
        const L = (en, hi) => isHi ? hi : en;
        const contactLine = L(`\n\n**Clinic Contact:** ${CLINIC_CONTACT.phoneDisplay} (call / WhatsApp).`,
                              `\n\n**क्लिनिक संपर्क:** ${CLINIC_CONTACT.phoneDisplay} (कॉल / व्हाट्सएप)।`);
        const done = (intent, title, text, acts, extra) => {
            prismSmartMemory.lastIntent = intent;
            prismSmart2Memory.topic = intent;
            const ans = Object.assign({ title, text, actions: smartActions(isHi, acts || ['condition', 'exercises', 'contact']) }, extra || {});
            if (!ans._short && !ans._detail) prismSmart3Memory.lastAnswer = ans;
            return ans;
        };

        // Safety: critical red flags -> existing triage handles.
        if (/(chest breath|bladder|bowel|peshab|urine|cauda|saddle|calf)/.test(t) && /(pain|breath|ruk|leak|numb|control|swelling|red|hot)/.test(t)) return null;

        const scored = smart3ScoreIntents(t + ' ' + raw.toLowerCase());
        if (/(detail|vistar|vistaar|विस्तार|poora batao|pura batao)/i.test(raw)) scored.unshift({ id: 'detail', score: 99 });
        if (/(short me|short mein|chhota batao|chota batao|संक्षेप)/i.test(raw)) scored.unshift({ id: 'short', score: 99 });
        const top = scored.length ? scored[0].id : null;
        const has = id => scored.some(s => s.id === id);

        // --- Short / detail of last answer ---
        if (top === 'short' || top === 'detail') {
            const last = prismSmart3Memory.lastAnswer;
            if (!last) return done('shortdetail', L('ℹ️ Short / Detail', 'ℹ️ संक्षेप / विवरण'),
                L(`Please ask your question first. After my answer, say "short" for a 2-line version or "detail" for the full explanation.`,
                  `पहले अपना प्रश्न पूछिए। मेरे उत्तर के बाद "संक्षेप" कहने पर 2 पंक्तियों में और "विस्तार" कहने पर पूरा विवरण मिलेगा।`),
                ['condition', 'exercises', 'contact']);
            if (top === 'short') {
                const clean = String(last.text).replace(/\*\*/g, '');
                const lines = clean.split('\n').map(s => s.trim()).filter(Boolean);
                const sents = clean.replace(/\n/g, ' ').split(/(?<=[।.])\s+/).filter(Boolean);
                const shortText = (sents.slice(0, 2).join(' ') || lines.slice(0, 2).join(' '));
                return done('short', last.title, shortText, ['condition', 'contact'], { _short: true });
            }
            const detailText = String(last.text) + L(
                `\n\n**In detail:** ${grp ? grp.en : 'Follow your prescribed exercises daily and increase slowly only when pain stays within 2 out of 10.'}\n**Precautions:** ${grp ? grp.precEn : 'Avoid heavy lifting and sudden jerky movements.'}\n**Next step:** Continue your plan, note your pain daily, and come for **review after 2 weeks**.`,
                `\n\n**विस्तार से:** ${grp ? grp.hi : 'रोज़ बताए गए व्यायाम करें और दर्द 2/10 के अंदर रहे तभी धीरे-धीरे बढ़ाएँ।'}\n**सावधानियां:** ${grp ? grp.precHi : 'भारी वजन और अचानक झटके वाले काम से बचें।'}\n**अगला कदम:** योजना जारी रखें, रोज़ दर्द नोट करें और **2 सप्ताह बाद** समीक्षा के लिए आएं।`) + contactLine;
            return done('detail', last.title, detailText, ['exercises', 'precaution', 'contact'], { _detail: true });
        }

        // --- Pain check-in: number reply or direct "pain 7" ---
        const painNumMatch = t.match(/(?:pain|dard)\s*(?:is|hai|=|:)?\s*(\d{1,2})\s*(?:\/\s*10|out of 10|number)?/) || (prismSmart3Memory.pendingPainCheck ? t.match(/^\s*(\d{1,2})\s*(?:\/\s*10)?\s*$/) : null);
        const _wasPendingPain = prismSmart3Memory.pendingPainCheck;
        if (_wasPendingPain && !(painNumMatch && /\d/.test(t))) prismSmart3Memory.pendingPainCheck = false;
        if ((top === 'paincheck' && !has('abbrev')) || (_wasPendingPain && painNumMatch) || (painNumMatch && /(pain|dard)/.test(t) && /\d/.test(t))) {
            const num = painNumMatch ? parseInt(painNumMatch[1], 10) : null;
            if (num === null || isNaN(num) || num > 10) {
                prismSmart3Memory.pendingPainCheck = true;
                return { title: L('🩺 Pain Check', '🩺 दर्द जांच'),
                    text: L(`Please tell me your pain right now on a scale of **0 to 10** — 0 means no pain, 10 means the worst pain. Tap an option below or type the number, for example "pain 4".`,
                            `कृपया अभी का दर्द **0 से 10** के पैमाने पर बताइए — 0 अर्थात बिल्कुल दर्द नहीं, 10 अर्थात सबसे अधिक दर्द। नीचे विकल्प दबाएँ या संख्या लिखें, जैसे "दर्द 4"।`),
                    actions: [
                        { label: L('🟢 Pain 0-2 (Mild)', '🟢 दर्द 0-2 (हल्का)'), onclick: "PrismAI.ask('My pain is 2 out of 10')" },
                        { label: L('🟡 Pain 3-5 (Moderate)', '🟡 दर्द 3-5 (मध्यम)'), onclick: "PrismAI.ask('My pain is 4 out of 10')" },
                        { label: L('🔴 Pain 6-10 (Severe)', '🔴 दर्द 6-10 (तेज़)'), onclick: "PrismAI.ask('My pain is 7 out of 10')" }
                    ] };
            }
            prismSmart3Memory.pendingPainCheck = false;
            prismSmart3Memory.lastPain = num;
            if (num <= 2) return done('paincheck', L('🟢 Pain ' + num + '/10 — Good', '🟢 दर्द ' + num + '/10 — अच्छा है'),
                L(`Pain **${num}/10** is in the safe zone. Continue your exercises as prescribed. You may increase slowly only if pain stays within 2 out of 10 and there is no extra pain next morning. Keep noting your pain daily.`,
                  `दर्द **${num}/10** सुरक्षित सीमा में है। बताए गए व्यायाम जारी रखें। दर्द 2/10 के अंदर रहे और अगली सुबह अतिरिक्त दर्द न हो, तभी धीरे-धीरे बढ़ाएँ। रोज़ दर्द नोट करते रहें।`),
                ['exercises', 'precaution']);
            if (num <= 5) return done('paincheck', L('🟡 Pain ' + num + '/10 — Reduce Load', '🟡 दर्द ' + num + '/10 — भार कम करें'),
                L(`Pain **${num}/10** means reduce today's load: do exercises at half quantity, slower, and stop any exercise that sharply increases pain. Use ice for fresh swelling or a warm pack for stiffness, 12-15 minutes. If pain stays above 5 for more than 2 days, contact the clinic.${contactLine}`,
                  `दर्द **${num}/10** का अर्थ है आज भार कम करें: व्यायाम आधी मात्रा में, धीरे-धीरे करें और जो व्यायाम दर्द तेज़ बढ़ाए उसे रोक दें। ताज़ी सूजन पर बर्फ या जकड़न पर गरम सेंक 12-15 मिनट करें। दर्द 2 दिन से अधिक 5 से ऊपर रहे तो क्लिनिक से संपर्क करें।${contactLine}`),
                ['sek', 'precaution', 'contact']);
            return done('paincheck', L('🔴 Pain ' + num + '/10 — Contact Clinic', '🔴 दर्द ' + num + '/10 — क्लिनिक से संपर्क करें'),
                L(`Pain **${num}/10** is high. Please stop exercises today, rest the part, and **contact the clinic today** so we can review your condition. Seek urgent care immediately if there is chest pain, breathlessness, new weakness/numbness, fever, or bladder/bowel problem.${contactLine}`,
                  `दर्द **${num}/10** अधिक है। कृपया आज व्यायाम रोक दें, उस भाग को आराम दें और **आज ही क्लिनिक से संपर्क करें** ताकि आपकी स्थिति की समीक्षा हो सके। सीने में दर्द, सांस फूलना, नई कमज़ोरी/सुन्नता, बुखार या पेशाब-शौच की समस्या हो तो तुरंत आपातकालीन सहायता लें।${contactLine}`),
                ['contact', 'precaution']);
        }

        // --- Exercise completed check-in ---
        if (has('exdone')) {
            prismSmart3Memory.exerciseDoneToday = true;
            const rows = smartExerciseRows(ctx);
            return { title: L('✅ Well Done', '✅ बहुत बढ़िया'),
                text: L(`Very good — completing your home exercises is the most important part of recovery${diag ? ' for **' + diag + '**' : ''}. ${rows.length ? 'You have **' + rows.length + ' prescribed exercises**; consistency matters more than quantity.' : ''}\n\n**Next step:** Tell me your pain now (0-10) so I can guide today's load correctly. Drink water, avoid heavy work for some time, and note any swelling or extra pain by tomorrow morning.`,
                        `बहुत बढ़िया — घर के व्यायाम पूरे करना${diag ? ' **' + diag + '** की' : ''} रिकवरी का सबसे महत्वपूर्ण भाग है। ${rows.length ? 'आपके **' + rows.length + ' निर्धारित व्यायाम** हैं; मात्रा से अधिक नियमितता महत्वपूर्ण है।' : ''}\n\n**अगला कदम:** अभी का दर्द (0-10) बताइए ताकि आज का भार सही बताया जा सके। पानी पिएं, कुछ समय भारी काम न करें और कल सुबह तक सूजन या अतिरिक्त दर्द पर ध्यान दें।`),
                actions: [
                    { label: L('🩺 Check My Pain', '🩺 मेरा दर्द जांचें'), onclick: "PrismAI.ask('Pain check')" },
                    { label: L('📈 My Progress', '📈 मेरी प्रगति'), onclick: "PrismAI.ask('How is my progress?')" },
                    { label: L('📞 Contact Clinic', '📞 क्लिनिक संपर्क'), onclick: "PrismAI.ask('Book / Contact clinic')" }
                ] };
        }

        // --- Long mixed sentence: combine top smart3 intent + delegated parts ---
        if (t.split(' ').length >= 10 && scored.length >= 1) {
            const parts = raw.split(/\s+(?:aur|and|also|plus|lekin|but)\s+/i).map(s => s.trim()).filter(s => s.length > 3);
            if (parts.length >= 2 && !prismSmart3Memory._inMulti) {
                const answers = [];
                prismSmart3Memory._inMulti = true;
                try {
                    for (const p of parts.slice(0, 3)) {
                        const a = smart3Answer(p, ctx, isHi) || smart2Answer(p, ctx, isHi) || smartAnswer(p, ctx, isHi) ||
                                  (conditionIntentOf(p) ? simpleConditionAnswer(conditionIntentOf(p), ctx, isHi) : null);
                        if (a && a.text && !answers.some(x => x.text === a.text)) answers.push(a);
                    }
                } catch (e) {}
                prismSmart3Memory._inMulti = false;
                if (answers.length >= 2) return done('multi3', L('ℹ️ Your Questions', 'ℹ️ आपके प्रश्न'),
                    answers.map(a => a.text).join('\n\n---\n\n'), ['exercises', 'precaution', 'contact']);
            }
        }

        // --- Abbreviations ---
        if (has('abbrev')) {
            const abbr = [
                [/\bacl\b/, L('**ACL** means Anterior Cruciate Ligament — an important ligament inside the knee that keeps it stable during turning and sports movements.', '**ACL** का अर्थ है Anterior Cruciate Ligament — घुटने के अंदर का महत्वपूर्ण लिगामेंट जो मुड़ने और खेल की गतिविधियों में घुटने को स्थिर रखता है।')],
                [/\btkr\b|total knee replacement/, L('**TKR** means Total Knee Replacement — knee joint replacement surgery. After TKR, physiotherapy restores bending, straightening, walking and strength.', '**TKR** का अर्थ है Total Knee Replacement — घुटना जोड़ प्रत्यारोपण सर्जरी। TKR के बाद फिजियोथेरेपी से घुटना मोड़ना, सीधा करना, चलना और ताकत वापस आती है।')],
                [/\bthr\b|total hip replacement/, L('**THR** means Total Hip Replacement — hip joint replacement surgery. Physiotherapy after THR restores walking, strength and safe daily movement.', '**THR** का अर्थ है Total Hip Replacement — कूल्हा जोड़ प्रत्यारोपण सर्जरी। THR के बाद फिजियोथेरेपी से चलना, ताकत और सुरक्षित दैनिक गति वापस आती है।')],
                [/\brom\b|range of motion/, L('**ROM** means Range of Motion — how much a joint can move, measured in degrees. AROM is movement by yourself; PROM is movement with help.', '**ROM** का अर्थ है Range of Motion — जोड़ कितना हिल सकता है, डिग्री में मापा जाता है। AROM स्वयं की गति है; PROM सहायता से की गई गति है।')],
                [/\bvas\b|pain score/, L('**VAS** is the pain score from 0 to 10 — 0 means no pain and 10 means the worst pain. We use it to track your progress.', '**VAS** दर्द का 0 से 10 तक का स्कोर है — 0 अर्थात दर्द नहीं और 10 अर्थात सबसे अधिक दर्द। इससे आपकी प्रगति देखी जाती है।')],
                [/osteoarthritis|\boa\b/, L('**OA** means Osteoarthritis — gradual wear of joint cartilage causing pain and stiffness, commonly in the knee. Exercise and weight care are its main treatment.', '**OA** का अर्थ है Osteoarthritis — जोड़ की कार्टिलेज का धीरे-धीरे घिसना, जिससे दर्द और जकड़न होती है, प्रायः घुटने में। व्यायाम और वजन नियंत्रण इसका मुख्य उपचार है।')]
            ];
            const hit = abbr.find(([re]) => re.test(t));
            if (hit) return done('abbrev', L('ℹ️ Meaning', 'ℹ️ अर्थ'), hit[1] + contactLine, ['condition', 'exercises', 'contact']);
        }

        // --- Report / test terms ---
        if (has('reportterm')) {
            const terms = [
                [/disc bulge|bulge|protrusion/, L('**Disc bulge** means the cushion between spine bones has pushed out slightly. It is very common and often improves with physiotherapy, posture care and exercises. It does not always mean surgery.', '**डिस्क बल्ज** का अर्थ है रीढ़ की हड्डियों के बीच की गद्दी थोड़ी बाहर निकल आई है। यह बहुत सामान्य है और प्रायः फिजियोथेरेपी, मुद्रा सुधार और व्यायाम से ठीक होता है। इसका अर्थ हमेशा सर्जरी नहीं होता।')],
                [/extrusion|sequestration/, L('**Disc extrusion** means disc material has come out more than a bulge and may press a nerve. Treatment depends on pain, weakness and examination — your doctor will interpret it with your symptoms.', '**डिस्क एक्सट्रूज़न** का अर्थ है डिस्क का भाग बल्ज से अधिक बाहर आया है और तंत्रिका दबा सकता है। उपचार दर्द, कमज़ोरी और जांच पर निर्भर करता है — डॉक्टर आपके लक्षणों के साथ रिपोर्ट समझाएंगे।')],
                [/osteophyte/, L('**Osteophyte** means a small extra bone growth at the joint edge, seen with wear and tear. It is common with age; exercise, strength and posture care help the pain.', '**ऑस्टियोफाइट** का अर्थ है जोड़ के किनारे छोटी अतिरिक्त हड्डी बढ़ना, जो घिसावट में दिखता है। यह उम्र के साथ सामान्य है; व्यायाम, ताकत और मुद्रा सुधार से दर्द में मदद मिलती है।')],
                [/effusion/, L('**Effusion** means extra fluid inside a joint, usually due to irritation or injury. Rest, ice and graded exercise help; if the joint is hot, red or fever is present, contact the clinic promptly.', '**एफ्यूज़न** का अर्थ है जोड़ के अंदर अतिरिक्त तरल, प्रायः जलन या चोट से। आराम, बर्फ और क्रमिक व्यायाम मदद करते हैं; जोड़ गरम, लाल हो या बुखार हो तो शीघ्र क्लिनिक से संपर्क करें।')],
                [/tear|grade/, L('**Tear grade** describes how much a tendon/ligament/meniscus is damaged — Grade 1 is mild strain, Grade 2 partial tear, Grade 3 complete tear. Many partial tears recover well with physiotherapy; your doctor decides based on examination.', '**टियर ग्रेड** बताता है कि टेंडन/लिगामेंट/मेनिस्कस कितना क्षतिग्रस्त है — ग्रेड 1 हल्का खिंचाव, ग्रेड 2 आंशिक टूटना, ग्रेड 3 पूर्ण टूटना। कई आंशिक टियर फिजियोथेरेपी से अच्छी तरह ठीक होते हैं; डॉक्टर जांच के आधार पर निर्णय लेते हैं।')],
                [/vitamin d|diet d\b/, L('**Vitamin D** helps bone and muscle strength. Low levels can cause body ache and weakness. Sunlight, diet and supplement only as advised by your doctor help; do not self-dose high strength tablets.', '**विटामिन D** हड्डी और मांसपेशी की ताकत के लिए आवश्यक है। कमी से शरीर दर्द और कमज़ोरी हो सकती है। धूप, भोजन और केवल डॉक्टर की सलाह से सप्लीमेंट लें; स्वयं अधिक मात्रा की गोली न लें।')],
                [/b12|vitamin b/, L('**Vitamin B12** is needed for nerves and blood. Low B12 can cause tingling, numbness and weakness. Diet and supplement as advised by your doctor correct it over weeks.', '**विटामिन B12** तंत्रिकाओं और रक्त के लिए आवश्यक है। कमी से झुनझुनाहट, सुन्नता और कमज़ोरी हो सकती है। भोजन और डॉक्टर की सलाह से सप्लीमेंट से यह कुछ सप्ताह में ठीक होता है।')],
                [/degenerative|desiccation|spondylosis/, L('**Degenerative / desiccation / spondylosis** means age-related wear and drying of discs/joints. It is common after middle age and is managed mainly with exercise, posture and activity, not bed rest.', '**डिजेनेरेटिव / डेसिकेशन / स्पॉन्डिलोसिस** का अर्थ है उम्र से जुड़ी डिस्क/जोड़ों की घिसावट और सूखना। यह मध्य आयु के बाद सामान्य है और मुख्यतः व्यायाम, मुद्रा और सक्रियता से संभलता है, बिस्तर आराम से नहीं।')],
                [/stenosis/, L('**Stenosis** means narrowing of the space for nerves in the spine, which can cause leg pain while walking. Physiotherapy, walking programme and posture care help; severe weakness needs prompt doctor review.', '**स्टेनोसिस** का अर्थ है रीढ़ में तंत्रिकाओं की जगह सिकुड़ना, जिससे चलते समय पैर दर्द हो सकता है। फिजियोथेरेपी, चलने का कार्यक्रम और मुद्रा सुधार मदद करते हैं; अधिक कमज़ोरी हो तो शीघ्र डॉक्टर समीक्षा आवश्यक है।')],
                [/synovitis|bursitis/, L('**Synovitis / bursitis** means inflammation of the joint lining or fluid sac, causing pain and swelling. Ice, load modification and graded exercise help it settle.', '**सिनोवाइटिस / बर्साइटिस** का अर्थ है जोड़ की झिल्ली या तरल थैली में सूजन, जिससे दर्द और सूजन होती है। बर्फ, भार सुधार और क्रमिक व्यायाम से यह शांत होता है।')]
            ];
            const hits = terms.filter(([re]) => re.test(t)).slice(0, 2);
            if (hits.length) return done('reportterm', L('📄 Report Explanation', '📄 रिपोर्ट की जानकारी'),
                hits.map(h => h[1]).join('\n\n') + L(`\n\n*This is general information only. Your treating doctor interprets the full report with your examination. Please bring the report to the clinic or send it on WhatsApp.*`,
                                                     `\n\n*यह केवल सामान्य जानकारी है। आपके उपचारक डॉक्टर जांच के साथ पूरी रिपोर्ट समझाते हैं। कृपया रिपोर्ट क्लिनिक लाएं या व्हाट्सएप पर भेजें।*`) + contactLine,
                ['condition', 'contact']);
        }

        // --- Myths ---
        if (has('myth')) {
            const myths = [
                [/bed rest|bistar|aaram hi|rest hi/, L('**Myth: Complete bed rest cures back/joint pain.** Truth: Short rest for 1-2 days in severe pain is fine, but long bed rest makes muscles weak and stiffness worse. Gentle movement and graded exercise recover faster.', '**भ्रम: पूरा बिस्तर आराम कमर/जोड़ दर्द ठीक करता है।** सत्य: तेज़ दर्द में 1-2 दिन आराम ठीक है, लेकिन लंबा बिस्तर आराम मांसपेशियां कमज़ोर और जकड़न अधिक करता है। हल्की गति और क्रमिक व्यायाम शीघ्र ठीक करते हैं।')],
                [/mri|report zaroori|report jaruri/, L('**Myth: MRI is always necessary.** Truth: MRI is needed only in selected cases — severe/progressive weakness, bladder-bowel problem, major injury, or pain not improving. Many MRI findings are normal age changes. Your doctor decides if MRI will change treatment.', '**भ्रम: MRI हमेशा आवश्यक है।** सत्य: MRI केवल चुनिंदा स्थितियों में आवश्यक है — अधिक/बढ़ती कमज़ोरी, पेशाब-शौच समस्या, बड़ी चोट, या दर्द न सुधरना। MRI की कई बातें उम्र के सामान्य परिवर्तन होती हैं। डॉक्टर तय करते हैं कि MRI से उपचार बदलेगा या नहीं।')],
                [/operation|surgery|oparation/, L('**Myth: Operation is the only treatment.** Truth: Most spine, shoulder and knee problems improve with physiotherapy, exercise and load care. Surgery is considered only for specific conditions or when proper conservative treatment fails. Never decide only from a report.', '**भ्रम: ऑपरेशन ही एकमात्र उपचार है।** सत्य: अधिकांश रीढ़, कंधा और घुटना समस्याएं फिजियोथेरेपी, व्यायाम और भार सुधार से सुधरती हैं। सर्जरी केवल विशेष स्थितियों में या उचित उपचार असफल होने पर विचार होती है। केवल रिपोर्ट से निर्णय न लें।')],
                [/exercise se|dard badhe|band kar|exercise se pain|pain badhega/, L('**Myth: If exercise causes any pain, stop forever.** Truth: Mild discomfort up to 2 out of 10 during exercise is acceptable. Reduce quantity if pain crosses that or stays increased next morning — do not stop movement completely. Sharp, shooting or increasing pain should be reported to the clinic.', '**भ्रम: व्यायाम से थोड़ा भी दर्द हो तो हमेशा के लिए बंद कर दें।** सत्य: व्यायाम में 2/10 तक हल्की असुविधा स्वीकार्य है। दर्द इससे अधिक हो या अगली सुबह बढ़ा रहे तो मात्रा कम करें — गति पूरी तरह बंद न करें। तेज़, चुभता या बढ़ता दर्द क्लिनिक को बताएं।')],
                [/garam|thanda|sek/, L('**Myth: Heat is always better than ice.** Truth: Ice suits fresh injury, swelling and flare-ups; heat suits old stiffness and muscle spasm. Using heat on fresh swelling can increase it.', '**भ्रम: गरम सेंक हमेशा बर्फ से बेहतर है।** सत्य: ताज़ी चोट, सूजन और अचानक दर्द बढ़ने पर बर्फ उपयुक्त है; पुरानी जकड़न और मांसपेशी ऐंठन पर गरम सेंक। ताज़ी सूजन पर गरम सेंक सूजन बढ़ा सकता है।')]
            ];
            const hit = myths.find(([re]) => re.test(t));
            if (hit) return done('myth', L('💡 Myth vs Truth', '💡 भ्रम और सत्य'), hit[1] + contactLine, ['condition', 'precaution', 'contact']);
            return done('myth', L('💡 Common Myths', '💡 सामान्य भ्रम'),
                L(`Common myths: complete bed rest cures pain; MRI is always necessary; operation is the only treatment; any pain during exercise means stop forever. In truth, graded movement, correct exercise and review guide recovery for most conditions. Ask me any one myth in detail.`,
                  `सामान्य भ्रम: पूरा बिस्तर आराम दर्द ठीक करता है; MRI हमेशा आवश्यक है; ऑपरेशन ही एकमात्र उपचार है; व्यायाम में थोड़ा दर्द हो तो हमेशा बंद कर दें। सत्य यह है कि अधिकांश स्थितियों में क्रमिक गति, सही व्यायाम और समीक्षा से रिकवरी होती है। किसी एक भ्रम के बारे में विस्तार से पूछिए।`) + contactLine,
                ['condition', 'precaution', 'contact']);
        }

        // --- Condition phases / do's and don'ts / milestones ---
        if (has('phases')) {
            const name = diag || L('your condition', 'आपकी स्थिति');
            return done('phases', L('📶 Recovery Phases', '📶 रिकवरी के चरण'),
                L(`**${name} — recovery phases:**\n• **Early phase:** Pain and swelling control, gentle movement, posture care. Goal: pain reduces at rest.\n• **Middle phase:** Range and strength building with progressive exercises. Goal: daily activities become easier.\n• **Late phase:** Balance, endurance and return to full activity/work. Goal: confidence without fear of pain.\n\n**Do:** Daily prescribed exercises, short frequent walks, correct posture, note pain 0-10.\n**Do not:** Heavy lifting, sudden jerky movement, long bed rest, copying others' exercises.\n\n${grp ? '**Precautions:** ' + grp.precEn + '\n' : ''}**Timeline:** ${grp ? grp.recEn : 'Improvement is gradual over weeks.'} Milestones are checked at **review after 2 weeks**.`,
                  `**${name} — रिकवरी के चरण:**\n• **प्रारंभिक चरण:** दर्द और सूजन नियंत्रण, हल्की गति, मुद्रा सुधार। लक्ष्य: आराम में दर्द कम हो।\n• **मध्य चरण:** क्रमिक व्यायाम से गति और ताकत बढ़ाना। लक्ष्य: रोज़ के काम आसान हों।\n• **अंतिम चरण:** संतुलन, सहनशक्ति और पूर्ण गतिविधि/कार्य पर वापसी। लक्ष्य: बिना डर आत्मविश्वास।\n\n**करें:** रोज़ निर्धारित व्यायाम, छोटी-छोटी बार-बार सैर, सही मुद्रा, दर्द 0-10 नोट करें।\n**न करें:** भारी वजन, अचानक झटका, लंबा बिस्तर आराम, दूसरों के व्यायाम की नकल।\n\n${grp ? '**सावधानियां:** ' + grp.precHi + '\n' : ''}**समय:** ${grp ? grp.recHi : 'सुधार कुछ सप्ताह में धीरे-धीरे होता है।'} **2 सप्ताह बाद** समीक्षा में प्रगति देखी जाती है।`),
                ['exercises', 'precaution', 'contact']);
        }

        // --- Emotional support ---
        if (has('emotion')) {
            const att = ctx.attendedCount || 0;
            return done('emotion', L('🤝 We Are With You', '🤝 हम आपके साथ हैं'),
                L(`I understand this is difficult, and feeling frustrated or worried during recovery is completely normal. Recovery is rarely a straight line — some days feel better, some days feel slow, but that does not mean treatment is failing.${att ? ` You have already completed **${att} sessions**; that consistency is real progress.` : ''}\n\n**One small step today:** Do just the easiest prescribed exercise once, slowly, and note your pain. Small daily steps build recovery.\n\nIf pain is severe, weakness/numbness is increasing, or you feel very distressed, please contact us — do not suffer silently.${contactLine}`,
                  `मैं समझता हूं यह कठिन है, और रिकवरी के दौरान निराशा या चिंता महसूस होना बिल्कुल सामान्य है। रिकवरी सीधी रेखा में नहीं होती — कुछ दिन बेहतर, कुछ दिन धीमे लगते हैं, लेकिन इसका अर्थ उपचार असफल होना नहीं है।${att ? ` आप **${att} सेशन** पूरे कर चुके हैं; यह नियमितता वास्तविक प्रगति है।` : ''}\n\n**आज एक छोटा कदम:** केवल सबसे आसान निर्धारित व्यायाम एक बार धीरे-धीरे करें और दर्द नोट करें। रोज़ के छोटे कदम रिकवरी बनाते हैं।\n\nदर्द तेज़ हो, कमज़ोरी/सुन्नता बढ़ रही हो या मन बहुत परेशान हो तो कृपया संपर्क करें — चुपचाप सहन न करें।${contactLine}`),
                ['exercises', 'contact']);
        }

        // --- Daily coach / greeting ---
        if (has('coach')) {
            const hour = new Date().getHours();
            const greet = hour < 12 ? L('Good morning', 'सुप्रभात') : (hour < 17 ? L('Good afternoon', 'नमस्कार') : L('Good evening', 'शुभ संध्या'));
            const rows = smartExerciseRows(ctx);
            const list = rows.slice(0, 6).map((r, i) => `${i + 1}. ${r.name}${r.freq ? ' — ' + r.freq : ''}`).join('\n');
            const gap = smart3DaysSince(ctx.latestVisitDate);
            const remNum = parseInt(String(ctx.remainingSessions || ''), 10);
            const notes = [];
            if (gap !== null && gap > 3) notes.push(L(`It has been **${gap} days** since your last session — restart gently today at half quantity, do not try to compensate in one day.`,
                                                       `अंतिम सेशन को **${gap} दिन** हो गए हैं — आज आधी मात्रा से हल्की शुरुआत करें, एक दिन में भरपाई का प्रयास न करें।`));
            if (!isNaN(remNum) && remNum <= 2) notes.push(L(`Your package is ending (**${remNum} sessions left**) — please plan renewal at your review so treatment does not stop suddenly.`,
                                                            `आपका पैकेज समाप्त होने वाला है (**${remNum} सेशन शेष**) — समीक्षा पर नवीनीकरण की योजना बनाएं ताकि उपचार अचानक न रुके।`));
            if (gap !== null && gap >= 14) notes.push(L(`Your **2-week review** is due — please contact the clinic to book it.`,
                                                        `आपकी **2 सप्ताह की समीक्षा** देय है — कृपया क्लिनिक से संपर्क करके समय लें।`));
            if (prismSmart3Memory.exerciseDoneToday) notes.push(L(`You have already completed today's exercises — well done. Rest, hydrate, and note tomorrow morning's pain.`,
                                                                    `आप आज के व्यायाम पूरे कर चुके हैं — बहुत बढ़िया। आराम करें, पानी पिएं और कल सुबह का दर्द नोट करें।`));
            const isGreetingOnly = t.split(' ').length <= 4 && !/(plan|coach|routine|aaj)/.test(t);
            return { title: L('🌿 Your Daily Coach', '🌿 आपका दैनिक मार्गदर्शक'),
                text: L(`${greet}${ctx.name ? ', **' + ctx.name + '**' : ''}. ${diag ? 'Your condition: **' + diag + '**.' : ''}\n\n**Today's plan:**\n1. Check pain (0-10) before starting.\n2. Exercises slowly, pain within 2/10:\n${list || 'Open the Exercises tab to see your prescribed list.'}\n3. ${grp ? grp.precEn : 'Avoid heavy lifting and sudden jerky movements.'}${notes.length ? '\n\n' + notes.join('\n') : ''}\n\nAfter exercises, tell me "exercise done" and your pain score.`,
                        `${greet}${ctx.name ? ', **' + ctx.name + '**' : ''}। ${diag ? 'आपकी स्थिति: **' + diag + '**।' : ''}\n\n**आज की योजना:**\n1. शुरू करने से पहले दर्द (0-10) देखें।\n2. व्यायाम धीरे-धीरे, दर्द 2/10 के अंदर:\n${list || 'निर्धारित सूची के लिए Exercises टैब खोलें।'}\n3. ${grp ? grp.precHi : 'भारी वजन और अचानक झटके वाले काम से बचें।'}${notes.length ? '\n\n' + notes.join('\n') : ''}\n\nव्यायाम के बाद मुझे "व्यायाम हो गया" और अपना दर्द स्कोर बताइए।`),
                actions: [
                    { label: L('🩺 Check My Pain', '🩺 मेरा दर्द जांचें'), onclick: "PrismAI.ask('Pain check')" },
                    { label: L('✅ Exercise Done', '✅ व्यायाम हो गया'), onclick: "PrismAI.ask('I have done my exercises')" },
                    { label: L('📞 Contact Clinic', '📞 क्लिनिक संपर्क'), onclick: "PrismAI.ask('Book / Contact clinic')" }
                ] };
        }

        return null;
    }

    // Smart fallback: never a dead end. Best-guess related topics + contact.
    function smart3Fallback(query, ctx, isHi) {
        const t = smart3Norm(query);
        const diag = (ctx && ctx.diagnosis) ? String(ctx.diagnosis) : '';
        const L = (en, hi) => isHi ? hi : en;
        const guesses = [];
        if (/(pain|swelling|stiffness|numbness|weakness)/.test(t)) guesses.push({ label: L('🩺 Pain Guidance', '🩺 दर्द मार्गदर्शन'), onclick: "PrismAI.ask('My pain has increased')" });
        if (/(exercise|movement|walk|strength)/.test(t)) guesses.push({ label: L('🏋️ My Exercises', '🏋️ मेरे व्यायाम'), onclick: "PrismAI.ask('Explain my prescribed exercises')" });
        if (/(report|mri|xray|test|scan)/.test(t)) guesses.push({ label: L('📄 Report Help', '📄 रिपोर्ट सहायता'), onclick: "PrismAI.ask('Explain my report')" });
        if (/(money|session|package|appointment)/.test(t)) guesses.push({ label: L('📅 Sessions / Package', '📅 सेशन / पैकेज'), onclick: "PrismAI.ask('How many sessions are left?')" });
        guesses.push({ label: L('ℹ️ About My Condition', 'ℹ️ मेरी स्थिति'), onclick: "PrismAI.ask('About my condition')" });
        guesses.push({ label: L('⚠️ Precautions', '⚠️ सावधानियां'), onclick: "PrismAI.ask('Precautions for me')" });
        guesses.push({ label: L('📞 Contact Clinic', '📞 क्लिनिक संपर्क'), onclick: "PrismAI.ask('Book / Contact clinic')" });
        const ans = {
            title: L('🤝 Let Me Help', '🤝 मैं सहायता करता हूं'),
            text: L(`I want to guide you correctly${diag ? ' for **' + diag + '**' : ''}. I could not fully understand that question, so please tap the closest topic below, or rephrase in simple words — for example: "pain after exercise", "my precautions", "today's plan", or "pain check".\n\nFor personal advice, contact Prism Physiotherapy: **${CLINIC_CONTACT.phoneDisplay}** (call / WhatsApp).`,
                    `मैं आपको सही मार्गदर्शन देना चाहता हूं${diag ? ' **' + diag + '** के लिए' : ''}। वह प्रश्न पूरी तरह समझ नहीं आया, इसलिए नीचे सबसे निकट विषय दबाएँ या सरल शब्दों में फिर पूछिए — उदाहरण: "व्यायाम के बाद दर्द", "मेरी सावधानियां", "आज की योजना" या "दर्द जांच"।\n\nव्यक्तिगत सलाह के लिए Prism Physiotherapy से संपर्क करें: **${CLINIC_CONTACT.phoneDisplay}** (कॉल / व्हाट्सएप)।`),
            actions: guesses.slice(0, 3)
        };
        prismSmart3Memory.lastAnswer = ans;
        return ans;
    }



    /* ========================================================================
     * UIFIX31 LOCAL MEMORY — smarter AI, device-only memory.
     * Pain trend / exercise feedback / exercise-done / symptoms are remembered
     * in localStorage on the patient's own device to personalise advice.
     * Nothing is sent to any backend or sheet.
     * ======================================================================== */
    const PRISM_LOCAL_KEY = 'prism_ai_local_memory_v1';
    function prismLocalLoad(ctx) {
        try {
            const raw = localStorage.getItem(PRISM_LOCAL_KEY);
            const all = raw ? JSON.parse(raw) : {};
            const id = (ctx && ctx.id) ? String(ctx.id) : 'guest';
            if (!all[id]) all[id] = { pain: [], feedback: [], exDone: [], symptoms: [], sleep: [], topics: [] };
            return { all, id, mem: all[id] };
        } catch (e) { return { all: {}, id: 'guest', mem: { pain: [], feedback: [], exDone: [], symptoms: [], sleep: [], topics: [] } }; }
    }
    function prismLocalSave(state) {
        try {
            ['pain','feedback','exDone','symptoms','sleep','topics'].forEach(k => { state.mem[k] = (state.mem[k] || []).slice(-60); });
            state.all[state.id] = state.mem;
            localStorage.setItem(PRISM_LOCAL_KEY, JSON.stringify(state.all));
        } catch (e) {}
    }
    function prismLocalClassify(query) {
        const raw = String(query || '');
        const t = ' ' + smart3Norm(raw) + ' ';
        const events = [];
        const pm = t.match(/(?:pain|dard)\s*(?:is|hai|=|:)?\s*(\d{1,2})\s*(?:\/\s*10|out of 10|number)?/);
        if (pm && parseInt(pm[1],10) <= 10 && /(pain|dard)/.test(t) && /\d/.test(t)) events.push({ type:'pain_score', value: parseInt(pm[1],10) });
        if (/(exercise kar liya|exercise kar li|exercise ho gaya|exercise done|workout done|vyayam kar liya|exercise complete|kar liya exercise|i have done my exercises|aaj ki exercise ho gayi|kasrat kar li|व्यायाम हो गया|व्यायाम कर लिया|कसरत कर ली)/.test(t)) events.push({ type:'exercise_done', value:'done' });
        if (/(exercise).*(easy|aasan|asaan|halka laga|bahut easy|bahut aasan|aram se ho gaya)|easy laga|aasan laga|बहुत आसान/.test(t)) events.push({ type:'exercise_feedback', value:'easy' });
        if (/(exercise).*(hard|mushkil|bahut tough|tough laga|nahi ho raha|nahi ho paya|thak gaya|thak gayi|bahut zor laga)|mushkil laga|hard laga|बहुत कठिन/.test(t)) events.push({ type:'exercise_feedback', value:'hard' });
        if (/(exercise).*(painful|dard hua|dard ho gaya|dard badh)|exercise se dard|dard wala exercise/.test(t)) events.push({ type:'exercise_feedback', value:'painful' });
        [['swelling',/(swelling|sujan|सूजन)/],['stiffness',/(stiffness|akad|जकड़न)/],['numbness',/(numbness|sunn|सुन्न)/],['weakness',/(weakness|kamzori|कमज़ोरी)/],['fever',/(fever|bukhar|बुखार)/],['fall',/(fall|gir gaya|gir gayi|गिर)/]].forEach(([cat,re]) => {
            if (re.test(t)) events.push({ type:'symptom', value:cat });
        });
        if (/(neend|sleep|sona|soya|soyi)/.test(t)) {
            if (/(achhi|acchi|good|theek|thik|badhiya|अच्छी|ठीक)/.test(t)) events.push({ type:'sleep_quality', value:'good' });
            else if (/(kharab|nahi aayi|nahi ayi|poor|bad|disturbed|tooti|खराब|नहीं आई)/.test(t)) events.push({ type:'sleep_quality', value:'poor' });
        }
        if (/(appointment|book|renewal|renew|package khatm|kab aau|अपॉइंटमेंट)/.test(t)) events.push({ type:'appointment_interest', value:'appointment' });
        if (/(google review|review dena|review dunga|review dungi|समीक्षा)/.test(t)) events.push({ type:'review_interest', value:'review' });
        return events;
    }
    function prismLocalCollect(query, ctx) {
        if (!ctx || !ctx.isLoggedIn || !ctx.id) return { events: [], mem: null };
        const state = prismLocalLoad(ctx);
        const events = prismLocalClassify(query);
        const now = Date.now();
        events.forEach(ev => {
            const bucket = ev.type === 'pain_score' ? 'pain' : ev.type === 'exercise_feedback' ? 'feedback' :
                           ev.type === 'exercise_done' ? 'exDone' : ev.type === 'symptom' ? 'symptoms' :
                           ev.type === 'sleep_quality' ? 'sleep' : 'topics';
            const arr = state.mem[bucket] || (state.mem[bucket] = []);
            const last = arr[arr.length - 1];
            if (last && String(last.v) === String(ev.value) && (now - last.t) < 60000) return;
            const _todM = String(query || '').toLowerCase();
            const _tod = /(subah|morning|सुबह)/.test(_todM) ? 'morning' : /(dopahar|afternoon|दोपहर)/.test(_todM) ? 'afternoon' :
                         /(shaam|sham|evening|शाम)/.test(_todM) ? 'evening' : /(raat|night|रात)/.test(_todM) ? 'night' :
                         (new Date(now).getHours() < 12 ? 'morning' : new Date(now).getHours() < 17 ? 'afternoon' : new Date(now).getHours() < 21 ? 'evening' : 'night');
            arr.push({ t: now, v: ev.value, type: ev.type, tod: _tod });
        });
        const topic = prismTopicOf(query);
        const tarr = state.mem.topics || (state.mem.topics = []);
        const tlast = tarr[tarr.length - 1];
        if (!(tlast && tlast.v === topic && (now - tlast.t) < 60000)) tarr.push({ t: now, v: topic, type: 'topic' });
        state.mem.lastAIVisit = now;
        prismLocalSave(state);
        return { events, mem: state.mem };
    }
    function prismPainTrendNote(mem, isHi) {
        if (!mem || !mem.pain || mem.pain.length < 2) return '';
        const a = mem.pain[mem.pain.length - 2].v, b = mem.pain[mem.pain.length - 1].v;
        if (b < a) return isHi ? `\n\n📉 **प्रगति:** पिछली बार दर्द ${a}/10 था, अब ${b}/10 है — सुधार हो रहा है, ऐसे ही जारी रखें।`
                               : `\n\n📉 **Progress:** Your pain was ${a}/10 last time and is ${b}/10 now — you are improving, keep going.`;
        if (b > a) return isHi ? `\n\n📈 **ध्यान दें:** पिछली बार दर्द ${a}/10 था, अब ${b}/10 है — आज भार कम रखें और दर्द बढ़ता रहे तो क्लिनिक को बताएं।`
                               : `\n\n📈 **Please note:** Your pain was ${a}/10 last time and is ${b}/10 now — keep today's load light and inform the clinic if it keeps rising.`;
        return isHi ? `\n\n➡️ दर्द पिछली बार जितना ही है (${b}/10)। नियमित व्यायाम से धीरे-धीरे सुधार होगा।`
                    : `\n\n➡️ Pain is the same as last time (${b}/10). Regular exercise brings gradual improvement.`;
    }
    function prismLocalAnswer(query, ctx, isHi) {
        const t = ' ' + smart3Norm(query) + ' ';
        const L = (en, hi) => isHi ? hi : en;
        const contactLine = L(`\n\n**Clinic Contact:** ${CLINIC_CONTACT.phoneDisplay} (call / WhatsApp).`,
                              `\n\n**क्लिनिक संपर्क:** ${CLINIC_CONTACT.phoneDisplay} (कॉल / व्हाट्सएप)।`);
        const state = (ctx && ctx.id) ? prismLocalLoad(ctx) : null;
        const mem = state ? state.mem : { feedback: [], pain: [], exDone: [] };
        const fb = prismLocalClassify(query).find(e => e.type === 'exercise_feedback');
        if (fb) {
            const painfulCount = (mem.feedback || []).filter(f => f.v === 'painful').length + (fb.value === 'painful' ? 1 : 0);
            if (fb.value === 'easy') return { title: L('😊 Exercise Felt Easy', '😊 व्यायाम आसान लगा'),
                text: L(`Good — if pain stays within 2 out of 10 and there is no extra pain next morning, you may increase quantity very slowly (for example 2-3 extra repetitions). Do not jump suddenly; steady progress is safest.`,
                        `अच्छा है — दर्द 2/10 के अंदर रहे और अगली सुबह अतिरिक्त दर्द न हो, तो मात्रा बहुत धीरे-धीरे बढ़ा सकते हैं (जैसे 2-3 बार अतिरिक्त)। अचानक न बढ़ाएं; स्थिर प्रगति सबसे सुरक्षित है।`),
                actions: smartActions(isHi, ['exercises','precaution']) };
            if (fb.value === 'hard') return { title: L('💪 Exercise Felt Hard', '💪 व्यायाम कठिन लगा'),
                text: L(`That is common in the beginning. Do half the quantity, slower, with rest between sets. Correct movement matters more than completing full repetitions. If it stays very hard for 3-4 days, tell the clinic at your next session so we can adjust it.`,
                        `शुरुआत में यह सामान्य है। आधी मात्रा में, धीरे-धीरे, सेट के बीच आराम लेकर करें। पूरी संख्या से अधिक सही गति महत्वपूर्ण है। 3-4 दिन बहुत कठिन रहे तो अगले सेशन में क्लिनिक को बताएं ताकि व्यायाम समायोजित किया जा सके।`),
                actions: smartActions(isHi, ['exercises','contact']) };
            return { title: L('⚠️ Exercise Was Painful', '⚠️ व्यायाम में दर्द हुआ'),
                text: (painfulCount >= 2
                    ? L(`You have reported painful exercise **${painfulCount} times**. Please do only half quantity today, stop the painful exercise, and **inform the clinic** so your plan can be changed. Do not push through sharp pain.`,
                        `आपने **${painfulCount} बार** व्यायाम में दर्द बताया है। कृपया आज केवल आधी मात्रा करें, दर्द वाला व्यायाम रोक दें और **क्लिनिक को सूचित करें** ताकि योजना बदली जा सके। तेज़ दर्द में ज़ोर न लगाएं।`)
                    : L(`Please reduce quantity by half today and move slower. Mild discomfort up to 2 out of 10 is acceptable, but sharp or increasing pain means stop that exercise. Note tomorrow morning's pain and tell me; if it repeats, inform the clinic.`,
                        `कृपया आज मात्रा आधी कर दें और धीरे-धीरे करें। 2/10 तक हल्की असुविधा ठीक है, लेकिन तेज़ या बढ़ता दर्द हो तो वह व्यायाम रोक दें। कल सुबह का दर्द नोट करके मुझे बताइए; दोबारा हो तो क्लिनिक को सूचित करें।`)) + contactLine,
                actions: smartActions(isHi, ['sek','contact']) };
        }
        const sleepEv = prismLocalClassify(query).find(e => e.type === 'sleep_quality');
        if (sleepEv) {
            return { title: L('🌙 Sleep Noted', '🌙 नींद नोट की गई'),
                text: sleepEv.value === 'good'
                    ? L(`Good sleep helps recovery a lot. Keep the same sleeping position and routine, and do your exercises in the daytime so the body rests well at night.`,
                        `अच्छी नींद रिकवरी में बहुत मदद करती है। वही सोने की स्थिति और दिनचर्या रखें, व्यायाम दिन में करें ताकि रात को शरीर को अच्छा आराम मिले।`)
                    : L(`Poor sleep can increase pain and stiffness next day. Keep a pillow supporting the painful part, avoid heavy exercise just before bed, keep the room cool and dark, and do gentle movement in the morning. If sleep stays disturbed for many days due to pain, inform the clinic.`,
                        `खराब नींद से अगले दिन दर्द और जकड़न बढ़ सकती है। दर्द वाले भाग को तकिए का सहारा दें, सोने से ठीक पहले भारी व्यायाम न करें, कमरा ठंडा और अंधेरा रखें और सुबह हल्की गति करें। दर्द के कारण कई दिन नींद खराब रहे तो क्लिनिक को सूचित करें।`) + contactLine,
                actions: smartActions(isHi, ['precaution','contact']) };
        }
        if (/(meri report|my summary|weekly summary|hafta|summary batao|record batao|meri jankari|मेरी जानकारी|सारांश)/.test(t)) {
            const pains = (mem.pain || []).slice(-7);
            const doneDays = new Set((mem.exDone || []).map(e => new Date(e.t).toDateString())).size;
            const lastPain = pains.length ? pains[pains.length-1].v : null;
            const firstPain = pains.length ? pains[0].v : null;
            return { title: L('📊 Your Summary', '📊 आपका सारांश'),
                text: L(`**Your recorded summary on this device:**\n• Pain checks: **${(mem.pain||[]).length}**${lastPain !== null ? ` (first noted ${firstPain}/10, latest ${lastPain}/10)` : ''}\n• Exercise done days: **${doneDays}**\n• Exercise feedback given: **${(mem.feedback||[]).length}**\n• Sessions attended: **${ctx.attendedCount || 0}**, remaining: **${ctx.remainingSessions || '-'}**\n\nKeep telling me your pain score and "exercise done" daily — your summary will become more accurate.`,
                        `**इस डिवाइस पर आपका दर्ज सारांश:**\n• दर्द जांच: **${(mem.pain||[]).length}**${lastPain !== null ? ` (पहला दर्ज ${firstPain}/10, नवीनतम ${lastPain}/10)` : ''}\n• व्यायाम किए गए दिन: **${doneDays}**\n• व्यायाम प्रतिक्रिया: **${(mem.feedback||[]).length}**\n• सेशन पूरे: **${ctx.attendedCount || 0}**, शेष: **${ctx.remainingSessions || '-'}**\n\nरोज़ अपना दर्द स्कोर और "व्यायाम हो गया" बताते रहिए — सारांश और सटीक होगा।`),
                actions: smartActions(isHi, ['exercises','contact']) };
        }
        return null;
    }


    function prismTopicOf(query) {
        const t = ' ' + smart3Norm(query) + ' ';
        if (/(pain|dard|पीड़ा|तकलीफ)/.test(t)) return 'pain';
        if (/(exercise|vyayam|kasrat|व्यायाम)/.test(t)) return 'exercise';
        if (/(precaution|savdhani|सावधानी)/.test(t)) return 'precaution';
        if (/(condition|bimari|diagnosis|बीमारी|स्थिति)/.test(t)) return 'condition';
        if (/(session|package|money|balance|wallet|due|fees)/.test(t)) return 'sessions_money';
        if (/(appointment|book|renew|अपॉइंटमेंट)/.test(t)) return 'appointment';
        if (/(report|mri|xray|test)/.test(t)) return 'report';
        if (/(sleep|neend|sona|नींद)/.test(t)) return 'sleep';
        if (/(diet|khana|food|protein)/.test(t)) return 'diet';
        if (/(sek|ice|heat|garam|thanda|सेंक)/.test(t)) return 'ice_heat';
        return 'general';
    }
    function prismFmtDate(ts, isHi) {
        try { return new Date(ts).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day:'numeric', month:'short' }); } catch (e) { return ''; }
    }
    // Proactive check-in on open, based on device memory. Once per session.
    let prismProactiveShown = false;
    function prismProactiveCheckin(ctx, isHi) {
        if (!ctx || !ctx.isLoggedIn || !ctx.id || prismProactiveShown) return null;
        prismProactiveShown = true;
        const L = (en, hi) => isHi ? hi : en;
        try { if (prismPlanInactive(ctx, 7).inactive) return prismInactiveAnswer(isHi); } catch (e) {}
        const state = prismLocalLoad(ctx);
        const mem = state.mem;
        const lastVisit = mem.lastAIVisit || null;
        mem.lastAIVisit = Date.now();
        prismLocalSave(state);
        const pains = mem.pain || [], done = mem.exDone || [], fb = mem.feedback || [];
        const lines = [];
        if (pains.length) {
            const last = pains[pains.length - 1];
            lines.push(L(`Last time (${prismFmtDate(last.t,false)}) your pain was **${last.v}/10**. How is it today?`,
                         `पिछली बार (${prismFmtDate(last.t,true)}) आपका दर्द **${last.v}/10** था। आज कैसा है?`));
            if (pains.length >= 2) {
                const prev = pains[pains.length - 2].v;
                if (last.v < prev) lines.push(L(`Good news: it has improved from ${prev}/10 to ${last.v}/10. Keep the same routine.`,
                                                `अच्छी बात: दर्द ${prev}/10 से घटकर ${last.v}/10 हुआ है। वही दिनचर्या जारी रखें।`));
                else if (last.v > prev) lines.push(L(`It had increased from ${prev}/10 to ${last.v}/10 — please keep today's load light and tell me today's score.`,
                                                     `दर्द ${prev}/10 से बढ़कर ${last.v}/10 हुआ था — कृपया आज भार हल्का रखें और आज का स्कोर बताइए।`));
            }
        }
        const lastDone = done.length ? done[done.length - 1].t : null;
        const doneToday = lastDone && new Date(lastDone).toDateString() === new Date().toDateString();
        if (!doneToday) lines.push(L(`Have you done today's exercises? Tap below after completing them.`,
                                      `क्या आपने आज के व्यायाम कर लिए? पूरे करने के बाद नीचे दबाएँ।`));
        else lines.push(L(`You have already completed today's exercises — well done.`, `आप आज के व्यायाम पूरे कर चुके हैं — बहुत बढ़िया।`));
        if (fb.length && fb[fb.length - 1].v === 'painful') lines.push(L(`Last time exercise felt painful, so today do half quantity and stop any painful movement.`,
                                                                          `पिछली बार व्यायाम में दर्द हुआ था, इसलिए आज आधी मात्रा करें और दर्द वाली गति रोक दें।`));
        const _streak = prismStreakDays(mem);
        if (_streak >= 2) lines.push(L(`You are on a **${_streak}-day exercise streak** — keep it going today.`,
                                        `आपकी **${_streak} दिन की व्यायाम श्रृंखला** चल रही है — आज भी जारी रखें।`));
        if (mem.goal && mem.goal.text) lines.push(L(`Remember your goal: **${mem.goal.text}**. Today's exercises take you one step closer.`,
                                                    `अपना लक्ष्य याद रखें: **${mem.goal.text}**। आज के व्यायाम आपको एक कदम और करीब ले जाएंगे।`));
        if (!doneToday && new Date().getHours() >= 17) lines.push(L(`It is evening and today's exercises are still pending — please complete them now, gently.`,
                                                                    `शाम हो गई है और आज के व्यायाम अभी बाकी हैं — कृपया अभी धीरे-धीरे पूरे कर लें।`));
        if (!pains.length && !done.length) lines.push(L(`Tell me your pain score (0-10) daily and tap "Exercise Done" after exercises — I will remember your progress on this device and guide you better.`,
                                                        `रोज़ अपना दर्द स्कोर (0-10) बताइए और व्यायाम के बाद "व्यायाम हो गया" दबाएँ — मैं इस डिवाइस पर आपकी प्रगति याद रखकर बेहतर मार्गदर्शन करूंगा।`));
        return { title: L('🌿 Today\'s Check-in', '🌿 आज की जांच'), text: lines.join('\n\n'),
            actions: [
                { label: L('🩺 Check My Pain', '🩺 मेरा दर्द जांचें'), onclick: "PrismAI.ask('Pain check')" },
                { label: L('✅ Exercise Done', '✅ व्यायाम हो गया'), onclick: "PrismAI.ask('I have done my exercises')" },
                { label: L('📊 My Summary', '📊 मेरा सारांश'), onclick: "PrismAI.ask('Show my summary')" }
            ] };
    }

    /* UIFIX40: AI summary from the patient's FULL assessment (own rows only).
       Data: ctx.assessmentRows (Assessments tab rows) + ctx.clinicalExtras,
       same source as Profile My Assessment. No backend change. */
    function prismAssessmentSummaryAnswer(query, ctx, isHi) {
        const q = String(query || '');
        const intent = /(assessment|asesment|assessement|असेसमेंट|मेरी रिपोर्ट|meri report|my report|report summary|rom kitna|rom.*badha|movement.*badha|test positive|positive hai|progress assessment|assessment se|summary batao)/i.test(q)
            && !/(pain check|dard check|exercise done)/i.test(q);
        if (!intent) return null;
        if (!ctx || !ctx.isLoggedIn) return null;
        if (prismIsRedFlagQuery(q)) return null;
        const L = (en, hi) => isHi ? hi : en;
        const normId = v => String(v || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
        const myId = normId(ctx.id);
        const rows = (ctx.assessmentRows || []).filter(r => Array.isArray(r) && normId(r[0]) === myId)
            .map(r => { let data = null; try { data = r[8] ? JSON.parse(r[8]) : null; } catch (e) {}
                return { date: String(r[1] || ''), subjective: String(r[2] || ''), data: data }; })
            .sort((x, y) => String(x.date).localeCompare(String(y.date)));
        const structured = rows.filter(r => r.data && typeof r.data === 'object');
        let extras = null;
        try { if (ctx.clinicalExtras && ctx.clinicalExtras.byId) extras = ctx.clinicalExtras.byId[myId] || ctx.clinicalExtras.byId[ctx.id] || null; } catch (e) {}
        const actions = [
            { label: L('📈 My Progress', '📈 मेरी प्रगति'), onclick: "PrismAI.ask('How is my progress?')" },
            { label: L('⚠️ Precautions for Me', '⚠️ सावधानियां'), onclick: "PrismAI.ask('Precautions for me')" },
            { label: L('📞 Contact Clinic', '📞 क्लिनिक संपर्क'), href: 'tel:+919708059081' },
            { label: L('💬 WhatsApp Clinic', '💬 व्हाट्सएप क्लिनिक'), href: 'https://wa.me/919708059081' }
        ];
        if (!structured.length && !(extras && extras.chiefComplaint)) {
            return { title: L('📋 My Assessment Summary', '📋 मेरे असेसमेंट का सारांश'),
                text: L('Your assessment has not been recorded yet. It will appear here after your clinic assessment visit, and I will then be able to explain your pain, movement, tests and progress from it.\n\n**Clinic Contact:** +91 97080 59081',
                        'आपका असेसमेंट अभी दर्ज नहीं हुआ है। क्लिनिक में असेसमेंट विज़िट के बाद यह यहाँ दिखाई देगा, और तब मैं आपके दर्द, मूवमेंट, टेस्ट और प्रगति के बारे में बता सकूँगा।\n\n**क्लिनिक संपर्क:** +91 97080 59081'),
                actions };
        }
        const initial = structured[0] || null, latest = structured[structured.length - 1] || null;
        const two = structured.length > 1 && initial !== latest;
        const d = (latest && latest.data) || {}, di = (initial && initial.data) || {};
        const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/[^0-9.\-]/g, '')); return isNaN(n) ? null : n; };
        const isDone = v => v != null && !['', 'nd', 'n/d', 'not done', 'not-done', 'notdone', 'not tested', 'nt', 'na', 'n/a', '—', '-', 'none'].includes(String(v).trim().toLowerCase()); // UIFIX51: patient never sees not-done tests/items
        const fmtD = s => { const dt = new Date(s); return (!s || isNaN(dt.getTime())) ? String(s || '').slice(0, 10)
            : dt.toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
        const lines = [];
        const diag = d.diagnosis || ctx.diagnosis || '';
        if (isDone(diag)) lines.push(L(`**Condition:** ${diag}${d.side ? ' (' + d.side + ')' : ''}`, `**स्थिति:** ${diag}${d.side ? ' (' + d.side + ')' : ''}`));
        const chief = (extras && extras.chiefComplaint) || (latest && latest.subjective && latest.subjective !== diag ? latest.subjective : '');
        if (isDone(chief)) lines.push(L(`**Chief complaint:** ${chief}`, `**मुख्य शिकायत:** ${chief}`));
        if (latest) lines.push(L(`**Assessment date:** ${fmtD(latest.date)}${two ? ' (first: ' + fmtD(initial.date) + ')' : ''}`,
                                 `**असेसमेंट तिथि:** ${fmtD(latest.date)}${two ? ' (पहला: ' + fmtD(initial.date) + ')' : ''}`));
        const vasOf = data => { const sc = (data && data.scales) || {}; const k = Object.keys(sc).find(x => /vas/i.test(x) && isDone(sc[x])); return k ? sc[k] : null; };
        const vL = vasOf(d), vI = two ? vasOf(di) : null;
        if (vL != null) {
            let s = L(`**Pain (VAS):** ${vI != null ? vI + '/10 → ' : ''}${vL}/10`, `**दर्द (VAS):** ${vI != null ? vI + '/10 → ' : ''}${vL}/10`);
            if (vI != null && num(vL) != null && num(vI) != null) {
                if (num(vL) < num(vI)) s += L(' — pain has improved. ✅', ' — दर्द में सुधार हुआ है। ✅');
                else if (num(vL) > num(vI)) s += L(' — pain is higher than first visit; please inform the clinic.', ' — दर्द पहली विज़िट से अधिक है; कृपया क्लिनिक को बताएं।');
                else s += L(' — pain is the same as first visit.', ' — दर्द पहली विज़िट जैसा ही है।');
            }
            lines.push(s);
        }
        const romKeys = Array.from(new Set([].concat(Object.keys(di.rom || {}), Object.keys(d.rom || {}))));
        const romLines = romKeys.map(k => {
            const A = (di.rom || {})[k] || {}, B = (d.rom || {})[k] || {};
            const cell = o => [isDone(o.arom) ? 'AROM ' + o.arom + '°' : '', isDone(o.prom) ? 'PROM ' + o.prom + '°' : ''].filter(Boolean).join(', ');
            if (!cell(B)) return ''; // UIFIX51: latest not done -> hide
            const gain = (two && num(A.arom) != null && num(B.arom) != null) ? num(B.arom) - num(A.arom) : null;
            return `• ${k}: ${two && cell(A) ? cell(A) + ' → ' : ''}${cell(B)}${gain ? ` (${gain > 0 ? '+' : ''}${gain}°)` : ''}`;
        }).filter(Boolean);
        if (romLines.length) lines.push(L('**Movement (ROM):**\n', '**मूवमेंट (ROM):**\n') + romLines.join('\n'));
        const testLines = [];
        ['tests', 'lengthTests'].forEach(g => {
            Array.from(new Set([].concat(Object.keys(di[g] || {}), Object.keys(d[g] || {})))).forEach(k => {
                const A = (di[g] || {})[k], B = (d[g] || {})[k];
                if (!isDone(B)) return; // UIFIX51: latest not done -> patient never sees this test
                let note = '';
                if (two && /pos/i.test(String(A || '')) && /neg/i.test(String(B || ''))) note = L(' — improved ✅', ' — सुधार हुआ ✅');
                testLines.push(`• ${k}: ${two && isDone(A) ? A + ' → ' : ''}${B}${note}`);
            });
        });
        if (testLines.length) lines.push(L('**Special tests:**\n', '**स्पेशल टेस्ट:**\n') + testLines.join('\n'));
        const kv = (titleEn, titleHi, oI, oL, skip) => {
            const keys = Array.from(new Set([].concat(Object.keys(oI || {}), Object.keys(oL || {}))))
                .filter(k => !(skip && skip.test(k)) && isDone((oL || {})[k])); // UIFIX51: latest not done -> hide item
            if (!keys.length) return;
            const pretty = k => String(k).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ');
            lines.push(L(`**${titleEn}:**\n`, `**${titleHi}:**\n`) + keys.map(k => {
                const A = (oI || {})[k], B = (oL || {})[k];
                return `• ${pretty(k)}: ${two && isDone(A) && String(A) !== String(B) ? A + ' → ' : ''}${B}`;
            }).join('\n'));
        };
        kv('Muscle strength (MMT)', 'मांसपेशी ताकत (MMT)', di.mmt, d.mmt, null);
        kv('Functional scales', 'कार्यात्मक स्केल', di.scales, d.scales, /vas/i);
        kv('Other details', 'अन्य विवरण', di.fields, d.fields, null);
        if (isDone(d.goals)) lines.push(L(`**Your goals:** ${d.goals}`, `**आपके लक्ष्य:** ${d.goals}`));
        if (isDone(d.precautions)) lines.push(L(`**Precautions:** ${d.precautions}`, `**सावधानियाँ:** ${d.precautions}`));
        if (isDone(d.notes)) lines.push(L(`**Assessment notes:** ${d.notes}`, `**असेसमेंट नोट्स:** ${d.notes}`));
        lines.push(L('**Next step:** Continue your prescribed exercises and clinic sessions. Review after 2 weeks, or sooner if pain increases.\n\n**Clinic Contact:** +91 97080 59081',
                     '**अगला कदम:** अपने निर्धारित व्यायाम और क्लिनिक सेशन जारी रखें। 2 सप्ताह बाद रिव्यू करें, या दर्द बढ़े तो उससे पहले आएं।\n\n**क्लिनिक संपर्क:** +91 97080 59081'));
        return { title: L('📋 My Assessment Summary', '📋 मेरे असेसमेंट का सारांश'), text: lines.join('\n\n'), actions };
    }

    function prismPredictedActions(query, responseObj, isHi) {
        const topic = prismTopicOf(query);
        const L = (en, hi) => isHi ? hi : en;
        const byTopic = {
            pain: [ { label: L('❄️ Ice or Heat','❄️ गरम या ठंडा सेंक'), onclick: "PrismAI.ask('When to use ice vs warm water bag?')" },
                    { label: L('⚠️ Precautions','⚠️ सावधानियां'), onclick: "PrismAI.ask('Precautions for me')" } ],
            exercise: [ { label: L('😊 Exercise Felt Easy','😊 व्यायाम आसान लगा'), onclick: "PrismAI.ask('Exercise felt easy')" },
                        { label: L('⚠️ Exercise Was Painful','⚠️ व्यायाम में दर्द हुआ'), onclick: "PrismAI.ask('Exercise was painful')" } ],
            condition: [ { label: L('📋 My Assessment Summary','📋 मेरे असेसमेंट का सारांश'), onclick: "PrismAI.ask('My assessment summary')" },
                         { label: L('⚠️ Precautions','⚠️ सावधानियां'), onclick: "PrismAI.ask('Precautions for me')" },
                         { label: L('🏋️ My Exercises','🏋️ मेरे व्यायाम'), onclick: "PrismAI.ask('Explain my prescribed exercises')" } ],
            sessions_money: [ { label: L('📞 Contact Clinic','📞 क्लिनिक संपर्क'), onclick: "PrismAI.ask('Book / Contact clinic')" } ],
            appointment: [ { label: L('📞 Contact Clinic','📞 क्लिनिक संपर्क'), onclick: "PrismAI.ask('Book / Contact clinic')" } ],
            sleep: [ { label: L('🛌 Sleeping Posture','🛌 सोने की स्थिति'), onclick: "PrismAI.ask('What is the best sleeping posture for my pain?')" } ],
            report: [ { label: L('📋 My Assessment Summary','📋 मेरे असेसमेंट का सारांश'), onclick: "PrismAI.ask('My assessment summary')" },
                      { label: L('ℹ️ About My Condition','ℹ️ मेरी स्थिति'), onclick: "PrismAI.ask('About my condition')" } ],
            general: [ { label: L('🩺 Check My Pain','🩺 मेरा दर्द जांचें'), onclick: "PrismAI.ask('Pain check')" },
                       { label: L('📊 My Summary','📊 मेरा सारांश'), onclick: "PrismAI.ask('Show my summary')" } ]
        };
        const existing = (responseObj && responseObj.actions) || [];
        const labels = new Set(existing.map(a => a.label));
        const merged = existing.slice();
        (byTopic[topic] || byTopic.general).forEach(a => { if (!labels.has(a.label) && merged.length < 4) merged.push(a); });
        return merged;
    }

    /* ========================================================================
     * UIFIX32 — AI inactive rule + smarter round.
     * AI answers stop after >7 continuous days without attending a session
     * (anchor = latest of last session / prescription date; prescribed
     * today never triggers) or when case is Closed. Only book-appointment
     * message + Call/WhatsApp. Emergency red-flag safety reply still shows.
     * Portal access itself is never blocked. Missing dates fail open.
     * ======================================================================== */
    function prismPlanInactive(ctx, thresholdDays) {
        try {
            if (!ctx || !ctx.isLoggedIn) return { inactive: false, closed: false, days: null };
            const balSt = String(ctx.balanceCaseStatus || '').trim().toLowerCase();
            let closed = false;
            if (balSt) closed = ['closed','close','case closed','inactive','discharged','completed'].indexOf(balSt) !== -1;
            else if (ctx.balanceClosed === true) closed = true;
            else if (ctx.balanceClosed === false) closed = false;
            else closed = /closed/i.test(String(ctx.caseStatus || ''));
            if (closed) return { inactive: true, closed: true, days: null };
            let anchor = null;
            const consider = v => { if (!v) return; const d = new Date(v); if (!isNaN(d.getTime()) && (!anchor || d > anchor)) anchor = d; };
            consider(ctx.latestVisitDate);
            (ctx.exercises || []).forEach(ex => { if (ex) consider(ex[7]); });
            (ctx.instructions || []).forEach(inst => { if (inst) consider(inst[7]); });
            if (!anchor) return { inactive: false, closed: false, days: null };
            const now = new Date(); now.setHours(0,0,0,0);
            const a = new Date(anchor); a.setHours(0,0,0,0);
            const days = Math.round((now - a) / 86400000);
            return { inactive: days > thresholdDays, closed: false, days: days };
        } catch (e) { return { inactive: false, closed: false, days: null }; }
    }
    function prismIsRedFlagQuery(q) {
        const s = String(q || '');
        if (/(chest pain|seene me dard|seene mein dard|chhati me dard|saans phool|saans ful|sans phool|breathless|breathing difficulty|bladder|bowel|peshab ruk|pesab ruk|सीने में दर्द|सांस फूल)/i.test(s)) return true;
        try { return (CLINICAL_KB.redFlags || []).some(rf => rf.pattern.test(s)); }
        catch (e) { return false; }
    }
    function prismInactiveAnswer(isHi) {
        const L = (en, hi) => isHi ? hi : en;
        return { title: L('📅 Please Book an Appointment', '📅 कृपया अपॉइंटमेंट बुक करें'),
            text: L('Your treatment plan is currently inactive. Please book an appointment to attend a session at the clinic so your treatment, exercises and AI guidance can continue.\n\n**Clinic Contact:** +91 97080 59081',
                    'आपका उपचार प्लान वर्तमान में सक्रिय नहीं है। कृपया अपॉइंटमेंट बुक करके क्लिनिक में सेशन के लिए आएं ताकि आपका उपचार, व्यायाम और AI मार्गदर्शन जारी रह सके।\n\n**क्लिनिक संपर्क:** +91 97080 59081'),
            actions: [
                { label: L('📞 Call to Book Appointment', '📞 अपॉइंटमेंट के लिए कॉल करें'), href: 'tel:+919708059081' },
                { label: L('💬 Book Appointment on WhatsApp', '💬 व्हाट्सएप पर अपॉइंटमेंट बुक करें'), href: 'https://wa.me/919708059081?text=' + encodeURIComponent('Hello Prism Physiotherapy, I would like to book an appointment for my physiotherapy session.') }
            ] };
    }
    function prismStreakDays(mem) {
        const days = new Set(((mem && mem.exDone) || []).map(e => new Date(e.t).toDateString()));
        let streak = 0; const d = new Date();
        if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
        while (days.has(d.toDateString())) { streak++; d.setDate(d.getDate() - 1); }
        return streak;
    }
    function prismSmart4Answer(query, ctx, isHi) {
        const raw = String(query || '');
        const t = ' ' + smart3Norm(raw) + ' ';
        const L = (en, hi) => isHi ? hi : en;
        const next = step => L(`\n\n**Next step:** ${step}`, `\n\n**अगला कदम:** ${step}`);
        if (prismIsRedFlagQuery(raw)) return null;
        const state = (ctx && ctx.id) ? prismLocalLoad(ctx) : null;
        const mem = state ? state.mem : { pain: [], feedback: [], exDone: [], symptoms: [] };
        const goalSet = raw.match(/(?:mera goal|my goal|goal hai|lakshya hai|goal is)\s*(?:hai|is|:)?\s*(.+)/i);
        if (goalSet && goalSet[1] && !/(kaisa|progress|pura hua|complete)/i.test(raw)) {
            const goal = goalSet[1].trim().replace(/[।.]$/, '');
            if (state) { mem.goal = { text: goal, t: Date.now() }; prismLocalSave(state); }
            return { title: L('🎯 Goal Saved', '🎯 लक्ष्य दर्ज किया गया'),
                text: L(`**Your goal:** ${goal}\n\nI have remembered it on this device. Small daily progress counts: do your prescribed exercises, keep pain within 2 out of 10, and tell me your pain score daily so we can track progress towards this goal together.`,
                        `**आपका लक्ष्य:** ${goal}\n\nमैंने इसे इस डिवाइस पर याद रख लिया है। रोज़ की छोटी प्रगति महत्वपूर्ण है: निर्धारित व्यायाम करें, दर्द 2/10 के अंदर रखें और रोज़ अपना दर्द स्कोर बताइए ताकि हम मिलकर इस लक्ष्य की प्रगति देख सकें।`)
                    + next(L("Do today's exercises and tell me your pain score.", 'आज के व्यायाम करें और अपना दर्द स्कोर बताइए।')),
                actions: smartActions(isHi, ['exercises','precaution']) };
        }
        if (/(mera goal|my goal|goal kaisa|goal progress|lakshya)/.test(t)) {
            if (mem.goal && mem.goal.text) {
                const pains = mem.pain || [];
                const trend = pains.length >= 2 ? L(` Your pain has gone from ${pains[0].v}/10 to ${pains[pains.length-1].v}/10 since you started noting it.`,
                                                    ` दर्द नोट करना शुरू करने के बाद से आपका दर्द ${pains[0].v}/10 से ${pains[pains.length-1].v}/10 हुआ है।`) : '';
                return { title: L('🎯 Your Goal', '🎯 आपका लक्ष्य'),
                    text: L(`**Your goal:** ${mem.goal.text}${trend}\n\nKeep going steadily — regular exercise and attending sessions on time are the fastest way to reach it. Tell me when you achieve any part of it.`,
                            `**आपका लक्ष्य:** ${mem.goal.text}${trend}\n\nस्थिर रूप से आगे बढ़ते रहिए — नियमित व्यायाम और समय पर सेशन आना ही इसे पाने का सबसे तेज़ तरीका है। इसका कोई भी भाग पूरा हो तो मुझे बताइए।`)
                        + next(L("Complete today's exercises.", 'आज के व्यायाम पूरे करें।')),
                    actions: smartActions(isHi, ['exercises','contact']) };
            }
            return { title: L('🎯 Set Your Goal', '🎯 अपना लक्ष्य तय करें'),
                text: L('Tell me your goal in your own words, for example: "My goal is to climb stairs without pain." I will remember it and encourage you towards it.',
                        'अपना लक्ष्य अपने शब्दों में बताइए, जैसे: "मेरा लक्ष्य बिना दर्द सीढ़ी चढ़ना है।" मैं इसे याद रखकर आपको प्रोत्साहित करूंगा।')
                    + next(L('Type your goal now.', 'अभी अपना लक्ष्य लिखिए।')),
                actions: smartActions(isHi, ['exercises']) };
        }
        if (/(hafta kaisa|mera hafta|weekly|week kaisa|7 din ka|pichhle hafte|last week|सप्ताह)/.test(t)) {
            const since = Date.now() - 7 * 86400000;
            const pains = (mem.pain || []).filter(e => e.t >= since);
            const doneDays = new Set((mem.exDone || []).filter(e => e.t >= since).map(e => new Date(e.t).toDateString())).size;
            const syms = (mem.symptoms || []).filter(e => e.t >= since).length;
            const avg = pains.length ? (pains.reduce((a,e) => a + e.v, 0) / pains.length).toFixed(1) : null;
            const streak = prismStreakDays(mem);
            return { title: L('📅 Your Week', '📅 आपका सप्ताह'),
                text: L(`**Last 7 days on this device:**\n• Pain checks: **${pains.length}**${avg !== null ? `, average pain **${avg}/10** (first ${pains[0].v}/10, latest ${pains[pains.length-1].v}/10)` : ''}\n• Exercise done: **${doneDays} day(s)**${streak > 1 ? `, current streak **${streak} days**` : ''}\n• Symptoms noted: **${syms}**\n• Sessions attended (total): **${ctx.attendedCount || 0}**, remaining: **${ctx.remainingSessions || '-'}**`,
                        `**पिछले 7 दिन इस डिवाइस पर:**\n• दर्द जांच: **${pains.length}**${avg !== null ? `, औसत दर्द **${avg}/10** (पहला ${pains[0].v}/10, नवीनतम ${pains[pains.length-1].v}/10)` : ''}\n• व्यायाम किए: **${doneDays} दिन**${streak > 1 ? `, वर्तमान श्रृंखला **${streak} दिन**` : ''}\n• दर्ज लक्षण: **${syms}**\n• सेशन पूरे (कुल): **${ctx.attendedCount || 0}**, शेष: **${ctx.remainingSessions || '-'}**`)
                    + next(doneDays >= 5 ? L('Excellent consistency — keep the same routine this week.', 'बहुत अच्छी नियमितता — इस सप्ताह वही दिनचर्या रखें।')
                                          : L('Aim for exercise on at least 5 days this week.', 'इस सप्ताह कम से कम 5 दिन व्यायाम का लक्ष्य रखें।')),
                actions: smartActions(isHi, ['exercises','contact']) };
        }
        if (/(streak|lagatar kitne din|series kitni|लगातार)/.test(t)) {
            const streak = prismStreakDays(mem);
            return { title: L('🔥 Exercise Streak', '🔥 व्यायाम श्रृंखला'),
                text: L(streak > 0 ? `You have done exercises for **${streak} day(s) in a row**. Consistency like this is what brings recovery — do not break the chain today.`
                                   : 'No active exercise streak yet. Do today\'s exercises and tell me "exercise done" to start your streak.',
                        streak > 0 ? `आपने **लगातार ${streak} दिन** व्यायाम किए हैं। यही नियमितता रिकवरी लाती है — आज यह श्रृंखला न तोड़ें।`
                                   : 'अभी कोई व्यायाम श्रृंखला शुरू नहीं हुई है। आज के व्यायाम करके मुझे "व्यायाम हो गया" बताइए और श्रृंखला शुरू कीजिए।')
                    + next(L("Complete today's exercises.", 'आज के व्यायाम पूरे करें।')),
                actions: smartActions(isHi, ['exercises']) };
        }
        if (/(sab mila|overall salah|combined|mere liye kya sahi|kya karna chahiye mujhe|personal salah|personalised advice|personalized advice)/.test(t)) {
            const pains = mem.pain || [], fb = mem.feedback || [];
            const lastPain = pains.length ? pains[pains.length-1].v : null;
            const painful = fb.filter(f => f.v === 'painful').length;
            const gap = smart3DaysSince(ctx.latestVisitDate);
            const bits = [];
            bits.push(L(`**Your condition:** ${ctx.diagnosis || 'under treatment'}.`, `**आपकी स्थिति:** ${ctx.diagnosis || 'उपचाराधीन'}।`));
            if (lastPain !== null) bits.push(L(`**Pain:** latest noted ${lastPain}/10${pains.length >= 2 ? ` (earlier ${pains[0].v}/10)` : ''} — ${lastPain <= 3 ? 'well controlled, keep progressing slowly' : lastPain <= 5 ? 'moderate, keep load half and steady' : 'high, reduce load and inform the clinic'}.`,
                                              `**दर्द:** नवीनतम दर्ज ${lastPain}/10${pains.length >= 2 ? ` (पहले ${pains[0].v}/10)` : ''} — ${lastPain <= 3 ? 'अच्छी तरह नियंत्रित है, धीरे-धीरे आगे बढ़ें' : lastPain <= 5 ? 'मध्यम है, भार आधा और स्थिर रखें' : 'अधिक है, भार कम करें और क्लिनिक को सूचित करें'}।`));
            if (painful) bits.push(L(`**Exercise feedback:** painful ${painful} time(s) — keep quantity half for painful movements.`,
                                     `**व्यायाम प्रतिक्रिया:** ${painful} बार दर्द हुआ — दर्द वाली गतियों की मात्रा आधी रखें।`));
            if (gap !== null) bits.push(L(`**Last session:** ${gap} day(s) ago${gap >= 5 ? ' — please book your next session soon to stay on track' : ''}.`,
                                          `**अंतिम सेशन:** ${gap} दिन पहले${gap >= 5 ? ' — प्रगति बनाए रखने के लिए जल्द अगला सेशन बुक करें' : ''}।`));
            if (mem.goal && mem.goal.text) bits.push(L(`**Your goal:** ${mem.goal.text}.`, `**आपका लक्ष्य:** ${mem.goal.text}।`));
            return { title: L('🧭 Personal Advice For You', '🧭 आपके लिए व्यक्तिगत सलाह'),
                text: bits.join('\n\n') + next(L("Do today's exercises at the advised load and report your pain score.", 'सलाह के अनुसार आज के व्यायाम करें और दर्द स्कोर बताइए।')),
                actions: smartActions(isHi, ['exercises','precaution','contact']) };
        }
        if (/(mausam|thand me dard|barish me dard|weather|ठंड में दर्द|मौसम)/.test(t)) {
            return { title: L('🌦️ Weather and Pain', '🌦️ मौसम और दर्द'),
                text: L('Cold and damp weather can make joints feel stiffer and pain more noticeable. Keep the painful part warm, do gentle movement every hour, use a warm pack for stiffness (not on fresh swelling), and do not skip exercises on such days — reduce quantity if needed, but keep moving.',
                        'ठंड और नमी वाले मौसम में जोड़ अधिक जकड़े और दर्द अधिक महसूस हो सकता है। दर्द वाले भाग को गर्म रखें, हर घंटे हल्की गति करें, जकड़न पर गरम सेंक करें (ताज़ी सूजन पर नहीं) और ऐसे दिनों में व्यायाम न छोड़ें — ज़रूरत हो तो मात्रा कम करें, लेकिन गति जारी रखें।')
                    + next(L('Do 5 minutes of gentle movement now.', 'अभी 5 मिनट हल्की गति करें।')),
                actions: smartActions(isHi, ['sek','exercises']) };
        }
        if (/(yatra|safar|travel|train me|flight|long journey|यात्रा|सफर)/.test(t)) {
            return { title: L('🧳 Travel Advice', '🧳 यात्रा सलाह'),
                text: L('**Before travel:** inform the clinic if it is a long journey. **During travel:** get up and walk or move ankles/shoulders every 45-60 minutes, keep a small pillow supporting the painful part, avoid lifting heavy luggage, and stay hydrated. **After reaching:** gentle exercises and rest; if pain stays increased beyond 2 days, contact the clinic.',
                        '**यात्रा से पहले:** लंबी यात्रा हो तो क्लिनिक को बताएं। **यात्रा के दौरान:** हर 45-60 मिनट में उठकर चलें या टखने/कंधे हिलाएं, दर्द वाले भाग को छोटे तकिए का सहारा दें, भारी सामान न उठाएं और पानी पीते रहें। **पहुंचने के बाद:** हल्के व्यायाम और आराम; दर्द 2 दिन से अधिक बढ़ा रहे तो क्लिनिक से संपर्क करें।')
                    + next(L('Plan your movement breaks before starting the journey.', 'यात्रा शुरू करने से पहले गति-विराम की योजना बनाएं।')),
                actions: smartActions(isHi, ['precaution','contact']) };
        }
        if (/(kaam par wapas|office join|duty join|return to work|kaam shuru|नौकरी|कार्यालय)/.test(t)) {
            return { title: L('💼 Returning to Work', '💼 काम पर वापसी'),
                text: L('Return gradually: start with lighter duties, change position every 30-45 minutes, avoid heavy lifting and prolonged bending/sitting in the first days, and continue home exercises. If pain increases beyond 2 out of 10 and does not settle by next morning, reduce workload and inform the clinic. Please confirm your return-to-work readiness at your next session.',
                        'धीरे-धीरे वापसी करें: हल्के काम से शुरू करें, हर 30-45 मिनट में स्थिति बदलें, शुरुआती दिनों में भारी उठाना और लंबे समय झुकना/बैठना टालें और घरेलू व्यायाम जारी रखें। दर्द 2/10 से अधिक बढ़े और अगली सुबह तक ठीक न हो तो काम का भार कम करें और क्लिनिक को सूचित करें। काम पर वापसी की तैयारी अगले सेशन में अवश्य पुष्टि करें।')
                    + next(L('Discuss your work duties at the next session.', 'अगले सेशन में अपने काम के बारे में चर्चा करें।')),
                actions: smartActions(isHi, ['precaution','contact']) };
        }
        if (/(khel|sports|cricket|football|running shuru|daudna|खेल|दौड़)/.test(t)) {
            return { title: L('🏃 Return to Sports', '🏃 खेल में वापसी'),
                text: L('Do not return to full sports suddenly. First you should walk fast without pain, do your strengthening exercises fully, and have no swelling next morning. Then start light practice for a short time and increase slowly. Running, jumping and match play should begin only after your physiotherapist clears you at a session.',
                        'अचानक पूरा खेल शुरू न करें। पहले बिना दर्द तेज़ चलना, मजबूती व्यायाम पूरी तरह करना और अगली सुबह सूजन न होना चाहिए। फिर थोड़े समय हल्का अभ्यास शुरू करके धीरे-धीरे बढ़ाएं। दौड़, कूद और मैच केवल फिजियोथेरेपिस्ट की अनुमति के बाद ही शुरू करें।')
                    + next(L('Ask for sports-clearance testing at your next session.', 'अगले सेशन में खेल-अनुमति जांच के बारे में पूछें।')),
                actions: smartActions(isHi, ['exercises','contact']) };
        }
        if (/(wazan kam|weight loss|motapa|weight kam|वज़न|मोटापा)/.test(t) || /(wazan kam|weight loss|motapa)/i.test(raw)) {
            return { title: L('⚖️ Weight Management', '⚖️ वज़न प्रबंधन'),
                text: L('Healthy weight reduces load on joints and helps recovery. General guidance: walk daily as advised, eat protein in every meal, reduce sugar, fried food and late-night heavy meals, sleep well, and lose weight slowly (about 0.5 kg per week is a safe general pace). For a personal diet plan, please consult your doctor or a dietitian.',
                        'स्वस्थ वज़न जोड़ों का भार कम करता है और रिकवरी में मदद करता है। सामान्य सलाह: सलाह अनुसार रोज़ चलें, हर भोजन में प्रोटीन लें, चीनी, तला भोजन और देर रात भारी खाना कम करें, अच्छी नींद लें और वज़न धीरे-धीरे घटाएं (लगभग 0.5 किलो प्रति सप्ताह सुरक्षित सामान्य गति है)। व्यक्तिगत आहार योजना के लिए कृपया डॉक्टर या आहार विशेषज्ञ से परामर्श करें।')
                    + next(L('Start with a daily walk and one lighter meal today.', 'आज से रोज़ की सैर और एक हल्का भोजन शुरू करें।')),
                actions: smartActions(isHi, ['exercises','precaution']) };
        }
        return null;
    }


    /* ========================================================================
     * UIFIX33 SMART LAYER ROUND 5 — symptom diary pattern, exercise plan
     * intelligence, recovery score, smart reminders, natural conversation,
     * broader intents. Device-local only, no backend. Active patients only
     * (7-day AI block / 15-day exercise hide rules unchanged, checked
     * before this layer in generatePersonalizedAnswer).
     * ======================================================================== */
    function prismRecoveryScore(ctx, mem) {
        let score = 50; const reasons = [];
        const pains = (mem && mem.pain) || [];
        if (pains.length) {
            const last = pains[pains.length - 1].v;
            score += (5 - last) * 4;
            reasons.push({ en: `latest pain ${last}/10`, hi: `नवीनतम दर्द ${last}/10` });
            if (pains.length >= 2) {
                const diff = pains[0].v - last;
                score += Math.max(-10, Math.min(10, diff * 3));
                reasons.push({ en: diff > 0 ? `pain improved by ${diff} point(s)` : diff < 0 ? `pain increased by ${-diff} point(s)` : 'pain steady',
                               hi: diff > 0 ? `दर्द ${diff} अंक घटा` : diff < 0 ? `दर्द ${-diff} अंक बढ़ा` : 'दर्द स्थिर है' });
            }
        }
        const streak = prismStreakDays(mem || {});
        score += Math.min(15, streak * 3);
        if (streak) reasons.push({ en: `${streak}-day exercise streak`, hi: `${streak} दिन की व्यायाम श्रृंखला` });
        const done7 = new Set(((mem && mem.exDone) || []).filter(e => e.t >= Date.now() - 7*86400000).map(e => new Date(e.t).toDateString())).size;
        score += done7 >= 5 ? 8 : done7 >= 3 ? 4 : 0;
        const gap = smart3DaysSince(ctx && ctx.latestVisitDate);
        if (gap !== null) { score += gap <= 3 ? 7 : gap <= 5 ? 3 : -5;
            reasons.push({ en: `last session ${gap} day(s) ago`, hi: `अंतिम सेशन ${gap} दिन पहले` }); }
        const painful = ((mem && mem.feedback) || []).filter(f => f.v === 'painful').length;
        score -= Math.min(10, painful * 4);
        return { score: Math.max(5, Math.min(98, Math.round(score))), reasons };
    }
    function prismSmart5Answer(query, ctx, isHi) {
        const raw = String(query || '');
        const t = ' ' + smart3Norm(raw) + ' ';
        const L = (en, hi) => isHi ? hi : en;
        const next = step => L(`\n\n**Next step:** ${step}`, `\n\n**अगला कदम:** ${step}`);
        const follow = q => L(`\n\n${q}`, `\n\n${q}`);
        if (prismIsRedFlagQuery(raw)) return null;
        const state = (ctx && ctx.id) ? prismLocalLoad(ctx) : null;
        const mem = state ? state.mem : { pain: [], feedback: [], exDone: [], symptoms: [], sleep: [] };
        const rows = smartExerciseRows(ctx);
        const bookActions = [
            { label: L('📞 Call to Book Appointment', '📞 अपॉइंटमेंट के लिए कॉल करें'), href: 'tel:+919708059081' },
            { label: L('💬 Book Appointment on WhatsApp', '💬 व्हाट्सएप पर अपॉइंटमेंट बुक करें'), href: 'https://wa.me/919708059081?text=' + encodeURIComponent('Hello Prism Physiotherapy, I would like to book an appointment for my physiotherapy session.') }
        ];

        // --- Symptom diary pattern ---
        if (/(symptom diary|lakshan pattern|pattern batao|kab zyada hota|subah zyada|shaam ko kam|diary batao|लक्षण पैटर्न|पैटर्न)/.test(t)) {
            const syms = (mem.symptoms || []).slice(-30);
            const todName = { morning: L('morning','सुबह'), afternoon: L('afternoon','दोपहर'), evening: L('evening','शाम'), night: L('night','रात') };
            const symName = { swelling: L('swelling','सूजन'), stiffness: L('stiffness','जकड़न'), numbness: L('numbness','सुन्नता'), weakness: L('weakness','कमज़ोरी'), fever: L('fever','बुखार'), fall: L('fall','गिरना') };
            if (!syms.length) return { title: L('📔 Symptom Diary', '📔 लक्षण डायरी'),
                text: L('Your symptom diary is empty on this device. Tell me daily, for example "stiffness in the morning" or "swelling in the evening", and I will show your pattern — which symptom comes at what time of day.',
                        'इस डिवाइस पर आपकी लक्षण डायरी खाली है। रोज़ बताइए, जैसे "सुबह जकड़न होती है" या "शाम को सूजन होती है", और मैं आपका पैटर्न दिखाऊंगा — कौन सा लक्षण दिन के किस समय आता है।')
                    + next(L('Tell me today\'s symptom with time, for example "morning stiffness".', 'आज का लक्षण समय के साथ बताइए, जैसे "सुबह जकड़न"।')),
                actions: smartActions(isHi, ['precaution','exercises']) };
            const byTod = {}, bySym = {};
            syms.forEach(e => { const tod = e.tod || 'morning'; byTod[tod] = (byTod[tod] || 0) + 1; bySym[e.v] = (bySym[e.v] || 0) + 1; });
            const topTod = Object.entries(byTod).sort((a,b) => b[1]-a[1])[0];
            const topSym = Object.entries(bySym).sort((a,b) => b[1]-a[1])[0];
            const todLines = Object.entries(byTod).sort((a,b) => b[1]-a[1]).map(([k,v]) => `• ${todName[k] || k}: **${v}**`).join('\n');
            const advice = topTod[0] === 'morning'
                ? L('Morning symptoms are common due to overnight stiffness — gentle movement and warm pack in the morning usually help; do exercises after the body warms up.',
                    'रात भर की जकड़न के कारण सुबह के लक्षण सामान्य हैं — सुबह हल्की गति और गरम सेंक से आमतौर पर आराम मिलता है; शरीर गरम होने के बाद व्यायाम करें।')
                : topTod[0] === 'evening' || topTod[0] === 'night'
                ? L('Evening symptoms usually mean the day\'s load was more — take short breaks, elevate/support the part in the evening, and keep exercise load steady, not heavy.',
                    'शाम के लक्षण आमतौर पर दिन का भार अधिक होने का संकेत हैं — छोटे विराम लें, शाम को भाग को सहारा/ऊंचा रखें और व्यायाम भार स्थिर रखें, भारी नहीं।')
                : L('Keep noting symptoms with time daily; a clear pattern helps your physiotherapist adjust treatment.',
                    'रोज़ समय के साथ लक्षण नोट करते रहिए; स्पष्ट पैटर्न से फिजियोथेरेपिस्ट उपचार समायोजित कर सकते हैं।');
            return { title: L('📔 Your Symptom Pattern', '📔 आपका लक्षण पैटर्न'),
                text: L(`**Recorded on this device (${syms.length} entries):**\n${todLines}\n\nMost common symptom: **${symName[topSym[0]] || topSym[0]}** (${topSym[1]} time(s)), mostly in the **${todName[topTod[0]]}**.\n\n${advice}`,
                        `**इस डिवाइस पर दर्ज (${syms.length} प्रविष्टियां):**\n${todLines}\n\nसबसे सामान्य लक्षण: **${symName[topSym[0]] || topSym[0]}** (${topSym[1]} बार), अधिकतर **${todName[topTod[0]]}** में।\n\n${advice}`)
                    + next(L('Show this pattern at your next session.', 'अगले सेशन में यह पैटर्न दिखाइए।')),
                actions: smartActions(isHi, ['precaution','contact']) };
        }

        // --- Recovery score ---
        if (/(recovery score|mera score|score batao|kitna theek hua|progress score|रिकवरी स्कोर|स्कोर)/.test(t)) {
            const r = prismRecoveryScore(ctx, mem);
            const band = r.score >= 75 ? L('going very well 🌟','बहुत अच्छी चल रही है 🌟') : r.score >= 55 ? L('progressing steadily 👍','स्थिर रूप से आगे बढ़ रही है 👍') : r.score >= 40 ? L('needs more consistency 💪','अधिक नियमितता चाहिए 💪') : L('needs attention — please stay regular and inform the clinic if pain is high ⚠️','ध्यान चाहिए — नियमित रहिए और दर्द अधिक हो तो क्लिनिक को सूचित करें ⚠️');
            return { title: L('📈 Your Recovery Score', '📈 आपका रिकवरी स्कोर'),
                text: L(`**Recovery Score: ${r.score}/100** — your recovery is ${band}.\n\nThis score is based on: ${r.reasons.map(x => x.en).join(', ') || 'your sessions and daily check-ins'}.\n\nThis is only a simple guide from your daily check-ins on this device, not a medical report. Your physiotherapist checks real progress at sessions and **review after 2 weeks**.`,
                        `**रिकवरी स्कोर: ${r.score}/100** — आपकी रिकवरी ${band}।\n\nयह स्कोर इन पर आधारित है: ${r.reasons.map(x => x.hi).join(', ') || 'आपके सेशन और रोज़ की जांच'}।\n\nयह केवल इस डिवाइस पर आपकी रोज़ की जांच से बना सरल मार्गदर्शन है, चिकित्सा रिपोर्ट नहीं। असली प्रगति फिजियोथेरेपिस्ट सेशन और **2 सप्ताह बाद समीक्षा** में जांचते हैं।`)
                    + next(L('Tell me today\'s pain score to update your score.', 'स्कोर अपडेट करने के लिए आज का दर्द स्कोर बताइए।')),
                actions: smartActions(isHi, ['exercises','sessions']) };
        }

        // --- Exercise plan intelligence: order / time / rest / split ---
        if (/(exercise kab karu|kis time exercise|exercise ka time|order kya|kaunsi exercise pehle|pehle kaunsi|rest day|aaram ka din|split|do hisso|subah ya shaam exercise|व्यायाम कब|किस समय)/.test(t)) {
            const names = rows.map(r => r.name);
            const split = names.length >= 7
                ? L(`You have **${names.length} exercises**, so split them: do half in the morning and half in the evening. This keeps quality high and pain low.\n• **Morning:** ${names.slice(0, Math.ceil(names.length/2)).join(', ')}\n• **Evening:** ${names.slice(Math.ceil(names.length/2)).join(', ')}`,
                    `आपके **${names.length} व्यायाम** हैं, इसलिए बांटकर करें: आधे सुबह और आधे शाम। इससे गुणवत्ता अच्छी और दर्द कम रहेगा।\n• **सुबह:** ${names.slice(0, Math.ceil(names.length/2)).join(', ')}\n• **शाम:** ${names.slice(Math.ceil(names.length/2)).join(', ')}`)
                : names.length
                ? L(`You have **${names.length} exercises** — do them together in one sitting, in this order: gentle/mobility first, then strengthening, stretching last: ${names.join(' → ')}.`,
                    `आपके **${names.length} व्यायाम** हैं — एक साथ इस क्रम में करें: पहले हल्की गति, फिर मजबूती, अंत में खिंचाव: ${names.join(' → ')}।`)
                : L('No exercises are prescribed for you yet. Please contact the clinic (+91 97080 59081) so your physiotherapist can prescribe your plan.', 'अभी आपके लिए कोई व्यायाम निर्धारित नहीं है। कृपया क्लिनिक से संपर्क करें (+91 97080 59081) ताकि आपके फिजियोथेरेपिस्ट आपका कार्यक्रम निर्धारित कर सकें।');
            return { title: L('🗓️ Your Exercise Plan', '🗓️ आपकी व्यायाम योजना'),
                text: split + L(`\n\n**Best time:** morning after the body warms up, or evening — whichever you can do daily without fail. Avoid heavy exercise just after meals and just before sleep.\n**Rest:** gentle exercises daily; strengthening on alternate days if muscles feel very tired. Complete rest only if pain is above 5/10 or the clinic advises.`,
                                `\n\n**सर्वोत्तम समय:** सुबह शरीर गरम होने के बाद, या शाम — जो समय रोज़ बिना चूके हो सके। भोजन के तुरंत बाद और सोने से ठीक पहले भारी व्यायाम टालें।\n**आराम:** हल्के व्यायाम रोज़; मांसपेशियां बहुत थकी लगें तो मजबूती व्यायाम एक दिन छोड़कर। पूरा आराम केवल दर्द 5/10 से अधिक हो या क्लिनिक सलाह दे तब।`)
                    + next(L('Fix one daily time today and tell me "exercise done" after completing.', 'आज एक रोज़ का समय तय करें और पूरा करके "व्यायाम हो गया" बताइए।')),
                actions: smartActions(isHi, ['exercises','precaution']) };
        }

        // --- Smart reminders: next session / review / package ending ---
        if (/(reminder|yaad dilao|next session kab|agla session|review kab|package khatm hone|session kab aau|याद दिला|अगला सेशन|समीक्षा कब)/.test(t)) {
            const gap = smart3DaysSince(ctx.latestVisitDate);
            const rem = parseInt(String(ctx.remainingSessions || ''), 10);
            const bits = [];
            if (gap !== null) bits.push(L(`**Last session:** ${gap} day(s) ago.`, `**अंतिम सेशन:** ${gap} दिन पहले।`));
            if (!isNaN(rem)) bits.push(L(`**Sessions remaining:** ${rem}.`, `**शेष सेशन:** ${rem}।`));
            let advice, needBook = false;
            if (gap !== null && gap >= 5) { needBook = true; advice = L('It has been several days — please book your next session now so recovery does not slow down.', 'कई दिन हो गए हैं — रिकवरी धीमी न हो इसलिए कृपया अभी अगला सेशन बुक करें।'); }
            else if (!isNaN(rem) && rem <= 2) { needBook = true; advice = L('Your package is ending soon. Please discuss renewal at the clinic so treatment continues without a break.', 'आपका पैकेज जल्द समाप्त होने वाला है। उपचार बिना रुकावट जारी रहे इसलिए क्लिनिक में नवीनीकरण पर चर्चा करें।'); }
            else if (gap !== null && gap >= 12) { needBook = true; advice = L('Your 2-week review is due — please book an appointment for review.', 'आपकी 2 सप्ताह की समीक्षा का समय हो गया है — कृपया समीक्षा के लिए अपॉइंटमेंट बुक करें।'); }
            else advice = L('You are on track. Continue daily exercises, and come for your next session as planned. Review is done after 2 weeks of treatment.', 'आप सही दिशा में हैं। रोज़ व्यायाम जारी रखें और योजना अनुसार अगले सेशन के लिए आएं। समीक्षा उपचार के 2 सप्ताह बाद होती है।');
            return { title: L('🔔 Your Reminder', '🔔 आपका अनुस्मारक'),
                text: (bits.length ? bits.join('\n') + '\n\n' : '') + advice
                    + next(needBook ? L('Book your appointment using the buttons below.', 'नीचे दिए बटन से अपॉइंटमेंट बुक करें।') : L('Do today\'s exercises and report your pain score.', 'आज के व्यायाम करें और दर्द स्कोर बताइए।')),
                actions: needBook ? bookActions : smartActions(isHi, ['exercises','contact']) };
        }

        // --- Food / water around exercise ---
        if (/(khana kha|khane ke baad exercise|exercise se pehle khana|khali pet exercise|pani kitna|paani kitna|water intake|खाना खा|पानी कितना)/.test(t)) {
            return { title: L('🍽️ Food and Water Around Exercise', '🍽️ व्यायाम के आसपास खाना और पानी'),
                text: L('**Before exercise:** a light snack 30-60 minutes before is fine; avoid a heavy meal just before. Exercising on a completely empty stomach is not necessary.\n**After exercise:** eat protein (dal, milk, curd, paneer, egg, chicken, soy) within 1-2 hours to help muscles recover.\n**Water:** drink water before and after exercise; generally 2-2.5 litres a day suits most adults, more in heat or sweating — unless your doctor has restricted fluids.',
                        '**व्यायाम से पहले:** 30-60 मिनट पहले हल्का नाश्ता ठीक है; ठीक पहले भारी भोजन टालें। बिल्कुल खाली पेट व्यायाम आवश्यक नहीं है।\n**व्यायाम के बाद:** मांसपेशियों की रिकवरी के लिए 1-2 घंटे के अंदर प्रोटीन लें (दाल, दूध, दही, पनीर, अंडा, चिकन, सोया)।\n**पानी:** व्यायाम से पहले और बाद में पानी पिएं; सामान्यतः दिन में 2-2.5 लीटर अधिकांश वयस्कों के लिए उपयुक्त है, गर्मी या पसीने में अधिक — जब तक डॉक्टर ने तरल सीमित न किया हो।')
                    + next(L('Plan protein in your next meal today.', 'आज के अगले भोजन में प्रोटीन की योजना बनाएं।')),
                actions: smartActions(isHi, ['exercises','precaution']) };
        }

        // --- Sleep medicine caution ---
        if (/(neend ki dawai|neend ki goli|sleeping pill|sleep medicine|नींद की दवाई|नींद की गोली)/.test(t) || /(neend ki dawai|neend ki goli|sleeping pill)/i.test(raw)) {
            return { title: L('🌙 Sleep Medicine — Caution', '🌙 नींद की दवाई — सावधानी'),
                text: L('Please do not start sleep medicine on your own. It can cause dependence, morning heaviness, balance problems and falls, especially in older adults. First try: fixed sleep time, no mobile 30 minutes before bed, cool dark room, pillow support for the painful part, and daytime exercise. If sleep remains poor due to pain, discuss it with your doctor — only a doctor can decide if medicine is needed.',
                        'कृपया अपने आप नींद की दवाई शुरू न करें। इससे निर्भरता, सुबह भारीपन, संतुलन समस्या और गिरने का खतरा हो सकता है, विशेषकर बुज़ुर्गों में। पहले प्रयास करें: निश्चित सोने का समय, सोने से 30 मिनट पहले मोबाइल बंद, ठंडा अंधेरा कमरा, दर्द वाले भाग को तकिए का सहारा और दिन में व्यायाम। दर्द के कारण नींद खराब रहे तो डॉक्टर से चर्चा करें — दवाई आवश्यक है या नहीं, यह केवल डॉक्टर तय कर सकते हैं।')
                    + next(L('Try the sleep routine for 3 nights and tell me how you slept.', '3 रात यह नींद दिनचर्या अपनाएं और बताइए नींद कैसी रही।')),
                actions: smartActions(isHi, ['precaution','contact']) };
        }

        // --- Home machine TENS/IFT caution ---
        if (/(tens|ift|machine ghar|ghar par machine|current wali machine|मशीन घर|टेंस)/.test(t)) {
            return { title: L('⚡ Home Machine (TENS/IFT) — Caution', '⚡ घरेलू मशीन (TENS/IFT) — सावधानी'),
                text: L('Home TENS/IFT machines can reduce pain for some time, but they do not replace exercise and physiotherapy. Use only if the clinic has advised it for you, at the setting and time told, never on broken skin, never while sleeping, and keep away from the chest/neck front. **Do not use** if you have a pacemaker, metal implant at that area, pregnancy, or reduced sensation — ask the clinic first. If skin redness, burning or increased pain occurs, stop and inform the clinic.',
                        'घरेलू TENS/IFT मशीन कुछ समय दर्द कम कर सकती है, लेकिन यह व्यायाम और फिजियोथेरेपी का विकल्प नहीं है। केवल क्लिनिक ने आपके लिए सलाह दी हो तभी, बताई गई सेटिंग और समय पर उपयोग करें, टूटी त्वचा पर कभी नहीं, सोते समय कभी नहीं, और छाती/गर्दन के सामने से दूर रखें। **उपयोग न करें** यदि पेसमेकर है, उस भाग में धातु प्रत्यारोपण है, गर्भावस्था है या संवेदना कम है — पहले क्लिनिक से पूछें। त्वचा लालिमा, जलन या दर्द बढ़े तो रोककर क्लिनिक को सूचित करें।')
                    + next(L('Confirm home machine use at your next session.', 'अगले सेशन में घरेलू मशीन उपयोग की पुष्टि करें।')),
                actions: smartActions(isHi, ['precaution','contact']) };
        }

        // --- Warm water fomentation timing ---
        if (/(garam pani sek|garam paani|hot water bag|sek kitni der|sek kab|गरम पानी सेंक|सेंक कितनी देर)/.test(t)) {
            return { title: L('♨️ Warm Water Fomentation', '♨️ गरम पानी सेंक'),
                text: L('**When:** stiffness and chronic muscle pain — usually before exercise, so movement becomes easier. **How long:** 15-20 minutes at a time, warm not burning, with a cloth layer between bag and skin. **Avoid heat** on fresh injury/swelling (first 48 hours), open wounds, and areas with reduced sensation. Check skin every few minutes; stop if redness or burning increases.',
                        '**कब:** जकड़न और पुराने मांसपेशी दर्द में — आमतौर पर व्यायाम से पहले, ताकि गति आसान हो। **कितनी देर:** एक बार में 15-20 मिनट, गरम लेकिन जलाने वाला नहीं, थैली और त्वचा के बीच कपड़े की परत रखें। ताज़ी चोट/सूजन (पहले 48 घंटे), खुले घाव और कम संवेदना वाले भाग पर **गरम सेंक टालें**। हर कुछ मिनट में त्वचा जांचें; लालिमा या जलन बढ़े तो रोक दें।')
                    + next(L('Do warm fomentation, then gentle exercises.', 'गरम सेंक करें, फिर हल्के व्यायाम करें।')),
                actions: smartActions(isHi, ['sek','exercises']) };
        }

        // --- Children / elderly exercise caution ---
        if (/(bachche|bachcho|bacche|buzurg|budhe|elderly|old age exercise|बच्चे|बुज़ुर्ग)/.test(t)) {
            return { title: L('👨‍👩‍👧 Children and Elderly — Exercise Caution', '👨‍👩‍👧 बच्चे और बुज़ुर्ग — व्यायाम सावधानी'),
                text: L('**Children:** exercises should be playful, short and supervised; never force painful movement, and growth-plate areas need gentle handling. Report limp, fever or swelling to the clinic promptly.\n**Elderly:** exercise near a wall/chair support, rise slowly to avoid dizziness, keep good lighting and footwear, and stop if chest pain, breathlessness or severe dizziness occurs. Balance and strength exercises reduce fall risk when done regularly as advised.',
                        '**बच्चे:** व्यायाम खेल-खेल में, छोटे और निगरानी में हों; दर्द वाली गति कभी ज़बरदस्ती न कराएं और वृद्धि-क्षेत्रों को धीरे संभालें। लंगड़ाना, बुखार या सूजन तुरंत क्लिनिक को बताएं।\n**बुज़ुर्ग:** दीवार/कुर्सी के सहारे के पास व्यायाम करें, चक्कर से बचने के लिए धीरे उठें, अच्छी रोशनी और जूते रखें, और सीने में दर्द, सांस फूलना या तेज़ चक्कर हो तो रोक दें। संतुलन और मजबूती व्यायाम सलाह अनुसार नियमित करने से गिरने का खतरा कम होता है।')
                    + next(L('Confirm the exercise level at the next session.', 'अगले सेशन में व्यायाम स्तर की पुष्टि करें।')),
                actions: smartActions(isHi, ['precaution','contact']) };
        }

        // --- Physiotherapy duration (specific) ---
        if (/(physiotherapy kitne din|physio kitne din|kitne din physiotherapy|kitne session lagenge|फिजियोथेरेपी कितने दिन)/.test(t) || /(physiotherapy|physio)[^?]*kitne din|kitne session lagenge/i.test(raw)) {
            const rem = parseInt(String(ctx.remainingSessions || ''), 10);
            return { title: L('🗓️ How Many Days of Physiotherapy', '🗓️ फिजियोथेरेपी कितने दिन'),
                text: L(`It depends on your condition${ctx.diagnosis ? ' (**' + ctx.diagnosis + '**)' : ''}, pain level, and how regularly you exercise at home. Many conditions improve clearly in **2-6 weeks** with regular sessions; long-standing or post-surgery cases take longer.${!isNaN(rem) ? ` You have **${rem} session(s) remaining** in your current plan.` : ''} Progress is formally checked at **review after 2 weeks**, and the plan is adjusted then. Daily home exercise shortens total treatment time more than anything else.`,
                        `यह आपकी स्थिति${ctx.diagnosis ? ' (**' + ctx.diagnosis + '**)' : ''}, दर्द स्तर और घर पर व्यायाम नियमितता पर निर्भर करता है। कई स्थितियों में नियमित सेशन से **2-6 सप्ताह** में स्पष्ट सुधार होता है; पुराने या ऑपरेशन बाद के मामलों में अधिक समय लगता है।${!isNaN(rem) ? ` आपकी वर्तमान योजना में **${rem} सेशन शेष** हैं।` : ''} प्रगति **2 सप्ताह बाद समीक्षा** में औपचारिक रूप से जांची जाती है और योजना तब समायोजित होती है। रोज़ का घरेलू व्यायाम कुल उपचार समय सबसे अधिक घटाता है।`)
                    + next(L('Attend sessions regularly and do home exercises daily.', 'नियमित सेशन आएं और रोज़ घरेलू व्यायाम करें।')),
                actions: smartActions(isHi, ['sessions','exercises']) };
        }

        // --- Natural conversation: acknowledgement / thanks / understood ---
        if (/^(samajh gaya|samajh gayi|samajh aa gaya|theek hai|thik hai|ok|okay|thanks|thank you|dhanyavad|shukriya|समझ गया|समझ गई|धन्यवाद|ठीक है)[.! ]*$/.test(t.trim()) || /(samajh gaya|samajh aa gaya|thank you|dhanyavad|समझ गया|धन्यवाद)/.test(t)) {
            const pains = mem.pain || [];
            const lastPain = pains.length ? pains[pains.length - 1].v : null;
            const variantsEn = [
                'You are welcome. I am glad it is clear.',
                'Very good. Understanding your treatment is half the recovery.',
                'Happy to help. Small daily steps will bring steady improvement.'
            ];
            const variantsHi = [
                'आपका स्वागत है। अच्छा लगा कि बात स्पष्ट हो गई।',
                'बहुत बढ़िया। उपचार समझना रिकवरी का आधा भाग है।',
                'मदद करके खुशी हुई। रोज़ के छोटे कदम स्थिर सुधार लाएंगे।'
            ];
            const pick = (mem.topics || []).length % 3;
            return { title: L('😊 You Are Welcome', '😊 आपका स्वागत है'),
                text: (isHi ? variantsHi[pick] : variantsEn[pick])
                    + (lastPain !== null ? L(` Your last noted pain was ${lastPain}/10.`, ` आपका अंतिम दर्ज दर्द ${lastPain}/10 था।`) : '')
                    + follow(L('How is your pain right now, from 0 to 10?', 'अभी आपका दर्द कितना है, 0 से 10 में?')),
                actions: [
                    { label: L('🩺 Check My Pain', '🩺 मेरा दर्द जांचें'), onclick: "PrismAI.ask('Pain check')" },
                    { label: L('📈 My Recovery Score', '📈 मेरा रिकवरी स्कोर'), onclick: "PrismAI.ask('What is my recovery score?')" }
                ] };
        }
        return null;
    }

    function generatePersonalizedAnswer(query, context, preferredLang = null) {
        const q = String(query || '').trim();
        const isHi = preferredLang === 'hi' || (preferredLang === null && isQueryInHindi(q));
        const ctx = context || getActivePatientContext();
        try { if (ctx && ctx.isLoggedIn && prismPlanInactive(ctx, 7).inactive && !prismIsRedFlagQuery(q)) return prismInactiveAnswer(isHi); } catch (e) {}
        // UIFIX33: red-flag safety reply has highest priority, even when plan inactive
        if (prismIsRedFlagQuery(q)) {
            const _rfKb = (CLINICAL_KB.redFlags || []).find(rf => rf.pattern.test(q));
            if (_rfKb) return { isAlert: true, urgency: _rfKb.urgency, title: isHi ? _rfKb.titleHi : _rfKb.title, text: isHi ? _rfKb.hi : _rfKb.en,
                actions: [ { label: isHi ? "🚨 आपातकालीन कॉल (+91 97080 59081)" : "🚨 Emergency Call (+91 97080 59081)", href: "tel:+919708059081" },
                           { label: isHi ? "💬 व्हाट्सएप डॉक्टर" : "💬 WhatsApp Doctor", href: "https://wa.me/919708059081" } ] };
            return { isAlert: true, urgency: 'high',
                title: isHi ? '🚨 कृपया तुरंत संपर्क करें' : '🚨 Please Contact Immediately',
                text: isHi ? 'आपके लक्षण गंभीर हो सकते हैं। कृपया व्यायाम रोक दें, बैठ जाएं और तुरंत क्लिनिक को कॉल करें या नज़दीकी आपातकालीन सेवा में जाएं। अकेले न रहें और परिवार के किसी सदस्य को सूचित करें।\n\n**क्लिनिक संपर्क:** +91 97080 59081'
                           : 'Your symptoms may be serious. Please stop exercising, sit down, and call the clinic immediately or go to the nearest emergency service. Do not stay alone and inform a family member.\n\n**Clinic Contact:** +91 97080 59081',
                actions: [ { label: isHi ? "🚨 आपातकालीन कॉल (+91 97080 59081)" : "🚨 Emergency Call (+91 97080 59081)", href: "tel:+919708059081" },
                           { label: isHi ? "💬 व्हाट्सएप डॉक्टर" : "💬 WhatsApp Doctor", href: "https://wa.me/919708059081" } ] };
        }
        try { const _po = prismPrescribedOnlyAnswer(q, ctx, isHi); if (_po) return _po; } catch (e) {}
        try { const _smart5 = prismSmart5Answer(q, ctx, isHi); if (_smart5) { prismSmart3Memory.lastAnswer = _smart5; return _smart5; } } catch (e) {}
        try { const _smart4 = prismSmart4Answer(q, ctx, isHi); if (_smart4) { prismSmart3Memory.lastAnswer = _smart4; return _smart4; } } catch (e) {}
        try { const _local = prismLocalAnswer(q, ctx, isHi); if (_local) { prismSmart3Memory.lastAnswer = _local; return _local; } } catch (e) {}
        try { const _smart3 = smart3Answer(q, ctx, isHi); if (_smart3) return _smart3; } catch (e) {}
        try { const _smart2 = smart2Answer(q, ctx, isHi); if (_smart2) { prismSmart3Memory.lastAnswer = _smart2; return _smart2; } } catch (e) {}
        const _condIntent = conditionIntentOf(q);
        if (_condIntent) return simpleConditionAnswer(_condIntent, ctx, isHi);
        try { const _smart = smartAnswer(q, ctx, isHi); if (_smart) { prismSmart3Memory.lastAnswer = _smart; return _smart; } } catch (e) {}

        // 1. Critical Red Flag Triage (Highest Priority)
        for (const rf of CLINICAL_KB.redFlags) {
            if (rf.pattern.test(q)) {
                return {
                    isAlert: true,
                    urgency: rf.urgency,
                    title: isHi ? rf.titleHi : rf.title,
                    text: isHi ? rf.hi : rf.en,
                    actions: [
                        { label: isHi ? "🚨 आपातकालीन कॉल (+91 97080 59081)" : "🚨 Emergency Call (+91 97080 59081)", href: "tel:+919708059081" },
                        { label: isHi ? "💬 व्हाट्सएप डॉक्टर" : "💬 WhatsApp Doctor", href: "https://wa.me/919708059081" }
                    ]
                };
            }
        }

        // 2. "Know Your Doctor" Intent (Shows Assigned Doctor ONLY when logged in)
        if (/(doctor|doctor profile|know your doctor|doctors|ravi|supriya|puja|specialist|physiotherapist|qualification|lead clinician|who is my doctor|mera doctor|assigned doctor)/i.test(q)) {
            if (ctx.isLoggedIn && ctx.doctor) {
                const docName = ctx.doctor.toLowerCase();
                let doc = DOCTORS_DIRECTORY[0];
                if (docName.includes('supriya')) doc = DOCTORS_DIRECTORY[1];
                else if (docName.includes('puja')) doc = DOCTORS_DIRECTORY[2];

                return {
                    title: isHi ? `👨‍⚕️ आपके नियुक्त फिजियोथेरेपिस्ट: ${doc.name}` : `👨‍⚕️ Your Assigned Doctor: ${doc.name}`,
                    text: isHi
                        ? `**आपके नियुक्त मुख्य फिजियोथेरेपिस्ट (Assigned Treating Consultant):**\n\n` +
                          `• **नाम:** **${doc.name}**\n` +
                          `• **पद:** ${doc.designationHi || doc.designation}\n` +
                          `• **रजिस्ट्रेशन:** MIAP Reg No: **${doc.registrationNo}**\n` +
                          `• **योग्यता:** ${doc.degrees}\n` +
                          `• **अनुभव:** ${doc.experience}\n` +
                          `• **क्लिनिक परामर्श समय:** ${doc.timings}\n` +
                          `• **ओपीडी केंद्र:** ${doc.clinicLocations}\n\n` +
                          `**मुख्य चिकित्सकीय विशेषज्ञताएं:**\n` +
                          doc.specialtiesHi.slice(0, 3).map(s => `  ✓ ${s}`).join('\n') + `\n\n` +
                          `*आप सीधे अपने डॉक्टर से व्हाट्सएप पर परामर्श कर सकते हैं या उनकी पूरी प्रोफाइल देख सकते हैं।*`
                        : `**Your Assigned Treating Consultant:**\n\n` +
                          `• **Name:** **${doc.name}**\n` +
                          `• **Designation:** ${doc.designation}\n` +
                          `• **Registration:** MIAP Reg No: **${doc.registrationNo}**\n` +
                          `• **Qualifications:** ${doc.degrees}\n` +
                          `• **Clinical Experience:** ${doc.experience}\n` +
                          `• **Consultation Timings:** ${doc.timings}\n` +
                          `• **OPD Center:** ${doc.clinicLocations}\n\n` +
                          `**Key Clinical Mastery:**\n` +
                          doc.specialties.slice(0, 3).map(s => `  ✓ ${s}`).join('\n') + `\n\n` +
                          `*You can message your doctor directly on WhatsApp or open their full clinical profile below.*`,
                    actions: [
                        { label: isHi ? "💬 डॉक्टर को व्हाट्सएप करें" : "💬 WhatsApp Doctor", href: `https://wa.me/919708059081?text=${encodeURIComponent(doc.whatsappMsg)}` },
                        { label: isHi ? "👨‍⚕️ डॉक्टर का विवरण देखें" : "👨‍⚕️ View Doctor Profile", onclick: `PrismAI.openDoctorModal('${doc.id}')` }
                    ]
                };
            }

            return {
                title: isHi ? "👨‍⚕️ हमारे विशेषज्ञ डॉक्टर्स" : "👨‍⚕️ Know Your Doctor — Clinical Leadership",
                text: isHi
                    ? `**प्रिज्म हेल्थकेयर की विशेषज्ञ क्लिनिकल टीम:**\n\n` +
                      `1. **डॉ. रवि कुमार, PT** (संस्थापक निदेशक, MPT Neuro)\n` +
                      `   ↳ विशेषज्ञ: स्ट्रोक व लकवा पुनर्वास, जटिल रीढ़ व स्लिप डिस्क, ड्राई नीडलिंग।\n\n` +
                      `2. **डॉ. सुप्रिया, PT** (कंसलटेंट फिजियोथेरेपिस्ट)\n` +
                      `   ↳ विशेषज्ञ: महिला स्वास्थ्य (पेल्विक फ्लोर), घुटना व कूल्हा रिप्लेसमेंट रिकवरी।\n\n` +
                      `3. **डॉ. पूजा, PT** (सीनियर कंसलटेंट)\n` +
                      `   ↳ विशेषज्ञ: सेरेब्रल पाल्सी, ऑटिज्म, बच्चों में चलने-फिरने का विकास।\n\n` +
                      `*प्रत्येक डॉक्टर का संपूर्ण बायोडाटा देखने के लिए नीचे दिए गए बटन पर क्लिक करें।*`
                    : `**Prism Healthcare Clinical Leadership Team:**\n\n` +
                      `1. **Dr. Ravi Kumar, PT** (Founder Director, MPT Neurology)\n` +
                      `   ↳ Focus: Stroke Paralysis, Severe Spine & Disc, Dry Needling & Manual Therapy.\n\n` +
                      `2. **Dr. Supriya, PT** (Consultant Physiotherapist)\n` +
                      `   ↳ Focus: Women's Health (Pelvic Floor, Diastasis), Post-Surgical TKR/THR Rehab.\n\n` +
                      `3. **Dr. Puja, PT** (Senior Consultant)\n` +
                      `   ↳ Focus: Pediatric Neuro Rehab, Cerebral Palsy (CP), Autism & Milestones.\n\n` +
                      `*Click the button below to view detailed credentials, registration numbers, and schedules.*`,
                actions: [
                    { label: isHi ? "👨‍⚕️ डॉक्टरों का संपूर्ण विवरण देखें" : "👨‍⚕️ Open 'Know Your Doctor' Profile", onclick: "PrismAI.openDoctorModal()" },
                    { label: isHi ? "📅 अपॉइंटमेंट बुक करें" : "📅 Book Consultation", href: "appointment.html" }
                ]
            };
        }

        // 3. Patient-Specific Contextual Queries (When Logged In)
        if (ctx.isLoggedIn) {
            const diagText = ctx.diagnosis || "Clinical Rehabilitation Protocol";
            const matchedCond = CLINICAL_KB.conditions.find(c => c.match.test(diagText)) || CLINICAL_KB.conditions[0];

            // 3A. Session Attendance History & Timeline (Exact from patientLogs sheet)
            if (/(session.*history|attendance|how many session.*attend|kitne session.*kiye|kitne din.*aaye|kab kab|attendance history|session dates|haziri|attendance record|timeline|visit history|dates attended|mera attendance|meri haziri|attendance timeline)/i.test(q)) {
                const attendedRows = ctx.attendedRows || [];
                const attendedCount = ctx.attendedCount || 0;
                const firstDate = ctx.firstVisitDate || 'N/A';
                const latestDate = ctx.latestVisitDate || 'N/A';
                const rem = ctx.remainingSessions || 'Regular';
                const status = ctx.caseStatus || 'Active Rehabilitation';
                const rate = ctx.sessionRate ? `₹${ctx.sessionRate}` : 'Standard';

                let listStr = "";
                if (attendedRows.length > 0) {
                    const displayRows = attendedRows.slice(0, 15);
                    listStr = displayRows.map((r, i) => {
                        const d = formatSheetDate(r[8] || r[0]);
                        const type = r[7] || 'Rehab Session';
                        const fee = toNum(r[9]);
                        const doc = r[16] || ctx.doctor || 'Dr. Ravi Kumar, PT';
                        const feeStr = fee > 0 ? ` (₹${fee})` : '';
                        return `• **${d}:** ${type}${feeStr} — *${doc}*`;
                    }).join('\n');

                    if (attendedRows.length > 15) {
                        listStr += `\n*... एवं ${attendedRows.length - 15} और पुराने सेशन आपके पासबुक में दर्ज हैं।*`;
                    }
                } else {
                    listStr = isHi ? "• अभी तक कोई क्लिनिकल सेशन उपस्थिति दर्ज नहीं है।" : "• No individual session attendance entries recorded yet.";
                }

                const title = isHi ? `📅 सेशन उपस्थिति रिकॉर्ड (${attendedCount} सत्र)` : `📅 Session Attendance History (${attendedCount} Sessions)`;
                const text = isHi
                    ? `📅 **${ctx.name} जी, आपके क्लिनिकल सेशन उपस्थिति का आधिकारिक विवरण (क्लिनिक डेटाबेस रिकॉर्ड):**\n\n` +
                      `• **कुल पूरे किए गए सेशन:** **${attendedCount} सेशन**\n` +
                      `• **केस स्थिति:** **${status}**\n` +
                      `• **प्रथम सेशन (शुरुआत):** **${firstDate}**\n` +
                      `• **अंतिम/नवीनतम सेशन:** **${latestDate}**\n` +
                      `• **वॉलेट में शेष सेशन:** **${rem}**\n` +
                      `• **प्रति सेशन शुल्क दर:** **${rate}**\n\n` +
                      `📝 **हाल ही के उपस्थित सेशन की तिथियां:**\n` + listStr + `\n\n` +
                      `*प्रत्येक सेशन की विस्तृत रसीद और कटौती देखने के लिए पासबुक टैब खोलें।*`
                    : `📅 **${ctx.name}, official session attendance history verified from clinic database:**\n\n` +
                      `• **Total Attended Sessions:** **${attendedCount} Sessions**\n` +
                      `• **Rehabilitation Status:** **${status}**\n` +
                      `• **First Session (Enrollment):** **${firstDate}**\n` +
                      `• **Latest Session Attended:** **${latestDate}**\n` +
                      `• **Covered Sessions Remaining:** **${rem}**\n` +
                      `• **Per Session Rate:** **${rate}**\n\n` +
                      `📝 **Recent Verified Attendance Dates:**\n` + listStr + `\n\n` +
                      `*You can review your complete itemized session passbook from the records tab below.*`;

                return {
                    title,
                    text,
                    actions: [
                        { label: isHi ? "📖 पासबुक देखें" : "📖 Open Passbook", onclick: "PrismAI.triggerTab('records')" },
                        { label: isHi ? "🧘 मेरे व्यायाम" : "🧘 Prescribed Exercises", onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                        { label: isHi ? "💬 डॉक्टर से पूछें" : "💬 WhatsApp Doctor", href: "https://wa.me/919708059081" }
                    ]
                };
            }

            // 3B. Wallet, Balance & Payment History (Exact from Sheet)
            if (/(wallet|balance|due|advance|mera kitna bacha|kitna paisa|hisab|khata|payment|advance paid|passbook|outstanding|kitna baaki|paisa|ledger|credit)/i.test(q)) {
                const rem = ctx.remainingSessions || "Regular";
                const bal = ctx.walletBalance || "₹0";
                const due = ctx.outstandingDue || "₹0";
                const rate = ctx.sessionRate ? `₹${ctx.sessionRate}` : 'Standard';
                const payments = ctx.payments || [];

                let payListStr = "";
                if (payments.length > 0) {
                    payListStr = payments.map((p, i) => {
                        return `• **₹${p.amount.toLocaleString('en-IN')}:** ${p.date} (${p.type} / ${p.mode})`;
                    }).join('\n');
                } else {
                    payListStr = isHi ? "• कोई अग्रिम राशि दर्ज नहीं है (Pay-per-session)." : "• No advance deposits logged (Pay-per-session model).";
                }

                const title = isHi ? "💳 वॉलेट एवं खाता स्थिति" : "💳 Wallet & Account Balance Ledger";
                const text = isHi
                    ? `💳 **${ctx.name} जी, आपके खाते की वित्तीय स्थिति (क्लिनिक डेटाबेस रिकॉर्ड):**\n\n` +
                      `• **सक्रिय वॉलेट बैलेंस (Wallet Balance):** **${bal}**\n` +
                      `• **बकाया राशि (Outstanding Due):** **${due}**\n` +
                      `• **कवर किए गए शेष सेशन:** **${rem}**\n` +
                      `• **प्रति सेशन दर:** **${rate}/सत्र**\n` +
                      `• **उपचारक डॉक्टर:** **${ctx.doctor}**\n\n` +
                      `💵 **अग्रिम भुगतान एवं डिपॉजिट रिकॉर्ड:**\n` + payListStr + `\n\n` +
                      `💡 *प्रिज्म हेल्थकेयर में प्रत्येक क्लिनिकल सेशन के बाद सेशन शुल्क वॉलेट से पारदर्शी रूप से घटाया जाता है।*`
                    : `💳 **${ctx.name}, live account financial balance verified from clinic database:**\n\n` +
                      `• **Active Wallet Balance:** **${bal}**\n` +
                      `• **Outstanding Pending Due:** **${due}**\n` +
                      `• **Covered Sessions in Wallet:** **${rem}**\n` +
                      `• **Per-Session Rate:** **${rate}/session**\n` +
                      `• **Consultant:** **${ctx.doctor}**\n\n` +
                      `💵 **Recorded Advance Payments & Deposits:**\n` + payListStr + `\n\n` +
                      `💡 *At Prism Healthcare, session charges are debited transparently from your active wallet ledger upon each attended rehab session.*`;

                return {
                    title,
                    text,
                    actions: [
                        { label: isHi ? "📖 पासबुक टैब खोलें" : "📖 View Clinical Passbook", onclick: "PrismAI.triggerTab('records')" },
                        { label: isHi ? "🧾 आधिकारिक बिल" : "🧾 Official Bills", onclick: "PrismAI.ask('Show my official bills and receipts')" },
                        { label: isHi ? "💬 रिसेप्शन संपर्क" : "💬 WhatsApp Reception", href: "https://wa.me/919708059081" }
                    ]
                };
            }

            // 3C. Official Bills & Invoices (Exact from billsData sheet)
            if (/(bill|bills|invoice|receipt|rasid|statement|tax invoice|download bill|official receipt|invoice statement)/i.test(q)) {
                const bills = ctx.bills || [];
                let billsStr = "";
                let billActions = [];

                if (bills.length > 0) {
                    billsStr = bills.map((b, i) => {
                        const billNo = b[1] || `Stmt #${i+1}`;
                        const d = formatSheetDate(b[0]);
                        const fee = b[6] ? `₹${toNum(b[6]).toLocaleString('en-IN')}` : '₹0';
                        const paid = b[7] ? `₹${toNum(b[7]).toLocaleString('en-IN')}` : '₹0';
                        const bal = b[8] ? `₹${toNum(b[8]).toLocaleString('en-IN')}` : '₹0';
                        const token = b[11] || '';
                        const linkStr = token ? ` [देखें / View](bill.html?token=${token})` : '';
                        return `• **बिल नं: ${billNo}** (${d})\n  ↳ कुल शुल्क: **${fee}** | भुगतान: **${paid}** | शेष: **${bal}**${linkStr}`;
                    }).join('\n\n');

                    const latestToken = bills[0][11];
                    if (latestToken) {
                        billActions.push({
                            label: isHi ? "🧾 नवीनतम बिल खोलें" : "🧾 View Latest Invoice",
                            href: `bill.html?token=${latestToken}`
                        });
                    }
                } else {
                    billsStr = isHi
                        ? "• अभी तक आपके खाते पर कोई औपचारिक बिल/इनवॉइस जारी नहीं हुआ है। आपके सभी वित्तीय लेन-देन लाइव पासबुक में दर्ज हैं।"
                        : "• No formal GST invoices issued yet. Your transaction history is tracked in real-time in your Clinical Passbook.";
                }

                billActions.push({ label: isHi ? "📖 पासबुक देखें" : "📖 View Passbook", onclick: "PrismAI.triggerTab('records')" });
                billActions.push({ label: isHi ? "💬 बिल हेतु संपर्क" : "💬 Request Invoice on WhatsApp", href: `https://wa.me/919708059081?text=${encodeURIComponent('Please send my official invoice for Patient ID ' + ctx.id)}` });

                return {
                    title: isHi ? "🧾 आधिकारिक बिल एवं रसीदें" : "🧾 Official Invoices & Receipts",
                    text: isHi
                        ? `🧾 **${ctx.name} जी, आपके खाते से संबंधित आधिकारिक बिल (Official Invoices):**\n\n` + billsStr +
                          `\n\n💡 *आप किसी भी समय अपने इलाज का पूर्ण इनवॉइस रिसेप्शन से प्राप्त कर सकते हैं।*`
                        : `🧾 **${ctx.name}, official statements and billing invoices from file:**\n\n` + billsStr +
                          `\n\n💡 *Official PDF tax invoices can also be generated on demand via the clinic reception.*`,
                    actions: billActions
                };
            }

            // 3D. Prescribed Exercises & Home Workout Routine (Exact from exerciseData sheet)
            if (/(my|prescribed|assigned|meri|mera)?\s*(exercise|exercises|kasrat|vyayam|kसरत|workout|stretching|strengthening)|(exercise|kasrat|vyayam)\s*(batao|kya hai|kaise karein|dikhao|list|chart|schedule)/i.test(q)) {
                const exList = ctx.exercises || [];
                if (exList.length > 0) {
                    let formatted = exList.map((ex, i) => {
                        const name = ex[2] || `Exercise #${i+1}`;
                        const cat = ex[3] ? ` *[${ex[3]}]*` : '';
                        const steps = ex[4] ? `\n   ↳ **विधि/निर्देश:** ${ex[4]}` : '';
                        const freq = ex[6] ? `\n   ↳ **आवृत्ति:** **${ex[6]}**` : '';
                        const dates = (ex[7] || ex[8]) ? `\n   ↳ *निर्धारित: ${ex[7] || 'Clinical'} ${ex[8] ? '| समीक्षा: ' + ex[8] : ''}*` : '';
                        const videoLink = ex[5] && ex[5].startsWith('http') ? `\n   ↳ 🎥 [वीडियो गाइड देखें](${ex[5]})` : '';
                        return `**${i+1}. ${name}**${cat}${freq}${steps}${dates}${videoLink}`;
                    }).join('\n\n');

                    const intro = isHi
                        ? `🏋️ **${ctx.name} जी, आपके क्लिनिक डेटाबेस रिकॉर्ड में दर्ज आधिकारिक होम-व्यायाम (${exList.length} व्यायाम):**\n\n`
                        : `🏋️ **${ctx.name}, official prescribed exercises recorded on your chart (${exList.length} Exercises):**\n\n`;

                    const clinicalAdvice = isHi
                        ? `\n\n💡 **क्लिनिकल सुरक्षा नियम:**\n` +
                          `• **दर्द की सीमा:** कसरत आरामदायक और दर्द-रहित सीमा में ही करें; तीखे दर्द पर तुरंत रुकें।\n` +
                          `• **सांस:** खिंचाव के समय सांस न रोकें, सामान्य गति से सांस लेते रहें।\n` +
                          `• **सिकाई:** कसरत शुरू करने से पहले 15 मिनट गर्म पानी की सिकाई करें ताकि मांसपेशियां लचीली रहें।`
                        : `\n\n💡 **Clinical Safety Directives:**\n` +
                          `• **Pain-Free Range:** Perform repetitions smoothly within a comfortable arc; stop if sharp pain triggers.\n` +
                          `• **Respiration:** Maintain rhythmic breathing; never hold breath during muscle contraction.\n` +
                          `• **Thermal Prep:** Warm moist fermentation for 15 mins prior to stretching enhances tissue compliance.`;

                    return {
                        title: isHi ? `निर्धारित व्यायाम (${exList.length})` : `Prescribed Exercises (${exList.length})`,
                        text: intro + formatted + clinicalAdvice,
                        actions: [
                            { label: isHi ? "📋 पूरा व्यायाम चार्ट" : "📋 View Exercise Tab", onclick: "PrismAI.triggerTab('exercises')" },
                            { label: isHi ? "📋 डॉक्टर निर्देश" : "📋 Doctor Directives", onclick: "PrismAI.ask('What are my doctor directives and precautions?')" },
                            { label: isHi ? "💬 डॉक्टर से पूछें" : "💬 WhatsApp Doctor", href: "https://wa.me/919708059081" }
                        ]
                    };
                } else {
                    return {
                        title: isHi ? `अभी कोई व्यायाम निर्धारित नहीं है` : `No Exercises Prescribed Yet`,
                        text: (isHi
                            ? `🏋️ **${ctx.name} जी, अभी आपके लिए कोई घरेलू व्यायाम निर्धारित नहीं है।**\n\nकृपया क्लिनिक से संपर्क करें ताकि आपकी जांच के बाद आपके फिजियोथेरेपिस्ट आपका व्यायाम कार्यक्रम निर्धारित कर सकें। तब तक कोई नया व्यायाम अपने आप शुरू न करें।\n\n**क्लिनिक संपर्क:** +91 97080 59081 (कॉल / व्हाट्सएप)।`
                            : `🏋️ **${ctx.name}, no home exercises are prescribed for you yet.**\n\nPlease contact the clinic so your physiotherapist can prescribe your exercise plan after checking you. Until then, please do not start any new exercise on your own.\n\n**Clinic Contact:** +91 97080 59081 (call / WhatsApp).`),
                        actions: [
                            { label: isHi ? "📞 क्लिनिक को कॉल करें" : "📞 Call Clinic", href: "tel:+919708059081" },
                            { label: isHi ? "👨‍⚕️ डॉक्टर से पूछें" : "👨‍⚕️ WhatsApp Doctor", href: "https://wa.me/919708059081" }
                        ]
                    };
                }
            }

            // 3E. Doctor's Directives, Prescriptions & Precautions (Exact from sheet)
            if (/directive|instruction|precaution|doctor.*advice|doctor.*ne kya|savdhani|nirdesh|rule|doctor.*kya bola|doctor.*kya likha|kya savdhani|kya nahi karna|parhez|guidance|recommendation|more instruction|condition.*instruction|instruction.*condition/i.test(q)) {
                let text = "";
                const instList = ctx.instructions || [];

                if (instList.length > 0) {
                    const instFormatted = instList.map((inst, idx) => {
                        const title = inst[2] || (isHi ? `क्लिनिकल निर्देश #${idx+1}` : `Clinical Directive #${idx+1}`);
                        const note = inst[4] || '';
                        const freq = inst[6] ? ` *(आवृत्ति: ${inst[6]})*` : '';
                        const date = inst[7] ? ` [निर्धारित: ${formatSheetDate(inst[7])}]` : '';
                        const link = inst[5] && inst[5].startsWith('http') ? `\n   ↳ 🔗 [मार्गदर्शन लिंक](${inst[5]})` : '';
                        return `**${idx+1}. ${title}**${freq}${date}\n   ↳ **डॉक्टर निर्देश:** ${note}${link}`;
                    }).join('\n\n');

                    text = isHi
                        ? `📝 **${ctx.name} जी, आपके उपचारक विशेषज्ञ ${ctx.doctor} द्वारा डेटाबेस में दर्ज आधिकारिक निर्देश (${instList.length} निर्देश):**\n\n` + instFormatted +
                          `\n\n💡 *इन निर्देशों का सख्ती से पालन करने से दोबारा चोट लगने का जोखिम खत्म होता है और रिकवरी दोगुनी गति से होती है।*`
                        : `📝 **${ctx.name}, official clinical directives prescribed by ${ctx.doctor} (${instList.length} Directives):**\n\n` + instFormatted +
                          `\n\n💡 *Strict adherence to these directives prevents aggravating tissue strain and speeds functional recovery.*`;
                } else {
                    text = isHi
                        ? `📝 **${ctx.name} जी, आपके निदान (${diagText}) के अनुसार मुख्य क्लिनिकल सावधानियां:**\n\n` +
                          `• **झुकने व वजन से बचाव:** अचानक झुकने, कमर से सामान उठाने या 5 किग्रा से अधिक वजन उठाने से पूरी तरह बचें।\n` +
                          `• **मुद्रा नियंत्रण:** बैठते समय रीढ़ सीधी रखें और 40 मिनट से अधिक लगातार न बैठें (लम्बर सपोर्ट का उपयोग करें)।\n` +
                          `• **सिकाई:** दर्द वाले हिस्से पर दिन में 2 बार 15 मिनट गर्म पानी की सिकाई करें (सूजन न होने पर)।\n` +
                          `• **दैनिक व्यायाम:** क्लिनिक में सिखाए गए व्यायामों को दिन में 2 बार अनिवार्य रूप से दोहराएं।`
                        : `📝 **${ctx.name}, primary clinical precautions prescribed for your condition (${diagText}):**\n\n` +
                          `• **Spine & Joint Protection:** Strictly avoid sudden awkward bending, twisting, or lifting loads over 5 kg.\n` +
                          `• **Ergonomic Posture:** Maintain neutral spine with lumbar support; interrupt sitting every 40 minutes.\n` +
                          `• **Thermal Therapy:** Apply warm moist fermentation for 15 mins twice daily before stretches.\n` +
                          `• **Consistency:** Practice home exercises 2x daily as demonstrated by ${ctx.doctor}.`;
                }

                if (matchedCond) {
                    text += isHi
                        ? `\n\n🛡️ **रोग-विशिष्ट क्लिनिकल सावधानियां (${diagText}):**\n` + prismExtractPrecautionSections(matchedCond.hi)
                        : `\n\n🛡️ **Condition-Specific Clinical Precautions (${diagText}):**\n` + prismExtractPrecautionSections(matchedCond.en);
                }

                return {
                    title: isHi ? "डॉक्टर निर्देश एवं सावधानियां" : "Doctor Directives & Precautions",
                    text,
                    actions: [
                        { label: isHi ? "🧘 मेरे व्यायाम" : "🧘 Prescribed Exercises", onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                        { label: isHi ? "💬 डॉक्टर से पूछें" : "💬 WhatsApp Doctor", href: "https://wa.me/919708059081" },
                        { label: isHi ? "📖 पासबुक देखें" : "📖 View Passbook", onclick: "PrismAI.triggerTab('records')" }
                    ]
                };
            }

            // 3F. Complete Clinic Record (Comprehensive Clinic Database Record)
            if (/(sheet data|sheet record|clinic database|database record|complete clinic record|my record|mera record|sheet details|pura record|all data|dossier|full profile|sabhi record|complete record|data from sheet|master record)/i.test(q)) {
                const attendedCount = ctx.attendedCount || 0;
                const status = ctx.caseStatus || "Active Rehabilitation";
                const firstDate = ctx.firstVisitDate || "N/A";
                const latestDate = ctx.latestVisitDate || "N/A";
                const bal = ctx.walletBalance || "₹0";
                const due = ctx.outstandingDue || "₹0";
                const rem = ctx.remainingSessions || "Regular";
                const rate = ctx.sessionRate ? `₹${ctx.sessionRate}` : "Standard";
                const instCount = (ctx.instructions || []).length;
                const exCount = (ctx.exercises || []).length;
                const billCount = (ctx.bills || []).length;

                const title = isHi ? `📄 संपूर्ण मरीज रिकॉर्ड: ${ctx.name}` : `📄 Complete Clinic Record: ${ctx.name}`;
                const text = isHi
                    ? `📋 **${ctx.name} जी, आपके क्लिनिक डेटाबेस का संपूर्ण क्लिनिकल प्रोफाइल रिकॉर्ड:**\n\n` +
                      `👤 **मरीज पहचान एवं व्यक्तिगत विवरण:**\n` +
                      `• **पेशेंट आईडी:** **${ctx.id}**\n` +
                      `• **नाम:** **${ctx.name}**\n` +
                      `• **आयु / लिंग:** ${ctx.age || '-'} वर्ष / ${ctx.gender || '-'}\n` +
                      `• **फोन:** ${ctx.phone || '-'}\n` +
                      `• **पता / शहर:** ${ctx.address || 'पटना / बिहार'}\n\n` +
                      `🩺 **क्लिनिकल निदान एवं डॉक्टर:**\n` +
                      `• **पंजीकृत निदान:** **${diagText}**\n` +
                      `• **उपचारक मुख्य फिजियोथेरेपिस्ट:** **${ctx.doctor}** (Reg: ${ctx.doctorRegNo})\n\n` +
                      `📅 **उपस्थिति एवं पुनर्वास स्थिति:**\n` +
                      `• **केस स्थिति:** **${status}**\n` +
                      `• **कुल अटेंड किए गए सेशन:** **${attendedCount} सेशन**\n` +
                      `• **प्रथम सत्र तिथि:** **${firstDate}**\n` +
                      `• **नवीनतम सत्र तिथि:** **${latestDate}**\n` +
                      `• **शेष सेशन:** **${rem}**\n\n` +
                      `💳 **वित्तीय एवं वॉलेट खाता:**\n` +
                      `• **वॉलेट बैलेंस:** **${bal}**\n` +
                      `• **बकाया राशि:** **${due}**\n` +
                      `• **प्रति सत्र दर:** **${rate}**\n\n` +
                      `📝 **डेटाबेस में दर्ज प्रिस्क्रिप्शन:**\n` +
                      `• **डॉक्टर निर्देश:** **${instCount} निर्देश दर्ज**\n` +
                      `• **होम-व्यायाम:** **${exCount} व्यायाम दर्ज**\n` +
                      `• **जारी बिल:** **${billCount} इनवॉइस दर्ज**\n\n` +
                      `*यह सभी आंकड़े आपके क्लिनिक डेटाबेस से सीधे सत्यापित हैं।*`
                    : `📋 **${ctx.name}, your complete clinical record verified from clinic database:**\n\n` +
                      `👤 **Demographics & Profile:**\n` +
                      `• **Patient ID:** **${ctx.id}**\n` +
                      `• **Name:** **${ctx.name}**\n` +
                      `• **Age / Gender:** ${ctx.age || '-'}Y / ${ctx.gender || '-'}\n` +
                      `• **Phone:** ${ctx.phone || '-'}\n` +
                      `• **Address / City:** ${ctx.address || 'Patna / Bihar'}\n\n` +
                      `🩺 **Clinical Diagnosis & Lead Consultant:**\n` +
                      `• **Official Diagnosis:** **${diagText}**\n` +
                      `• **Treating Physiotherapist:** **${ctx.doctor}** (MIAP Reg: ${ctx.doctorRegNo})\n\n` +
                      `📅 **Rehabilitation Attendance Journey:**\n` +
                      `• **Case Status:** **${status}**\n` +
                      `• **Total Attended Sessions:** **${attendedCount} Sessions**\n` +
                      `• **Enrollment Date:** **${firstDate}**\n` +
                      `• **Latest Session Attended:** **${latestDate}**\n` +
                      `• **Covered Sessions Remaining:** **${rem}**\n\n` +
                      `💳 **Financial Ledger & Wallet:**\n` +
                      `• **Active Wallet Balance:** **${bal}**\n` +
                      `• **Outstanding Due:** **${due}**\n` +
                      `• **Per-Session Rate:** **${rate}**\n\n` +
                      `📝 **Active Prescriptions on Record:**\n` +
                      `• **Doctor Directives:** **${instCount} Directives on file**\n` +
                      `• **Prescribed Exercises:** **${exCount} Exercises on file**\n` +
                      `• **Official Bills:** **${billCount} Statements on file**\n\n` +
                      `*All data points are synchronized live with your clinic database.*`;

                return {
                    title,
                    text,
                    actions: [
                        { label: isHi ? "📋 डॉक्टर निर्देश" : "📋 Directives", onclick: "PrismAI.ask('What are my doctor directives and precautions?')" },
                        { label: isHi ? "🧘 मेरे व्यायाम" : "🧘 Prescribed Exercises", onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                        { label: isHi ? "📅 सेशन उपस्थिति" : "📅 Attendance Timeline", onclick: "PrismAI.ask('Show my session attendance history')" },
                        { label: isHi ? "📖 पासबुक देखें" : "📖 Open Passbook", onclick: "PrismAI.triggerTab('records')" }
                    ]
                };
            }

            // 3G. Condition, Diagnosis & Pathology Deep-Dive
            if (/(my|about my|explain my|details of my|tell me about my|information on my)\s*(diagnosis|condition|problem|disease|injury|case)|(mera|meri|mujhe)\s*(bimari|problem|takleef|kya hua|condition)|batao.*(bimari|problem|condition)|kya hua hai|kya bimari hai|what is my problem|meri bimari kya hai|batao meri problem/i.test(q)) {
                let text = isHi
                    ? `👤 **नमस्ते ${ctx.name} जी!**\n\n` +
                      `• **पंजीकृत निदान (Registered Diagnosis):** **${diagText}**\n` +
                      `• **उपचारक मुख्य फिजियोथेरेपिस्ट:** **${ctx.doctor}** (Reg: ${ctx.doctorRegNo})\n` +
                      `• **पुनर्वास प्रगति:** **${ctx.attendedCount} सेशन पूर्ण** | स्थिति: **${ctx.caseStatus}**\n` +
                      `• **वॉलेट एवं शेष सेशन:** शेष **${ctx.remainingSessions}** | बैलेंस: **${ctx.walletBalance}**\n\n` +
                      `🔬 **रोग एवं फिजियोथेरेपी क्लिनिकल सारांश:**\n` +
                      (matchedCond ? prismExtractPrecautionSections(matchedCond.hi) : "डॉक्टर द्वारा निर्देशित व्यायाम और सावधानियों का नियमित पालन करें।\n\n")
                    : `👤 **Hello ${ctx.name}!**\n\n` +
                      `• **Registered Diagnosis:** **${diagText}**\n` +
                      `• **Treating Lead Consultant:** **${ctx.doctor}** (MIAP Reg: ${ctx.doctorRegNo})\n` +
                      `• **Rehabilitation Progress:** **${ctx.attendedCount} Sessions Completed** | Status: **${ctx.caseStatus}**\n` +
                      `• **Wallet & Sessions:** **${ctx.remainingSessions} Left** | Balance: **${ctx.walletBalance}**\n\n` +
                      `🔬 **Clinical Pathology & Recovery Overview:**\n` +
                      (matchedCond ? prismExtractPrecautionSections(matchedCond.en) : "Please continue with the active rehabilitation protocol directed by your physiotherapist.\n\n");

                // Append custom directives from sheet
                if (ctx.instructions && ctx.instructions.length > 0) {
                    text += isHi ? `\n\n📝 **आपके क्लिनिक डेटाबेस रिकॉर्ड में दर्ज डॉक्टर निर्देश (${ctx.instructions.length}):**\n` : `\n\n📝 **Doctor Directives Prescribed on Your Chart (${ctx.instructions.length}):**\n`;
                    ctx.instructions.forEach((inst, i) => {
                        const title = inst[2] || `Instruction #${i+1}`;
                        const note = inst[4] || '';
                        const freq = inst[6] ? ` *(आवृत्ति: ${inst[6]})*` : '';
                        text += `• **${title}:** ${note}${freq}\n`;
                    });
                }

                // Append prescribed home exercises from sheet
                if (ctx.exercises && ctx.exercises.length > 0) {
                    text += isHi ? `\n\n🏋️ **आपके निर्धारित होम-व्यायाम (${ctx.exercises.length}):**\n` : `\n\n🏋️ **Prescribed Home Exercises on File (${ctx.exercises.length}):**\n`;
                    ctx.exercises.forEach((ex, i) => {
                        const exName = ex[2] || `Exercise #${i+1}`;
                        const freq = ex[6] ? ` (${ex[6]})` : '';
                        const steps = ex[4] ? ` — ${ex[4]}` : '';
                        text += `• **${exName}**${freq}${steps}\n`;
                    });
                }

                // Append thermal guidance
                text += isHi
                    ? `\n\n❄️/🔥 **सिकाई निर्देश:** यदि दर्द या जकड़न हो, तो कसरत से पहले 15 मिनट गर्म पानी की सिकाई करें (ताज़ी चोट/सूजन पर 15 मिनट बर्फ लगाएं)।`
                    : `\n\n❄️/🔥 **Thermal Regimen:** Apply warm moist compress for 15 mins before stretching (use ice pack for acute post-exercise swelling).`;

                return {
                    title: isHi ? `निदान एवं निर्देश: ${diagText}` : `Diagnosis & Instructions: ${diagText}`,
                    text,
                    actions: [
                        { label: isHi ? `📋 डॉक्टर निर्देश (${ctx.instructions.length})` : `📋 Directives (${ctx.instructions.length})`, onclick: "PrismAI.ask('What are my doctor directives and precautions?')" },
                        { label: isHi ? `🧘 मेरे व्यायाम (${ctx.exercises.length})` : `🧘 Prescribed Exercises (${ctx.exercises.length})`, onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                        { label: isHi ? `📅 उपस्थिति (${ctx.attendedCount})` : `📅 Attendance (${ctx.attendedCount})`, onclick: "PrismAI.ask('Show my session attendance history')" },
                        { label: isHi ? "👨‍⚕️ डॉक्टर प्रोफाइल" : "👨‍⚕️ Know Your Doctor", onclick: "PrismAI.openDoctorModal()" }
                    ]
                };
            }

            // 3H. Comprehensive Treatment Roadmap ("What Should I Do?", "Advice For Me", "Mera Ilaaj")
            if (/what should i do|kya karu|kya karein|advice for me|meri takleef|kya karna chahiye|treatment plan|mer(a|i) ilaj|guide me|mujhe kya|batao kya|recovery plan|roadmap/i.test(q)) {
                let text = isHi
                    ? `🏥 **${ctx.name} जी, आपके रोग (${diagText}) का संपूर्ण क्लिनिकल रिकवरी प्लान:**\n\n` +
                      `1. **उपचारक डॉक्टर:** **${ctx.doctor}** (MIAP Reg: ${ctx.doctorRegNo}, प्रिज्म हेल्थकेयर पटना)\n` +
                      `2. **प्राथमिक लक्ष्य:** दर्द और सूजन को शांत करना, नसों का दबाव हटाना और मांसपेशियों को मजबूत करना।\n` +
                      `3. **दैनिक कसरत:** आपके चार्ट में निर्धारित ${ctx.exercises.length || 'क्लिनिकल'} व्यायाम दिन में 2 बार नियमित करें।\n` +
                      `4. **सिकाई:** कसरत से पहले 15 मिनट गर्म पानी की सिकाई करें।\n` +
                      `5. **सावधानी:** दर्द बढ़ाने वाली गतिविधियों (झुकना/वजन उठाना/पालथी मारना) से बचें।\n` +
                      `6. **सेशन प्रगति:** कुल **${ctx.attendedCount}** सेशन संपन्न; शेष **${ctx.remainingSessions || 'नियमित'}** सेशन पूरे करें ताकि पूरी रिकवरी हो सके।`
                    : `🏥 **${ctx.name}, complete clinical treatment roadmap for ${diagText}:**\n\n` +
                      `1. **Consultant Lead:** **${ctx.doctor}** (MIAP Reg: ${ctx.doctorRegNo}, Prism Healthcare Patna)\n` +
                      `2. **Therapeutic Goal:** Decompress irritated nerves/joints, resolve inflammation, and rebuild biomechanical stability.\n` +
                      `3. **Daily Routine:** Complete your ${ctx.exercises.length || 'designated'} home exercise routine 2 times daily within pain-free range.\n` +
                      `4. **Thermal Care:** 15 minutes of warm moist compress before stretching.\n` +
                      `5. **Precautions:** Strictly avoid forward lumbar bending or overloading affected joints.\n` +
                      `6. **Sessions:** **${ctx.attendedCount}** attended; complete your remaining **${ctx.remainingSessions || 'active'}** sessions for structural recovery.`;

                return {
                    title: isHi ? "आपका संपूर्ण उपचार प्लान" : "Your Clinical Treatment Roadmap",
                    text,
                    actions: [
                        { label: isHi ? "📋 डॉक्टर निर्देश" : "📋 Doctor Directives", onclick: "PrismAI.ask('What are my doctor directives and precautions?')" },
                        { label: isHi ? "🧘 मेरे व्यायाम" : "🧘 My Exercises", onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                        { label: isHi ? "📅 नया सेशन बुक करें" : "📅 Book Session", href: "appointment.html" }
                    ]
                };
            }

            // 3I. Condition-Specific Sleeping Posture
            if (/sleep|sleeping|soyein|kaise sona|bed|pillow|takia|takkiya|posture|position|baithna/i.test(q)) {
                let text = "";
                const isBackOrSciatica = /(back|lumbar|sciatica|disc|pivd|lsrn)/i.test(diagText);
                const isNeckOrCervical = /(cervical|neck|radiculopathy|csrn)/i.test(diagText);
                const isBell = /(bell|facial)/i.test(diagText);
                const isShoulder = /(shoulder|frozen|rotator|supraspinatus|capsulitis)/i.test(diagText);
                const isKnee = /(knee|osteoarthritis|acl|meniscus|patella|tkr)/i.test(diagText);

                if (isBackOrSciatica) {
                    text = isHi
                        ? `🛏️ **कमर दर्द एवं सायटिका के लिए सोने की सही मुद्रा (${diagText}):**\n\n` +
                          `• **करवट लेकर सोना (सर्वोत्तम):** दोनों घुटनों के बीच मध्यम आकार का तकिया रखें। इससे रीढ़ और पेल्विस का खिंचाव खत्म हो जाता है।\n` +
                          `• **पीठ के बल सोना:** घुटनों के नीचे गोल तकिया लगाएं ताकि कमर का निचला हिस्सा बिस्तर पर आराम से टिके।\n` +
                          `• **सावधानी:** पेट के बल (औंधे मुंह) कभी न सोएं, इससे रीढ़ पर भारी दबाव पड़ता है।`
                        : `🛏️ **Optimal Sleeping Posture for Low Back Pain & Sciatica (${diagText}):**\n\n` +
                          `• **Side-Sleeping (Best):** Sleep with a pillow between your knees to keep pelvis and spine aligned.\n` +
                          `• **Back-Sleeping (Supine):** Place a supportive pillow under your knees to eliminate lumbar arch tension.\n` +
                          `• **Avoid:** Never sleep prone (on your stomach); it compresses lumbar facet joints.`;
                } else if (isNeckOrCervical) {
                    text = isHi
                        ? `🛏️ **सर्वाइकल एवं गर्दन दर्द के लिए सोने की सही मुद्रा (${diagText}):**\n\n` +
                          `• **तकिया:** गर्दन के प्राकृतिक घुमाव को सहारा देने वाला मध्यम पतला सर्वाइकल तकिया प्रयोग करें।\n` +
                          `• **मुद्रा:** पीठ के बल या करवट लेकर सोएं। तकिया सिर के साथ गर्दन के नीचे भी होना चाहिए।\n` +
                          `• **सावधानी:** बहुत ऊंचा या डबल तकिया न लगाएं। पेट के बल सोने से बचें।`
                        : `🛏️ **Optimal Sleeping Posture for Neck & Cervical Pain (${diagText}):**\n\n` +
                          `• **Pillow Selection:** Use a contoured cervical pillow filling the hollow of your neck. Avoid thick double pillows.\n` +
                          `• **Position:** Sleep on your back or side with neck in neutral alignment.\n` +
                          `• **Avoid:** Sleeping on your stomach forces 90° cervical rotation all night.`;
                } else if (isBell) {
                    text = isHi
                        ? `🛏️ **बेल्स पाल्सी (चेहरे के लकवे) में सोने के नियम:**\n\n` +
                          `• **सिर की ऊंचाई:** सिर को 30 डिग्री थोड़ा ऊंचा रखकर सोएं ताकि चेहरे की सूजन कम हो।\n` +
                          `• **आंख की सुरक्षा:** रात को डॉक्टर द्वारा बताई गई आई-ऑइंटमेंट लगाएं और आंख पर आई-पैच लगाएं।\n` +
                          `• **सावधानी:** चेहरे पर सीधे पंखे या खिड़की की ठंडी हवा न लगने दें।`
                        : `🛏️ **Sleeping Instructions for Bell's Palsy:**\n\n` +
                          `• **Elevation:** Keep your head elevated on 1-2 pillows (30 degrees) to promote facial drainage.\n` +
                          `• **Corneal Shield:** Apply nighttime lubricating ointment and tape/patch the eyelid to prevent ulceration.\n` +
                          `• **Draft Protection:** Avoid sleeping under direct fan drafts or open air-conditioner vents.`;
                } else if (isShoulder) {
                    text = isHi
                        ? `🛏️ **कंधे के दर्द व फ्रोजन शोल्डर/सुप्रास्पाइनेटस में सोने की मुद्रा (${diagText}):**\n\n` +
                          `• **स्वस्थ करवट सोएं:** दर्द वाले कंधे को ऊपर रखें और उसके नीचे तकिया लगाकर हाथ को सहारा दें।\n` +
                          `• **पीठ के बल सोना:** पीठ के बल लेटकर प्रभावित कोहनी के नीचे तकिया रखें।\n` +
                          `• **सावधानी:** दर्द वाले कंधे पर दबाव देकर कभी न सोएं।`
                        : `🛏️ **Sleeping Instructions for Shoulder / Rotator Cuff (${diagText}):**\n\n` +
                          `• **Unaffected Side:** Sleep on the non-painful side with a pillow hugging the affected arm.\n` +
                          `• **Back-Sleeping:** Support the affected elbow on a small pillow to prevent shoulder extension stress.\n` +
                          `• **Avoid:** Sleeping directly on the painful shoulder joint.`;
                } else {
                    text = isHi
                        ? `🛏️ **स्वस्थ रीढ़ व जोड़ों के लिए सोने के नियम:**\n\n` +
                          `• **करवट सोना:** घुटनों के बीच तकिया रखें ताकि रीढ़ सीधी रहे।\n` +
                          `• **गद्दे का चयन:** बहुत नरम गद्दे से बचें; मध्यम सख्त (Medium-Firm) ऑर्थोपेडिक गद्दे का उपयोग करें।\n` +
                          `• **उठने का तरीका:** बिस्तर से उठते समय पहले करवट लें, फिर हाथ के सहारे धीरे-धीरे उठकर बैठें।`
                        : `🛏️ **Ergonomic Sleeping & Joint Protection:**\n\n` +
                          `• **Neutral Alignment:** Use a medium-firm orthopedic mattress with side-sleeping knee support.\n` +
                          `• **Getting Out of Bed:** Log-roll to your side first, then push up with your arms rather than sitting straight up.`;
                }

                return {
                    title: isHi ? "सोने की सही मुद्रा (Sleeping Posture)" : "Ergonomic Sleeping Posture",
                    text,
                    actions: [
                        { label: isHi ? "📋 डॉक्टर निर्देश" : "📋 Doctor Directives", onclick: "PrismAI.ask('What are my doctor directives and precautions?')" }
                    ]
                };
            }

            // 3J. Diet, Food & Nutrition for Healing
            if (/diet|food|khana|kya khayein|nutrition|eating|parhez|kya nahi khana/i.test(q)) {
                let text = isHi
                    ? `🥗 **${ctx.name} जी, फिजियोथेरेपी रिकवरी के लिए पौष्टिक आहार (${diagText}):**\n\n` +
                      `• **नसों व मांसपेशियों की रिकवरी:** विटामिन B12, अंकुरित अनाज, हरी पत्तेदार सब्जियां, दूध व पनीर का सेवन करें।\n` +
                      `• **जोड़ों व हड्डियों की मजबूती:** कैल्शियम और विटामिन D3 (धूप, डेयरी उत्पाद, तिल) भरपूर लें।\n` +
                      `• **सूजन कम करने वाले खाद्य पदार्थ:** हल्दी वाला दूध (Curcumin), अदरक, अखरोट व अलसी का प्रयोग करें।\n` +
                      `• **पानी का संतुलन:** मांसपेशियों में क्रैम्प और जकड़न से बचने के लिए दिन भर में 2.5 से 3 लीटर पानी पिएं।\n` +
                      `• **परहेज:** अत्यधिक मीठा, तली-भुनी चीजें और जंक फूड से बचें जो सूजन बढ़ाते हैं।`
                    : `🥗 **${ctx.name}, evidence-based nutrition for tissue & joint healing (${diagText}):**\n\n` +
                      `• **Nerve & Muscle Regeneration:** Vitamin B12, lean proteins, pulses, leafy greens, and eggs.\n` +
                      `• **Bone & Cartilage Health:** Calcium, Vitamin D3, seeds, and adequate natural morning sunlight.\n` +
                      `• **Anti-Inflammatory Foods:** Turmeric (curcumin), ginger, walnuts, and omega-3 rich foods.\n` +
                      `• **Hydration:** 2.5-3 liters of water daily to maintain intervertebral disc and fascial hydration.\n` +
                      `• **Avoid:** Excess refined sugar, trans-fats, and deep-fried foods which amplify systemic inflammation.`;

                return {
                    title: isHi ? "स्वास्थ्यवर्धक आहार (Diet & Nutrition)" : "Clinical Nutrition & Diet Guidelines",
                    text,
                    actions: [
                        { label: isHi ? "🧘 मेरे व्यायाम" : "🧘 My Exercises", onclick: "PrismAI.ask('Explain my prescribed exercises')" }
                    ]
                };
            }

            // 3K. Query about remaining sessions, balance, or billing (Alias)
            if (/remaining session|how many session|kitna session|balance|wallet|due|advance|mera kitna bacha|bill|kitne din/i.test(q)) {
                const rem = ctx.remainingSessions || "Active";
                const bal = ctx.walletBalance || "₹0";

                let text = isHi
                    ? `💳 **${ctx.name} जी, आपके खाते की वर्तमान स्थिति:**\n\n` +
                      `• **सत्र उपस्थिति (Sessions Attended):** **${ctx.attendedCount} सत्र**\n` +
                      `• **शेष सेशन (Sessions Remaining):** **${rem}**\n` +
                      `• **वॉलेट बैलेंस (Wallet Balance):** **${bal}**\n` +
                      `• **उपचारक डॉक्टर:** **${ctx.doctor}**\n` +
                      `• **पंजीकृत निदान:** **${diagText}**\n\n` +
                      `आप क्लिनिक में अगला सेशन ले सकते हैं या पोर्टल पासबुक से अपना पूरा हिसाब देख सकते हैं।`
                    : `💳 **${ctx.name}, here is your live clinical account status:**\n\n` +
                      `• **Attended Sessions:** **${ctx.attendedCount} Sessions**\n` +
                      `• **Sessions Remaining:** **${rem}**\n` +
                      `• **Active Wallet Balance:** **${bal}**\n` +
                      `• **Consultant:** **${ctx.doctor}**\n` +
                      `• **Registered Condition:** **${diagText}**\n\n` +
                      `You can attend your next scheduled session or inspect your passbook timeline directly from the portal.`;

                return {
                    title: isHi ? "सेशन एवं वॉलेट स्थिति" : "Session & Wallet Status",
                    text,
                    actions: [
                        { label: isHi ? "📖 पासबुक देखें" : "📖 View Clinical Passbook", onclick: "PrismAI.triggerTab('records')" },
                        { label: isHi ? "📅 नया सेशन बुक करें" : "📅 Book Session", href: "appointment.html" }
                    ]
                };
            }
        }

        // 4. Thermal Therapy Rules (Ice vs Heat / Sikai)
        if (/(ice|cold|heat|hot|garam|thanda|sikai|fermentation|warm compress|baraf|barf)/i.test(q)) {
            const mentionsIce = /(ice|cold|thanda|baraf|barf|swelling|fresh|sprain)/i.test(q);
            const mentionsHeat = /(heat|hot|garam|stiffness|tightness|warm)/i.test(q);

            let resultText = "";
            if (mentionsIce && !mentionsHeat) {
                resultText = isHi ? CLINICAL_KB.thermal.ice.hi : CLINICAL_KB.thermal.ice.en;
            } else if (mentionsHeat && !mentionsIce) {
                resultText = isHi ? CLINICAL_KB.thermal.heat.hi : CLINICAL_KB.thermal.heat.en;
            } else {
                resultText = isHi
                    ? `${CLINICAL_KB.thermal.ice.hi}\n\n---\n\n${CLINICAL_KB.thermal.heat.hi}`
                    : `${CLINICAL_KB.thermal.ice.en}\n\n---\n\n${CLINICAL_KB.thermal.heat.en}`;
            }

            return {
                title: isHi ? "सिकाई के नियम (Ice vs Heat Guide)" : "Thermal Therapy Rules (Ice vs Heat)",
                text: resultText,
                actions: [
                    { label: isHi ? "👨‍⚕️ डॉक्टर प्रोफाइल" : "👨‍⚕️ Know Your Doctor", onclick: "PrismAI.openDoctorModal()" }
                ]
            };
        }

        // 5. Clinical Condition Matches (Spine, Knee, Shoulder, Neuro, Peds, Women, etc.)
        for (const cond of CLINICAL_KB.conditions) {
            if (cond.match.test(q)) {
                return {
                    title: isHi ? cond.titleHi : cond.title,
                    text: prismStripExerciseSections(isHi ? cond.hi : cond.en),
                    actions: [
                        { label: isHi ? "👨‍⚕️ डॉक्टर के बारे में जानें" : "👨‍⚕️ Know Your Doctor", onclick: "PrismAI.openDoctorModal()" },
                        { label: isHi ? "📅 अपॉइंटमेंट बुक करें" : "📅 Book Appointment", href: "appointment.html" },
                        { label: isHi ? "📞 क्लिनिक कॉल" : "📞 Call Clinic", href: "tel:+919708059081" }
                    ]
                };
            }
        }

        // 6. Clinic FAQs (Timings, Fees, Doctors, Home Visits, Soreness, Medicines)
        for (const faq of CLINICAL_KB.faqs) {
            if (faq.match.test(q)) {
                return {
                    title: isHi ? "क्लिनिकल जानकारी" : "Prism Healthcare Information",
                    text: isHi ? faq.hi : faq.en,
                    actions: [
                        { label: isHi ? "👨‍⚕️ डॉक्टर प्रोफाइल" : "👨‍⚕️ Know Your Doctor", onclick: "PrismAI.openDoctorModal()" }
                    ]
                };
            }
        }

        // UIFIX30 smart fallback: best-guess topics, never a dead end.
        try { const _fb = smart3Fallback(q, ctx, isHi); if (_fb) return _fb; } catch (e) {}

        // 7. Fallback for Logged-in Patient vs General Visitor
        if (ctx.isLoggedIn) {
            const docName = ctx.doctor || "Dr. Ravi Kumar, PT";
            const diagName = ctx.diagnosis || "Physiotherapy Care Plan";
            const attendedCount = ctx.attendedCount || 0;
            const rem = ctx.remainingSessions || "Regular";
            const bal = ctx.walletBalance || "₹0";
            const instCount = (ctx.instructions || []).length;
            const exCount = (ctx.exercises || []).length;

            if (isHi) {
                return {
                    title: `प्रिज्म क्लिनिकल केयर: ${ctx.name}`,
                    text: `नमस्ते **${ctx.name}** जी!\n\n` +
                          `आपका सक्रिय पुनर्वास प्रोफाइल **${docName}** के अंतर्गत **${diagName}** के लिए लोड है।\n\n` +
                          `• **उपस्थिति प्रगति:** कुल **${attendedCount}** सत्र पूरे किए | शेष: **${rem}** सत्र\n` +
                          `• **वॉलेट बैलेंस:** **${bal}**\n` +
                          `• **डॉक्टर निर्देश:** चार्ट पर **${instCount}** निर्देश दर्ज हैं\n` +
                          `• **होम व्यायाम:** चार्ट पर **${exCount}** व्यायाम निर्धारित हैं\n\n` +
                          `आप मुझसे अपनी बीमारी, डॉक्टर के निर्देश, व्यायाम, सत्र उपस्थिति या सोने की सही मुद्रा के बारे में कोई भी प्रश्न पूछ सकते हैं।`,
                    actions: [
                        { label: `📋 डॉक्टर निर्देश (${instCount})`, onclick: "PrismAI.ask('What are my doctor directives and precautions?')" },
                        { label: `🧘 मेरे व्यायाम (${exCount})`, onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                        { label: `📅 सेशन उपस्थिति (${attendedCount})`, onclick: "PrismAI.ask('Show my session attendance history')" },
                        { label: `👨‍⚕️ ${docName}`, onclick: "PrismAI.openDoctorModal()" }
                    ]
                };
            } else {
                return {
                    title: `Clinical Rehab Guide: ${ctx.name}`,
                    text: `Hello **${ctx.name}**!\n\n` +
                          `Your active rehabilitation file is loaded for **${diagName}** under **${docName}**.\n\n` +
                          `• **Attendance Progress:** **${attendedCount}** Sessions completed | **${rem}** remaining\n` +
                          `• **Wallet Balance:** **${bal}**\n` +
                          `• **Doctor Directives:** **${instCount}** clinical directives on file\n` +
                          `• **Prescribed Exercises:** **${exCount}** home exercises on file\n\n` +
                          `Feel free to ask me about your condition instructions, prescribed exercises, session attendance history, or sleeping posture!`,
                    actions: [
                        { label: currentLanguage === 'hi' ? `📋 डॉक्टर निर्देश (${instCount})` : `📋 Directives (${instCount})`, onclick: "PrismAI.ask('What are my doctor directives and precautions?')" },
                        { label: `🧘 Prescribed Exercises (${exCount})`, onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                        { label: `📅 Attendance (${attendedCount})`, onclick: "PrismAI.ask('Show my session attendance history')" },
                        { label: `👨‍⚕️ ${docName}`, onclick: "PrismAI.openDoctorModal()" }
                    ]
                };
            }
        }

        if (isHi) {
            return {
                title: "प्रिज्म क्लिनिकल रिहैब गाइड",
                text: `नमस्ते! मैं प्रिज्म फिजियोथेरेपी का एआई असिस्टेंट हूँ।\n\n` +
                      `**मुख्य फिजियोथेरेपी सिद्धांत:**\n` +
                      `• **आराम व सुरक्षा:** दर्द बढ़ाने वाली गतिविधियों और भारी वजन उठाने से बचें।\n` +
                      `• **सिकाई:** ताज़ी चोट या सूजन पर 15 मिनट **बर्फ** लगाएं; पुरानी जकड़न पर **गर्म पानी की सिकाई** करें।\n` +
                      `• **रीढ़ की सुरक्षा:** झुकते समय घुटने मोड़ें और सही मुद्रा में बैठें।\n\n` +
                      `आप मुझसे अपनी बीमारी (कमर, गर्दन, घुटना, कंधा, लकवा), व्यायाम, सिकाई, क्लिनिक समय या **डॉक्टर्स के प्रोफाइल** के बारे में पूछ सकते हैं।`,
                actions: [
                    { label: "👨‍⚕️ डॉक्टर के बारे में जानें", onclick: "PrismAI.openDoctorModal()" },
                    { label: "📅 अपॉइंटमेंट बुक करें", href: "appointment.html" },
                    { label: "📞 कॉल करें (+91 97080 59081)", href: "tel:+919708059081" }
                ]
            };
        } else {
            return {
                title: "Prism Clinical Health Guidance",
                text: `Hello! I am your Prism Clinical Health AI Assistant.\n\n` +
                      `**Key Evidence-Based Principles:**\n` +
                      `• **Pacing & Rest:** Avoid aggravating activities, sudden spinal twisting, or lifting with bent back.\n` +
                      `• **Thermal Care:** Use **Ice** (12-15 mins) for acute pain or swelling; use **Warm Compress** (15-20 mins) for morning stiffness.\n` +
                      `• **Posture:** Keep screens at eye level and use ergonomic lumbar support.\n\n` +
                      `You can ask me about conditions (Back, Neck, Knee, Shoulder, Stroke, CP), prescribed exercises, heat/ice rules, or our **specialist doctors**!`,
                actions: [
                    { label: currentLanguage === 'hi' ? "👨‍⚕️ अपने डॉक्टर को जानें" : "👨‍⚕️ Know Your Doctor", onclick: "PrismAI.openDoctorModal()" },
                    { label: "📅 Book Consultation", href: "appointment.html" },
                    { label: "📞 Call Helpline (+91 97080 59081)", href: "tel:+919708059081" }
                ]
            };
        }
    }

    /* ========================================================================
     * 5. OPTIONAL GOOGLE GEMINI API CONNECTOR (STRICT TOKEN & OUTPUT LIMITS)
     * ======================================================================== */

    async function queryGeminiAI(userPrompt, context, lang = 'en') {
        const apiKey = localStorage.getItem('prism_gemini_api_key') || window.PRISM_GEMINI_KEY || null;
        if (!apiKey) return null;

        const pContextStr = context.isLoggedIn
            ? `PATIENT FILE: Name: ${context.name}, ID: ${context.id}, Diagnosis: ${context.diagnosis}, Age: ${context.age}, Doctor: ${context.doctor}, Sessions Remaining: ${context.remainingSessions || 'N/A'}, Prescribed Exercises: ${context.exercises.map(e => e[2]).join(', ') || 'Supervised in-clinic'}.`
            : `VISITOR CONTEXT: Exploring clinical services at Prism Healthcare.`;

        const systemPrompt = `You are "Prism AI Health Assistant", an expert, empathetic clinical physiotherapy assistant for Prism Healthcare in Bihar, India led by Dr. Ravi Kumar, PT (MPT Neurology).
${pContextStr}
STRICT GUIDELINES:
1. Provide concise, structured, evidence-based physiotherapy guidance (MAX 250 words).
2. Format response in 3-4 clean sections: (1) Summary, (2) Do's & Don'ts, (3) Your Prescribed Exercises Only (never suggest, name or explain any exercise that is not in the patient's prescribed list above; if none prescribed, say none prescribed yet and ask to contact clinic), (4) Clinical Next Steps.
3. If queried in Hindi/Hinglish, respond in formal Hindi (Devanagari script only, never Hinglish).
4. Flag red flag emergencies (cauda equina, chest pain, DVT) immediately.
5. End with a reminder to consult treating specialist Dr. Ravi Kumar, PT (+91 97080 59081).`;

        try {
            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [
                        { role: 'user', parts: [{ text: `${systemPrompt}\n\nPatient Query: ${userPrompt}` }] }
                    ],
                    generationConfig: {
                        temperature: 0.25,
                        maxOutputTokens: 500
                    }
                })
            });

            if (!response.ok) return null;

            const data = await response.json();
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
                return {
                    title: lang === 'hi' ? "प्रिज्म एआई क्लिनिकल परामर्श" : "Prism AI Clinical Insights",
                    text: text,
                    actions: [
                        { label: lang === 'hi' ? "👨‍⚕️ डॉक्टर प्रोफाइल" : "👨‍⚕️ Know Your Doctor", onclick: "PrismAI.openDoctorModal()" }
                    ]
                };
            }
            return null;
        } catch (err) {
            console.warn("Gemini bridge fallback to local clinical database:", err);
            return null;
        }
    }

    /* ========================================================================
     * 6. SELF-CONTAINED STYLES & DOM CREATION
     * ======================================================================== */

    const CSS_STYLES = `
    #prism-ai-widget {
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }
    .prism-fab {
        position: fixed;
        bottom: 24px;
        left: 24px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        background: linear-gradient(135deg, #4f46e5 0%, #312e81 100%);
        color: white;
        padding: 12px 18px;
        border-radius: 9999px;
        box-shadow: 0 10px 25px -3px rgba(79, 70, 229, 0.4), 0 4px 6px -4px rgba(79, 70, 229, 0.2);
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        user-select: none;
    }
    .prism-fab:hover {
        transform: translateY(-3px) scale(1.03);
        box-shadow: 0 15px 30px -3px rgba(79, 70, 229, 0.5);
    }
    .prism-fab:active {
        transform: scale(0.96);
    }
    .prism-pulse-ring {
        position: absolute;
        inset: -4px;
        border-radius: 9999px;
        border: 2px solid #818cf8;
        opacity: 0.75;
        animation: prismPulse 2.5s infinite;
        pointer-events: none;
    }
    @keyframes prismPulse {
        0% { transform: scale(0.98); opacity: 0.8; }
        50% { transform: scale(1.08); opacity: 0; }
        100% { transform: scale(0.98); opacity: 0; }
    }
    .prism-chat-window {
        position: fixed;
        bottom: 90px;
        left: 24px;
        width: 410px;
        max-width: calc(100vw - 32px);
        height: 640px;
        max-height: calc(100vh - 120px);
        background: #ffffff;
        border-radius: 28px;
        box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(15, 23, 42, 0.06);
        z-index: 10000;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        transform-origin: bottom left;
        opacity: 0;
        visibility: hidden;
        transform: scale(0.85) translateY(20px);
        pointer-events: none;
    }
    .prism-chat-window.open {
        opacity: 1;
        visibility: visible;
        transform: scale(1) translateY(0);
        pointer-events: auto;
    }
    /* UIFIX36: bigger, easy-tap close button */
    #prism-ai-close-btn { width: 38px; height: 38px; display: inline-flex;
        align-items: center; justify-content: center; flex: none;
        background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.25);
        cursor: pointer; -webkit-tap-highlight-color: transparent; }
    #prism-ai-close-btn:active { transform: scale(.92); background: rgba(255,255,255,.28); }
    .prism-chat-bubble {
        max-width: 88%;
        padding: 12px 16px;
        border-radius: 20px;
        font-size: 13px;
        line-height: 1.55;
        margin-bottom: 12px;
        word-break: break-word;
    }
    .prism-bubble-bot {
        background: #f8fafc;
        color: #1e293b;
        border: 1px solid #e2e8f0;
        border-bottom-left-radius: 4px;
        align-self: flex-start;
        box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.03);
    }
    .prism-bubble-user {
        background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%);
        color: #ffffff;
        border-bottom-right-radius: 4px;
        align-self: flex-end;
        box-shadow: 0 4px 12px rgba(79, 70, 229, 0.25);
    }
    .prism-chip {
        font-size: 11px;
        font-weight: 700;
        padding: 6px 12px;
        border-radius: 9999px;
        background: #f1f5f9;
        color: #334155;
        border: 1px solid #e2e8f0;
        cursor: pointer;
        transition: all 0.2s ease;
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        gap: 5px;
    }
    .prism-chip:hover {
        background: #e0e7ff;
        color: #4338ca;
        border-color: #c7d2fe;
        transform: translateY(-1px);
    }
    .prism-chip-doctor {
        background: #eef2ff !important;
        color: #4338ca !important;
        border-color: #c7d2fe !important;
        font-weight: 800 !important;
    }
    .prism-typing-dot {
        width: 6px;
        height: 6px;
        background: #94a3b8;
        border-radius: 50%;
        display: inline-block;
        animation: prismTyping 1.4s infinite ease-in-out both;
    }
    .prism-typing-dot:nth-child(1) { animation-delay: -0.32s; }
    .prism-typing-dot:nth-child(2) { animation-delay: -0.16s; }
    @keyframes prismTyping {
        0%, 80%, 100% { transform: scale(0); }
        40% { transform: scale(1); }
    }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    @media (max-width: 480px) {
        .prism-chat-window {
            left: 12px;
            right: auto;
            bottom: 84px;
            width: calc(100vw - 24px);
            height: calc(100vh - 100px);
            border-radius: 24px;
        }
        .prism-fab {
            bottom: 16px;
            left: 16px;
            right: auto;
            padding: 10px 16px;
        }
    }
    `;

    function injectStyles() {
        if (document.getElementById('prism-ai-styles')) return;
        const style = document.createElement('style');
        style.id = 'prism-ai-styles';
        style.textContent = CSS_STYLES;
        document.head.appendChild(style);
    }

    function createWidgetDOM() {
        if (document.getElementById('prism-ai-widget')) return;

        const container = document.createElement('div');
        container.id = 'prism-ai-widget';

        container.innerHTML = `
        <!-- Floating Action Button -->
        <button id="prism-ai-fab" class="prism-fab" title="Ask Prism AI Patient Assistant">
            <span class="prism-pulse-ring"></span>
            <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-white">
                <i data-lucide="bot" class="w-5 h-5"></i>
            </div>
            <div class="text-left leading-none pr-1">
                <div id="prism-fab-sub" class="text-[9px] font-black uppercase tracking-widest text-indigo-200">Patient AI</div>
                <div id="prism-fab-label" class="text-xs font-black tracking-wide text-white mt-0.5">Ask Assistant</div>
            </div>
        </button>

        <!-- Main Chat Window -->
        <div id="prism-ai-window" class="prism-chat-window">
            <!-- Header -->
            <div class="bg-gradient-to-r from-indigo-700 via-indigo-600 to-indigo-800 text-white p-3.5 sm:p-4 flex items-center justify-between flex-shrink-0 border-b border-indigo-500/30">
                <div class="flex items-center gap-2.5">
                    <div class="relative">
                        <div class="w-9 h-9 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                            <i data-lucide="sparkles" class="w-4 h-4 text-amber-300"></i>
                        </div>
                        <span class="w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-indigo-700 absolute -bottom-0.5 -right-0.5 animate-pulse"></span>
                    </div>
                    <div>
                        <h3 id="prism-ai-title" class="font-black text-sm text-white tracking-wide">Prism Clinical AI</h3>
                        <p id="prism-ai-status-sub" class="text-[10px] text-indigo-200 font-medium">Online 24/7</p>
                    </div>
                </div>
                <div class="flex items-center gap-1">
                    <!-- Language Toggle -->
                    <button id="prism-ai-lang-btn" class="px-2 py-1 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase text-white transition-all border border-white/10" title="Switch Language">
                        🇮🇳 HI
                    </button>
                    <!-- Restart Conversation -->
                    <button id="prism-ai-reset-btn" class="p-1.5 hover:bg-white/10 rounded-xl text-white transition-all" title="Restart Conversation">
                        <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
                    </button>
                    <!-- Close -->
                    <button id="prism-ai-close-btn" class="p-1.5 hover:bg-white/10 rounded-xl text-white transition-all" title="Close">
                        <i data-lucide="x" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>

            <!-- Patient Context Banner (When logged in) -->
            <div id="prism-ai-patient-banner" class="hidden bg-indigo-50 border-b border-indigo-100/80 px-3.5 py-2 flex items-center justify-between text-[11px] font-bold text-indigo-950">
                <div class="flex items-center gap-1.5 truncate">
                    <i data-lucide="user-check" class="w-3.5 h-3.5 text-indigo-600 flex-shrink-0"></i>
                    <span id="prism-banner-name" class="font-black truncate">—</span>
                    <span class="text-indigo-400">•</span>
                    <span id="prism-banner-diag" class="text-indigo-600 truncate">—</span>
                </div>
                <span id="prism-banner-sessions" class="bg-white text-indigo-700 px-2 py-0.5 rounded-lg text-[10px] font-black border border-indigo-200/60 shadow-xs flex-shrink-0">
                    —
                </span>
            </div>

            <!-- Suggestion Chips Carousel -->
            <div class="bg-slate-50/90 border-b border-slate-100 p-2 overflow-x-auto no-scrollbar flex items-center gap-1.5 flex-shrink-0" id="prism-chips-container">
                <!-- Populated dynamically with "Know Your Doctor" as first item -->
            </div>

            <!-- Message Scroll Area -->
            <div id="prism-ai-messages" class="flex-1 p-3.5 sm:p-4 overflow-y-auto flex flex-col space-y-2 bg-gradient-to-b from-slate-50/40 to-white">
                <!-- Messages populated here -->
            </div>

            <!-- Input Area -->
            <div class="p-3 bg-white border-t border-slate-100 flex items-center gap-2 flex-shrink-0">
                <button id="prism-ai-mic-btn" type="button" class="p-2.5 rounded-2xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 transition-colors flex-shrink-0" title="Voice Input (Speak question)">
                    <i data-lucide="mic" class="w-4 h-4"></i>
                </button>
                <div class="relative flex-1">
                    <input id="prism-ai-input" type="text" placeholder="Ask about pain, exercises, doctor..." class="w-full pl-3.5 pr-8 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-800 font-medium">
                    <button id="prism-ai-clear-btn" class="hidden absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold">×</button>
                </div>
                <button id="prism-ai-send-btn" type="button" class="p-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white transition-transform active:scale-95 shadow-md flex-shrink-0" title="Send Question">
                    <i data-lucide="send" class="w-4 h-4"></i>
                </button>
            </div>
        </div>

        <!-- ============================================================
         * DETAILED "KNOW YOUR DOCTOR" MODAL & TEAM DIRECTORY
         * ============================================================ -->
        <div id="prism-doctor-modal" class="hidden fixed inset-0 z-[10002] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in overflow-y-auto">
            <div class="bg-white rounded-[2rem] max-w-2xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-slate-100 flex flex-col">
                <!-- Modal Header -->
                <div class="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-5 flex items-center justify-between flex-shrink-0 border-b border-indigo-700/50">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-amber-300 border border-white/20">
                            <i data-lucide="stethoscope" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <div class="flex items-center gap-2">
                                <h3 id="prism-doc-modal-title" class="font-black text-base text-white tracking-wide">Meet Your Doctors & Specialists</h3>
                                <span class="text-[9px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full uppercase">Verified MIAP</span>
                            </div>
                            <p id="prism-doc-modal-sub" class="text-xs text-indigo-200">Prism Healthcare Clinical Leadership Team</p>
                        </div>
                    </div>
                    <button id="prism-close-doc-modal" class="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>

                <!-- Doctor Tab Switcher -->
                <div class="bg-slate-100 p-2 flex items-center gap-1.5 border-b border-slate-200/80 overflow-x-auto no-scrollbar flex-shrink-0" id="prism-doc-tabs">
                    <button onclick="PrismAI.selectDoctor('dr_ravi')" id="doc-tab-dr_ravi" class="flex-1 py-2 px-3 rounded-xl font-black text-xs transition-all bg-white text-indigo-600 shadow-xs whitespace-nowrap flex items-center justify-center gap-1.5">
                        <span>👨‍⚕️ Dr. Ravi Kumar</span>
                    </button>
                    <button onclick="PrismAI.selectDoctor('dr_supriya')" id="doc-tab-dr_supriya" class="flex-1 py-2 px-3 rounded-xl font-black text-xs transition-all text-slate-600 hover:text-slate-900 whitespace-nowrap flex items-center justify-center gap-1.5">
                        <span>👩‍⚕️ Dr. Supriya</span>
                    </button>
                    <button onclick="PrismAI.selectDoctor('dr_puja')" id="doc-tab-dr_puja" class="flex-1 py-2 px-3 rounded-xl font-black text-xs transition-all text-slate-600 hover:text-slate-900 whitespace-nowrap flex items-center justify-center gap-1.5">
                        <span>👩‍⚕️ Dr. Puja</span>
                    </button>
                </div>

                <!-- Doctor Detail Content View Area -->
                <div id="prism-doc-detail-view" class="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-slate-50/50">
                    <!-- Populated dynamically via PrismAI.selectDoctor -->
                </div>
            </div>
        </div>
        `;

        document.body.appendChild(container);
        if (window.lucide) lucide.createIcons();
    }

    /* ========================================================================
     * 7. CHAT CONTROLLER, RENDERING & DOCTOR DETAILS
     * ======================================================================== */

    let currentLanguage = 'en';
    let isSpeechRecording = false;
    let speechRecognitionInstance = null;
    let activeDoctorId = "dr_ravi";

    function formatMarkdown(text) {
        if (!text) return '';
        return String(text)
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code class="bg-slate-200 px-1 py-0.5 rounded text-[11px] font-mono">$1</code>')
            .replace(/\n\n/g, '<div class="my-2"></div>')
            .replace(/\n/g, '<br>')
            .replace(/• /g, '&bull; ');
    }

    function appendMessage(sender, title, text, actions = []) {
        const messagesContainer = document.getElementById('prism-ai-messages');
        if (!messagesContainer) return;
        if (sender === 'bot') {
            try {
                const _ctx = getActivePatientContext();
                title = title ? prismFilterAnswerText(title, _ctx) : title;
                text = prismFilterAnswerText(text, _ctx);
                if (!String(text || '').trim()) {
                    text = currentLanguage === 'hi'
                        ? 'कृपया केवल अपने निर्धारित व्यायाम करें। किसी नए व्यायाम के लिए क्लिनिक से संपर्क करें: **+91 97080 59081** (कॉल / व्हाट्सएप)।'
                        : 'Please do only your prescribed exercises. For any new exercise, please contact the clinic: **+91 97080 59081** (call / WhatsApp).';
                }
            } catch (e) {}
        }

        const bubble = document.createElement('div');
        bubble.className = `prism-chat-bubble ${sender === 'user' ? 'prism-bubble-user' : 'prism-bubble-bot'}`;

        let innerContent = '';
        if (title && sender === 'bot') {
            innerContent += `<div class="text-[11px] font-black uppercase tracking-wider text-indigo-600 mb-1 flex items-center gap-1.5"><i data-lucide="shield-plus" class="w-3.5 h-3.5"></i> ${title}</div>`;
        }
        innerContent += `<div class="content-text">${formatMarkdown(text)}</div>`;

        if (actions && actions.length > 0) {
            innerContent += `<div class="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/60">`;
            actions.forEach(act => {
                if (act.href) {
                    innerContent += `<a href="${act.href}" ${act.href.startsWith('http') ? 'target="_blank"' : ''} class="text-[10px] font-black uppercase px-3 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-xs inline-flex items-center gap-1">${act.label}</a>`;
                } else if (act.onclick) {
                    innerContent += `<button onclick="${act.onclick}" class="text-[10px] font-black uppercase px-3 py-1.5 rounded-xl bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50 transition shadow-xs inline-flex items-center gap-1">${act.label}</button>`;
                }
            });
            innerContent += `</div>`;
        }

        if (sender === 'bot') {
            innerContent += `
            <div class="mt-2 pt-1 flex items-center justify-between text-[10px] text-slate-400 font-semibold border-t border-slate-100">
                <span>Prism AI Health Assistant</span>
                <div class="flex items-center gap-2">
                    <button class="speak-btn hover:text-indigo-600 flex items-center gap-1" title="${currentLanguage === 'hi' ? 'सुनें' : 'Read Aloud'}">
                        <i data-lucide="volume-2" class="w-3 h-3"></i> ${currentLanguage === 'hi' ? 'सुनें' : 'Listen'}
                    </button>
                    <button class="copy-btn hover:text-indigo-600 flex items-center gap-1" title="Copy text">
                        <i data-lucide="copy" class="w-3 h-3"></i>
                    </button>
                </div>
            </div>`;
        }

        bubble.innerHTML = innerContent;
        messagesContainer.appendChild(bubble);

        if (sender === 'bot') {
            const speakBtn = bubble.querySelector('.speak-btn');
            if (speakBtn) speakBtn.onclick = () => readAloud(text);
            const copyBtn = bubble.querySelector('.copy-btn');
            if (copyBtn) {
                copyBtn.onclick = () => {
                    navigator.clipboard.writeText(text);
                    copyBtn.innerHTML = `<i data-lucide="check" class="w-3 h-3 text-emerald-600"></i> ${currentLanguage === 'hi' ? 'कॉपी हुआ' : 'Copied'}`;
                    if (window.lucide) lucide.createIcons();
                    setTimeout(() => {
                        copyBtn.innerHTML = `<i data-lucide="copy" class="w-3 h-3"></i>`;
                        if (window.lucide) lucide.createIcons();
                    }, 2000);
                };
            }
        }

        if (window.lucide) lucide.createIcons();
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function showTypingIndicator() {
        const messagesContainer = document.getElementById('prism-ai-messages');
        if (!messagesContainer) return null;

        const typingBubble = document.createElement('div');
        typingBubble.id = 'prism-typing-indicator';
        typingBubble.className = 'prism-chat-bubble prism-bubble-bot flex items-center gap-1 py-3 px-4';
        typingBubble.innerHTML = `
            <span class="text-xs text-slate-400 font-bold mr-1">${currentLanguage === 'hi' ? 'जानकारी देखी जा रही है' : 'Consulting clinical database'}</span>
            <span class="prism-typing-dot"></span>
            <span class="prism-typing-dot"></span>
            <span class="prism-typing-dot"></span>
        `;
        messagesContainer.appendChild(typingBubble);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        return typingBubble;
    }

    function removeTypingIndicator() {
        const ind = document.getElementById('prism-typing-indicator');
        if (ind) ind.remove();
    }

    function readAloud(text) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();

        const cleanText = text.replace(/[*_#`]/g, '').substring(0, 400);
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 0.95;
        utterance.lang = isQueryInHindi(cleanText) ? 'hi-IN' : 'en-US';
        window.speechSynthesis.speak(utterance);
    }

    function renderDoctorModalDetail(docId) {
        const doc = DOCTORS_DIRECTORY.find(d => d.id === docId) || DOCTORS_DIRECTORY[0];
        const container = document.getElementById('prism-doc-detail-view');
        if (!container) return;

        const ctx = getActivePatientContext();
        const isAssigned = ctx.isLoggedIn && ctx.doctor && ctx.doctor.toLowerCase().includes(doc.name.toLowerCase().split(' ')[1] || 'ravi');
        const isHi = currentLanguage === 'hi';

        container.innerHTML = `
            <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row gap-5 items-center md:items-start">
                <div class="w-32 h-32 sm:w-44 sm:h-44 rounded-3xl overflow-hidden bg-slate-100 flex-shrink-0 border-4 border-indigo-50 shadow-md relative">
                    <img src="${doc.image}" onerror="this.src='${doc.fallbackImage}'" alt="${doc.name}" class="w-full h-full object-cover">
                    ${isAssigned ? `<span class="absolute bottom-2 left-2 right-2 bg-emerald-600 text-white text-[9px] font-black uppercase text-center py-1 rounded-lg shadow">Your Doctor</span>` : ''}
                </div>
                <div class="flex-1 text-center md:text-left space-y-2">
                    <div class="flex items-center gap-2 justify-center md:justify-start flex-wrap">
                        <span class="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-wider border border-indigo-100 flex items-center gap-1">
                            <i data-lucide="badge-check" class="w-3 h-3 text-indigo-600"></i> Council Reg: ${doc.registrationNo}
                        </span>
                        <span class="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-wider border border-emerald-100">
                            ${doc.experience}
                        </span>
                        <span class="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-black uppercase tracking-wider border border-amber-200">
                            Assessment: ₹500
                        </span>
                    </div>
                    <h3 class="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">${doc.name}</h3>
                    <p class="text-xs font-bold text-indigo-600 uppercase tracking-wide">${isHi ? doc.designationHi : doc.designation}</p>
                    <p class="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg inline-block">${doc.degrees}</p>
                    <p class="text-xs text-slate-600 leading-relaxed font-medium pt-1">${isHi ? doc.bioHi : doc.bio}</p>
                </div>
            </div>

            <!-- Specialties Grid -->
            <div class="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3">
                <h4 class="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <i data-lucide="award" class="w-4 h-4 text-indigo-600"></i>
                    <span>${isHi ? "चिकित्सकीय विशेषज्ञताएं (Clinical Specializations):" : "Areas of Clinical Mastery:"}</span>
                </h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${(isHi ? doc.specialtiesHi : doc.specialties).map(s => `
                        <div class="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs font-semibold text-slate-700">
                            <i data-lucide="check-circle" class="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5"></i>
                            <span>${s}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Locations, Timings & Quick Contact Action -->
            <div class="bg-indigo-50/70 rounded-3xl p-5 border border-indigo-100 space-y-3">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                        <span class="text-[10px] font-black uppercase text-indigo-500 tracking-wider flex items-center gap-1">
                            <i data-lucide="map-pin" class="w-3 h-3"></i> OPD Centers:
                        </span>
                        <p class="font-bold text-slate-800 mt-0.5">${doc.clinicLocations}</p>
                    </div>
                    <div>
                        <span class="text-[10px] font-black uppercase text-indigo-500 tracking-wider flex items-center gap-1">
                            <i data-lucide="clock" class="w-3 h-3"></i> Consultation Hours:
                        </span>
                        <p class="font-bold text-slate-800 mt-0.5">${doc.timings}</p>
                    </div>
                </div>
                <div class="pt-2 flex flex-col sm:flex-row gap-2">
                    <a href="https://wa.me/919708059081?text=${encodeURIComponent(doc.whatsappMsg)}" target="_blank" class="flex-1 bg-emerald-600 text-white py-3 rounded-2xl font-black text-xs uppercase flex items-center justify-center gap-2 shadow-md hover:bg-emerald-700 active:scale-95 transition">
                        <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp Doctor
                    </a>
                    <a href="appointment.html" class="flex-1 bg-indigo-600 text-white py-3 rounded-2xl font-black text-xs uppercase flex items-center justify-center gap-2 shadow-md hover:bg-indigo-700 active:scale-95 transition">
                        <i data-lucide="calendar" class="w-4 h-4"></i> Book In-Clinic Slot
                    </a>
                    <a href="tel:${doc.phone}" class="sm:w-auto px-4 py-3 bg-white border border-indigo-200 text-indigo-700 rounded-2xl font-black text-xs uppercase flex items-center justify-center gap-1 shadow-xs hover:bg-indigo-50 active:scale-95 transition">
                        <i data-lucide="phone-call" class="w-4 h-4"></i> Direct Call
                    </a>
                </div>
            </div>
        `;

        if (window.lucide) lucide.createIcons();
    }


    /* UIFIX40: every AI button/chip/header/placeholder follows the portal
       language immediately (EN <-> Hindi Devanagari), no reopen needed. */
    const PRISM_AI_LABEL_PAIRS = [
        ["📋 My Assessment Summary","📋 मेरे असेसमेंट का सारांश"],["My Assessment Summary","मेरे असेसमेंट का सारांश"],
        ["📞 Call to Book Appointment","📞 अपॉइंटमेंट के लिए कॉल करें"],["💬 Book Appointment on WhatsApp","💬 व्हाट्सएप पर अपॉइंटमेंट बुक करें"],
        ["📅 Book Appointment","📅 अपॉइंटमेंट बुक करें"],["Book Appointment","अपॉइंटमेंट बुक करें"],
        ["🩺 Today's Pain","🩺 आज का दर्द"],["✅ Exercise Done","✅ व्यायाम हो गया"],["📊 My Summary","📊 मेरा सारांश"],
        ["ℹ️ About My Condition","ℹ️ मेरी स्थिति"],["⚠️ Precautions for Me","⚠️ सावधानियां"],["⚠️ Precautions","⚠️ सावधानियां"],
        ["📞 Contact Clinic","📞 क्लिनिक संपर्क"],["📞 Call Clinic","📞 क्लिनिक को कॉल करें"],
        ["💬 WhatsApp Clinic","💬 व्हाट्सएप क्लिनिक"],["💬 WhatsApp Doctor","💬 डॉक्टर को व्हाट्सएप करें"],
        ["🏋️ My Prescribed Exercises","🏋️ मेरे निर्धारित व्यायाम"],["🏋️ Prescribed Exercises","🏋️ निर्धारित व्यायाम"],
        ["🧘 Prescribed Exercises","🧘 निर्धारित व्यायाम"],["🧘 My Exercises","🧘 मेरे व्यायाम"],["🏋️ My Exercises","🏋️ मेरे व्यायाम"],
        ["📋 Doctor Directives","📋 डॉक्टर निर्देश"],["📋 Directives","📋 डॉक्टर निर्देश"],
        ["📅 Attendance","📅 उपस्थिति"],["💳 Wallet & Balance","💳 वॉलेट और बैलेंस"],["💳 Wallet","💳 वॉलेट"],
        ["🧾 Official Bills","🧾 आधिकारिक बिल"],["📄 Complete Record","📄 पूरा रिकॉर्ड"],
        ["🛣️ Treatment Roadmap","🛣️ उपचार की योजना"],["❄️ Ice or Heat?","❄️ गरम या ठंडा सेंक?"],["❄️ Ice or Heat","❄️ गरम या ठंडा सेंक"],
        ["🛌 Sleeping Posture","🛌 सोने की स्थिति"],["🥗 Healing Diet","🥗 रिकवरी के लिए खाना"],["⚠️ Red Flag Symptoms","⚠️ खतरे के लक्षण"],
        ["👨‍⚕️ Know Your Doctor","👨‍⚕️ अपने डॉक्टर को जानें"],["👨‍⚕️ View Doctor Profile","👨‍⚕️ डॉक्टर का विवरण देखें"],
        ["📈 My Progress","📈 मेरी प्रगति"],["📈 My Recovery Score","📈 मेरा रिकवरी स्कोर"],
        ["🩺 Check My Pain","🩺 मेरा दर्द जांचें"],["😊 Exercise Felt Easy","😊 व्यायाम आसान लगा"],["⚠️ Exercise Was Painful","⚠️ व्यायाम में दर्द हुआ"],
        ["📅 Sessions Left","📅 सेशन कितने बचे"],["📅 Sessions / Package","📅 सेशन / पैकेज"],
        ["🔑 How to Log In","🔑 लॉग इन कैसे करें"],["📅 Book Consultation","📅 अपॉइंटमेंट बुक करें"],
        ["🦴 Low Back & Sciatica","🦴 कमर दर्द और सायटिका"],["⚡ Neck & Cervical","⚡ गर्दन और सर्वाइकल"],
        ["🦵 Knee & ACL Care","🦵 घुटना और ACL देखभाल"],["🌀 Vertigo & Dizziness","🌀 चक्कर आना"],
        ["❄️ Ice vs Heat Guide","❄️ गरम या ठंडा सेंक"],["👶 Child Development","👶 बच्चों का विकास"],
        ["👩 Women's Pelvic Care","👩 महिला स्वास्थ्य"],["⏰ Clinic Timings","⏰ क्लिनिक का समय"],
        ["💳 Treatment Fees","💳 उपचार शुल्क"],["🏠 Home Visit Rehab","🏠 घर पर फिजियोथेरेपी"],
        ["📖 Open Passbook","📖 पासबुक देखें"],["📖 View Passbook","📖 पासबुक देखें"],["📖 View Clinical Passbook","📖 पासबुक टैब खोलें"],
        ["🧾 Official Bills","🧾 आधिकारिक बिल"],["📋 View Exercise Tab","📋 पूरा व्यायाम चार्ट"],
        ["📅 Attendance Timeline","📅 सेशन उपस्थिति"],["👨‍⚕️ Know Your Doctor","👨‍⚕️ डॉक्टर के बारे में जानें"],
        ["Listen","सुनें"],["Copied","कॉपी हुआ"],["Sessions","सेशन"],["Remaining","बचे हैं"]
    ];
    function prismTranslateAiButtons(isHi) {
        try {
            const root = document.getElementById('prism-ai-widget');
            if (!root) return;
            const pairs = PRISM_AI_LABEL_PAIRS.slice().sort((x, y) => (isHi ? y[0].length - x[0].length : y[1].length - x[1].length));
            root.querySelectorAll('button, a').forEach(el => {
                if (el.id === 'prism-ai-lang-btn') return;
                let t = el.textContent || '';
                let changed = false;
                pairs.forEach(([en, hi]) => {
                    const from = isHi ? en : hi, to = isHi ? hi : en;
                    if (from && t.includes(from)) { t = t.split(from).join(to); changed = true; }
                });
                if (changed && !el.querySelector('i, svg')) el.textContent = t;
                else if (changed) { // keep icon, replace text nodes only
                    el.childNodes.forEach(n => { if (n.nodeType === 3) { let v = n.nodeValue;
                        pairs.forEach(([en, hi]) => { const from = isHi ? en : hi, to = isHi ? hi : en; if (from && v.includes(from)) v = v.split(from).join(to); });
                        n.nodeValue = v; } });
                }
            });
        } catch (e) {}
    }
    function applyAiLanguage(lang) {
        currentLanguage = (lang === 'hi') ? 'hi' : 'en';
        const isHi = currentLanguage === 'hi';
        const setText = (id, en, hi) => { const el = document.getElementById(id); if (el) el.innerText = isHi ? hi : en; };
        const setTitle = (id, en, hi) => { const el = document.getElementById(id); if (el) el.title = isHi ? hi : en; };
        setText('prism-ai-title', 'Prism Clinical AI', 'प्रिज़्म क्लिनिकल AI');
        setText('prism-fab-sub', 'Patient AI', 'पेशेंट AI');
        setText('prism-fab-label', 'Ask Assistant', 'सहायक से पूछें');
        setText('prism-doc-modal-title', 'Meet Your Doctors & Specialists', 'अपने डॉक्टरों से मिलें');
        setText('prism-doc-modal-sub', 'Prism Healthcare Clinical Leadership Team', 'प्रिज़्म हेल्थकेयर क्लिनिकल टीम');
        const langBtn = document.getElementById('prism-ai-lang-btn');
        if (langBtn) { langBtn.innerText = isHi ? '🇬🇧 EN' : '🇮🇳 HI'; langBtn.title = isHi ? 'भाषा बदलें' : 'Switch Language'; }
        setTitle('prism-ai-close-btn', 'Close', 'बंद करें');
        setTitle('prism-ai-reset-btn', 'Restart Conversation', 'बातचीत फिर से शुरू करें');
        setTitle('prism-ai-send-btn', 'Send Question', 'प्रश्न भेजें');
        setTitle('prism-ai-mic-btn', 'Voice Input (Speak question)', 'आवाज़ से पूछें');
        setTitle('prism-ai-fab', 'Ask Prism AI Patient Assistant', 'प्रिज़्म AI सहायक से पूछें');
        const inputEl = document.getElementById('prism-ai-input');
        if (inputEl) inputEl.placeholder = isHi ? 'दर्द, व्यायाम, डॉक्टर के बारे में पूछें...' : 'Ask about pain, exercises, doctor...';
        try { if (speechRecognitionInstance) speechRecognitionInstance.lang = isHi ? 'hi-IN' : 'en-IN'; } catch (e) {}
        updatePatientHeader();
        populateChips();
        prismTranslateAiButtons(isHi);
        if (window.lucide) lucide.createIcons();
    }

    function populateChips() {
        const container = document.getElementById('prism-chips-container');
        if (!container) return;

        const ctx = getActivePatientContext();
        const isHi = currentLanguage === 'hi';
        const L = (en, hi) => isHi ? hi : en;
        let chips = [];

        // If logged in: Priority chip is assigned doctor
        if (ctx.isLoggedIn && ctx.doctor) {
            chips.push({
                label: `👨‍⚕️ ${ctx.doctor}`,
                onclick: "PrismAI.ask('Who is my doctor?')",
                isDoctor: true
            });
        } else {
            chips.push({
                label: L("👨‍⚕️ Know Your Doctor", "👨‍⚕️ अपने डॉक्टर को जानें"),
                onclick: "PrismAI.openDoctorModal()",
                isDoctor: true
            });
        }

        if (ctx.isLoggedIn && prismPlanInactive(ctx, 7).inactive) {
            chips.push({ label: L("📅 Book Appointment", "📅 अपॉइंटमेंट बुक करें"), prompt: "Book / Contact clinic" });
        } else if (ctx.isLoggedIn) {
            const instCount = (ctx.instructions || []).length;
            const exCount = (ctx.exercises || []).length;
            const attCount = ctx.attendedCount || 0;
            const balStr = ctx.walletBalance || "₹0";
            const billCount = (ctx.bills || []).length;

            chips.push(
                { label: L("🩺 Today's Pain", "🩺 आज का दर्द"), prompt: "Pain check" },
                { label: L("✅ Exercise Done", "✅ व्यायाम हो गया"), prompt: "I have done my exercises" },
                { label: L("📊 My Summary", "📊 मेरा सारांश"), prompt: "Show my summary" },
                { label: L("📋 My Assessment Summary", "📋 मेरे असेसमेंट का सारांश"), prompt: "My assessment summary" },
                { label: L("ℹ️ About My Condition", "ℹ️ मेरी स्थिति"), prompt: "About my condition" },
                { label: L("⚠️ Precautions for Me", "⚠️ सावधानियां"), prompt: "Precautions for me" },
                { label: L("📞 Contact Clinic", "📞 क्लिनिक संपर्क"), prompt: "Book / Contact clinic" },
                { label: L(`📋 Directives (${instCount})`, `📋 डॉक्टर निर्देश (${instCount})`), prompt: "What are my doctor directives and precautions?" },
                { label: L(`🏋️ Prescribed Exercises (${exCount})`, `🏋️ निर्धारित व्यायाम (${exCount})`), prompt: "Explain my prescribed exercises" },
                { label: L(`📅 Attendance (${attCount} Sessions)`, `📅 उपस्थिति (${attCount} सेशन)`), prompt: "Show my session attendance history" },
                { label: L(`💳 Wallet & Balance (${balStr})`, `💳 वॉलेट और बैलेंस (${balStr})`), prompt: "What is my wallet balance and billing status?" },
                { label: L(`🧾 Official Bills (${billCount})`, `🧾 आधिकारिक बिल (${billCount})`), prompt: "Show my official bills and receipts" },
                { label: L("📄 Complete Record", "📄 पूरा रिकॉर्ड"), prompt: "Show my complete clinic record" },
                { label: L("🛣️ Treatment Roadmap", "🛣️ उपचार की योजना"), prompt: "Explain my full treatment and recovery roadmap" },
                { label: L("❄️ Ice or Heat?", "❄️ गरम या ठंडा सेंक?"), prompt: "When to use ice vs warm water bag?" },
                { label: L("🛌 Sleeping Posture", "🛌 सोने की स्थिति"), prompt: "What is the best sleeping posture for my pain?" },
                { label: L("🥗 Healing Diet", "🥗 रिकवरी के लिए खाना"), prompt: "What diet and food should I eat for faster recovery?" },
                { label: L("⚠️ Red Flag Symptoms", "⚠️ खतरे के लक्षण"), prompt: "What are red flag warning symptoms for my condition?" }
            );
        } else {
            chips.push(
                { label: L("🔑 How to Log In", "🔑 लॉग इन कैसे करें"), prompt: "How do I log in to the patient portal or find my Patient ID?" },
                { label: L("📅 Book Consultation", "📅 अपॉइंटमेंट बुक करें"), prompt: "How do I book a consultation?" },
                { label: L("🦴 Low Back & Sciatica", "🦴 कमर दर्द और सायटिका"), prompt: "What causes sciatica and how to relieve it?" },
                { label: L("⚡ Neck & Cervical", "⚡ गर्दन और सर्वाइकल"), prompt: "How to relieve cervical neck pain and stiffness?" },
                { label: L("🦵 Knee & ACL Care", "🦵 घुटना और ACL देखभाल"), prompt: "Exercises and precautions for knee osteoarthritis" },
                { label: L("🌀 Vertigo & Dizziness", "🌀 चक्कर आना"), prompt: "What is BPPV vertigo and what exercises help?" },
                { label: L("❄️ Ice vs Heat Guide", "❄️ गरम या ठंडा सेंक"), prompt: "Should I use an ice pack or hot fermentation?" },
                { label: L("👶 Child Development", "👶 बच्चों का विकास"), prompt: "Pediatric physiotherapy for delayed milestones and cerebral palsy" },
                { label: L("👩 Women's Pelvic Care", "👩 महिला स्वास्थ्य"), prompt: "Women's health and pelvic floor rehabilitation" },
                { label: L("⏰ Clinic Timings", "⏰ क्लिनिक का समय"), prompt: "What are your clinic timings and locations?" },
                { label: L("💳 Treatment Fees", "💳 उपचार शुल्क"), prompt: "What is your consultation fee?" },
                { label: L("🏠 Home Visit Rehab", "🏠 घर पर फिजियोथेरेपी"), prompt: "Do you offer home visit physiotherapy?" }
            );
        }

        container.innerHTML = chips.map(c => {
            if (c.onclick) {
                return `<button class="prism-chip ${c.isDoctor ? 'prism-chip-doctor' : ''}" onclick="${c.onclick}">${c.label}</button>`;
            }
            return `<button class="prism-chip" onclick="PrismAI.ask('${c.prompt}')">${c.label}</button>`;
        }).join('');
    }

    function updatePatientHeader() {
        const banner = document.getElementById('prism-ai-patient-banner');
        const nameEl = document.getElementById('prism-banner-name');
        const diagEl = document.getElementById('prism-banner-diag');
        const sessEl = document.getElementById('prism-banner-sessions');
        const subStatusEl = document.getElementById('prism-ai-status-sub');

        const ctx = getActivePatientContext();
        if (ctx.isLoggedIn && banner) {
            banner.classList.remove('hidden');
            if (nameEl) nameEl.innerText = ctx.name;
            if (diagEl) diagEl.innerText = ctx.diagnosis;
            if (sessEl) {
                const remVal = (ctx.remainingSessions !== null && ctx.remainingSessions !== undefined) ? ctx.remainingSessions : 0;
                const isNum = !isNaN(remVal) && String(remVal).trim() !== '';
                const _hi = currentLanguage === 'hi';
                const remDisplay = isNum ? (_hi ? `${remVal} बचे हैं` : `${remVal} Remaining`) : (_hi ? `${remVal} सेशन` : `${remVal} Sessions`);
                sessEl.innerText = (ctx.walletBalance && ctx.walletBalance !== '₹0')
                    ? `${remDisplay} | ${ctx.walletBalance}`
                    : (isNum ? (_hi ? `${remVal} सेशन बचे हैं` : `${remVal} Remaining Sessions`) : remDisplay);
                sessEl.title = _hi ? `${ctx.attendedCount || 0} सेशन हो गए • ${remDisplay} • वॉलेट: ${ctx.walletBalance || '₹0'}` : `${ctx.attendedCount || 0} Attended Sessions • ${remDisplay} • Wallet: ${ctx.walletBalance || '₹0'}`;
            }
            if (subStatusEl) subStatusEl.innerText = currentLanguage === 'hi' ? `रिहैब प्रोफ़ाइल: ${ctx.name} (${ctx.doctor})` : `Rehab Profile: ${ctx.name} (${ctx.doctor})`;
        } else if (banner) {
            banner.classList.add('hidden');
            if (subStatusEl) subStatusEl.innerText = currentLanguage === 'hi' ? "क्लिनिकल फिजियोथेरेपी AI" : "Clinical Physiotherapy AI";
        }
    }

    async function handleUserQuestion(queryText) {
        const query = String(queryText || '').trim();
        if (!query) return;

        appendMessage('user', null, query);

        const inputEl = document.getElementById('prism-ai-input');
        if (inputEl) inputEl.value = '';

        const ctx = getActivePatientContext();
        showTypingIndicator();

        try { const _pl = localStorage.getItem('prism_portal_lang'); if (_pl === 'hi' || _pl === 'en') currentLanguage = _pl; } catch (e) {}
        let responseObj = null;
        const _aiInactive = !!(ctx && ctx.isLoggedIn && prismPlanInactive(ctx, 7).inactive && !prismIsRedFlagQuery(query));
        if (_aiInactive) {
            responseObj = prismInactiveAnswer(currentLanguage === 'hi');
        } else {
        try { responseObj = prismAssessmentSummaryAnswer(query, ctx, currentLanguage === 'hi'); } catch (e) { responseObj = null; }
        if (!responseObj) try { responseObj = prismPrescribedOnlyAnswer(query, ctx, currentLanguage === 'hi'); } catch (e) { responseObj = null; }
        if (!responseObj)         try { responseObj = prismSmart4Answer(query, ctx, currentLanguage === 'hi') || prismLocalAnswer(query, ctx, currentLanguage === 'hi') || smart3Answer(query, ctx, currentLanguage === 'hi') || smartAnswer(query, ctx, currentLanguage === 'hi'); } catch (e) { responseObj = null; }
        if (!responseObj) responseObj = conditionIntentOf(query) ? null : await queryGeminiAI(query, ctx, currentLanguage);

        if (!responseObj) {
            await new Promise(r => setTimeout(r, 350));
            responseObj = generatePersonalizedAnswer(query, ctx, currentLanguage);
        }
        }

        removeTypingIndicator();

        // UIFIX31: remember on this device only (no backend), personalise reply.
        try {
            const _collected = _aiInactive ? { events: [], mem: null } : prismLocalCollect(query, ctx);
            if (responseObj && _collected.events.some(e => e.type === 'pain_score')) {
                responseObj.text = String(responseObj.text || '') + prismPainTrendNote(_collected.mem, currentLanguage === 'hi');
            }
            if (responseObj && _collected.events.some(e => e.type === 'exercise_done')) {
                responseObj.actions = [
                    { label: currentLanguage === 'hi' ? '🩺 मेरा दर्द जांचें' : '🩺 Check My Pain', onclick: "PrismAI.ask('Pain check')" },
                    { label: currentLanguage === 'hi' ? '😊 व्यायाम आसान लगा' : '😊 Exercise Felt Easy', onclick: "PrismAI.ask('Exercise felt easy')" },
                    { label: currentLanguage === 'hi' ? '⚠️ व्यायाम में दर्द हुआ' : '⚠️ Exercise Was Painful', onclick: "PrismAI.ask('Exercise was painful')" }
                ];
            }
        } catch (e) {}

        if (responseObj && !_aiInactive) { try { responseObj.actions = prismPredictedActions(query, responseObj, currentLanguage === 'hi'); } catch (e) {} }
        if (responseObj) {
            try { responseObj.text = prismFilterAnswerText(responseObj.text, ctx); if (responseObj.title) responseObj.title = prismFilterAnswerText(responseObj.title, ctx); } catch (e) {}
            if (!responseObj._short && !responseObj._detail) { try { prismSmart3Memory.lastAnswer = responseObj; } catch (e) {} }
            appendMessage('bot', responseObj.title, responseObj.text, responseObj.actions || []);
        }
    }

    /* ========================================================================
     * 8. SPEECH RECOGNITION (VOICE INPUT)
     * ======================================================================== */

    function setupSpeechRecognition() {
        const micBtn = document.getElementById('prism-ai-mic-btn');
        if (!micBtn) return;

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
            micBtn.style.opacity = '0.5';
            micBtn.title = "Voice input not supported in this browser";
            return;
        }

        speechRecognitionInstance = new SpeechRec();
        speechRecognitionInstance.continuous = false;
        speechRecognitionInstance.interimResults = false;
        speechRecognitionInstance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN';

        speechRecognitionInstance.onstart = () => {
            isSpeechRecording = true;
            micBtn.classList.add('bg-rose-500', 'text-white', 'animate-pulse');
            micBtn.classList.remove('bg-slate-100', 'text-slate-600');
        };

        speechRecognitionInstance.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            const inputEl = document.getElementById('prism-ai-input');
            if (inputEl) {
                inputEl.value = transcript;
                handleUserQuestion(transcript);
            }
        };

        speechRecognitionInstance.onerror = () => {
            isSpeechRecording = false;
            micBtn.classList.remove('bg-rose-500', 'text-white', 'animate-pulse');
            micBtn.classList.add('bg-slate-100', 'text-slate-600');
        };

        speechRecognitionInstance.onend = () => {
            isSpeechRecording = false;
            micBtn.classList.remove('bg-rose-500', 'text-white', 'animate-pulse');
            micBtn.classList.add('bg-slate-100', 'text-slate-600');
        };

        micBtn.onclick = () => {
            if (isSpeechRecording) {
                speechRecognitionInstance.stop();
            } else {
                speechRecognitionInstance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN';
                speechRecognitionInstance.start();
            }
        };
    }

    /* ========================================================================
     * 9. INITIALIZATION & GLOBAL API EXPOSURE
     * ======================================================================== */

    function initializePrismAI() {
        // Enforce: AI Assistant integrates ONLY on Patient Login / Patient Portal page
        const isPatientLoginPage = 
            /patient[\s%20_-]*login/i.test(window.location.pathname) || 
            document.getElementById('login-section') || 
            document.getElementById('app-content') ||
            (document.title && document.title.toLowerCase().includes('patient portal')) ||
            (document.title && document.title.toLowerCase().includes('patient login'));

        if (!isPatientLoginPage) {
            return;
        }

        injectStyles();
        createWidgetDOM();

        const fab = document.getElementById('prism-ai-fab');
        const windowEl = document.getElementById('prism-ai-window');
        const closeBtn = document.getElementById('prism-ai-close-btn');
        const sendBtn = document.getElementById('prism-ai-send-btn');
        const inputEl = document.getElementById('prism-ai-input');
        const langBtn = document.getElementById('prism-ai-lang-btn');
        const resetBtn = document.getElementById('prism-ai-reset-btn');
        const closeDocModalBtn = document.getElementById('prism-close-doc-modal');

        // UIFIX36: single reliable close. The portal opener forces the
        // panel visible with inline !important styles, so closing must
        // clear those inline styles too, not only remove the class.
        const closeChat = () => {
            if (!windowEl) return;
            windowEl.classList.remove('open');
            ['opacity','visibility','pointer-events','transform','display'].forEach(function (prop) {
                windowEl.style.removeProperty(prop);
            });
            windowEl.style.setProperty('opacity', '0');
            windowEl.style.setProperty('visibility', 'hidden');
            windowEl.style.setProperty('pointer-events', 'none');
            setTimeout(function () {
                if (windowEl && !windowEl.classList.contains('open')) {
                    ['opacity','visibility','pointer-events'].forEach(function (prop) {
                        windowEl.style.removeProperty(prop);
                    });
                }
            }, 380);
        };
        window.__prismAiCloseChat = closeChat;

        const toggleChat = () => {
            const isOpen = windowEl.classList.contains('open');
            if (isOpen) {
                closeChat();
            } else {
                ['opacity','visibility','pointer-events','transform','display'].forEach(function (prop) {
                    windowEl.style.removeProperty(prop);
                });
                windowEl.classList.add('open');
                updatePatientHeader();
                populateChips();

                const messages = document.getElementById('prism-ai-messages');
                if (messages && messages.children.length === 0) {
                    const ctx = getActivePatientContext();
                    if (ctx.isLoggedIn) {
                        const instCount = (ctx.instructions || []).length;
                        const exCount = (ctx.exercises || []).length;
                        const attCount = ctx.attendedCount || 0;
                        const balStr = ctx.walletBalance || "₹0";
                        const remStr = ctx.remainingSessions || "Regular";

                        appendMessage('bot', `Namaste ${ctx.name}!`,
                            `Welcome to your **Prism Clinical Portal**. I have loaded your live rehabilitation record from clinic database:\n\n` +
                            `• **Registered Diagnosis:** **${ctx.diagnosis}**\n` +
                            `• **Treating Lead Consultant:** **${ctx.doctor}** (${ctx.doctorRegNo})\n` +
                            `• **Rehabilitation Status:** **${ctx.caseStatus}**\n` +
                            `• **Attendance Journey:** **${attCount}** Sessions Attended | **${remStr}** Sessions Remaining\n` +
                            `• **Active Wallet:** **${balStr}**\n` +
                            `• **Live Prescriptions:** **${instCount}** Doctor Directives | **${exCount}** Prescribed Exercises on file\n\n` +
                            `Tap any quick button below or ask me any question about your condition, exercises, session timeline, or doctor precautions!`,
                            [
                                { label: currentLanguage === 'hi' ? `📋 डॉक्टर निर्देश (${instCount})` : `📋 Directives (${instCount})`, onclick: "PrismAI.ask('What are my doctor directives and precautions?')" },
                                { label: currentLanguage === 'hi' ? `🧘 व्यायाम (${exCount})` : `🧘 Exercises (${exCount})`, onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                                { label: currentLanguage === 'hi' ? `📅 उपस्थिति (${attCount})` : `📅 Attendance (${attCount})`, onclick: "PrismAI.ask('Show my session attendance history')" },
                                { label: currentLanguage === 'hi' ? `💳 वॉलेट (${balStr})` : `💳 Wallet (${balStr})`, onclick: "PrismAI.ask('What is my wallet balance and billing status?')" },
                                { label: `👨‍⚕️ ${ctx.doctor || 'Your Assigned Doctor'}`, onclick: "PrismAI.ask('Who is my doctor?')" }
                            ]
                        );
                    } else {
                        appendMessage('bot', 'Prism Clinical AI Assistant',
                            `Hello! 👋 I am your **Prism AI Health Assistant**.\n\nHow can I assist you with your rehabilitation, symptoms, doctor consultation, or clinic timings today?`,
                            [
                                { label: currentLanguage === 'hi' ? "👨‍⚕️ अपने डॉक्टर को जानें" : "👨‍⚕️ Know Your Doctor", onclick: "PrismAI.openDoctorModal()" },
                                { label: currentLanguage === 'hi' ? "📅 अपॉइंटमेंट बुक करें" : "📅 Book Appointment", href: "appointment.html" }
                            ]
                        );
                    }
                }
                if (inputEl) inputEl.focus();
            }
        };

        if (fab) fab.onclick = toggleChat;
        if (closeBtn) {
            closeBtn.onclick = (e) => { e.preventDefault(); e.stopPropagation(); closeChat(); };
        }
        // UIFIX36: Escape closes the AI panel; tapping outside it closes too.
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && windowEl && windowEl.classList.contains('open')) closeChat();
        });
        document.addEventListener('pointerdown', (e) => {
            try {
                if (!windowEl || !windowEl.classList.contains('open')) return;
                if (windowEl.contains(e.target)) return;
                if (e.target.closest && e.target.closest('#portal-nav-ai, #prism-ai-fab')) return;
                closeChat();
            } catch (err) {}
        }, true);

        if (sendBtn && inputEl) {
            sendBtn.onclick = () => handleUserQuestion(inputEl.value);
            inputEl.onkeydown = (e) => {
                if (e.key === 'Enter') handleUserQuestion(inputEl.value);
            };
        }

        if (langBtn) {
            langBtn.onclick = () => {
                const target = currentLanguage === 'en' ? 'hi' : 'en';
                // UIFIX40: sync whole portal; setPortalLanguage calls back
                // PrismAI.setLanguage which re-renders every AI button.
                if (typeof window.setPortalLanguage === 'function') window.setPortalLanguage(target);
                else { try { localStorage.setItem('prism_portal_lang', target); } catch (e) {} applyAiLanguage(target); }
                appendMessage('bot', null, currentLanguage === 'hi'
                    ? "भाषा बदलकर **हिन्दी** कर दी गई है। आप अपनी समस्या, व्यायाम या **असेसमेंट सारांश** के बारे में कुछ भी पूछ सकते हैं।"
                    : "Language switched to **English**. Feel free to ask any clinical questions!");
            };
        }

        if (resetBtn) {
            resetBtn.onclick = () => {
                const messages = document.getElementById('prism-ai-messages');
                if (messages) messages.innerHTML = '';
                const ctx = getActivePatientContext();
                if (ctx.isLoggedIn) {
                    const instCount = (ctx.instructions || []).length;
                    const exCount = (ctx.exercises || []).length;
                    const attCount = ctx.attendedCount || 0;
                    const balStr = ctx.walletBalance || "₹0";
                    const remStr = ctx.remainingSessions || "Regular";

                    appendMessage('bot', `Namaste ${ctx.name}!`,
                        `Your conversation has been reset. I am synchronized with your live clinic database record:\n\n` +
                        `• **Diagnosis:** **${ctx.diagnosis}**\n` +
                        `• **Doctor:** **${ctx.doctor}** (${ctx.doctorRegNo})\n` +
                        `• **Sessions Attended:** **${attCount}** (${ctx.caseStatus})\n` +
                        `• **Wallet Balance:** **${balStr}** (${remStr} Sessions Remaining)\n` +
                        `• **Prescriptions on File:** **${instCount}** Directives | **${exCount}** Prescribed Exercises\n\n` +
                        `How can I help your rehabilitation recovery today?`,
                        [
                            { label: currentLanguage === 'hi' ? `📋 डॉक्टर निर्देश (${instCount})` : `📋 Directives (${instCount})`, onclick: "PrismAI.ask('What are my doctor directives and precautions?')" },
                            { label: currentLanguage === 'hi' ? `🧘 व्यायाम (${exCount})` : `🧘 Exercises (${exCount})`, onclick: "PrismAI.ask('Explain my prescribed exercises')" },
                            { label: currentLanguage === 'hi' ? `📅 उपस्थिति (${attCount})` : `📅 Attendance (${attCount})`, onclick: "PrismAI.ask('Show my session attendance history')" },
                            { label: currentLanguage === 'hi' ? `💳 वॉलेट (${balStr})` : `💳 Wallet (${balStr})`, onclick: "PrismAI.ask('What is my wallet balance and billing status?')" },
                            { label: `👨‍⚕️ ${ctx.doctor || 'Your Assigned Doctor'}`, onclick: "PrismAI.ask('Who is my doctor?')" }
                        ]
                    );
                } else {
                    appendMessage('bot', 'Prism Clinical AI Assistant',
                        `Conversation reset. Welcome to **Prism Healthcare**!\n\nHow can I assist you with your rehabilitation, symptoms, clinic timings, or doctor consultations today?`,
                        [
                            { label: currentLanguage === 'hi' ? "👨‍⚕️ अपने डॉक्टर को जानें" : "👨‍⚕️ Know Your Doctor", onclick: "PrismAI.openDoctorModal()" },
                            { label: currentLanguage === 'hi' ? "📅 अपॉइंटमेंट बुक करें" : "📅 Book Appointment", href: "appointment.html" }
                        ]
                    );
                }
            };
        }

        if (closeDocModalBtn) {
            closeDocModalBtn.onclick = () => {
                const modal = document.getElementById('prism-doctor-modal');
                if (modal) modal.classList.add('hidden');
            };
        }

        const docModalEl = document.getElementById('prism-doctor-modal');
        if (docModalEl) {
            docModalEl.addEventListener('click', (e) => {
                if (e.target === docModalEl) docModalEl.classList.add('hidden');
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const modal = document.getElementById('prism-doctor-modal');
                if (modal && !modal.classList.contains('hidden')) {
                    modal.classList.add('hidden');
                }
            }
        });

        setupSpeechRecognition();
        try { const _pl = localStorage.getItem('prism_portal_lang'); if (_pl === 'hi' || _pl === 'en') currentLanguage = _pl; } catch (e) {}
        applyAiLanguage(currentLanguage);
    }

    // Public API
    window.PrismAI = {
        open: function () {
            const w = document.getElementById('prism-ai-window');
            if (w) {
                ['opacity','visibility','pointer-events','transform','display'].forEach(function (prop) {
                    w.style.removeProperty(prop);
                });
                w.classList.add('open');
                try { const _pl2 = localStorage.getItem('prism_portal_lang'); if ((_pl2 === 'hi' || _pl2 === 'en') && _pl2 !== currentLanguage) applyAiLanguage(_pl2); else { updatePatientHeader(); populateChips(); } } catch (e) { updatePatientHeader(); populateChips(); }
                try {
                    const _pl = localStorage.getItem('prism_portal_lang');
                    const _ctx = getActivePatientContext();
                    const _pro = prismProactiveCheckin(_ctx, _pl === 'hi' || currentLanguage === 'hi');
                    if (_pro) appendMessage('bot', _pro.title, _pro.text, _pro.actions);
                } catch (e) {}
                const inp = document.getElementById('prism-ai-input');
                if (inp) inp.focus();
            }
        },
        close: function () {
            if (typeof window.__prismAiCloseChat === 'function') { window.__prismAiCloseChat(); return; }
            const w = document.getElementById('prism-ai-window');
            if (w) {
                w.classList.remove('open');
                ['opacity','visibility','pointer-events','transform','display'].forEach(function (prop) {
                    w.style.removeProperty(prop);
                });
                w.style.setProperty('opacity', '0');
                w.style.setProperty('visibility', 'hidden');
                w.style.setProperty('pointer-events', 'none');
            }
        },
        _localClassify: prismLocalClassify,
        _localCollect: prismLocalCollect,
        _localAnswer: prismLocalAnswer,
        _proactive: prismProactiveCheckin,
        _predicted: prismPredictedActions,
        _topicOf: prismTopicOf,
        _planInactive: prismPlanInactive,
        _smart4: prismSmart4Answer,
        _smart5: prismSmart5Answer,
        _recoveryScore: prismRecoveryScore,
        _generate: generatePersonalizedAnswer,
        _inactiveAnswer: prismInactiveAnswer,
        _assessmentSummary: prismAssessmentSummaryAnswer,
        setLanguage: function (lang) { applyAiLanguage(lang); },
        ask: function (question) {
            this.open();
            handleUserQuestion(question);
        },
        triggerTab: function (tabName) {
            if (typeof window.switchDashboardTab === 'function') {
                window.switchDashboardTab(tabName);
                this.close();
            }
        },
        refreshContext: function () {
            try { const _pl = localStorage.getItem('prism_portal_lang'); if ((_pl === 'hi' || _pl === 'en') && _pl !== currentLanguage) { applyAiLanguage(_pl); return; } } catch (e) {}
            updatePatientHeader();
            populateChips();
        },
        openDoctorModal: function (docId = "dr_ravi") {
            const modal = document.getElementById('prism-doctor-modal');
            if (!modal) return;

            const ctx = getActivePatientContext();
            const tabsEl = document.getElementById('prism-doc-tabs');
            const titleEl = document.getElementById('prism-doc-modal-title');
            const subEl = document.getElementById('prism-doc-modal-sub');

            // Auto-select logged in doctor if present
            if (ctx.isLoggedIn && ctx.doctor) {
                const docName = ctx.doctor.toLowerCase();
                if (docName.includes('supriya')) docId = 'dr_supriya';
                else if (docName.includes('puja')) docId = 'dr_puja';
                else docId = 'dr_ravi';

                // Enforce: Show assigned doctor only!
                if (tabsEl) tabsEl.classList.add('hidden');
                if (titleEl) titleEl.innerText = "Your Assigned Treating Consultant";
                if (subEl) subEl.innerText = `Consultant Physiotherapist: ${ctx.doctor}`;
            } else {
                if (tabsEl) tabsEl.classList.remove('hidden');
                if (titleEl) titleEl.innerText = "Meet Your Doctors & Specialists";
                if (subEl) subEl.innerText = "Prism Healthcare Clinical Leadership Team";
            }

            modal.classList.remove('hidden');
            this.selectDoctor(docId);
        },
        selectDoctor: function (docId) {
            activeDoctorId = docId;

            // Update Tab styles
            ['dr_ravi', 'dr_supriya', 'dr_puja'].forEach(id => {
                const btn = document.getElementById(`doc-tab-${id}`);
                if (btn) {
                    if (id === docId) {
                        btn.className = "flex-1 py-2 px-3 rounded-xl font-black text-xs transition-all bg-white text-indigo-600 shadow-xs whitespace-nowrap flex items-center justify-center gap-1.5";
                    } else {
                        btn.className = "flex-1 py-2 px-3 rounded-xl font-black text-xs transition-all text-slate-600 hover:text-slate-900 whitespace-nowrap flex items-center justify-center gap-1.5";
                    }
                }
            });

            renderDoctorModalDetail(docId);
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializePrismAI);
    } else {
        initializePrismAI();
    }

})();
