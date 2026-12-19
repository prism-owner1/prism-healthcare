/* exercises.js - Simple Clinical Rehabilitation Exercise Library
   Deduplicated + simple home exercises for pediatric/CP, neuro/SCI/MS,
   fracture/post-op, cardiac, antenatal/postnatal, geriatric, CRPS,
   amputation, burns, lymphedema and diabetic foot.
   Patient rule: stop and inform the doctor if pain increases by
   more than 2/10, or swelling/tingling increases. */
const EXERCISE_LIBRARY = {
    "Cervical & Upper Back": {
        "Acute Mobility & Range of Motion": [
            {
                "name": "Active Cervical Rotation",
                "steps": "Sit tall. Slowly turn your head to the right as far as pain allows. Come back to the centre, then turn to the left. Repeat 10 times.",
                "video": "videos/active-cervical-rotation.mp4",
                "steps_hi": "सीधे बैठें। दर्द की सीमा तक सिर को धीरे-धीरे दाईं ओर घुमाएँ। बीच में वापस आएँ, फिर बाईं ओर घुमाएँ। 10 बार करें।"
            },
            {
                "name": "Cervical Lateral Flexion",
                "steps": "Tilt your ear towards your shoulder without lifting the shoulder. Hold for 2 seconds. Repeat 10 times on each side.",
                "video": "videos/cervical-lateral-flexion.mp4",
                "steps_hi": "कंधा उठाए बिना कान को कंधे की ओर झुकाएँ। 2 सेकंड रोकें। हर तरफ 10 बार करें।"
            },
            {
                "name": "Cervical Flexion (Chin to Chest)",
                "steps": "Gently lower your chin towards your chest. Feel a gentle pull at the back of the neck. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/cervical-flexion-chin-to-chest.mp4",
                "steps_hi": "ठुड्डी को धीरे-धीरे छाती की ओर नीचे करें। गर्दन के पीछे हल्का खिंचाव महसूस करें। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Cervical Extension (Looking Up)",
                "steps": "Slowly look up towards the ceiling. Do not pinch or squeeze the back of the neck. Repeat 10 times.",
                "video": "videos/cervical-extension-looking-up.mp4",
                "steps_hi": "धीरे-धीरे छत की ओर ऊपर देखें। गर्दन के पीछे दबाव या चुभन न होने दें। 10 बार करें।"
            },
            {
                "name": "Rotation with Overpressure",
                "steps": "Turn your head to the right. Gently push your jaw 1 inch further with your hand. Hold for 2 seconds. Repeat 5 times on each side.",
                "video": "videos/rotation-with-overpressure.mp4",
                "steps_hi": "सिर को दाईं ओर घुमाएँ। हाथ से जबड़े को धीरे-धीरे 1 इंच और आगे धकेलें। 2 सेकंड रोकें। हर तरफ 5 बार करें।"
            },
            {
                "name": "Side Bend with Overpressure",
                "steps": "Tilt your ear towards your shoulder. Put your hand on the opposite side of your head and gently increase the stretch. Hold for 5 seconds. Repeat 5 times.",
                "video": "videos/side-bend-with-overpressure.mp4",
                "steps_hi": "कान को कंधे की ओर झुकाएँ। सिर के दूसरी तरफ हाथ रखकर खिंचाव धीरे-धीरे बढ़ाएँ। 5 सेकंड रोकें। 5 बार करें।"
            },
            {
                "name": "Cervical Protraction (Chicken Neck)",
                "steps": "Push your chin forward as far as you can. Hold for 2 seconds. This prepares the neck for chin tuck exercises.",
                "video": "videos/cervical-protraction-chicken-neck.mp4",
                "steps_hi": "ठुड्डी को जितना हो सके आगे धकेलें। 2 सेकंड रोकें। यह गर्दन को ठुड्डी अंदर खींचने वाले व्यायाम के लिए तैयार करता है।"
            },
            {
                "name": "Diagonal Neck Flexion",
                "steps": "Look down and towards your right hip. Repeat 10 times. Then look down towards your left hip and repeat.",
                "video": "videos/diagonal-neck-flexion.mp4",
                "steps_hi": "नीचे और दाएँ कूल्हे की ओर देखें। 10 बार करें। फिर नीचे बाएँ कूल्हे की ओर देखें और दोहराएँ।"
            },
            {
                "name": "Passive Neck Rotation (Lying Down)",
                "steps": "Lie on your back. Keep your neck muscles relaxed and gently turn your head from side to side with your hands.",
                "video": "videos/passive-neck-rotation-lying-down.mp4",
                "steps_hi": "पीठ के बल लेटें। गर्दन की मांसपेशियों को ढीला रखें और हाथों से सिर को धीरे-धीरे दोनों तरफ घुमाएँ।"
            },
            {
                "name": "Neck 'No-No' (Small Range)",
                "steps": "Gently shake your head to say no, in a small range of about 10 degrees. Move quickly but softly. This helps the neck joints move smoothly.",
                "video": "videos/neck-no-no-small-range.mp4",
                "steps_hi": "सिर को छोटे दायरे में, लगभग 10 डिग्री तक, धीरे-धीरे ना कहने की तरह हिलाएँ। गति तेज़ रखें पर ज़ोर न लगाएँ। इससे गर्दन के जोड़ आसानी से हिलते हैं।"
            }
        ],
        "Deep Neck Flexor (DNF) & Stability": [
            {
                "name": "Supine Chin Tuck (The Nod)",
                "steps": "Lie on your back without a pillow. Make a small nod, as if saying yes. Keep the large front neck muscles relaxed. Hold for 10 seconds and repeat 10 times.",
                "video": "videos/supine-chin-tuck-the-nod.mp4",
                "steps_hi": "बिना तकिए के पीठ के बल लेटें। हाँ कहने की तरह छोटा सा सिर हिलाएँ। गर्दन के सामने की बड़ी मांसपेशियों को ढीला रखें। 10 सेकंड रोकें और 10 बार करें।"
            },
            {
                "name": "DNF Lift-Off",
                "steps": "First tuck your chin in. Lift the back of your head 1 inch off the floor. Do not let your chin poke up. Hold for 5 seconds and repeat 10 times.",
                "video": "videos/dnf-lift-off.mp4",
                "steps_hi": "पहले ठुड्डी अंदर खींचें। सिर के पिछले हिस्से को फर्श से 1 इंच ऊपर उठाएँ। ठुड्डी को ऊपर न निकलने दें। 5 सेकंड रोकें और 10 बार करें।"
            },
            {
                "name": "Seated Chin Tuck with Finger Cue",
                "steps": "Place a finger on your chin. Pull your chin back, away from your finger. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/seated-chin-tuck-with-finger-cue.mp4",
                "steps_hi": "ठुड्डी पर एक उंगली रखें। ठुड्डी को उंगली से दूर, पीछे की ओर खींचें। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Wall-Supported Chin Tuck",
                "steps": "Stand with your back against a wall. Tuck your chin in to touch the back of your neck to the wall. Hold for 10 seconds.",
                "video": "videos/wall-supported-chin-tuck.mp4",
                "steps_hi": "दीवार से पीठ लगाकर खड़े हों। ठुड्डी अंदर खींचकर गर्दन के पिछले हिस्से को दीवार से छुएँ। 10 सेकंड रोकें।"
            },
            {
                "name": "DNF Endurance (Towel Roll)",
                "steps": "Lie on your back with a small rolled towel under the curve of your neck. Gently press and flatten the towel using only the deep neck muscles. Hold for 30 seconds.",
                "video": "videos/dnf-endurance-towel-roll.mp4",
                "steps_hi": "गर्दन के मोड़ के नीचे छोटा लिपटा हुआ तौलिया रखकर पीठ के बल लेटें। केवल गर्दन की गहरी मांसपेशियों से तौलिए को धीरे-धीरे दबाकर चपटा करें। 30 सेकंड रोकें।"
            },
            {
                "name": "Quadruped Chin Tucks",
                "steps": "Come on your hands and knees. Let your head hang down, then pull your chin back to bring your head in line with your spine. Hold for 5 seconds.",
                "video": "videos/quadruped-chin-tucks.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएँ। सिर को नीचे लटकने दें, फिर ठुड्डी पीछे खींचकर सिर को रीढ़ की सीध में लाएँ। 5 सेकंड रोकें।"
            },
            {
                "name": "Prone Cobra (Cervical Focus)",
                "steps": "Lie face down. Tuck your chin in and lift your chest a little. Keep your neck long. Repeat 10 times.",
                "video": "videos/prone-cobra-cervical-focus.mp4",
                "steps_hi": "मुँह के बल लेटें। ठुड्डी अंदर खींचें और छाती को थोड़ा ऊपर उठाएँ। गर्दन को लंबा रखें। 10 बार करें।"
            },
            {
                "name": "Supine Head Rotations (Tucked)",
                "steps": "Lie on your back and tuck your chin in. Keep the chin tucked and turn your head 20 degrees from side to side. Repeat 20 times.",
                "video": "videos/supine-head-rotations-tucked.mp4",
                "steps_hi": "पीठ के बल लेटें और ठुड्डी अंदर खींचें। ठुड्डी अंदर रखते हुए सिर को 20 डिग्री तक दोनों तरफ घुमाएँ। 20 बार करें।"
            },
            {
                "name": "Bent Over 'I' Raises",
                "steps": "Bend forward from your hips and keep your head straight. Raise your arms straight forward while keeping your chin tucked in. Hold for 3 seconds.",
                "video": "videos/bent-over-i-raises.mp4",
                "steps_hi": "कूल्हों से आगे झुकें और सिर सीधा रखें। ठुड्डी अंदर रखते हुए बाज़ुओं को सीधे आगे उठाएँ। 3 सेकंड रोकें।"
            },
            {
                "name": "Standing Chin Tuck with Band Resistance",
                "steps": "Put a band behind your head and hold both ends in front. Tuck your chin back against the pull of the band. Repeat 15 times.",
                "video": "videos/standing-chin-tuck-with-band-resistance.mp4",
                "steps_hi": "सिर के पीछे पट्टा लगाएँ और दोनों सिरे सामने पकड़ें। पट्टे के खिंचाव के विरुद्ध ठुड्डी पीछे खींचें। 15 बार करें।"
            }
        ],
        "Cervical Strength & Isometrics": [
            {
                "name": "Isometric Flexion (Forward)",
                "steps": "Place your palm on your forehead. Push your head forward into your hand, but do not let the head move. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/isometric-flexion-forward.mp4",
                "steps_hi": "हथेली माथे पर रखें। सिर को हाथ की ओर आगे धकेलें, पर सिर को हिलने न दें। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Isometric Extension (Backward)",
                "steps": "Place your hands behind your head. Push your head back into your hands, but do not let the head move. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/isometric-extension-backward.mp4",
                "steps_hi": "हाथ सिर के पीछे रखें। सिर को हाथों की ओर पीछे धकेलें, पर सिर को हिलने न दें। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Isometric Side Bend (Right)",
                "steps": "Place your right hand on the right side of your head. Push your head to the right, but resist with your hand so it does not move. Hold for 5 seconds.",
                "video": "videos/isometric-side-bend-right.mp4",
                "steps_hi": "दायाँ हाथ सिर के दाईं तरफ रखें। सिर को दाईं ओर धकेलें, पर हाथ से रोकें ताकि सिर न हिले। 5 सेकंड रोकें।"
            },
            {
                "name": "Isometric Side Bend (Left)",
                "steps": "Place your left hand on the left side of your head. Push your head to the left, but resist with your hand so it does not move. Hold for 5 seconds.",
                "video": "videos/isometric-side-bend-left.mp4",
                "steps_hi": "बायाँ हाथ सिर के बाईं तरफ रखें। सिर को बाईं ओर धकेलें, पर हाथ से रोकें ताकि सिर न हिले। 5 सेकंड रोकें।"
            },
            {
                "name": "Isometric Rotation (Right)",
                "steps": "Place your hand on the right side of your jaw. Try to turn your head to the right, but resist with your hand so it does not move. Hold for 5 seconds.",
                "video": "videos/isometric-rotation-right.mp4",
                "steps_hi": "हाथ जबड़े के दाईं तरफ रखें। सिर को दाईं ओर घुमाने की कोशिश करें, पर हाथ से रोकें ताकि सिर न हिले। 5 सेकंड रोकें।"
            },
            {
                "name": "Isometric Rotation (Left)",
                "steps": "Place your hand on the left side of your jaw. Try to turn your head to the left, but resist with your hand so it does not move. Hold for 5 seconds.",
                "video": "videos/isometric-rotation-left.mp4",
                "steps_hi": "हाथ जबड़े के बाईं तरफ रखें। सिर को बाईं ओर घुमाने की कोशिश करें, पर हाथ से रोकें ताकि सिर न हिले। 5 सेकंड रोकें।"
            },
            {
                "name": "Multi-Angle Isometrics",
                "steps": "Turn your head 45 degrees. Apply resistance with your hand in that position and do not let the head move. Repeat at different angles.",
                "video": "videos/multi-angle-isometrics.mp4",
                "steps_hi": "सिर को 45 डिग्री घुमाएँ। उसी स्थिति में हाथ से रोक लगाएँ और सिर को हिलने न दें। अलग-अलग कोणों पर दोहराएँ।"
            },
            {
                "name": "Band Resisted Neck Rotation",
                "steps": "Wrap a band around your head and fix it to a door. Slowly turn your head away from the door. Come back slowly. Repeat 12 times.",
                "video": "videos/band-resisted-neck-rotation.mp4",
                "steps_hi": "सिर के चारों ओर पट्टा लपेटें और उसे दरवाज़े से बाँधें। सिर को दरवाज़े से दूर धीरे-धीरे घुमाएँ। धीरे-धीरे वापस आएँ। 12 बार करें।"
            },
            {
                "name": "Prone Neck Extension (Gravity)",
                "steps": "Lie face down at the edge of the bed. Slowly lift your head until it is straight. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/prone-neck-extension-gravity.mp4",
                "steps_hi": "बिस्तर के किनारे पर मुँह के बल लेटें। सिर को धीरे-धीरे उठाकर सीधा करें। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Side-Lying Neck Flexion",
                "steps": "Lie on your side. Lift your head towards your shoulder. Repeat 12 times on each side.",
                "video": "videos/side-lying-neck-flexion.mp4",
                "steps_hi": "करवट लेकर लेटें। सिर को कंधे की ओर उठाएँ। हर तरफ 12 बार करें।"
            }
        ],
        "Postural & Scapular Integration": [
            {
                "name": "Brugger’s Relief Position",
                "steps": "Sit at the edge of a chair with your feet wide apart. Turn your palms out, squeeze your shoulder blades together and tuck your chin in. Take 3 deep breaths. Repeat every hour.",
                "video": "videos/brugger-s-relief-position.mp4",
                "steps_hi": "कुर्सी के किनारे पर पैर फैलाकर बैठें। हथेलियाँ बाहर की ओर घुमाएँ, कंधों के पिछले हिस्से को पास लाएँ और ठुड्डी अंदर खींचें। 3 गहरी साँसें लें। हर घंटे दोहराएँ।"
            },
            {
                "name": "Wall Angels",
                "steps": "Stand with your back, head and elbows against a wall. Slowly slide your arms up and down the wall. Keep your back flat against the wall. Repeat 10 times.",
                "video": "videos/wall-angels.mp4",
                "steps_hi": "पीठ, सिर और कोहनियाँ दीवार से लगाकर खड़े हों। बाज़ुओं को दीवार पर धीरे-धीरे ऊपर और नीचे सरकाएँ। पीठ दीवार से सटाकर रखें। 10 बार करें।"
            },
            {
                "name": "Scapular Squeezes (Downward)",
                "steps": "Squeeze your shoulder blades together and down, towards your back pockets. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/scapular-squeezes-downward.mp4",
                "steps_hi": "कंधों के पिछले हिस्से को पास लाकर नीचे, पिछली जेबों की ओर दबाएँ। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Serratus Wall Slides",
                "steps": "Place your forearms on a wall. Slide them up while pushing your body away from the wall. Repeat 12 times.",
                "video": "videos/serratus-wall-slides.mp4",
                "steps_hi": "बाज़ुओं के अगले हिस्से दीवार पर रखें। शरीर को दीवार से दूर धकेलते हुए बाज़ुओं को ऊपर सरकाएँ। 12 बार करें।"
            },
            {
                "name": "Prone 'T' Raises",
                "steps": "Lie face down with your arms at your sides. Lift your arms and squeeze your shoulder blades together. Keep your chin tucked in.",
                "video": "videos/prone-t-raises.mp4",
                "steps_hi": "मुँह के बल लेटें और बाज़ू शरीर के पास रखें। बाज़ू उठाएँ और कंधों के पिछले हिस्से को पास लाएँ। ठुड्डी अंदर रखें।"
            },
            {
                "name": "Prone 'Y' Raises",
                "steps": "Lie face down with your arms overhead in a Y shape. Lift your arms and feel the lower shoulder muscles work. Keep your chin tucked in.",
                "video": "videos/prone-y-raises.mp4",
                "steps_hi": "मुँह के बल लेटें और बाज़ुओं को सिर के ऊपर वाई आकार में रखें। बाज़ू उठाएँ और कंधों की निचली मांसपेशियों का काम महसूस करें। ठुड्डी अंदर रखें।"
            },
            {
                "name": "Reverse Fly with Band",
                "steps": "Hold a band in front of you. Pull your arms out to the sides and squeeze your shoulder blades together. Keep your chin tucked in.",
                "video": "videos/reverse-fly-with-band.mp4",
                "steps_hi": "सामने एक पट्टा पकड़ें। बाज़ुओं को दोनों तरफ बाहर खींचें और कंधों के पिछले हिस्से को पास लाएँ। ठुड्डी अंदर रखें।"
            },
            {
                "name": "Chin Tuck with Row",
                "steps": "Pull a resistance band back in a rowing movement. At the same time, tuck your chin in as you pull.",
                "video": "videos/chin-tuck-with-row.mp4",
                "steps_hi": "पट्टे को नाव खेने की तरह पीछे खींचें। खींचते समय साथ में ठुड्डी अंदर खींचें।"
            },
            {
                "name": "Doorway Chest Stretch",
                "steps": "Place your forearm on a door frame. Turn your body away from that arm until you feel a stretch. Hold for 30 seconds.",
                "video": "videos/doorway-chest-stretch.mp4",
                "steps_hi": "बाज़ू का अगला हिस्सा दरवाज़े की चौखट पर रखें। शरीर को उस बाज़ू से दूर घुमाएँ, जब तक खिंचाव महसूस हो। 30 सेकंड रोकें।"
            },
            {
                "name": "Upper Trap Stretch (Active)",
                "steps": "Hold the bottom of your chair with your right hand. Tilt your head to the left. Repeat 3 times.",
                "video": "videos/upper-trap-stretch-active.mp4",
                "steps_hi": "दाएँ हाथ से कुर्सी का निचला हिस्सा पकड़ें। सिर को बाईं ओर झुकाएँ। 3 बार करें।"
            }
        ],
        "Nerve Glides & Headaches": [
            {
                "name": "Median Nerve Slider",
                "steps": "Keep your arm out to the side with the palm facing up. Tilt your head towards the hand while bending your wrist back. Then tilt your head away while straightening your wrist. Repeat 15 times.",
                "video": "videos/median-nerve-slider.mp4",
                "steps_hi": "बाज़ू को तरफ में रखें और हथेली ऊपर की ओर रखें। कलाई पीछे मोड़ते हुए सिर को हाथ की ओर झुकाएँ। फिर कलाई सीधी करते हुए सिर को दूर झुकाएँ। 15 बार करें।"
            },
            {
                "name": "Ulnar Nerve Slider",
                "steps": "Make a circle with your thumb and finger and bring your hand to your eye like a mask. Tilt your head towards the arm, then away from it. Repeat 15 times.",
                "video": "videos/ulnar-nerve-slider.mp4",
                "steps_hi": "अंगूठे और उंगली से घेरा बनाएँ और हाथ को आँख के पास मास्क की तरह लाएँ। सिर को बाज़ू की ओर झुकाएँ, फिर उससे दूर झुकाएँ। 15 बार करें।"
            },
            {
                "name": "Radial Nerve Slider",
                "steps": "Keep your arm at your side with the palm facing back. Bend your wrist and tilt your head away. Relax and repeat 15 times.",
                "video": "videos/radial-nerve-slider.mp4",
                "steps_hi": "बाज़ू शरीर के पास रखें और हथेली पीछे की ओर रखें। कलाई मोड़ें और सिर को दूर झुकाएँ। ढीला छोड़ें और 15 बार करें।"
            },
            {
                "name": "Suboccipital Self-Release",
                "steps": "Put two tennis balls in a sock. Lie on them at the base of your skull. Make tiny nodding movements for 2 minutes.",
                "video": "videos/suboccipital-self-release.mp4",
                "steps_hi": "एक मोज़े में दो टेनिस गेंदें डालें। खोपड़ी के निचले हिस्से के नीचे रखकर उन पर लेटें। 2 मिनट तक बहुत छोटे सिर हिलाने वाले आंदोलन करें।"
            },
            {
                "name": "C1-C2 Self-SNAG",
                "steps": "Place the edge of a towel on the top bone of your neck. Pull the towel forward while turning your head. Repeat 5 times.",
                "video": "videos/c1-c2-self-snag.mp4",
                "steps_hi": "तौलिए का किनारा गर्दन की सबसे ऊपर वाली हड्डी पर रखें। सिर घुमाते हुए तौलिए को आगे खींचें। 5 बार करें।"
            },
            {
                "name": "Temporal Pressure Release",
                "steps": "Use your knuckles to gently massage the sides of your head for 60 seconds.",
                "video": "videos/temporal-pressure-release.mp4",
                "steps_hi": "उंगलियों के जोड़ों से सिर के दोनों तरफ 60 सेकंड तक धीरे-धीरे मालिश करें।"
            },
            {
                "name": "Scalene Stretch",
                "steps": "Hold your collarbone down with your hand. Tilt your head back and away from that side. Hold for 30 seconds.",
                "video": "videos/scalene-stretch.mp4",
                "steps_hi": "हाथ से हंसली की हड्डी को नीचे पकड़ें। सिर को पीछे और उस तरफ से दूर झुकाएँ। 30 सेकंड रोकें।"
            },
            {
                "name": "Sternocleidomastoid (SCM) Stretch",
                "steps": "Turn your head to the right and tilt it back. Hold for 20 seconds. Repeat on the left side.",
                "video": "videos/sternocleidomastoid-scm-stretch.mp4",
                "steps_hi": "सिर को दाईं ओर घुमाएँ और पीछे झुकाएँ। 20 सेकंड रोकें। बाईं तरफ भी दोहराएँ।"
            },
            {
                "name": "Jaw Opening (Resisted)",
                "steps": "Place your thumb under your chin. Open your mouth against light pressure from your thumb. This relaxes tension in the upper neck.",
                "video": "videos/jaw-opening-resisted.mp4",
                "steps_hi": "अंगूठा ठुड्डी के नीचे रखें। अंगूठे के हल्के दबाव के विरुद्ध मुँह खोलें। इससे गर्दन के ऊपरी हिस्से का तनाव कम होता है।"
            },
            {
                "name": "Tongue Roof Clicks",
                "steps": "Click your tongue on the roof of your mouth. This helps keep the jaw and neck in a good resting position.",
                "video": "videos/tongue-roof-clicks.mp4",
                "steps_hi": "जीभ को मुँह की छत पर लगाकर आवाज़ करें। इससे जबड़ा और गर्दन सही आराम की स्थिति में रहते हैं।"
            }
        ],
        "Advanced & Dynamic Stability": [
            {
                "name": "Laser Pointer Drills (Imaginary)",
                "steps": "Imagine a light point on your nose. Slowly trace the alphabet on the wall by moving your head. Move slowly and carefully.",
                "video": "videos/laser-pointer-drills-imaginary.mp4",
                "steps_hi": "नाक पर एक प्रकाश बिंदु की कल्पना करें। सिर हिलाकर दीवार पर धीरे-धीरे वर्णमाला के अक्षर बनाएँ। धीरे और ध्यान से हिलें।"
            },
            {
                "name": "Cervical Clock Drills",
                "steps": "Move your head to the 12, 6, 3 and 9 o'clock positions. Come back to the centre each time. Repeat 5 cycles.",
                "video": "videos/cervical-clock-drills.mp4",
                "steps_hi": "सिर को 12, 6, 3 और 9 बजे की स्थितियों में ले जाएँ। हर बार बीच में वापस आएँ। 5 चक्र करें।"
            },
            {
                "name": "Eyes Closed Stabilization",
                "steps": "Tuck your chin in. Close your eyes and hold this position for 30 seconds.",
                "video": "videos/eyes-closed-stabilization.mp4",
                "steps_hi": "ठुड्डी अंदर खींचें। आँखें बंद करें और इस स्थिति को 30 सेकंड तक बनाए रखें।"
            },
            {
                "name": "Walking Chin Tucks",
                "steps": "Keep your chin tucked in while walking 50 feet. Do not let your head bounce.",
                "video": "videos/walking-chin-tucks.mp4",
                "steps_hi": "50 फीट चलते समय ठुड्डी अंदर रखें। सिर को उछलने न दें।"
            },
            {
                "name": "Reactive Stabilization",
                "steps": "Ask a partner to gently tap your head in different directions. Resist the taps and keep your head still.",
                "video": "videos/reactive-stabilization.mp4",
                "steps_hi": "साथी से कहें कि वह आपके सिर को अलग-अलग दिशाओं में धीरे-धीरे थपथपाए। थपथपाहट का विरोध करें और सिर को स्थिर रखें।"
            },
            {
                "name": "Towel Resistance Rotation",
                "steps": "Wrap a towel around your head. Pull the right end while trying to turn your head to the left. Repeat 10 times.",
                "video": "videos/towel-resistance-rotation.mp4",
                "steps_hi": "सिर के चारों ओर तौलिया लपेटें। दायाँ सिरा खींचते हुए सिर को बाईं ओर घुमाने की कोशिश करें। 10 बार करें।"
            },
            {
                "name": "Single Leg Balance with Head Turns",
                "steps": "Stand on one leg. Slowly turn your head from side to side. This challenges your neck balance and control.",
                "video": "videos/single-leg-balance-with-head-turns.mp4",
                "steps_hi": "एक पैर पर खड़े हों। सिर को धीरे-धीरे दोनों तरफ घुमाएँ। इससे गर्दन के संतुलन और नियंत्रण की परीक्षा होती है।"
            },
            {
                "name": "Prone Head Lifts (3-Way)",
                "steps": "Lie face down. Lift your head straight, then turned to the right, then turned to the left. Repeat 10 times in each position.",
                "video": "videos/prone-head-lifts-3-way.mp4",
                "steps_hi": "मुँह के बल लेटें। सिर को सीधा उठाएँ, फिर दाईं ओर घुमाकर, फिर बाईं ओर घुमाकर उठाएँ। हर स्थिति में 10 बार करें।"
            },
            {
                "name": "Cervical Perturbation (Self)",
                "steps": "Hold a light weight at arm's length. Gently shake the weight while keeping your neck perfectly still.",
                "video": "videos/cervical-perturbation-self.mp4",
                "steps_hi": "हल्का वज़न बाज़ू फैलाकर पकड़ें। गर्दन को पूरी तरह स्थिर रखते हुए वज़न को धीरे-धीरे हिलाएँ।"
            },
            {
                "name": "Floor Slides (Cervical Focus)",
                "steps": "Lie on your back with your arms bent like goal posts. Slide your arms up while keeping your whole neck and spine flat on the floor.",
                "video": "videos/floor-slides-cervical-focus.mp4",
                "steps_hi": "पीठ के बल लेटें और बाज़ुओं को गोल पोस्ट की तरह मोड़ें। पूरी गर्दन और रीढ़ को फर्श पर सटाकर रखते हुए बाज़ुओं को ऊपर सरकाएँ।"
            }
        ]
    },
    "Shoulder Rehabilitation": {
        "1. Early Mobility (Stiff / Frozen Shoulder)": [
            {
                "name": "Arm Pendulum (Circles)",
                "steps": "Lean on a table with your good arm. Let your painful arm hang down loose. Slowly move it in small circles. Do 20 circles in each direction.",
                "video": "videos/arm-pendulum-circles.mp4",
                "steps_hi": "अच्छी बांह से मेज़ का सहारा लें। दर्द वाली बांह को ढीला नीचे लटकने दें। उसे धीरे-धीरे छोटे गोले में घुमाएं। हर दिशा में 20 गोले बनाएं।"
            },
            {
                "name": "Arm Pendulum (Side-to-Side)",
                "steps": "Lean on a table for support. Let your arm hang loose. Slowly swing it from side to side. Repeat 20 times.",
                "video": "videos/arm-pendulum-side-to-side.mp4",
                "steps_hi": "मेज़ का सहारा लें। बांह को ढीला लटकने दें। उसे धीरे-धीरे एक ओर से दूसरी ओर झुलाएं। 20 बार करें।"
            },
            {
                "name": "Forward Wall Crawl",
                "steps": "Stand facing a wall. Walk your fingers slowly up the wall as high as you can. Hold for 5 seconds. Then walk your fingers back down.",
                "video": "videos/forward-wall-crawl.mp4",
                "steps_hi": "दीवार की ओर मुंह करके खड़े हों। उंगलियों को धीरे-धीरे दीवार पर ऊपर चढ़ाएं, जितना ऊपर जा सकें। 5 सेकंड रोकें। फिर उंगलियों को वापस नीचे लाएं।"
            },
            {
                "name": "Side Wall Crawl",
                "steps": "Stand sideways near a wall. Walk your fingers up the wall. Go up until you feel a gentle pull. Repeat 10 times.",
                "video": "videos/side-wall-crawl.mp4",
                "steps_hi": "दीवार के पास बगल की ओर खड़े हों। उंगलियों को दीवार पर ऊपर चढ़ाएं। हल्का खिंचाव महसूस होने तक ऊपर जाएं। 10 बार करें।"
            },
            {
                "name": "Table Slide (Forward)",
                "steps": "Sit at a table with a cloth under your hand. Slide your hand forward as far as you can. Lean your chest down a little for more stretch. Repeat 15 times.",
                "video": "videos/table-slide-forward.mp4",
                "steps_hi": "मेज़ पर बैठें और हाथ के नीचे कपड़ा रखें। हाथ को आगे खिसकाएं, जितना आगे जा सके। अधिक खिंचाव के लिए छाती को थोड़ा नीचे झुकाएं। 15 बार करें।"
            },
            {
                "name": "Table Slide (Side)",
                "steps": "Sit sideways at a table. Slide your arm out to the side, away from your body. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/table-slide-side.mp4",
                "steps_hi": "मेज़ के पास बगल की ओर बैठें। बांह को शरीर से दूर बगल की ओर खिसकाएं। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Shoulder Shrugs",
                "steps": "Stand with your arms at your sides. Lift both shoulders up toward your ears. Hold for 2 seconds. Then relax and repeat 15 times.",
                "video": "videos/shoulder-shrugs.mp4",
                "steps_hi": "बांहें शरीर के दोनों ओर रखकर खड़े हों। दोनों कंधों को कानों की ओर ऊपर उठाएं। 2 सेकंड रोकें। फिर ढीला छोड़ें और 15 बार करें।"
            },
            {
                "name": "Shoulder Rolls (Backward)",
                "steps": "Sit or stand straight. Roll your shoulders in a big circle backward. Try to open your chest. Repeat 15 times.",
                "video": "videos/shoulder-rolls-backward.mp4",
                "steps_hi": "सीधे बैठें या खड़े हों। कंधों को पीछे की ओर बड़े गोले में घुमाएं। छाती खोलने की कोशिश करें। 15 बार करें।"
            },
            {
                "name": "Shoulder Rolls (Forward)",
                "steps": "Roll your shoulders in a big circle forward. Move your shoulder blades well. Repeat 15 times.",
                "video": "videos/shoulder-rolls-forward.mp4",
                "steps_hi": "कंधों को आगे की ओर बड़े गोले में घुमाएं। कंधे की पिछली हड्डियों को अच्छी तरह हिलाएं। 15 बार करें।"
            },
            {
                "name": "Doorway Lean",
                "steps": "Stand in a doorway with both hands on the frame. Slowly lean your body forward until you feel a stretch in the front of your shoulders. Hold for 20 seconds.",
                "video": "videos/doorway-lean.mp4",
                "steps_hi": "दरवाज़े के बीच खड़े हों और दोनों हाथ चौखट पर रखें। शरीर को धीरे-धीरे आगे झुकाएं, जब तक कंधों के सामने खिंचाव महसूस हो। 20 सेकंड रोकें।"
            }
        ],
        "2. Stick & Towel Assisted Exercises": [
            {
                "name": "Stick Lift (Forward)",
                "steps": "Hold a stick with both hands. Use your good arm to help lift the painful arm up over your head. Keep your elbows straight. Repeat 15 times.",
                "video": "videos/stick-lift-forward.mp4",
                "steps_hi": "दोनों हाथों से एक डंडी पकड़ें। अच्छी बांह की मदद से दर्द वाली बांह को सिर के ऊपर उठाएं। कोहनियां सीधी रखें। 15 बार करें।"
            },
            {
                "name": "Stick Push (Side)",
                "steps": "Hold a stick in front of you. Use your good arm to push the painful arm out to the side. Keep the painful arm relaxed. Repeat 15 times.",
                "video": "videos/stick-push-side.mp4",
                "steps_hi": "अपने सामने एक डंडी पकड़ें। अच्छी बांह से दर्द वाली बांह को बगल की ओर धकेलें। दर्द वाली बांह को ढीला रखें। 15 बार करें।"
            },
            {
                "name": "Stick Rotation (Outward)",
                "steps": "Hold a stick with your elbows bent and close to your sides. Use your good arm to push the painful hand outward. Keep the elbow close to your body. Repeat 15 times.",
                "video": "videos/stick-rotation-outward.mp4",
                "steps_hi": "कोहनियां मोड़कर शरीर से लगाकर डंडी पकड़ें। अच्छी बांह से दर्द वाले हाथ को बाहर की ओर धकेलें। कोहनी शरीर से लगी रखें। 15 बार करें।"
            },
            {
                "name": "Stick Rotation (Inward)",
                "steps": "Hold a stick behind your back. Use your good arm to pull the painful arm across your lower back. Repeat 15 times.",
                "video": "videos/stick-rotation-inward.mp4",
                "steps_hi": "पीठ के पीछे एक डंडी पकड़ें। अच्छी बांह से दर्द वाली बांह को कमर के पीछे खींचें। 15 बार करें।"
            },
            {
                "name": "Stick Lift (Backward)",
                "steps": "Hold a stick behind your back with both hands. Slowly lift the stick away from your body, backward. Hold for 2 seconds. Repeat 12 times.",
                "video": "videos/stick-lift-backward.mp4",
                "steps_hi": "दोनों हाथों से पीठ के पीछे डंडी पकड़ें। डंडी को धीरे-धीरे शरीर से दूर पीछे की ओर उठाएं। 2 सेकंड रोकें। 12 बार करें।"
            },
            {
                "name": "Towel Pull (Up Back)",
                "steps": "Hold a towel over your good shoulder. Hold the lower end behind your back with the painful arm. Pull upward with the top hand. Hold for 10 seconds.",
                "video": "videos/towel-pull-up-back.mp4",
                "steps_hi": "अच्छे कंधे के ऊपर से तौलिया पकड़ें। दर्द वाली बांह से पीठ के पीछे तौलिए का निचला सिरा पकड़ें। ऊपर वाले हाथ से तौलिया ऊपर खींचें। 10 सेकंड रोकें।"
            },
            {
                "name": "Towel Pull (Across Shoulder)",
                "steps": "Hold a towel across your back, like drying your back. Pull the towel back and forth to move the shoulder. Do this for 1 minute.",
                "video": "videos/towel-pull-across-shoulder.mp4",
                "steps_hi": "पीठ पोंछने की तरह तौलिया पीठ पर पकड़ें। कंधा हिलाने के लिए तौलिया आगे-पीछे खींचें। 1 मिनट तक करें।"
            },
            {
                "name": "Sleeping Stick Push",
                "steps": "Lie on your back with your arm out at shoulder height and elbow bent. Use a stick to gently push the hand down toward the floor. Repeat 10 times.",
                "video": "videos/sleeping-stick-push.mp4",
                "steps_hi": "पीठ के बल लेटें, बांह कंधे की ऊंचाई पर बाहर रखें और कोहनी मोड़ें। डंडी से हाथ को धीरे-धीरे फर्श की ओर नीचे धकेलें। 10 बार करें।"
            },
            {
                "name": "Stick Arch (Overhead)",
                "steps": "Lie on your back holding a stick. Lift the stick in a big curve from your hips to over your head. Repeat 15 times.",
                "video": "videos/stick-arch-overhead.mp4",
                "steps_hi": "पीठ के बल लेटकर डंडी पकड़ें। डंडी को कूल्हों से सिर के ऊपर तक बड़े घुमाव में उठाएं। 15 बार करें।"
            },
            {
                "name": "Stick Side-Bend",
                "steps": "Hold a stick over your head with both hands. Slowly bend your body to the right, then to the left. Feel the stretch in your sides and shoulders. Repeat 10 times.",
                "video": "videos/stick-side-bend.mp4",
                "steps_hi": "दोनों हाथों से डंडी सिर के ऊपर पकड़ें। शरीर को धीरे-धीरे दाएं, फिर बाएं झुकाएं। बगल और कंधों में खिंचाव महसूस करें। 10 बार करें।"
            }
        ],
        "3. Isometric Strengthening (No Movement)": [
            {
                "name": "Doorway Push (Outward)",
                "steps": "Stand in a doorway with your elbow bent. Push the back of your wrist into the door frame. Push firmly but do not move your body. Hold for 5 seconds and repeat 10 times.",
                "video": "videos/doorway-push-outward.mp4",
                "steps_hi": "दरवाज़े के पास कोहनी मोड़कर खड़े हों। कलाई के पिछले हिस्से को चौखट में धकेलें। ज़ोर से धकेलें, लेकिन शरीर न हिलाएं। 5 सेकंड रोकें और 10 बार करें।"
            },
            {
                "name": "Doorway Push (Inward)",
                "steps": "Stand in a doorway with your elbow bent. Push your palm into the door frame, toward your belly. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/doorway-push-inward.mp4",
                "steps_hi": "दरवाज़े के पास कोहनी मोड़कर खड़े हों। हथेली को पेट की ओर चौखट में धकेलें। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Wall Push (Forward)",
                "steps": "Face a wall and press your fist against it. Push your arm forward into the wall. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/wall-push-forward.mp4",
                "steps_hi": "दीवार की ओर मुंह करके मुट्ठी दीवार पर रखें। बांह को आगे दीवार में धकेलें। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Wall Push (Backward)",
                "steps": "Stand with your back to a wall and your elbow bent. Push your elbow backward into the wall. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/wall-push-backward.mp4",
                "steps_hi": "दीवार की ओर पीठ करके कोहनी मोड़कर खड़े हों। कोहनी को पीछे दीवार में धकेलें। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Wall Push (Side)",
                "steps": "Stand sideways near a wall. Push the outside of your arm into the wall, as if lifting it sideways. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/wall-push-side.mp4",
                "steps_hi": "दीवार के पास बगल की ओर खड़े हों। बांह के बाहरी हिस्से को दीवार में धकेलें, जैसे बांह बगल में उठा रहे हों। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Palm Press (Front)",
                "steps": "Place your hands together in front of your chest. Press your palms together firmly. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/palm-press-front.mp4",
                "steps_hi": "छाती के सामने दोनों हाथ जोड़ें। हथेलियों को ज़ोर से एक-दूसरे में दबाएं। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Fist Press (Under Arm)",
                "steps": "Place your fist under the armpit of the other arm. Press that arm down into your fist. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/fist-press-under-arm.mp4",
                "steps_hi": "दूसरी बांह की बगल के नीचे अपनी मुट्ठी रखें। उस बांह को मुट्ठी पर नीचे दबाएं। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Corner Blade Squeeze",
                "steps": "Stand in a corner with your back to it. Press your shoulder blades into the corner walls. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/corner-blade-squeeze.mp4",
                "steps_hi": "कोने की ओर पीठ करके खड़े हों। कंधे की पिछली हड्डियों को कोने की दीवारों में दबाएं। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Elbow Press (Downwards)",
                "steps": "Sit in a chair with armrests. Press your elbows down into the armrests, as if lifting yourself up. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/elbow-press-downwards.mp4",
                "steps_hi": "हाथ रखने वाली कुर्सी पर बैठें। कोहनियों को कुर्सी के हाथों पर नीचे दबाएं, जैसे खुद को ऊपर उठा रहे हों। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Shoulder Blade Hold",
                "steps": "Squeeze your shoulder blades together. Hold tightly for 10 seconds. Then relax. Repeat 10 times.",
                "video": "videos/shoulder-blade-hold.mp4",
                "steps_hi": "कंधे की पिछली हड्डियों को एक-दूसरे की ओर कसकर दबाएं। 10 सेकंड कसकर रोकें। फिर ढीला छोड़ें। 10 बार करें।"
            }
        ],
        "4. Rotator Cuff & Strength (Bands/Weights)": [
            {
                "name": "Band Pull (Outward)",
                "steps": "Hold a band with your elbows bent. Turn your hands outward, keeping your elbows at your sides. Repeat 15 times.",
                "video": "videos/band-pull-outward.mp4",
                "steps_hi": "कोहनियां मोड़कर रबर बैंड पकड़ें। कोहनियां शरीर से लगाकर हाथ बाहर की ओर घुमाएं। 15 बार करें।"
            },
            {
                "name": "Band Pull (Inward)",
                "steps": "Fix a band to a door. Pull the band across your belly toward the other hip. Repeat 15 times.",
                "video": "videos/band-pull-inward.mp4",
                "steps_hi": "रबर बैंड दरवाज़े से बांधें। बैंड को पेट के सामने से दूसरी ओर के कूल्हे की ओर खींचें। 15 बार करें।"
            },
            {
                "name": "Band Row (Elbows Back)",
                "steps": "Fix a band in front of you. Pull the band toward your ribs and squeeze your shoulder blades. Repeat 15 times.",
                "video": "videos/band-row-elbows-back.mp4",
                "steps_hi": "रबर बैंड अपने सामने बांधें। बैंड को पसलियों की ओर खींचें और कंधे की पिछली हड्डियां दबाएं। 15 बार करें।"
            },
            {
                "name": "Band Pull-Apart (T)",
                "steps": "Hold a band in front of you with straight arms. Pull your hands out to your sides. Repeat 12 times.",
                "video": "videos/band-pull-apart-t.mp4",
                "steps_hi": "बांहें सीधी रखकर सामने रबर बैंड पकड़ें। हाथों को दोनों बगल की ओर खींचें। 12 बार करें।"
            },
            {
                "name": "The 'Sword' Draw",
                "steps": "Step on one end of a band. Reach across your body and pull the band up and out, like drawing a sword. Repeat 12 times.",
                "video": "videos/the-sword-draw.mp4",
                "steps_hi": "रबर बैंड के एक सिरे पर पैर रखें। शरीर के आर-पार हाथ ले जाकर बैंड को ऊपर और बाहर खींचें, जैसे तलवार निकाल रहे हों। 12 बार करें।"
            },
            {
                "name": "Thumb-Up Front Lift",
                "steps": "Hold a light weight or water bottle at your side. Keep your thumb pointing up and lift your arm straight in front to shoulder height. Repeat 15 times.",
                "video": "videos/thumb-up-front-lift.mp4",
                "steps_hi": "बगल में हल्का वज़न या पानी की बोतल पकड़ें। अंगूठा ऊपर रखकर बांह सीधे सामने कंधे की ऊंचाई तक उठाएं। 15 बार करें।"
            },
            {
                "name": "Thumb-Up Side Lift",
                "steps": "Lift your arm straight out to the side to shoulder height. Keep your thumb pointing up. Repeat 15 times.",
                "video": "videos/thumb-up-side-lift.mp4",
                "steps_hi": "बांह को सीधे बगल की ओर कंधे की ऊंचाई तक उठाएं। अंगूठा ऊपर की ओर रखें। 15 बार करें।"
            },
            {
                "name": "Scaption (45-Degree Lift)",
                "steps": "Lift your arm halfway between the front and the side. Keep your thumb up. Repeat 15 times.",
                "video": "videos/scaption-45-degree-lift.mp4",
                "steps_hi": "बांह को सामने और बगल के बीच की दिशा में उठाएं। अंगूठा ऊपर रखें। 15 बार करें।"
            },
            {
                "name": "Side-Lying External Rotation",
                "steps": "Lie on your side with the painful arm on top. Turn your hand up toward the ceiling, keeping your elbow at your side. Repeat 15 times.",
                "video": "videos/side-lying-external-rotation.mp4",
                "steps_hi": "करवट लेटें और दर्द वाली बांह ऊपर रखें। कोहनी शरीर से लगाकर हाथ छत की ओर घुमाएं। 15 बार करें।"
            },
            {
                "name": "Punches (Toward Ceiling)",
                "steps": "Lie on your back holding a light weight. Push your arm straight up toward the ceiling. Reach extra high to lift the shoulder blade. Repeat 20 times.",
                "video": "videos/punches-toward-ceiling.mp4",
                "steps_hi": "पीठ के बल लेटकर हल्का वज़न पकड़ें। बांह को सीधे छत की ओर ऊपर धकेलें। कंधे की पिछली हड्डी उठाने के लिए और ऊंचा बढ़ाएं। 20 बार करें।"
            },
            {
                "name": "Face Pulls",
                "steps": "Fix a band at eye level. Pull the band toward your forehead, with your elbows wide out. Repeat 15 times.",
                "video": "videos/face-pulls.mp4",
                "steps_hi": "रबर बैंड आंखों की ऊंचाई पर बांधें। कोहनियां बाहर फैलाकर बैंड को माथे की ओर खींचें। 15 बार करें।"
            },
            {
                "name": "Internal Rotation (Lying Down)",
                "steps": "Lie on your painful side. Bend your elbow and lift a light weight up toward your belly. Repeat 15 times.",
                "video": "videos/internal-rotation-lying-down.mp4",
                "steps_hi": "दर्द वाली ओर करवट लेटें। कोहनी मोड़कर हल्का वज़न पेट की ओर ऊपर उठाएं। 15 बार करें।"
            },
            {
                "name": "Band Pull Down",
                "steps": "Fix a band high up. Pull your arm down to your side with a straight elbow. Repeat 15 times.",
                "video": "videos/band-pull-down.mp4",
                "steps_hi": "रबर बैंड ऊंचाई पर बांधें। कोहनी सीधी रखकर बांह नीचे बगल तक खींचें। 15 बार करें।"
            },
            {
                "name": "Bicep Curl (Shoulder Supported)",
                "steps": "Sit and rest your elbow on your knee. Lift a weight up toward your shoulder. Repeat 15 times.",
                "video": "videos/bicep-curl-shoulder-supported.mp4",
                "steps_hi": "बैठकर कोहनी घुटने पर रखें। वज़न को कंधे की ओर ऊपर उठाएं। 15 बार करें।"
            },
            {
                "name": "Reverse Fly (Bent Over)",
                "steps": "Lean forward from your waist. Lift your arms out to the sides like wings. Repeat 12 times.",
                "video": "videos/reverse-fly-bent-over.mp4",
                "steps_hi": "कमर से आगे झुकें। बांहों को पंखों की तरह दोनों बगल की ओर उठाएं। 12 बार करें।"
            }
        ],
        "5. Scapular & Posture Stability": [
            {
                "name": "Floor Angels",
                "steps": "Lie on your back on the floor. Slide your arms along the floor over your head, then back down. Repeat 10 times.",
                "video": "videos/floor-angels.mp4",
                "steps_hi": "फर्श पर पीठ के बल लेटें। बांहों को फर्श पर खिसकाते हुए सिर के ऊपर ले जाएं, फिर वापस नीचे लाएं। 10 बार करें।"
            },
            {
                "name": "Forearm Wall Slides",
                "steps": "Place your forearms on a wall. Slide them up the wall, keeping your shoulder blades down. Repeat 12 times.",
                "video": "videos/forearm-wall-slides.mp4",
                "steps_hi": "कोहनी से कलाई तक का हिस्सा दीवार पर रखें। कंधे की पिछली हड्डियां नीचे रखकर बांहें दीवार पर ऊपर खिसकाएं। 12 बार करें।"
            },
            {
                "name": "Prone 'Y' Lift",
                "steps": "Lie face down on a bed with your arms overhead and spread wide. Lift your arms toward the ceiling. Repeat 12 times.",
                "video": "videos/prone-y-lift.mp4",
                "steps_hi": "बिस्तर पर पेट के बल लेटें और बांहें सिर के ऊपर फैलाएं। बांहों को छत की ओर उठाएं। 12 बार करें।"
            },
            {
                "name": "Prone 'T' Lift",
                "steps": "Lie face down with your arms out to the sides. Lift your arms and squeeze your shoulder blades together. Repeat 12 times.",
                "video": "videos/prone-t-lift.mp4",
                "steps_hi": "पेट के बल लेटें और बांहें दोनों बगल की ओर फैलाएं। बांहें उठाएं और कंधे की पिछली हड्डियां एक-दूसरे की ओर दबाएं। 12 बार करें।"
            },
            {
                "name": "Prone 'I' Lift",
                "steps": "Lie face down with your arms at your sides. Lift your arms toward the ceiling. Repeat 12 times.",
                "video": "videos/prone-i-lift.mp4",
                "steps_hi": "पेट के बल लेटें और बांहें शरीर के दोनों ओर रखें। बांहों को छत की ओर उठाएं। 12 बार करें।"
            },
            {
                "name": "W-Squeeze",
                "steps": "Stand with your elbows bent and hands up. Squeeze your shoulder blades back and down. Repeat 15 times.",
                "video": "videos/w-squeeze.mp4",
                "steps_hi": "कोहनियां मोड़कर हाथ ऊपर रखकर खड़े हों। कंधे की पिछली हड्डियों को पीछे और नीचे दबाएं। 15 बार करें।"
            },
            {
                "name": "Wall Push-Up",
                "steps": "Place your hands on a wall. Do a push-up against the wall. Keep your shoulders steady. Repeat 15 times.",
                "video": "videos/wall-push-up.mp4",
                "steps_hi": "हाथ दीवार पर रखें। दीवार के सहारे पुश-अप करें। कंधे स्थिर रखें। 15 बार करें।"
            },
            {
                "name": "Scapular Push-Up",
                "steps": "Get on your hands and knees. Without bending your elbows, let your chest sink down, then push your back up. Repeat 15 times.",
                "video": "videos/scapular-push-up.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। कोहनियां मोड़े बिना छाती को नीचे जाने दें, फिर पीठ ऊपर धकेलें। 15 बार करें।"
            },
            {
                "name": "Plank with Shoulder Taps",
                "steps": "Hold a push-up position. Lift one hand and tap the other shoulder. Keep your hips still. Repeat 10 times on each side.",
                "video": "videos/plank-with-shoulder-taps.mp4",
                "steps_hi": "पुश-अप की स्थिति में रहें। एक हाथ उठाकर दूसरे कंधे को छुएं। कूल्हे स्थिर रखें। हर ओर 10 बार करें।"
            }
        ],
        "6. Stretches & Flexibility": [
            {
                "name": "Across the Chest Stretch",
                "steps": "Pull your arm across your chest. Hold it with the other hand. Hold for 30 seconds.",
                "video": "videos/across-the-chest-stretch.mp4",
                "steps_hi": "बांह को छाती के आर-पार खींचें। उसे दूसरे हाथ से पकड़ें। 30 सेकंड रोकें।"
            },
            {
                "name": "Tricep Stretch",
                "steps": "Reach your hand behind your neck. Use the other hand to push the elbow down. Hold for 30 seconds.",
                "video": "videos/tricep-stretch.mp4",
                "steps_hi": "हाथ को गर्दन के पीछे ले जाएं। दूसरे हाथ से कोहनी को नीचे धकेलें। 30 सेकंड रोकें।"
            },
            {
                "name": "Sleeper Stretch",
                "steps": "Lie on your painful side. Bend your elbow. Gently push your hand down toward the floor. Hold for 20 seconds.",
                "video": "videos/sleeper-stretch.mp4",
                "steps_hi": "दर्द वाली ओर करवट लेटें। कोहनी मोड़ें। हाथ को धीरे-धीरे फर्श की ओर नीचे धकेलें। 20 सेकंड रोकें।"
            },
            {
                "name": "Wall Hand Rotation",
                "steps": "Place your palm flat on a wall behind you. Slowly turn your chest away from the wall. Hold for 30 seconds.",
                "video": "videos/wall-hand-rotation.mp4",
                "steps_hi": "अपने पीछे दीवार पर हथेली सीधी रखें। छाती को धीरे-धीरे दीवार से दूर घुमाएं। 30 सेकंड रोकें।"
            }
        ]
    },
    "Elbow, Wrist & Hand": {
        "1. Tennis Elbow (Outer Elbow Pain)": [
            {
                "name": "Wrist Stretch (Palm Down)",
                "steps": "Straighten your arm with your palm facing the floor. Use your other hand to gently pull your fingers down. Hold for 30 seconds. Repeat 3 times.",
                "video": "videos/wrist-stretch-palm-down.mp4",
                "steps_hi": "बांह सीधी करें और हथेली फर्श की ओर रखें। दूसरे हाथ से उंगलियों को धीरे-धीरे नीचे खींचें। 30 सेकंड रोकें। 3 बार करें।"
            },
            {
                "name": "Wrist Extensor Strengthening",
                "steps": "Rest your forearm on a table with your hand hanging off the edge. Keep your palm down and hold a light water bottle. Lift the hand up, then lower it slowly. Repeat 15 times.",
                "video": "videos/wrist-extensor-strengthening.mp4",
                "steps_hi": "कोहनी से कलाई तक का हिस्सा मेज़ पर रखें और हाथ किनारे से बाहर लटकाएं। हथेली नीचे रखकर हल्की पानी की बोतल पकड़ें। हाथ ऊपर उठाएं, फिर धीरे-धीरे नीचे लाएं। 15 बार करें।"
            },
            {
                "name": "The 'Slow Lowering' (Eccentric)",
                "steps": "Use your good hand to lift your painful hand up. Let go and lower the weight very slowly with the painful hand, taking 3 seconds. Repeat 15 times.",
                "video": "videos/the-slow-lowering-eccentric.mp4",
                "steps_hi": "अच्छे हाथ से दर्द वाले हाथ को ऊपर उठाएं। हाथ छोड़कर दर्द वाले हाथ से वज़न बहुत धीरे-धीरे नीचे लाएं, 3 सेकंड लगाएं। 15 बार करें।"
            },
            {
                "name": "Towel Wring",
                "steps": "Hold a rolled towel with both hands. Twist the towel as if wringing out water. Repeat 10 times in each direction.",
                "video": "videos/towel-wring.mp4",
                "steps_hi": "दोनों हाथों से लिपटा हुआ तौलिया पकड़ें। पानी निचोड़ने की तरह तौलिया मरोड़ें। हर दिशा में 10 बार करें।"
            },
            {
                "name": "Hammer Rotations",
                "steps": "Hold a hammer by its handle. Slowly turn your forearm so the palm faces up, then down. Repeat 15 times.",
                "video": "videos/hammer-rotations.mp4",
                "steps_hi": "हथौड़े को उसके हत्थे से पकड़ें। बांह के निचले हिस्से को धीरे-धीरे घुमाएं, पहले हथेली ऊपर, फिर नीचे करें। 15 बार करें।"
            },
            {
                "name": "Fist Squeeze",
                "steps": "Make a tight fist and squeeze. Hold for 5 seconds. Relax and spread your fingers wide. Repeat 15 times.",
                "video": "videos/fist-squeeze.mp4",
                "steps_hi": "कसकर मुट्ठी बनाएं और दबाएं। 5 सेकंड रोकें। ढीला छोड़कर उंगलियां चौड़ी फैलाएं। 15 बार करें।"
            },
            {
                "name": "Table Press (Palm Down)",
                "steps": "Place your palm flat on a table. Press down firmly without moving your arm. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/table-press-palm-down.mp4",
                "steps_hi": "हथेली मेज़ पर सीधी रखें। बांह हिलाए बिना ज़ोर से नीचे दबाएं। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Finger Extensions (Band)",
                "steps": "Put a rubber band around your fingers and thumb. Spread your fingers wide against the band. Repeat 20 times.",
                "video": "videos/finger-extensions-band.mp4",
                "steps_hi": "उंगलियों और अंगूठे के चारों ओर रबर बैंड लगाएं। बैंड के विरुद्ध उंगलियां चौड़ी फैलाएं। 20 बार करें।"
            },
            {
                "name": "Elbow Bend & Straighten",
                "steps": "Sit straight. Touch your shoulder with your hand, then straighten your arm fully. Repeat 20 times.",
                "video": "videos/elbow-bend-straighten.mp4",
                "steps_hi": "सीधे बैठें। हाथ से कंधा छुएं, फिर बांह पूरी सीधी करें। 20 बार करें।"
            },
            {
                "name": "Wrist Circles (Weighted)",
                "steps": "Hold a small weight. Slowly draw circles with your wrist. Do 10 circles in one direction and 10 in the other direction.",
                "video": "videos/wrist-circles-weighted.mp4",
                "steps_hi": "छोटा वज़न पकड़ें। कलाई से धीरे-धीरे गोले बनाएं। एक दिशा में 10 गोले और दूसरी दिशा में 10 गोले बनाएं।"
            },
            {
                "name": "Elbow Flexion with Weight",
                "steps": "Sit or stand holding a light weight with your palm facing up. Slowly bend your elbow to lift the weight towards your shoulder. Lower it slowly. Repeat 10 times on each side. Stop if you feel sharp pain.",
                "video": "videos/elbow-flexion-with-weight.mp4",
                "steps_hi": "हल्का वजन हथेली ऊपर की ओर रखकर बैठें या खड़े हों। कोहनी को धीरे-धीरे मोड़कर वजन कंधे की ओर उठाएँ। धीरे-धीरे नीचे लाएँ। हर तरफ 10 बार करें। तेज़ दर्द हो तो रुक जाएँ।"
            },
            {
                "name": "Elbow Extension Stretch",
                "steps": "Straighten your arm in front of you with the palm facing up. Use your other hand to gently press the elbow straight until you feel a mild stretch. Hold for 10 seconds. Repeat 5 times on each side.",
                "video": "videos/elbow-extension-stretch.mp4",
                "steps_hi": "हथेली ऊपर की ओर रखकर बाँह सामने सीधी करें। दूसरे हाथ से कोहनी को धीरे-धीरे सीधा दबाएँ जब तक हल्का खिंचाव महसूस हो। 10 सेकंड रोकें। हर तरफ 5 बार करें।"
            },
            {
                "name": "Biceps Stretch (Wall)",
                "steps": "Stand sideways next to a wall and place your palm flat on the wall behind you at shoulder height. Gently turn your body away until you feel a stretch in the front of your arm. Hold for 15 seconds. Repeat 3 times on each side.",
                "video": "videos/biceps-stretch-wall.mp4",
                "steps_hi": "दीवार के बगल में खड़े होकर हथेली कंधे की ऊँचाई पर पीछे दीवार पर सीधी रखें। शरीर को धीरे-धीरे दूसरी ओर घुमाएँ जब तक बाँह के सामने खिंचाव महसूस हो। 15 सेकंड रोकें। हर तरफ 3 बार करें।"
            },
            {
                "name": "Overhead Triceps Extension",
                "steps": "Hold a light weight with both hands above your head. Slowly bend your elbows to lower the weight behind your head. Straighten your arms back up. Repeat 10 times. Keep the movement slow and controlled.",
                "video": "videos/overhead-triceps-extension.mp4",
                "steps_hi": "हल्का वजन दोनों हाथों से सिर के ऊपर पकड़ें। कोहनियों को धीरे-धीरे मोड़कर वजन सिर के पीछे नीचे लाएँ। बाँहें फिर ऊपर सीधी करें। 10 बार करें। गति धीमी और नियंत्रित रखें।"
            },
            {
                "name": "Triceps Kickback",
                "steps": "Lean forward slightly and hold a light weight with your elbow bent at your side. Slowly straighten your arm backwards. Bend it back slowly. Repeat 10 times on each side. Stop if you feel sharp pain.",
                "video": "videos/triceps-kickback.mp4",
                "steps_hi": "थोड़ा आगे झुकें और हल्का वजन पकड़कर कोहनी बगल में मोड़कर रखें। बाँह को धीरे-धीरे पीछे सीधा करें। धीरे-धीरे वापस मोड़ें। हर तरफ 10 बार करें। तेज़ दर्द हो तो रुक जाएँ।"
            }
        ],
        "2. Golfer's Elbow (Inner Elbow Pain)": [
            {
                "name": "Wrist Stretch (Palm Up)",
                "steps": "Straighten your arm with your palm facing up. Pull your fingers down toward the floor. Hold for 30 seconds.",
                "video": "videos/wrist-stretch-palm-up.mp4",
                "steps_hi": "बांह सीधी करें और हथेली ऊपर की ओर रखें। उंगलियों को फर्श की ओर नीचे खींचें। 30 सेकंड रोकें।"
            },
            {
                "name": "Wrist Flexion (Palm Up)",
                "steps": "Rest your arm on a table with your palm up. Hold a weight and bend your wrist toward you. Lower slowly. Repeat 15 times.",
                "video": "videos/wrist-flexion-palm-up.mp4",
                "steps_hi": "बांह मेज़ पर रखें और हथेली ऊपर रखें। वज़न पकड़कर कलाई अपनी ओर मोड़ें। धीरे-धीरे नीचे लाएं। 15 बार करें।"
            },
            {
                "name": "Squeeze a Ball",
                "steps": "Hold a tennis ball or a soft ball. Squeeze as hard as you can without pain. Hold for 5 seconds. Repeat 20 times.",
                "video": "videos/squeeze-a-ball.mp4",
                "steps_hi": "टेनिस की गेंद या नरम गेंद पकड़ें। बिना दर्द के जितना ज़ोर से हो सके दबाएं। 5 सेकंड रोकें। 20 बार करें।"
            },
            {
                "name": "Reverse Towel Wring",
                "steps": "Hold a towel. Twist it using only your wrists, in a backward motion. Repeat 15 times.",
                "video": "videos/reverse-towel-wring.mp4",
                "steps_hi": "तौलिया पकड़ें। केवल कलाइयों से तौलिया पीछे की ओर मरोड़ें। 15 बार करें।"
            },
            {
                "name": "Finger Curls",
                "steps": "Rest your hand on a table with your palm up. Use your fingers to curl a small weight into your palm. Repeat 15 times.",
                "video": "videos/finger-curls.mp4",
                "steps_hi": "हाथ मेज़ पर रखें और हथेली ऊपर रखें। उंगलियों से छोटा वज़न हथेली में मोड़कर लाएं। 15 बार करें।"
            },
            {
                "name": "Forearm Side-to-Side",
                "steps": "Hold a weight upright, like a microphone. Tilt the weight toward your thumb, then toward your little finger. Repeat 15 times.",
                "video": "videos/forearm-side-to-side.mp4",
                "steps_hi": "वज़न को सीधा पकड़ें, जैसे माइक पकड़ा हो। वज़न को अंगूठे की ओर, फिर छोटी उंगली की ओर झुकाएं। 15 बार करें।"
            },
            {
                "name": "Isometric Wrist Hold",
                "steps": "Hold a weight with your wrist straight. Hold it still for 30 seconds without letting it drop. Repeat 3 times.",
                "video": "videos/isometric-wrist-hold.mp4",
                "steps_hi": "कलाई सीधी रखकर वज़न पकड़ें। उसे गिरने दिए बिना 30 सेकंड स्थिर रोकें। 3 बार करें।"
            },
            {
                "name": "Palm Press (Prayer)",
                "steps": "Place your palms together. Press your hands against each other firmly. Hold for 10 seconds. Repeat 5 times.",
                "video": "videos/palm-press-prayer.mp4",
                "steps_hi": "दोनों हथेलियां जोड़ें। हाथों को ज़ोर से एक-दूसरे में दबाएं। 10 सेकंड रोकें। 5 बार करें।"
            },
            {
                "name": "Wrist Flexor Stretch (Wall)",
                "steps": "Place your palm flat on a wall with fingers pointing down and elbow straight. Gently lean in until you feel a stretch in the forearm. Hold for 15 seconds. Repeat 3 times on each side.",
                "video": "videos/wrist-flexor-stretch-wall.mp4",
                "steps_hi": "उंगलियाँ नीचे की ओर रखकर हथेली दीवार पर सीधी रखें और कोहनी सीधी रखें। धीरे-धीरे आगे झुकें जब तक अग्रबाहु में खिंचाव महसूस हो। 15 सेकंड रोकें। हर तरफ 3 बार करें।"
            },
            {
                "name": "Forearm Pronation with Weight",
                "steps": "Sit with your forearm supported on a table, holding a light weight or bottle. Slowly turn your palm down towards the table. Turn it back slowly. Repeat 10 times on each side.",
                "video": "videos/forearm-pronation-with-weight.mp4",
                "steps_hi": "अग्रबाहु मेज़ पर टिकाकर बैठें और हल्का वजन या बोतल पकड़ें। हथेली को धीरे-धीरे मेज़ की ओर नीचे घुमाएँ। धीरे-धीरे वापस घुमाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Forearm Supination with Weight",
                "steps": "Sit with your forearm supported on a table, holding a light weight or bottle. Slowly turn your palm up towards the ceiling. Turn it back slowly. Repeat 10 times on each side.",
                "video": "videos/forearm-supination-with-weight.mp4",
                "steps_hi": "अग्रबाहु मेज़ पर टिकाकर बैठें और हल्का वजन या बोतल पकड़ें। हथेली को धीरे-धीरे छत की ओर ऊपर घुमाएँ। धीरे-धीरे वापस घुमाएँ। हर तरफ 10 बार करें।"
            }
        ],
        "3. Carpal Tunnel & Nerve Health (Numbness)": [
            {
                "name": "Wrist Flicks",
                "steps": "Flick your hands as if shaking water off them. Do this quickly for 30 seconds.",
                "video": "videos/wrist-flicks.mp4",
                "steps_hi": "हाथों से पानी झटकने की तरह झटका दें। 30 सेकंड तक तेज़ी से करें।"
            },
            {
                "name": "The 'Okay' Nerve Slide",
                "steps": "Touch your thumb and first finger to make a circle. Turn your hand and bring it toward your eye like a mask. Then straighten your arm out. Repeat 15 times.",
                "video": "videos/the-okay-nerve-slide.mp4",
                "steps_hi": "अंगूठा और पहली उंगली जोड़कर गोला बनाएं। हाथ घुमाकर आंख की ओर लाएं, जैसे मुखौटा हो। फिर बांह सीधी बाहर करें। 15 बार करें।"
            },
            {
                "name": "Median Nerve Glides (5 Steps)",
                "steps": "Make a fist, then straighten your fingers, bend your wrist back, turn your palm up, and pull your thumb away. Hold each position for 3 seconds. Repeat 10 times.",
                "video": "videos/median-nerve-glides-5-steps.mp4",
                "steps_hi": "मुट्ठी बनाएं, फिर उंगलियां सीधी करें, कलाई पीछे मोड़ें, हथेली ऊपर घुमाएं और अंगूठा दूर खींचें। हर स्थिति 3 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Tendon Glides (The Hook)",
                "steps": "Bend only the top two joints of your fingers to make a hook. Then straighten your fingers. Repeat 15 times.",
                "video": "videos/tendon-glides-the-hook.mp4",
                "steps_hi": "उंगलियों के केवल ऊपर वाले दो जोड़ मोड़कर हुक जैसा आकार बनाएं। फिर उंगलियां सीधी करें। 15 बार करें।"
            },
            {
                "name": "Tendon Glides (The Tabletop)",
                "steps": "Bend your fingers at the knuckles so they stay flat like a table. Then straighten your fingers. Repeat 15 times.",
                "video": "videos/tendon-glides-the-tabletop.mp4",
                "steps_hi": "उंगलियों को गांठों से मोड़ें ताकि वे मेज़ की तरह सीधी रहें। फिर उंगलियां सीधी करें। 15 बार करें।"
            },
            {
                "name": "Tendon Glides (Full Fist)",
                "steps": "Make a tight fist with your thumb outside. Then open your hand wide. Repeat 15 times.",
                "video": "videos/tendon-glides-full-fist.mp4",
                "steps_hi": "अंगूठा बाहर रखकर कसकर मुट्ठी बनाएं। फिर हाथ चौड़ा खोलें। 15 बार करें।"
            },
            {
                "name": "Finger Spreads",
                "steps": "Place your hand flat on a table. Spread your fingers as wide as you can, then bring them together. Repeat 20 times.",
                "video": "videos/finger-spreads.mp4",
                "steps_hi": "हाथ मेज़ पर सीधा रखें। उंगलियां जितनी चौड़ी हो सकें फैलाएं, फिर एक साथ लाएं। 20 बार करें।"
            },
            {
                "name": "Wall Nerve Stretch",
                "steps": "Place your palm flat on a wall with your fingers pointing back. Slowly turn your head away from the wall. Hold for 15 seconds.",
                "video": "videos/wall-nerve-stretch.mp4",
                "steps_hi": "दीवार पर हथेली सीधी रखें और उंगलियां पीछे की ओर रखें। सिर को धीरे-धीरे दीवार से दूर घुमाएं। 15 सेकंड रोकें।"
            }
        ],
        "4. Wrist Pain & Sprains": [
            {
                "name": "Prayer Stretch",
                "steps": "Place your palms together at chest level. Slowly lower your hands toward your belly. Hold for 30 seconds.",
                "video": "videos/prayer-stretch.mp4",
                "steps_hi": "छाती की ऊंचाई पर हथेलियां जोड़ें। हाथों को धीरे-धीरे पेट की ओर नीचे लाएं। 30 सेकंड रोकें।"
            },
            {
                "name": "Reverse Prayer Stretch",
                "steps": "Place the backs of your hands together. Point your fingers down toward the floor. Hold for 30 seconds.",
                "video": "videos/reverse-prayer-stretch.mp4",
                "steps_hi": "दोनों हाथों के पिछले हिस्से जोड़ें। उंगलियां फर्श की ओर नीचे रखें। 30 सेकंड रोकें।"
            },
            {
                "name": "Wrist Side-to-Side (Wiper)",
                "steps": "Place your hand flat on a table. Move only your hand left and right. Repeat 20 times.",
                "video": "videos/wrist-side-to-side-wiper.mp4",
                "steps_hi": "हाथ मेज़ पर सीधा रखें। केवल हाथ को बाएं और दाएं हिलाएं। 20 बार करें।"
            },
            {
                "name": "Weight Bearing (Table)",
                "steps": "Lean forward and place your hands flat on a table. Slowly put your weight onto your wrists. Hold for 10 seconds. Repeat 10 times.",
                "video": "videos/weight-bearing-table.mp4",
                "steps_hi": "आगे झुककर हाथ मेज़ पर सीधे रखें। धीरे-धीरे अपना वज़न कलाइयों पर डालें। 10 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Rice Bucket Squeeze",
                "steps": "Put your hand in a bowl of dry rice. Squeeze and turn your hand against the rice. Do this for 2 minutes.",
                "video": "videos/rice-bucket-squeeze.mp4",
                "steps_hi": "सूखे चावल के कटोरे में हाथ डालें। चावल के विरुद्ध हाथ दबाएं और घुमाएं। 2 मिनट तक करें।"
            },
            {
                "name": "Knuckle Push-ups (on Wall)",
                "steps": "Place your fists against a wall. Lean your weight into your knuckles and push back. Repeat 15 times.",
                "video": "videos/knuckle-push-ups-on-wall.mp4",
                "steps_hi": "मुट्ठियां दीवार पर रखें। अपना वज़न उंगलियों की गांठों पर डालें और पीछे धकेलें। 15 बार करें।"
            },
            {
                "name": "Wrist Radial Deviation",
                "steps": "Rest your forearm on a table with the thumb side up, holding a light weight if advised. Slowly bend your wrist up towards the thumb side. Lower it slowly. Repeat 10 times on each side.",
                "video": "videos/wrist-radial-deviation.mp4",
                "steps_hi": "अग्रबाहु मेज़ पर रखें, अंगूठे वाला किनारा ऊपर हो; सलाह हो तो हल्का वजन पकड़ें। कलाई को धीरे-धीरे अंगूठे की ओर ऊपर मोड़ें। धीरे-धीरे नीचे लाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Wrist Ulnar Deviation",
                "steps": "Rest your forearm on a table with the thumb side up, holding a light weight if advised. Slowly bend your wrist down towards the little finger side. Bring it back slowly. Repeat 10 times on each side.",
                "video": "videos/wrist-ulnar-deviation.mp4",
                "steps_hi": "अग्रबाहु मेज़ पर रखें, अंगूठे वाला किनारा ऊपर हो; सलाह हो तो हल्का वजन पकड़ें। कलाई को धीरे-धीरे छोटी उंगली की ओर नीचे मोड़ें। धीरे-धीरे वापस लाएँ। हर तरफ 10 बार करें।"
            }
        ],
        "5. Thumb Pain (De Quervain’s / Texting Thumb)": [
            {
                "name": "Thumb Tuck Stretch",
                "steps": "Tuck your thumb into your palm and wrap your fingers over it. Slowly tilt your wrist toward the little finger side. Hold for 20 seconds.",
                "video": "videos/thumb-tuck-stretch.mp4",
                "steps_hi": "अंगूठा हथेली में रखें और उंगलियां उसके ऊपर लपेटें। कलाई को धीरे-धीरे छोटी उंगली की ओर झुकाएं। 20 सेकंड रोकें।"
            },
            {
                "name": "Thumb Opposition",
                "steps": "Touch your thumb to each fingertip, one by one. Repeat 10 times.",
                "video": "videos/thumb-opposition.mp4",
                "steps_hi": "अंगूठे को एक-एक करके हर उंगली के सिरे से छुएं। 10 बार करें।"
            },
            {
                "name": "Rubber Band Thumb Lift",
                "steps": "Wrap a band around your thumb and fingers. Push your thumb away from your palm. Repeat 20 times.",
                "video": "videos/rubber-band-thumb-lift.mp4",
                "steps_hi": "अंगूठे और उंगलियों के चारों ओर रबर बैंड लपेटें। अंगूठे को हथेली से दूर धकेलें। 20 बार करें।"
            },
            {
                "name": "Thumb Circles",
                "steps": "Make big circles with your thumb in both directions. Repeat 15 times.",
                "video": "videos/thumb-circles.mp4",
                "steps_hi": "अंगूठे से दोनों दिशाओं में बड़े गोले बनाएं। 15 बार करें।"
            },
            {
                "name": "C-Grip Squeeze",
                "steps": "Make a round shape with your hand, like holding a can. Squeeze a soft ball in this position. Repeat 15 times.",
                "video": "videos/c-grip-squeeze.mp4",
                "steps_hi": "हाथ को गोल आकार में रखें, जैसे डिब्बा पकड़ा हो। इस स्थिति में नरम गेंद दबाएं। 15 बार करें।"
            },
            {
                "name": "Thumb Abduction",
                "steps": "Rest your hand flat on a table with fingers together. Slowly move your thumb away from your fingers, opening the hand wide. Bring it back slowly. Repeat 10 times on each side.",
                "video": "videos/thumb-abduction.mp4",
                "steps_hi": "हाथ मेज़ पर सीधा रखें, उंगलियाँ साथ हों। अंगूठे को धीरे-धीरे उंगलियों से दूर ले जाएँ, हाथ चौड़ा खोलें। धीरे-धीरे वापस लाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Thumb Flexion and Extension",
                "steps": "Hold your hand up with fingers straight. Slowly bend your thumb across your palm towards the little finger. Straighten it back out. Repeat 10 times on each side.",
                "video": "videos/thumb-flexion-and-extension.mp4",
                "steps_hi": "हाथ ऊपर रखें, उंगलियाँ सीधी हों। अंगूठे को धीरे-धीरे हथेली के आर-पार छोटी उंगली की ओर मोड़ें। फिर सीधा बाहर लाएँ। हर तरफ 10 बार करें।"
            }
        ],
        "6. Finger Strength & Arthritis": [
            {
                "name": "Table Taps",
                "steps": "Place your hand flat on a table. Lift each finger one by one off the table. Repeat 10 times for each finger.",
                "video": "videos/table-taps.mp4",
                "steps_hi": "हाथ मेज़ पर सीधा रखें। हर उंगली को एक-एक करके मेज़ से ऊपर उठाएं। हर उंगली से 10 बार करें।"
            },
            {
                "name": "Pinch Strengthening",
                "steps": "Pinch a piece of putty or soft cloth between your thumb and each finger. Repeat 10 times for each finger.",
                "video": "videos/pinch-strengthening.mp4",
                "steps_hi": "अंगूठे और हर उंगली के बीच नरम मिट्टी या नरम कपड़ा दबाएं। हर उंगली से 10 बार करें।"
            },
            {
                "name": "Finger Walks",
                "steps": "Place your hand on a wall. Walk your fingers up the wall like a spider. Repeat 5 times.",
                "video": "videos/finger-walks.mp4",
                "steps_hi": "हाथ दीवार पर रखें। मकड़ी की तरह उंगलियों को दीवार पर ऊपर चढ़ाएं। 5 बार करें।"
            },
            {
                "name": "Claw Stretch",
                "steps": "Bend your fingertips down to touch the base of each finger. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/claw-stretch.mp4",
                "steps_hi": "उंगलियों के सिरे नीचे मोड़कर हर उंगली के निचले हिस्से को छुएं। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Marble Pick-ups",
                "steps": "Place marbles on the floor. Use your toes to pick them up and put them in a cup. Do this for 3 minutes.",
                "video": "videos/marble-pick-ups.mp4",
                "steps_hi": "फर्श पर कंचे रखें। पैर की उंगलियों से कंचे उठाकर कप में डालें। 3 मिनट तक करें।"
            },
            {
                "name": "Paper Crumple",
                "steps": "Use one hand to crumple a piece of paper into a small ball. Then use the same hand to flatten it out again. Repeat 3 times.",
                "video": "videos/paper-crumple.mp4",
                "steps_hi": "एक हाथ से कागज़ को मरोड़कर छोटी गेंद बनाएं। फिर उसी हाथ से कागज़ को फिर से सीधा करें। 3 बार करें।"
            },
            {
                "name": "Coin Pick-Ups (Fingers)",
                "steps": "Place a few coins flat on a table. Pick up one coin at a time using your thumb and one finger. Put it down and repeat with each finger. Repeat 5 times with each finger.",
                "video": "videos/coin-pick-ups-fingers.mp4",
                "steps_hi": "कुछ सिक्के मेज़ पर सीधे रखें। अंगूठे और एक उंगली से एक-एक सिक्का उठाएँ। नीचे रखें और हर उंगली से दोहराएँ। हर उंगली से 5 बार करें।"
            },
            {
                "name": "Finger Extension (Open Wide)",
                "steps": "Make a loose fist, then open your hand wide, spreading all fingers apart. Hold for 2 seconds. Close slowly. Repeat 10 times on each side.",
                "video": "videos/finger-extension-open-wide.mp4",
                "steps_hi": "ढीली मुट्ठी बनाएँ, फिर हाथ चौड़ा खोलकर सभी उंगलियाँ फैलाएँ। 2 सेकंड रोकें। धीरे-धीरे बंद करें। हर तरफ 10 बार करें।"
            },
            {
                "name": "Finger Flexion (Make a Fist)",
                "steps": "Hold your hand up with fingers straight. Slowly curl your fingers into a gentle fist. Open your hand fully again. Repeat 10 times on each side. Do not squeeze hard if it hurts.",
                "video": "videos/finger-flexion-make-a-fist.mp4",
                "steps_hi": "हाथ ऊपर रखें, उंगलियाँ सीधी हों। उंगलियों को धीरे-धीरे मोड़कर हल्की मुट्ठी बनाएँ। हाथ फिर पूरा खोलें। हर तरफ 10 बार करें। दर्द हो तो ज़ोर से न दबाएँ।"
            },
            {
                "name": "Grip and Release (Sponge)",
                "steps": "Hold a soft sponge or ball in your hand. Squeeze it gently for 3 seconds, then release fully. Repeat 10 times on each side. Stop if pain increases.",
                "video": "videos/grip-and-release-sponge.mp4",
                "steps_hi": "हाथ में नरम स्पंज या गेंद पकड़ें। उसे 3 सेकंड हल्के से दबाएँ, फिर पूरी तरह छोड़ दें। हर तरफ 10 बार करें। दर्द बढ़े तो रुक जाएँ।"
            },
            {
                "name": "Putty Finger Spread",
                "steps": "Place soft putty or dough between your fingers. Slowly spread your fingers apart against the putty. Relax and repeat 10 times on each side. Use only soft resistance.",
                "video": "videos/putty-finger-spread.mp4",
                "steps_hi": "उंगलियों के बीच नरम पुट्टी या आटा रखें। उंगलियों को पुट्टी के विरुद्ध धीरे-धीरे फैलाएँ। ढीला छोड़ें और हर तरफ 10 बार करें। केवल नरम प्रतिरोध का उपयोग करें।"
            }
        ]
    },
    "Lumbar (Lower Back) & Sciatica": {
        "1. First Aid: Acute Pain Relief (McKenzie Style)": [
            {
                "name": "Flat Stomach Rest",
                "steps": "Lie flat on your stomach. Relax your back and legs fully. Stay like this for 2 to 5 minutes.",
                "video": "videos/flat-stomach-rest.mp4",
                "steps_hi": "पेट के बल सीधे लेटें। कमर और पैरों को पूरी तरह ढीला छोड़ें। 2 से 5 मिनट तक ऐसे ही रहें।"
            },
            {
                "name": "Prop on Elbows",
                "steps": "Lie on your stomach. Lift your upper body and rest on your elbows. Hold for 1 minute and breathe deeply.",
                "video": "videos/prop-on-elbows.mp4",
                "steps_hi": "पेट के बल लेटें। शरीर का ऊपरी हिस्सा उठाकर कोहनियों पर टिकें। गहरी सांस लेते हुए 1 मिनट तक रुकें।"
            },
            {
                "name": "The Small Cobra",
                "steps": "Lie on your stomach. Push your chest up a little with your hands. Keep your hips on the floor. Repeat 10 times.",
                "video": "videos/the-small-cobra.mp4",
                "steps_hi": "पेट के बल लेटें। हाथों से छाती को थोड़ा ऊपर उठाएं। कूल्हे फर्श पर ही रखें। 10 बार करें।"
            },
            {
                "name": "The Full Seal (Cobra)",
                "steps": "Lie on your stomach. Push your chest up until your arms are straight. Let your lower back relax toward the floor. Repeat 10 times.",
                "video": "videos/the-full-seal-cobra.mp4",
                "steps_hi": "पेट के बल लेटें। छाती को इतना ऊपर उठाएं कि बाहें सीधी हो जाएं। कमर को फर्श की ओर ढीला छोड़ें। 10 बार करें।"
            },
            {
                "name": "Standing Lean Back",
                "steps": "Stand with your hands on your hips. Gently bend backward. Come back straight. Repeat 10 times.",
                "video": "videos/standing-lean-back.mp4",
                "steps_hi": "हाथ कूल्हों पर रखकर खड़े हों। धीरे-धीरे पीछे की ओर झुकें। फिर सीधे हो जाएं। 10 बार करें।"
            },
            {
                "name": "Prone Breathing",
                "steps": "Lie on your stomach. Take deep breaths and feel your lower back rise. Breathe out slowly and relax.",
                "video": "videos/prone-breathing.mp4",
                "steps_hi": "पेट के बल लेटें। गहरी सांस लें और कमर का उठना महसूस करें। धीरे-धीरे सांस छोड़कर ढीले हो जाएं।"
            },
            {
                "name": "Stomach Prop with Pillow",
                "steps": "Lie on your stomach with a pillow under your hips. Rest and relax your back. This helps if lying flat hurts too much.",
                "video": "videos/stomach-prop-with-pillow.mp4",
                "steps_hi": "कूल्हों के नीचे तकिया रखकर पेट के बल लेटें। आराम करें और कमर ढीली छोड़ें। सीधे लेटने में ज्यादा दर्द हो तो इससे मदद मिलती है।"
            },
            {
                "name": "Wall Lean Side-Glide",
                "steps": "Stand sideways next to a wall. Push your hips toward the wall with your hand. Come back. Repeat 10 times.",
                "video": "videos/wall-lean-side-glide.mp4",
                "steps_hi": "दीवार के पास बगल की ओर खड़े हों। हाथ से कूल्हों को दीवार की ओर धकेलें। फिर वापस आएं। 10 बार करें।"
            },
            {
                "name": "Chair Lean Back",
                "steps": "Sit in a chair with a low back. Lean your upper back over the top of the chair. Come back up. Repeat 5 times.",
                "video": "videos/chair-lean-back.mp4",
                "steps_hi": "नीची पीठ वाली कुर्सी पर बैठें। पीठ के ऊपरी हिस्से को कुर्सी के ऊपरी किनारे के ऊपर पीछे झुकाएं। फिर सीधे बैठें। 5 बार करें।"
            },
            {
                "name": "Lying Side-Bend",
                "steps": "Lie on your back. Move your upper body to the right and keep your hips still, like a banana shape. Come back to the middle. Repeat 5 times.",
                "video": "videos/lying-side-bend.mp4",
                "steps_hi": "पीठ के बल लेटें। कूल्हे स्थिर रखकर शरीर के ऊपरी हिस्से को दाईं ओर ले जाएं, केले के आकार की तरह। फिर बीच में वापस आएं। 5 बार करें।"
            }
        ],
        "2. Flexibility: Stenosis & Arthritis Relief (Flexion)": [
            {
                "name": "One Knee to Chest",
                "steps": "Lie on your back. Pull your right knee toward your chest. Hold for 30 seconds. Then change legs.",
                "video": "videos/one-knee-to-chest.mp4",
                "steps_hi": "पीठ के बल लेटें। दाएं घुटने को छाती की ओर खींचें। 30 सेकंड तक रुकें। फिर पैर बदलें।"
            },
            {
                "name": "Two Knees to Chest",
                "steps": "Lie on your back. Hug both knees close to your chest. Hold for 30 seconds.",
                "video": "videos/two-knees-to-chest.mp4",
                "steps_hi": "पीठ के बल लेटें। दोनों घुटनों को छाती के पास लाकर पकड़ें। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Child's Pose",
                "steps": "Kneel down and sit on your heels. Reach your arms forward on the floor. Hold for 30 seconds.",
                "video": "videos/child-s-pose.mp4",
                "steps_hi": "घुटनों के बल बैठकर एड़ियों पर बैठें। बाहों को फर्श पर आगे बढ़ाएं। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Angry Cat Stretch",
                "steps": "Come on your hands and knees. Round your back up toward the ceiling. Hold for 5 seconds.",
                "video": "videos/angry-cat-stretch.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। पीठ को ऊपर की ओर गोल करें। 5 सेकंड तक रुकें।"
            },
            {
                "name": "Sad Cow Stretch",
                "steps": "Come on your hands and knees. Let your stomach sink down toward the floor. Hold for 5 seconds.",
                "video": "videos/sad-cow-stretch.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। पेट को फर्श की ओर नीचे ढीला छोड़ें। 5 सेकंड तक रुकें।"
            },
            {
                "name": "Pelvic Tilt (Floor)",
                "steps": "Lie on your back with knees bent. Press your lower back flat into the floor. Relax. Repeat 15 times.",
                "video": "videos/pelvic-tilt-floor.mp4",
                "steps_hi": "घुटने मोड़कर पीठ के बल लेटें। कमर को फर्श से सटाकर दबाएं। फिर ढीला छोड़ें। 15 बार करें।"
            },
            {
                "name": "Seated Toe Touch",
                "steps": "Sit in a chair. Slowly reach down toward your toes. Come back up. Repeat 10 times.",
                "video": "videos/seated-toe-touch.mp4",
                "steps_hi": "कुर्सी पर बैठें। धीरे-धीरे नीचे झुककर पैर की उंगलियों की ओर हाथ बढ़ाएं। फिर सीधे बैठें। 10 बार करें।"
            },
            {
                "name": "Knee Rolls (Side to Side)",
                "steps": "Lie on your back with knees bent. Roll both knees slowly to the left and right. Repeat 20 times.",
                "video": "videos/knee-rolls-side-to-side.mp4",
                "steps_hi": "घुटने मोड़कर पीठ के बल लेटें। दोनों घुटनों को धीरे-धीरे बाईं और दाईं ओर घुमाएं। 20 बार करें।"
            },
            {
                "name": "Tail Wags",
                "steps": "Come on your hands and knees. Move your hips from side to side, like a wagging tail. Repeat 20 times.",
                "video": "videos/tail-wags.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। कूल्हों को इधर-उधर हिलाएं, जैसे पूंछ हिलती है। 20 बार करें।"
            },
            {
                "name": "Lying Twist",
                "steps": "Lie on your back. Cross one leg over the other and pull it toward the floor. Hold for 30 seconds.",
                "video": "videos/lying-twist.mp4",
                "steps_hi": "पीठ के बल लेटें। एक पैर को दूसरे पैर के ऊपर रखकर फर्श की ओर खींचें। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Happy Baby Stretch",
                "steps": "Lie on your back. Hold your feet with your hands. Pull your knees toward your armpits and relax.",
                "video": "videos/happy-baby-stretch.mp4",
                "steps_hi": "पीठ के बल लेटें। हाथों से अपने पैर पकड़ें। घुटनों को बगल की ओर खींचकर ढीले रहें।"
            },
            {
                "name": "Lower Back Rocks",
                "steps": "Lie on your back and hug your knees to your chest. Gently rock forward and backward, like a rocking chair.",
                "video": "videos/lower-back-rocks.mp4",
                "steps_hi": "पीठ के बल लेटकर घुटनों को छाती से लगाकर पकड़ें। धीरे-धीरे आगे-पीछे झूलें, झूला कुर्सी की तरह।"
            },
            {
                "name": "Seated Pelvic Tilt",
                "steps": "Sit tall in a chair. Slouch your back, then sit up very straight. Repeat 15 times.",
                "video": "videos/seated-pelvic-tilt.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें। पहले पीठ झुकाकर बैठें, फिर बिल्कुल सीधे बैठें। 15 बार करें।"
            },
            {
                "name": "Standing Pelvic Tilt",
                "steps": "Lean your back against a wall. Press your lower back flat into the wall. Relax. Repeat 15 times.",
                "video": "videos/standing-pelvic-tilt.mp4",
                "steps_hi": "पीठ दीवार से लगाकर खड़े हों। कमर को दीवार से सटाकर दबाएं। फिर ढीला छोड़ें। 15 बार करें।"
            },
            {
                "name": "Prayer Reach",
                "steps": "Sit in Child's Pose. Walk your hands to the far right side. Hold for 20 seconds. Then repeat on the left.",
                "video": "videos/prayer-reach.mp4",
                "steps_hi": "बच्चे की मुद्रा में बैठें। हाथों को दूर दाईं ओर ले जाएं। 20 सेकंड तक रुकें। फिर बाईं ओर भी करें।"
            }
        ],
        "3. Sciatica: Nerve Flossing & Gliding": [
            {
                "name": "Slump Floss (Level 1)",
                "steps": "Sit in a chair. Straighten your leg and look up at the ceiling. Bend the knee again. Repeat 10 times.",
                "video": "videos/slump-floss-level-1.mp4",
                "steps_hi": "कुर्सी पर बैठें। पैर सीधा करें और ऊपर छत की ओर देखें। फिर घुटना मोड़ लें। 10 बार करें।"
            },
            {
                "name": "Slump Floss (Level 2)",
                "steps": "Sit and slouch forward. Straighten your leg and point your toes toward your face. Bend the knee again. Repeat 10 times.",
                "video": "videos/slump-floss-level-2.mp4",
                "steps_hi": "बैठकर आगे की ओर झुकें। पैर सीधा करें और पैर की उंगलियां चेहरे की ओर खींचें। फिर घुटना मोड़ लें। 10 बार करें।"
            },
            {
                "name": "Lying Nerve Glide",
                "steps": "Lie on your back and hold the back of your thigh. Straighten the knee, then bend and point your foot. Repeat 15 times.",
                "video": "videos/lying-nerve-glide.mp4",
                "steps_hi": "पीठ के बल लेटकर जांघ का पिछला हिस्सा पकड़ें। घुटना सीधा करें, फिर पंजा मोड़ें और सीधा करें। 15 बार करें।"
            },
            {
                "name": "The Figure 4 Stretch",
                "steps": "Cross your ankle over the other knee. Pull that leg toward you. Hold for 30 seconds.",
                "video": "videos/the-figure-4-stretch.mp4",
                "steps_hi": "एक टखने को दूसरे घुटने के ऊपर रखें। उस पैर को अपनी ओर खींचें। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Seated Figure 4",
                "steps": "Sit in a chair. Cross your ankle over your knee. Lean forward slowly. Hold for 30 seconds.",
                "video": "videos/seated-figure-4.mp4",
                "steps_hi": "कुर्सी पर बैठें। टखने को घुटने के ऊपर रखें। धीरे-धीरे आगे झुकें। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Wall Hamstring Stretch",
                "steps": "Lie on the floor near a doorway. Put one leg up on the wall. Keep the knee straight. Hold for 1 minute.",
                "video": "videos/wall-hamstring-stretch.mp4",
                "steps_hi": "दरवाजे के पास फर्श पर लेटें। एक पैर दीवार पर ऊपर रखें। घुटना सीधा रखें। 1 मिनट तक रुकें।"
            },
            {
                "name": "Towel Foot Pull",
                "steps": "Sit with one leg straight. Use a towel to pull your toes toward you. Hold for 30 seconds.",
                "video": "videos/towel-foot-pull.mp4",
                "steps_hi": "एक पैर सीधा करके बैठें। तौलिए से पैर की उंगलियों को अपनी ओर खींचें। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Standing Hamstring Stretch",
                "steps": "Put your heel on a small stool. Keep your back straight and lean forward. Hold for 30 seconds.",
                "video": "videos/standing-hamstring-stretch.mp4",
                "steps_hi": "एड़ी एक छोटे स्टूल पर रखें। पीठ सीधी रखकर आगे झुकें। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Ankle Pumps",
                "steps": "Sit or lie with your legs straight. Point your toes away from you. Then pull your toes back toward you. Repeat 30 times quickly to help swelling.",
                "video": "videos/ankle-pumps.mp4",
                "steps_hi": "पैर सीधे करके बैठें या लेटें। पैर की उंगलियां अपने से दूर की ओर सीधी करें। फिर उंगलियों को अपनी ओर खींचें। सूजन में मदद के लिए तेजी से 30 बार करें।"
            },
            {
                "name": "Glute Smash (Tennis Ball)",
                "steps": "Sit on a tennis ball under your buttock. Move slowly to find the sore spot. Hold there for 1 minute.",
                "video": "videos/glute-smash-tennis-ball.mp4",
                "steps_hi": "कूल्हे के नीचे टेनिस गेंद रखकर उस पर बैठें। धीरे-धीरे हिलकर दर्द वाली जगह खोजें। वहां 1 मिनट तक रुकें।"
            },
            {
                "name": "Psoas Stretch",
                "steps": "Step forward into a lunge with one knee on the floor. Push your hips forward. Hold for 30 seconds.",
                "video": "videos/psoas-stretch.mp4",
                "steps_hi": "एक पैर आगे रखकर दूसरा घुटना फर्श पर रखें। कूल्हों को आगे धकेलें। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Lying Hip Twist",
                "steps": "Lie on your back. Cross one leg over and push the knee toward the floor. Hold for 30 seconds.",
                "video": "videos/lying-hip-twist.mp4",
                "steps_hi": "पीठ के बल लेटें। एक पैर दूसरे के ऊपर रखकर घुटने को फर्श की ओर धकेलें। 30 सेकंड तक रुकें।"
            },
            {
                "name": "The 'Wiggler'",
                "steps": "Lie on your back. Gently shake your legs and hips. This helps loosen the nerves.",
                "video": "videos/the-wiggler.mp4",
                "steps_hi": "पीठ के बल लेटें। पैरों और कूल्हों को धीरे-धीरे हिलाएं। इससे नसें ढीली होने में मदद मिलती है।"
            },
            {
                "name": "Sciatic Wall Slide",
                "steps": "Sit against a wall with legs straight. Reach gently toward your toes. Come back up. Repeat 10 times.",
                "video": "videos/sciatic-wall-slide.mp4",
                "steps_hi": "पैर सीधे करके दीवार से लगकर बैठें। धीरे-धीरे पैर की उंगलियों की ओर हाथ बढ़ाएं। फिर सीधे बैठें। 10 बार करें।"
            },
            {
                "name": "Nerve Tension Release",
                "steps": "Lie on your back. Lift your leg until it tingles, then lower it a little. Point and bend your foot 20 times.",
                "video": "videos/nerve-tension-release.mp4",
                "steps_hi": "पीठ के बल लेटें। पैर इतना उठाएं कि झनझनाहट हो, फिर थोड़ा नीचे करें। पंजा 20 बार सीधा और मोड़ें।"
            }
        ],
        "4. Core Stability: The 'Big 3' & Beyond": [
            {
                "name": "Tummy Bracing",
                "steps": "Tighten your stomach, like someone is about to poke it. Keep breathing normally. Hold for 10 seconds.",
                "video": "videos/tummy-bracing.mp4",
                "steps_hi": "पेट को कसें, जैसे कोई पेट में उंगली चुभाने वाला हो। सामान्य रूप से सांस लेते रहें। 10 सेकंड तक रुकें।"
            },
            {
                "name": "Bird-Dog (Arm Only)",
                "steps": "Come on your hands and knees. Reach one arm forward. Hold for 5 seconds.",
                "video": "videos/bird-dog-arm-only.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। एक बांह आगे बढ़ाएं। 5 सेकंड तक रुकें।"
            },
            {
                "name": "Bird-Dog (Leg Only)",
                "steps": "Come on your hands and knees. Reach one leg backward. Hold for 5 seconds.",
                "video": "videos/bird-dog-leg-only.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। एक पैर पीछे की ओर बढ़ाएं। 5 सेकंड तक रुकें।"
            },
            {
                "name": "Full Bird-Dog",
                "steps": "Come on your hands and knees. Reach the opposite arm and leg out together. Keep your back flat. Repeat 10 times.",
                "video": "videos/full-bird-dog.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। उल्टी ओर की बांह और पैर एक साथ बढ़ाएं। पीठ सीधी रखें। 10 बार करें।"
            },
            {
                "name": "Dead Bug (Foot Taps)",
                "steps": "Lie on your back with knees up in the air. Tap one foot down to the floor. Bring it back up. Repeat 15 times.",
                "video": "videos/dead-bug-foot-taps.mp4",
                "steps_hi": "घुटने हवा में उठाकर पीठ के बल लेटें। एक पैर नीचे ले जाकर फर्श छुएं। फिर वापस ऊपर लाएं। 15 बार करें।"
            },
            {
                "name": "Dead Bug (Arm Reach)",
                "steps": "Lie on your back with knees up in the air. Reach one arm overhead, then the other. Keep your back flat.",
                "video": "videos/dead-bug-arm-reach.mp4",
                "steps_hi": "घुटने हवा में उठाकर पीठ के बल लेटें। एक बांह सिर के ऊपर ले जाएं, फिर दूसरी बांह। पीठ फर्श से सटी रखें।"
            },
            {
                "name": "Full Dead Bug",
                "steps": "Lie on your back with knees up in the air. Lower the opposite arm and leg together. Keep your back flat on the floor.",
                "video": "videos/full-dead-bug.mp4",
                "steps_hi": "घुटने हवा में उठाकर पीठ के बल लेटें। उल्टी ओर की बांह और पैर एक साथ नीचे करें। पीठ फर्श से सटी रखें।"
            },
            {
                "name": "Side Plank (on Knees)",
                "steps": "Rest on your elbow and knees on your side. Lift your hips up. Hold for 20 seconds.",
                "video": "videos/side-plank-on-knees.mp4",
                "steps_hi": "बगल के बल कोहनी और घुटनों पर टिकें। कूल्हे ऊपर उठाएं। 20 सेकंड तक रुकें।"
            },
            {
                "name": "Side Plank (on Feet)",
                "steps": "Rest on your elbow and feet on your side. Lift your hips and keep your body straight. Hold for 20 seconds.",
                "video": "videos/side-plank-on-feet.mp4",
                "steps_hi": "बगल के बल कोहनी और पैरों पर टिकें। कूल्हे उठाकर शरीर सीधा रखें। 20 सेकंड तक रुकें।"
            },
            {
                "name": "Front Plank (on Knees)",
                "steps": "Rest on your elbows and knees. Keep your body straight. Hold for 20 seconds.",
                "video": "videos/front-plank-on-knees.mp4",
                "steps_hi": "कोहनियों और घुटनों पर टिकें। शरीर सीधा रखें। 20 सेकंड तक रुकें।"
            },
            {
                "name": "Front Plank (on Feet)",
                "steps": "Rest on your elbows and toes. Keep your body straight. Hold for 20 seconds.",
                "video": "videos/front-plank-on-feet.mp4",
                "steps_hi": "कोहनियों और पैर की उंगलियों पर टिकें। शरीर सीधा रखें। 20 सेकंड तक रुकें।"
            },
            {
                "name": "Heel Drops",
                "steps": "Lie on your back with knees up in the air. Lower both heels slowly toward the floor. Bring them back up. Repeat 10 times.",
                "video": "videos/heel-drops.mp4",
                "steps_hi": "घुटने हवा में उठाकर पीठ के बल लेटें। दोनों एड़ियां धीरे-धीरे फर्श की ओर नीचे करें। फिर वापस ऊपर लाएं। 10 बार करें।"
            },
            {
                "name": "Tummy Vacuums",
                "steps": "Pull your belly button in as hard as you can. Keep breathing. Hold for 5 seconds.",
                "video": "videos/tummy-vacuums.mp4",
                "steps_hi": "नाभि को जितना हो सके अंदर खींचें। सांस लेते रहें। 5 सेकंड तक रुकें।"
            },
            {
                "name": "Bridge (Hold)",
                "steps": "Lie on your back with knees bent. Lift your hips up. Hold for 30 seconds.",
                "video": "videos/bridge-hold.mp4",
                "steps_hi": "घुटने मोड़कर पीठ के बल लेटें। कूल्हे ऊपर उठाएं। 30 सेकंड तक रुकें।"
            },
            {
                "name": "Marching Bridge",
                "steps": "Lift your hips into a bridge. Lift one foot, then the other, like marching. Keep your hips level.",
                "video": "videos/marching-bridge.mp4",
                "steps_hi": "कूल्हे उठाकर पुल जैसी स्थिति बनाएं। एक पैर उठाएं, फिर दूसरा, चलने की तरह। कूल्हे एक स्तर पर रखें।"
            },
            {
                "name": "Superman (Arms Only)",
                "steps": "Lie on your stomach. Lift your arms and chest off the floor. Lower them slowly.",
                "video": "videos/superman-arms-only.mp4",
                "steps_hi": "पेट के बल लेटें। बाहें और छाती फर्श से ऊपर उठाएं। धीरे-धीरे नीचे करें।"
            },
            {
                "name": "Superman (Full)",
                "steps": "Lie on your stomach. Lift your arms and legs together. Hold for 3 seconds.",
                "video": "videos/superman-full.mp4",
                "steps_hi": "पेट के बल लेटें। बाहें और पैर एक साथ ऊपर उठाएं। 3 सेकंड तक रुकें।"
            },
            {
                "name": "Mountain Climbers (Slow)",
                "steps": "Come into a push-up position. Slowly pull one knee toward your chest, then the other. Repeat 20 times.",
                "video": "videos/mountain-climbers-slow.mp4",
                "steps_hi": "दंड बैठक जैसी स्थिति में आएं। धीरे-धीरे एक घुटना छाती की ओर लाएं, फिर दूसरा। 20 बार करें।"
            },
            {
                "name": "The 'Hollow Body'",
                "steps": "Lie on your back. Lift your head and feet 2 inches off the floor. Hold for 10 seconds.",
                "video": "videos/the-hollow-body.mp4",
                "steps_hi": "पीठ के बल लेटें। सिर और पैर फर्श से 2 इंच ऊपर उठाएं। 10 सेकंड तक रुकें।"
            },
            {
                "name": "Wall Sit",
                "steps": "Lean your back against a wall and bend your knees like sitting. Hold for 30 seconds.",
                "video": "videos/wall-sit.mp4",
                "steps_hi": "पीठ दीवार से लगाकर घुटने मोड़ें, जैसे कुर्सी पर बैठे हों। 30 सेकंड तक रुकें।"
            }
        ],
        "5. Hip & Glute Support Strength": [
            {
                "name": "Clamshells",
                "steps": "Lie on your side with knees bent and feet together. Lift your top knee and keep your feet touching. Lower slowly. Repeat 20 times.",
                "video": "videos/clamshells.mp4",
                "steps_hi": "घुटने मोड़कर और पैर साथ रखकर बगल के बल लेटें। ऊपर वाला घुटना उठाएं और पैर आपस में छुए रखें। धीरे-धीरे नीचे करें। 20 बार करें।"
            },
            {
                "name": "Side Leg Lift",
                "steps": "Lie on your side. Lift your top leg straight up. Lower slowly. Repeat 15 times.",
                "video": "videos/side-leg-lift.mp4",
                "steps_hi": "बगल के बल लेटें। ऊपर वाला पैर सीधा ऊपर उठाएं। धीरे-धीरे नीचे करें। 15 बार करें।"
            },
            {
                "name": "Fire Hydrants",
                "steps": "Come on your hands and knees. Lift one leg out to the side with the knee bent. Lower slowly. Repeat 15 times.",
                "video": "videos/fire-hydrants.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। घुटना मोड़े हुए एक पैर बगल की ओर उठाएं। धीरे-धीरे नीचे करें। 15 बार करें।"
            },
            {
                "name": "Hip Circles (Hands & Knees)",
                "steps": "Come on your hands and knees. Draw big circles in the air with one knee. Then change sides.",
                "video": "videos/hip-circles-hands-knees.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। एक घुटने से हवा में बड़े गोले बनाएं। फिर दूसरी ओर से करें।"
            },
            {
                "name": "Single Leg Bridge",
                "steps": "Lie on your back with one foot flat and the other leg in the air. Lift your hips with one leg only. Lower slowly. Repeat 10 times.",
                "video": "videos/single-leg-bridge.mp4",
                "steps_hi": "एक पैर फर्श पर और दूसरा हवा में रखकर पीठ के बल लेटें। केवल एक पैर से कूल्हे ऊपर उठाएं। धीरे-धीरे नीचे करें। 10 बार करें।"
            },
            {
                "name": "Standing Hip Kickback",
                "steps": "Stand and hold support if needed. Kick one leg straight back. Squeeze your bottom, then bring the leg back.",
                "video": "videos/standing-hip-kickback.mp4",
                "steps_hi": "खड़े हों और जरूरत हो तो सहारा पकड़ें। एक पैर सीधा पीछे ले जाएं। कूल्हे की मांसपेशी कसें, फिर पैर वापस लाएं।"
            },
            {
                "name": "Standing Side Kick",
                "steps": "Stand and hold support if needed. Lift one leg out to the side. Lower it slowly.",
                "video": "videos/standing-side-kick.mp4",
                "steps_hi": "खड़े हों और जरूरत हो तो सहारा पकड़ें। एक पैर बगल की ओर उठाएं। धीरे-धीरे नीचे करें।"
            },
            {
                "name": "Monster Walk (Forward)",
                "steps": "Stand with feet wide apart. Take big wide steps forward, like a monster. Keep your knees slightly bent.",
                "video": "videos/monster-walk-forward.mp4",
                "steps_hi": "पैर दूर-दूर रखकर खड़े हों। आगे की ओर बड़े चौड़े कदम लें, राक्षस की तरह। घुटने थोड़े मोड़े रखें।"
            },
            {
                "name": "Monster Walk (Sideways)",
                "steps": "Stand with feet wide apart. Step sideways and keep your feet wide. Keep your knees slightly bent.",
                "video": "videos/monster-walk-sideways.mp4",
                "steps_hi": "पैर दूर-दूर रखकर खड़े हों। बगल की ओर कदम लें और पैर दूर ही रखें। घुटने थोड़े मोड़े रखें।"
            },
            {
                "name": "Sitting Leg Extension",
                "steps": "Sit in a chair. Straighten one leg out. Lower it slowly. Repeat 15 times.",
                "video": "videos/sitting-leg-extension.mp4",
                "steps_hi": "कुर्सी पर बैठें। एक पैर सीधा आगे करें। धीरे-धीरे नीचे करें। 15 बार करें।"
            },
            {
                "name": "Prone Leg Curl",
                "steps": "Lie on your stomach. Bend one knee and bring your heel toward your bottom. Lower slowly.",
                "video": "videos/prone-leg-curl.mp4",
                "steps_hi": "पेट के बल लेटें। एक घुटना मोड़कर एड़ी कूल्हे की ओर लाएं। धीरे-धीरे नीचे करें।"
            },
            {
                "name": "The 'Glute Squeeze'",
                "steps": "Stand or sit. Squeeze your bottom muscles as hard as you can. Hold for 5 seconds.",
                "video": "videos/the-glute-squeeze.mp4",
                "steps_hi": "खड़े हों या बैठें। कूल्हों की मांसपेशियों को जितना हो सके कसें। 5 सेकंड तक रुकें।"
            },
            {
                "name": "Donkey Kicks",
                "steps": "Come on your hands and knees. Kick one heel up toward the ceiling. Squeeze your bottom. Repeat 15 times.",
                "video": "videos/donkey-kicks.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। एक एड़ी ऊपर छत की ओर उठाएं। कूल्हे की मांसपेशी कसें। 15 बार करें।"
            },
            {
                "name": "Sumo Squat (Wide)",
                "steps": "Stand with feet very wide. Squat down slowly. Stand back up. Repeat 15 times.",
                "video": "videos/sumo-squat-wide.mp4",
                "steps_hi": "पैर बहुत दूर-दूर रखकर खड़े हों। धीरे-धीरे नीचे बैठें। फिर खड़े हो जाएं। 15 बार करें।"
            },
            {
                "name": "Box Squat",
                "steps": "Stand in front of a chair. Sit down onto the chair. Stand back up at once.",
                "video": "videos/box-squat.mp4",
                "steps_hi": "कुर्सी के सामने खड़े हों। कुर्सी पर बैठें। तुरंत वापस खड़े हो जाएं।"
            },
            {
                "name": "Step-Ups",
                "steps": "Step up onto a small step with your painful leg. Step back down slowly. Repeat 15 times.",
                "video": "videos/step-ups.mp4",
                "steps_hi": "दर्द वाले पैर से छोटी सीढ़ी पर चढ़ें। धीरे-धीरे वापस नीचे उतरें। 15 बार करें।"
            },
            {
                "name": "Lunges (Support)",
                "steps": "Hold onto a table for support. Step forward with one leg. Lower your back knee slowly, then stand back up.",
                "video": "videos/lunges-support.mp4",
                "steps_hi": "सहारे के लिए मेज पकड़ें। एक पैर आगे रखें। पीछे वाला घुटना धीरे-धीरे नीचे करें, फिर खड़े हो जाएं।"
            },
            {
                "name": "Sideways Lunges",
                "steps": "Step wide to one side. Bend that knee and keep the other leg straight. Push back to stand.",
                "video": "videos/sideways-lunges.mp4",
                "steps_hi": "एक ओर चौड़ा कदम लें। उस ओर का घुटना मोड़ें और दूसरा पैर सीधा रखें। धक्का देकर वापस खड़े हो जाएं।"
            },
            {
                "name": "Wall Hip Abduction",
                "steps": "Stand sideways next to a wall. Push your outside leg into the wall. Hold, then relax.",
                "video": "videos/wall-hip-abduction.mp4",
                "steps_hi": "दीवार के पास बगल की ओर खड़े हों। बाहर वाले पैर को दीवार में धकेलें। थोड़ा रुकें, फिर ढीला छोड़ें।"
            },
            {
                "name": "The 'Curtsy' Lunge",
                "steps": "Step one foot behind the other, like a curtsy. Bend both knees slowly. Stand back up.",
                "video": "videos/the-curtsy-lunge.mp4",
                "steps_hi": "एक पैर दूसरे पैर के पीछे रखें, झुककर अभिवादन करने की तरह। दोनों घुटने धीरे-धीरे मोड़ें। फिर खड़े हो जाएं।"
            }
        ],
        "6. Functional & Advanced Training": [
            {
                "name": "Good Mornings",
                "steps": "Stand with your hands on your head. Bend forward from your hips with a flat back. Stand back up slowly.",
                "video": "videos/good-mornings.mp4",
                "steps_hi": "हाथ सिर पर रखकर खड़े हों। पीठ सीधी रखकर कूल्हों से आगे झुकें। धीरे-धीरे वापस सीधे खड़े हों।"
            },
            {
                "name": "Waiter's Bow",
                "steps": "Stand tall. Slide your hands down your thighs and push your hips back. Come back up slowly.",
                "video": "videos/waiter-s-bow.mp4",
                "steps_hi": "सीधे खड़े हों। हाथ जांघों पर नीचे सरकाएं और कूल्हे पीछे धकेलें। धीरे-धीरे वापस सीधे हों।"
            },
            {
                "name": "Windmills",
                "steps": "Stand with feet wide and arms out. Touch your right hand to your left foot. Come back up and change sides.",
                "video": "videos/windmills.mp4",
                "steps_hi": "पैर दूर-दूर और बाहें फैलाकर खड़े हों। दाएं हाथ से बायां पैर छुएं। वापस सीधे होकर दूसरी ओर से करें।"
            },
            {
                "name": "Torso Twists (Standing)",
                "steps": "Stand tall. Gently twist your body from side to side. Keep your hips still.",
                "video": "videos/torso-twists-standing.mp4",
                "steps_hi": "सीधे खड़े हों। शरीर को धीरे-धीरे इधर-उधर घुमाएं। कूल्हे स्थिर रखें।"
            },
            {
                "name": "Woodchoppers (No Weight)",
                "steps": "Reach both hands high to one side. Swing them down toward the opposite knee. Come back up and change sides.",
                "video": "videos/woodchoppers-no-weight.mp4",
                "steps_hi": "दोनों हाथ एक ओर ऊपर ले जाएं। फिर उन्हें उल्टी ओर के घुटने की ओर नीचे लाएं। वापस ऊपर आकर दूसरी ओर से करें।"
            },
            {
                "name": "Suitcase Carry",
                "steps": "Hold a heavy bag in one hand only. Walk slowly and keep your body straight. Then change hands.",
                "video": "videos/suitcase-carry.mp4",
                "steps_hi": "भारी थैला केवल एक हाथ में पकड़ें। धीरे-धीरे चलें और शरीर सीधा रखें। फिर हाथ बदलें।"
            },
            {
                "name": "Bear Crawl",
                "steps": "Crawl forward on your hands and toes with knees just off the floor. Keep your back flat. Move for 30 seconds.",
                "video": "videos/bear-crawl.mp4",
                "steps_hi": "हाथों और पैर की उंगलियों पर आगे रेंगें, घुटने फर्श से थोड़ा ऊपर रखें। पीठ सीधी रखें। 30 सेकंड तक चलें।"
            },
            {
                "name": "Backward Walking",
                "steps": "Walk backward slowly in a safe place. Step back with your toes first. Do this for 2 minutes.",
                "video": "videos/backward-walking.mp4",
                "steps_hi": "सुरक्षित जगह पर धीरे-धीरे पीछे की ओर चलें। पीछे कदम रखते समय पहले पैर की उंगलियां रखें। 2 मिनट तक करें।"
            },
            {
                "name": "Farmer's Walk",
                "steps": "Hold a bag in each hand. Walk slowly and keep your body straight.",
                "video": "videos/farmer-s-walk.mp4",
                "steps_hi": "दोनों हाथों में एक-एक थैला पकड़ें। धीरे-धीरे चलें और शरीर सीधा रखें।"
            },
            {
                "name": "Stair Climbing",
                "steps": "Walk up and down stairs slowly. Hold the rail if needed. Do this for 2 minutes.",
                "video": "videos/stair-climbing.mp4",
                "steps_hi": "धीरे-धीरे सीढ़ियां चढ़ें और उतरें। जरूरत हो तो रेलिंग पकड़ें। 2 मिनट तक करें।"
            },
            {
                "name": "Balance: One Leg",
                "steps": "Stand on one leg. Hold support if needed. Stay for 30 seconds.",
                "video": "videos/balance-one-leg.mp4",
                "steps_hi": "एक पैर पर खड़े हों। जरूरत हो तो सहारा पकड़ें। 30 सेकंड तक रहें।"
            },
            {
                "name": "Y-Balance Reach",
                "steps": "Stand on one leg. Reach the other foot as far as you can without falling. Come back slowly.",
                "video": "videos/y-balance-reach.mp4",
                "steps_hi": "एक पैर पर खड़े हों। बिना गिरे दूसरे पैर को जितना दूर हो सके बढ़ाएं। धीरे-धीरे वापस आएं।"
            },
            {
                "name": "Slow Motion Squat",
                "steps": "Squat down slowly in 5 seconds. Come back up in 5 seconds. Keep your back straight.",
                "video": "videos/slow-motion-squat.mp4",
                "steps_hi": "5 सेकंड में धीरे-धीरे नीचे बैठें। 5 सेकंड में वापस ऊपर आएं। पीठ सीधी रखें।"
            },
            {
                "name": "Pelvic Clock",
                "steps": "Lie on your back. Imagine your pelvis is a clock. Move it slowly to 12, 6, 3, and 9.",
                "video": "videos/pelvic-clock.mp4",
                "steps_hi": "पीठ के बल लेटें। सोचें कि आपका कूल्हा एक घड़ी है। उसे धीरे-धीरे 12, 6, 3 और 9 की ओर ले जाएं।"
            },
            {
                "name": "Prone Swimmer",
                "steps": "Lie on your stomach. Move your arms and legs like swimming. Keep moving slowly.",
                "video": "videos/prone-swimmer.mp4",
                "steps_hi": "पेट के बल लेटें। बाहें और पैर तैरने की तरह चलाएं। धीरे-धीरे चलाते रहें।"
            },
            {
                "name": "Side Bend (No Weight)",
                "steps": "Stand tall. Slide one hand down the side of your leg. Come back up and change sides.",
                "video": "videos/side-bend-no-weight.mp4",
                "steps_hi": "सीधे खड़े हों। एक हाथ पैर के बगल से नीचे सरकाएं। वापस सीधे होकर दूसरी ओर से करें।"
            },
            {
                "name": "Cat-Cow (Standing)",
                "steps": "Stand with hands on your knees. Round your back up, then arch it down. Move slowly between both.",
                "video": "videos/cat-cow-standing.mp4",
                "steps_hi": "हाथ घुटनों पर रखकर खड़े हों। पीठ ऊपर की ओर गोल करें, फिर नीचे की ओर झुकाएं। धीरे-धीरे दोनों के बीच बदलें।"
            },
            {
                "name": "Wall Slides (Arms)",
                "steps": "Lean your back against a wall. Slide your arms up the wall like a Y shape. Slide them back down slowly.",
                "video": "videos/wall-slides-arms.mp4",
                "steps_hi": "पीठ दीवार से लगाकर खड़े हों। बाहों को दीवार पर ऊपर सरकाएं, अंग्रेजी के वाई आकार की तरह। धीरे-धीरे वापस नीचे सरकाएं।"
            },
            {
                "name": "Floor Sculling",
                "steps": "Lie on your back with hands at your sides. Move your hands in small circles, like rowing. Keep your back relaxed.",
                "video": "videos/floor-sculling.mp4",
                "steps_hi": "हाथ बगल में रखकर पीठ के बल लेटें। हाथों को छोटे गोलों में घुमाएं, नाव चलाने की तरह। पीठ ढीली रखें।"
            },
            {
                "name": "Deep Squat Hold",
                "steps": "Sit down into a deep squat. Hold support if needed. Stay for 30 seconds.",
                "video": "videos/deep-squat-hold.mp4",
                "steps_hi": "गहरे बैठने की स्थिति में नीचे बैठें। जरूरत हो तो सहारा पकड़ें। 30 सेकंड तक रहें।"
            }
        ]
    },
    "Hip Rehabilitation": {
        "1. Early Mobility (Post-Op & Acute Pain)": [
            {
                "name": "Thigh Squeezes (Quad Sets)",
                "steps": "Lie with your legs straight. Push the back of your knee into the bed and tighten the muscle on top of your thigh. Hold for 5 seconds. Repeat 20 times.",
                "video": "videos/thigh-squeezes-quad-sets.mp4",
                "steps_hi": "पैर सीधे करके लेटें। घुटने के पीछे वाले हिस्से को बिस्तर में दबाकर जांघ के ऊपर की मांसपेशी को कसें। 5 सेकंड रोकें। 20 बार करें।"
            },
            {
                "name": "Buttock Squeezes (Glute Sets)",
                "steps": "Lie on your back. Squeeze your bottom muscles together as hard as you can. Hold for 5 seconds. Repeat 20 times.",
                "video": "videos/buttock-squeezes-glute-sets.mp4",
                "steps_hi": "पीठ के बल लेटें। कूल्हों की मांसपेशियों को जितना हो सके कसकर दबाएं। 5 सेकंड रोकें। 20 बार करें।"
            },
            {
                "name": "Heel Slides",
                "steps": "Lie on your back. Slowly slide your heel towards you and bend the knee as much as is comfortable. Then straighten the leg. Repeat 15 times.",
                "video": "videos/heel-slides.mp4",
                "steps_hi": "पीठ के बल लेटें। एड़ी को धीरे-धीरे अपनी ओर खींचकर आराम से जितना हो सके घुटना मोड़ें। फिर पैर सीधा करें। 15 बार करें।"
            },
            {
                "name": "Bed Side-Slides (Abduction)",
                "steps": "Lie on your back with legs straight. Slide your leg out to the side as far as is comfortable, then bring it back to the centre. Keep your toes pointing up. Repeat 15 times.",
                "video": "videos/bed-side-slides-abduction.mp4",
                "steps_hi": "पीठ के बल लेटें और पैर सीधे रखें। पैर को आराम से जितना हो सके बगल में ले जाएं, फिर बीच में वापस लाएं। पंजे ऊपर की ओर रखें। 15 बार करें।"
            },
            {
                "name": "Short Arc Quads",
                "steps": "Lie on your back with a rolled towel under your knee. Lift your heel and straighten your leg. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/short-arc-quads.mp4",
                "steps_hi": "पीठ के बल लेटें और घुटने के नीचे लपेटा हुआ तौलिया रखें। एड़ी उठाकर पैर सीधा करें। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Lying Hip Rotation (Wipers)",
                "steps": "Lie on your back with knees bent and feet flat. Gently let your knees fall from side to side. Repeat 15 times.",
                "video": "videos/lying-hip-rotation-wipers.mp4",
                "steps_hi": "पीठ के बल लेटें, घुटने मोड़ें और तलवे फर्श पर रखें। घुटनों को धीरे-धीरे दोनों ओर गिरने दें। 15 बार करें।"
            },
            {
                "name": "Seated Knee Lifts",
                "steps": "Sit tall in a chair. Lift one knee up, then lower it slowly. Repeat 15 times on each leg.",
                "video": "videos/seated-knee-lifts.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें। एक घुटना ऊपर उठाएं, फिर धीरे-धीरे नीचे लाएं। हर पैर से 15 बार करें।"
            },
            {
                "name": "Seated Leg Extensions",
                "steps": "Sit in a chair. Straighten your knee out in front of you. Squeeze your thigh at the top. Repeat 15 times.",
                "video": "videos/seated-leg-extensions.mp4",
                "steps_hi": "कुर्सी पर बैठें। घुटना सामने की ओर सीधा करें। ऊपर जांघ को कसें। 15 बार करें।"
            },
            {
                "name": "Towel Hamstring Pull",
                "steps": "Lie on your back. Put a towel around your foot and pull your straight leg up. Hold for 30 seconds.",
                "video": "videos/towel-hamstring-pull.mp4",
                "steps_hi": "पीठ के बल लेटें। पैर के चारों ओर तौलिया डालकर सीधे पैर को ऊपर खींचें। 30 सेकंड रोकें।"
            },
            {
                "name": "Seated Hip External Rotation",
                "steps": "Sit tall on a chair with feet flat on the floor. Slowly turn one knee out to the side, keeping your foot in place. Bring it back slowly. Repeat 10 times on each side.",
                "video": "videos/seated-hip-external-rotation.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें, पैर फर्श पर सीधे हों। एक घुटने को धीरे-धीरे बाहर की ओर घुमाएँ, पैर अपनी जगह पर रहे। धीरे-धीरे वापस लाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Hip Internal Rotation (Seated)",
                "steps": "Sit tall on a chair with feet flat on the floor. Slowly turn one knee inwards towards the other leg, keeping your foot in place. Bring it back slowly. Repeat 10 times on each side.",
                "video": "videos/hip-internal-rotation-seated.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें, पैर फर्श पर सीधे हों। एक घुटने को धीरे-धीरे अंदर दूसरी टाँग की ओर घुमाएँ, पैर अपनी जगह पर रहे। धीरे-धीरे वापस लाएँ। हर तरफ 10 बार करें।"
            }
        ],
        "2. Bursitis & Flexibility Stretches": [
            {
                "name": "Figure 4 Stretch",
                "steps": "Lie on your back with knees bent. Cross your painful ankle over the other knee. Gently pull the lower thigh towards your chest. Hold for 30 seconds.",
                "video": "videos/figure-4-stretch.mp4",
                "steps_hi": "पीठ के बल लेटें और घुटने मोड़ें। दर्द वाले टखने को दूसरे घुटने पर रखें। नीचे वाली जांघ को धीरे-धीरे छाती की ओर खींचें। 30 सेकंड रोकें।"
            },
            {
                "name": "Knee to Chest",
                "steps": "Lie on your back. Pull one knee up to your chest as far as you can. Hold for 20 seconds. Repeat 3 times.",
                "video": "videos/knee-to-chest.mp4",
                "steps_hi": "पीठ के बल लेटें। एक घुटने को जितना हो सके छाती तक खींचें। 20 सेकंड रोकें। 3 बार करें।"
            },
            {
                "name": "Butterfly Stretch",
                "steps": "Sit on the floor with the soles of your feet together. Let your knees drop out to the sides. Hold for 30 seconds.",
                "video": "videos/butterfly-stretch.mp4",
                "steps_hi": "फर्श पर बैठें और दोनों तलवे आपस में जोड़ें। घुटनों को दोनों ओर नीचे गिरने दें। 30 सेकंड रोकें।"
            },
            {
                "name": "Hip Flexor Lunge",
                "steps": "Kneel on one knee. Step the other foot forward and gently lean your hips forward. Hold for 30 seconds.",
                "video": "videos/hip-flexor-lunge.mp4",
                "steps_hi": "एक घुटने के बल बैठें। दूसरा पैर आगे रखें और कूल्हों को धीरे-धीरे आगे झुकाएं। 30 सेकंड रोकें।"
            },
            {
                "name": "Standing IT Band Stretch",
                "steps": "Stand and cross your painful leg behind your good leg. Lean your body towards the good side until you feel a stretch in your outer hip. Hold for 30 seconds.",
                "video": "videos/standing-it-band-stretch.mp4",
                "steps_hi": "खड़े हों और दर्द वाले पैर को अच्छे पैर के पीछे रखें। शरीर को अच्छी ओर झुकाएं जब तक बाहरी कूल्हे में खिंचाव महसूस हो। 30 सेकंड रोकें।"
            },
            {
                "name": "Crossed-Leg Side Bend",
                "steps": "Stand and cross your legs. Reach the arm on your painful side over your head and bend sideways. Hold for 20 seconds.",
                "video": "videos/crossed-leg-side-bend.mp4",
                "steps_hi": "खड़े हों और पैर आपस में क्रॉस करें। दर्द वाली ओर का हाथ सिर के ऊपर ले जाकर बगल में झुकें। 20 सेकंड रोकें।"
            },
            {
                "name": "Seated Piriformis Stretch",
                "steps": "Sit in a chair and cross your ankle over your knee. Lean forward with a straight back until you feel a stretch in your bottom. Hold for 30 seconds.",
                "video": "videos/seated-piriformis-stretch.mp4",
                "steps_hi": "कुर्सी पर बैठें और टखना घुटने पर रखें। पीठ सीधी रखकर आगे झुकें जब तक कूल्हे में खिंचाव महसूस हो। 30 सेकंड रोकें।"
            },
            {
                "name": "90/90 Hip Sit",
                "steps": "Sit on the floor with one leg bent 90 degrees in front and the other bent 90 degrees to the side. Stay upright. Hold for 30 seconds.",
                "video": "videos/90-90-hip-sit.mp4",
                "steps_hi": "फर्श पर बैठें, एक पैर सामने 90 डिग्री पर मोड़ें और दूसरा बगल में 90 डिग्री पर मोड़ें। सीधे बैठे रहें। 30 सेकंड रोकें।"
            },
            {
                "name": "Lying Quad Stretch",
                "steps": "Lie on your side. Reach back, hold your ankle and pull your heel towards your bottom. Hold for 30 seconds.",
                "video": "videos/lying-quad-stretch.mp4",
                "steps_hi": "करवट लेकर लेटें। पीछे हाथ ले जाकर टखना पकड़ें और एड़ी को कूल्हे की ओर खींचें। 30 सेकंड रोकें।"
            },
            {
                "name": "Groin Stretch (Side Lunges)",
                "steps": "Stand with feet wide apart. Shift your weight to one side and bend that knee, keeping the other leg straight. Hold for 20 seconds.",
                "video": "videos/groin-stretch-side-lunges.mp4",
                "steps_hi": "पैर चौड़े खोलकर खड़े हों। वजन एक ओर डालें और उस घुटने को मोड़ें, दूसरा पैर सीधा रखें। 20 सेकंड रोकें।"
            }
        ],
        "3. Strengthening (Glutes & Stability)": [
            {
                "name": "Reverse Clamshells",
                "steps": "Lie on your side with knees together. Lift your top foot up while keeping your knees touching. Repeat 15 times.",
                "video": "videos/reverse-clamshells.mp4",
                "steps_hi": "करवट लेकर लेटें और घुटने साथ रखें। घुटने आपस में छूते रखकर ऊपर वाले पैर को उठाएं। 15 बार करें।"
            },
            {
                "name": "Glute Bridge",
                "steps": "Lie on your back with knees bent and feet flat. Lift your hips off the floor until your body is straight. Repeat 15 times.",
                "video": "videos/glute-bridge.mp4",
                "steps_hi": "पीठ के बल लेटें, घुटने मोड़ें और तलवे फर्श पर रखें। कूल्हों को फर्श से उठाएं जब तक शरीर सीधा हो जाए। 15 बार करें।"
            },
            {
                "name": "Side-Lying Leg Lift",
                "steps": "Lie on your side with legs straight. Lift your top leg up. Lower it slowly. Repeat 15 times.",
                "video": "videos/side-lying-leg-lift.mp4",
                "steps_hi": "करवट लेकर लेटें और पैर सीधे रखें। ऊपर वाला पैर उठाएं। धीरे-धीरे नीचे लाएं। 15 बार करें।"
            },
            {
                "name": "Bird-Dog",
                "steps": "Go on your hands and knees. Reach your right arm forward and your left leg backward. Keep your back flat. Repeat 10 times.",
                "video": "videos/bird-dog.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएं। दायां हाथ आगे और बायां पैर पीछे फैलाएं। पीठ सीधी रखें। 10 बार करें।"
            },
            {
                "name": "Mini Squats",
                "steps": "Stand with feet shoulder-width apart. Bend your knees a little, as if sitting on a high stool. Keep your back straight. Repeat 15 times.",
                "video": "videos/mini-squats.mp4",
                "steps_hi": "पैर कंधों की चौड़ाई पर रखकर खड़े हों। घुटने थोड़ा मोड़ें, जैसे ऊंचे स्टूल पर बैठ रहे हों। पीठ सीधी रखें। 15 बार करें।"
            },
            {
                "name": "Sit-to-Stand",
                "steps": "Sit on a strong chair. Stand up without using your hands. Sit back down slowly. Repeat 12 times.",
                "video": "videos/sit-to-stand.mp4",
                "steps_hi": "मजबूत कुर्सी पर बैठें। हाथों का सहारा लिए बिना खड़े हों। धीरे-धीरे वापस बैठें। 12 बार करें।"
            },
            {
                "name": "Hip Abduction with Band",
                "steps": "Lie on your side with a light band around your thighs, or stand holding a chair for support. Slowly lift or move the top leg out to the side. Lower it slowly. Repeat 10 times on each side.",
                "video": "videos/hip-abduction-with-band.mp4",
                "steps_hi": "करवट लेकर लेटें और जाँघों पर हल्का बैंड लगाएँ, या सहारे के लिए कुर्सी पकड़कर खड़े हों। ऊपर वाली टाँग को धीरे-धीरे बगल में उठाएँ या ले जाएँ। धीरे-धीरे नीचे लाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Hip Adduction with Ball",
                "steps": "Lie on your back with knees bent and a soft ball between your knees. Gently squeeze the ball for 5 seconds. Relax slowly. Repeat 10 times. Stop if you feel sharp groin pain.",
                "video": "videos/hip-adduction-with-ball.mp4",
                "steps_hi": "पीठ के बल लेटें, घुटने मुड़े हों और घुटनों के बीच नरम गेंद हो। गेंद को 5 सेकंड हल्के से दबाएँ। धीरे-धीरे ढीला छोड़ें। 10 बार करें। जाँघ के अंदर तेज़ दर्द हो तो रुक जाएँ।"
            },
            {
                "name": "Prone Hip Extension",
                "steps": "Lie face down with a small pillow under your hips if comfortable. Slowly lift one leg up, keeping the knee straight. Lower it slowly. Repeat 10 times on each side. Keep your back still.",
                "video": "videos/prone-hip-extension.mp4",
                "steps_hi": "पेट के बल लेटें, आरामदायक हो तो कूल्हों के नीचे छोटा तकिया रखें। एक टाँग को घुटना सीधा रखकर धीरे-धीरे ऊपर उठाएँ। धीरे-धीरे नीचे लाएँ। हर तरफ 10 बार करें। पीठ स्थिर रखें।"
            },
            {
                "name": "Supine Hip Flexion with Band",
                "steps": "Lie on your back with a light band looped around one foot. Slowly bend your hip and knee, pulling the knee towards your chest against the band. Straighten slowly. Repeat 10 times on each side.",
                "video": "videos/supine-hip-flexion-with-band.mp4",
                "steps_hi": "पीठ के बल लेटें और एक पैर पर हल्का बैंड लगाएँ। बैंड के विरुद्ध कूल्हा और घुटना धीरे-धीरे मोड़कर घुटना छाती की ओर लाएँ। धीरे-धीरे सीधा करें। हर तरफ 10 बार करें।"
            }
        ],
        "4. Standing Balance & Gait": [
            {
                "name": "Standing Hip Flexion",
                "steps": "Stand and hold a counter. Lift your knee towards your chest, like marching. Repeat 15 times on each leg.",
                "video": "videos/standing-hip-flexion.mp4",
                "steps_hi": "खड़े हों और काउंटर पकड़ें। घुटने को छाती की ओर उठाएं, जैसे मार्च कर रहे हों। हर पैर से 15 बार करें।"
            },
            {
                "name": "Standing Side Leg Lift",
                "steps": "Stand and lift your leg out to the side. Do not lean your body. Repeat 15 times.",
                "video": "videos/standing-side-leg-lift.mp4",
                "steps_hi": "खड़े हों और पैर को बगल में उठाएं। शरीर को न झुकाएं। 15 बार करें।"
            },
            {
                "name": "Standing Back Leg Lift",
                "steps": "Stand and kick your leg straight back. Squeeze your bottom. Repeat 15 times.",
                "video": "videos/standing-back-leg-lift.mp4",
                "steps_hi": "खड़े हों और पैर को सीधा पीछे ले जाएं। कूल्हे को कसें। 15 बार करें।"
            },
            {
                "name": "Weight Shifting (Side-to-Side)",
                "steps": "Stand with feet wide. Slowly shift all your weight to the right leg, then all to the left leg. Repeat 20 times.",
                "video": "videos/weight-shifting-side-to-side.mp4",
                "steps_hi": "पैर चौड़े खोलकर खड़े हों। धीरे-धीरे सारा वजन दाएं पैर पर, फिर सारा बाएं पैर पर डालें। 20 बार करें।"
            },
            {
                "name": "Weight Shifting (Forward/Back)",
                "steps": "Stand with one foot in front of the other. Rock your weight forward onto your toes, then back onto your heels. Repeat 20 times.",
                "video": "videos/weight-shifting-forward-back.mp4",
                "steps_hi": "एक पैर दूसरे के आगे रखकर खड़े हों। वजन आगे पंजों पर, फिर पीछे एड़ियों पर ले जाएं। 20 बार करें।"
            },
            {
                "name": "Tandem Stance (Heel-to-Toe)",
                "steps": "Stand with one foot directly in front of the other, heel touching toe. Try to balance for 30 seconds.",
                "video": "videos/tandem-stance-heel-to-toe.mp4",
                "steps_hi": "एक पैर सीधे दूसरे के आगे रखें, एड़ी पंजे को छूए। 30 सेकंड संतुलन बनाने की कोशिश करें।"
            },
            {
                "name": "One-Leg Balance",
                "steps": "Stand near a counter. Lift one foot off the floor. Balance on the other leg for 20 seconds. Switch legs.",
                "video": "videos/one-leg-balance.mp4",
                "steps_hi": "काउंटर के पास खड़े हों। एक पैर फर्श से उठाएं। दूसरे पैर पर 20 सेकंड संतुलन बनाएं। फिर पैर बदलें।"
            },
            {
                "name": "Side Step-Ups",
                "steps": "Stand sideways next to a step. Step up with the leg closest to the step. Step back down slowly. Repeat 12 times.",
                "video": "videos/side-step-ups.mp4",
                "steps_hi": "सीढ़ी के बगल में खड़े हों। सीढ़ी के पास वाले पैर से ऊपर चढ़ें। धीरे-धीरे नीचे उतरें। 12 बार करें।"
            },
            {
                "name": "Standing Hip Circles",
                "steps": "Stand holding a chair or wall for support. Lift one leg slightly and draw slow circles with your knee. Do 5 circles in each direction. Repeat on the other side.",
                "video": "videos/standing-hip-circles.mp4",
                "steps_hi": "सहारे के लिए कुर्सी या दीवार पकड़कर खड़े हों। एक टाँग हल्की उठाकर घुटने से धीरे-धीरे घेरे बनाएँ। हर दिशा में 5 घेरे करें। दूसरी तरफ दोहराएँ।"
            }
        ],
        "5. Advanced Functional Exercises": [
            {
                "name": "Lateral Band Walk",
                "steps": "Put a band around your ankles. Bend your knees a little and take 10 steps to the right, then 10 steps to the left.",
                "video": "videos/lateral-band-walk.mp4",
                "steps_hi": "टखनों के चारों ओर बैंड लगाएं। घुटने थोड़ा मोड़कर 10 कदम दाईं ओर, फिर 10 कदम बाईं ओर लें।"
            },
            {
                "name": "Monster Walk",
                "steps": "Put a band around your ankles. Take large diagonal steps forward. Repeat for 20 steps.",
                "video": "videos/monster-walk.mp4",
                "steps_hi": "टखनों के चारों ओर बैंड लगाएं। आगे की ओर बड़े तिरछे कदम लें। कुल 20 कदम करें।"
            },
            {
                "name": "Bulgarian Split Squat (Assisted)",
                "steps": "Put your back foot on a small stool. Squat down on your front leg while holding a wall for balance. Repeat 10 times.",
                "video": "videos/bulgarian-split-squat-assisted.mp4",
                "steps_hi": "पीछे वाला पैर छोटे स्टूल पर रखें। संतुलन के लिए दीवार पकड़कर आगे वाले पैर पर नीचे बैठें। 10 बार करें।"
            },
            {
                "name": "Side Lunges",
                "steps": "Step out wide to the side and bend that knee. Keep the other leg straight. Push back to the centre. Repeat 10 times.",
                "video": "videos/side-lunges.mp4",
                "steps_hi": "बगल में चौड़ा कदम लें और उस घुटने को मोड़ें। दूसरा पैर सीधा रखें। धक्का देकर बीच में वापस आएं। 10 बार करें।"
            },
            {
                "name": "Curtsy Lunges",
                "steps": "Step one foot behind and across the other leg. Lower your hips, then stand back up.",
                "video": "videos/curtsy-lunges.mp4",
                "steps_hi": "एक पैर दूसरे पैर के पीछे और पार रखें। कूल्हों को नीचे लाएं, फिर वापस खड़े हों।"
            },
            {
                "name": "Box Step-Downs",
                "steps": "Stand on a step. Slowly lower your good foot to touch the floor, then pull it back up. Repeat 10 times.",
                "video": "videos/box-step-downs.mp4",
                "steps_hi": "सीढ़ी पर खड़े हों। अच्छे पैर को धीरे-धीरे नीचे लाकर फर्श छुआएं, फिर वापस ऊपर लाएं। 10 बार करें।"
            },
            {
                "name": "Single Leg Deadlift (Reach)",
                "steps": "Stand on one leg. Bend forward at your hips and reach your hands towards the floor. Keep your back flat. Repeat 10 times.",
                "video": "videos/single-leg-deadlift-reach.mp4",
                "steps_hi": "एक पैर पर खड़े हों। कूल्हों से आगे झुकें और हाथ फर्श की ओर फैलाएं। पीठ सीधी रखें। 10 बार करें।"
            },
            {
                "name": "Hip Hinge (Wall Touch)",
                "steps": "Stand with your back to a wall. Bend at the hips and try to touch the wall with your bottom. Keep your back flat.",
                "video": "videos/hip-hinge-wall-touch.mp4",
                "steps_hi": "दीवार की ओर पीठ करके खड़े हों। कूल्हों से झुकें और कूल्हे से दीवार छूने की कोशिश करें। पीठ सीधी रखें।"
            },
            {
                "name": "Step-Overs",
                "steps": "Place a small object, like a shoe, on the floor. Practise stepping over it forward and sideways.",
                "video": "videos/step-overs.mp4",
                "steps_hi": "फर्श पर जूते जैसी छोटी चीज रखें। आगे और बगल से उसके ऊपर से कदम रखने का अभ्यास करें।"
            },
            {
                "name": "The 'Figure 8' Walk",
                "steps": "Walk in a tight figure 8 pattern around two objects on the floor. This helps your ankle adjust to turning. Repeat for 1 minute.",
                "video": "videos/the-figure-8-walk.mp4",
                "steps_hi": "फर्श पर रखी दो चीजों के चारों ओर छोटे 8 के आकार में चलें। इससे टखने को मुड़ने की आदत होती है। 1 मिनट तक करें।"
            },
            {
                "name": "Copenhagen Plank (Knees)",
                "steps": "Lie on your side with your top knee resting on a low bench or chair and forearm on the floor. Lift your hips and lower leg up, keeping support nearby. Hold for 5 seconds, then lower slowly. Repeat 5 times on each side. Stop if you feel sharp groin pain.",
                "video": "videos/copenhagen-plank-knees.mp4",
                "steps_hi": "करवट लेकर लेटें, ऊपर वाला घुटना नीची बेंच या कुर्सी पर हो और अग्रबाहु फर्श पर हो। सहारा पास रखते हुए कूल्हे और नीचे वाली टाँग ऊपर उठाएँ। 5 सेकंड रोकें, फिर धीरे-धीरे नीचे लाएँ। हर तरफ 5 बार करें। जाँघ के अंदर तेज़ दर्द हो तो रुक जाएँ।"
            },
            {
                "name": "Hip Airplane (Supported)",
                "steps": "Stand on one leg holding a chair or wall for support. Hinge forward slightly and slowly rotate your hips open and closed like an aeroplane. Repeat 5 times on each side. Keep the movement small and controlled.",
                "video": "videos/hip-airplane-supported.mp4",
                "steps_hi": "सहारे के लिए कुर्सी या दीवार पकड़कर एक टाँग पर खड़े हों। थोड़ा आगे झुकें और कूल्हों को हवाई जहाज़ की तरह धीरे-धीरे खोलें और बंद करें। हर तरफ 5 बार करें। गति छोटी और नियंत्रित रखें।"
            }
        ]
    },
    "Knee Rehabilitation": {
        "Early Mobility & Arthritis Relief": [
            {
                "name": "Thigh Squeezes",
                "steps": "Lie with your leg straight. Push the back of your knee into the bed and tighten the muscle on top of your thigh. Hold for 5 seconds. Repeat 20 times.",
                "video": "videos/thigh-squeezes.mp4",
                "steps_hi": "पैर सीधा करके लेटें। घुटने के पीछे वाले हिस्से को बिस्तर में दबाकर जांघ के ऊपर की मांसपेशी को कसें। 5 सेकंड रोकें। 20 बार करें।"
            },
            {
                "name": "Buttock Squeezes",
                "steps": "Lie on your back. Squeeze your bottom muscles together as hard as you can. Hold for 5 seconds. Repeat 20 times.",
                "video": "videos/buttock-squeezes.mp4",
                "steps_hi": "पीठ के बल लेटें। कूल्हों की मांसपेशियों को जितना हो सके कसकर दबाएं। 5 सेकंड रोकें। 20 बार करें।"
            },
            {
                "name": "Knee Straightener (Short Arc)",
                "steps": "Lie on your back with a rolled towel under your knee. Lift your heel to straighten your leg fully. Hold for 5 seconds and lower slowly. Repeat 15 times.",
                "video": "videos/knee-straightener-short-arc.mp4",
                "steps_hi": "पीठ के बल लेटें और घुटने के नीचे लपेटा हुआ तौलिया रखें। एड़ी उठाकर पैर पूरी तरह सीधा करें। 5 सेकंड रोकें और धीरे-धीरे नीचे लाएं। 15 बार करें।"
            },
            {
                "name": "Straight Leg Lifts",
                "steps": "Lie on your back with one knee bent and the painful leg straight. Lift the straight leg up about 12 inches. Hold for 3 seconds and lower slowly. Repeat 15 times.",
                "video": "videos/straight-leg-lifts.mp4",
                "steps_hi": "पीठ के बल लेटें, एक घुटना मोड़ें और दर्द वाला पैर सीधा रखें। सीधे पैर को लगभग 12 इंच ऊपर उठाएं। 3 सेकंड रोकें और धीरे-धीरे नीचे लाएं। 15 बार करें।"
            },
            {
                "name": "Seated Leg Straightening",
                "steps": "Sit in a chair. Slowly straighten your leg out in front of you. Squeeze your thigh muscle at the top for 3 seconds. Repeat 15 times.",
                "video": "videos/seated-leg-straightening.mp4",
                "steps_hi": "कुर्सी पर बैठें। पैर को धीरे-धीरे सामने सीधा करें। ऊपर जांघ की मांसपेशी को 3 सेकंड कसें। 15 बार करें।"
            },
            {
                "name": "Seated Knee Bends",
                "steps": "Sit in a chair. Slide your foot back as far as you can under the chair. Hold for 5 seconds to feel a stretch. Repeat 15 times.",
                "video": "videos/seated-knee-bends.mp4",
                "steps_hi": "कुर्सी पर बैठें। पैर को जितना हो सके कुर्सी के नीचे पीछे खिसकाएं। खिंचाव महसूस करने के लिए 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Pillow Squeezes",
                "steps": "Sit or lie with a pillow between your knees. Squeeze the pillow firmly with your inner thighs. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/pillow-squeezes.mp4",
                "steps_hi": "घुटनों के बीच तकिया रखकर बैठें या लेटें। अंदर वाली जांघों से तकिए को मजबूती से दबाएं। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Passive Extension (Propped Heel)",
                "steps": "Sit with your heel up on a stool and nothing under your knee. Let gravity gently straighten your knee towards the floor. Stay for 2 minutes.",
                "video": "videos/passive-extension-propped-heel.mp4",
                "steps_hi": "एड़ी स्टूल पर रखकर बैठें और घुटने के नीचे कुछ न रखें। गुरुत्व से घुटने को धीरे-धीरे फर्श की ओर सीधा होने दें। 2 मिनट रहें।"
            }
        ],
        "Intermediate Strength & Stability": [
            {
                "name": "Wall Squats",
                "steps": "Stand with your back against a wall. Slide down until your knees are slightly bent. Hold for 10 seconds and slide back up. Repeat 10 times.",
                "video": "videos/wall-squats.mp4",
                "steps_hi": "दीवार से पीठ लगाकर खड़े हों। नीचे खिसकें जब तक घुटने थोड़ा मुड़ जाएं। 10 सेकंड रोकें और वापस ऊपर खिसकें। 10 बार करें।"
            },
            {
                "name": "Chair Squats (Sit to Stand)",
                "steps": "Sit on a strong chair. Stand up without using your hands. Sit back down slowly with control. Repeat 15 times.",
                "video": "videos/chair-squats-sit-to-stand.mp4",
                "steps_hi": "मजबूत कुर्सी पर बैठें। हाथों का सहारा लिए बिना खड़े हों। नियंत्रण के साथ धीरे-धीरे वापस बैठें। 15 बार करें।"
            },
            {
                "name": "Forward Step-Ups",
                "steps": "Stand in front of a small step. Step up with your painful leg, then bring the other leg up. Step back down slowly. Repeat 15 times.",
                "video": "videos/forward-step-ups.mp4",
                "steps_hi": "छोटी सीढ़ी के सामने खड़े हों। दर्द वाले पैर से ऊपर चढ़ें, फिर दूसरा पैर ऊपर लाएं। धीरे-धीरे नीचे उतरें। 15 बार करें।"
            },
            {
                "name": "Terminal Knee Extension (Band)",
                "steps": "Loop a band behind your knee and fix it in front of you. Start with a slightly bent knee. Straighten your knee by pushing back against the band. Repeat 20 times.",
                "video": "videos/terminal-knee-extension-band.mp4",
                "steps_hi": "घुटने के पीछे बैंड लगाएं और उसे सामने बांधें। घुटना थोड़ा मोड़कर शुरू करें। बैंड के विरुद्ध पीछे धक्का देकर घुटना सीधा करें। 20 बार करें।"
            },
            {
                "name": "Calf Raises",
                "steps": "Stand and hold a table for balance. Rise up on your tiptoes as high as you can. Lower slowly. Repeat 20 times.",
                "video": "videos/calf-raises.mp4",
                "steps_hi": "खड़े हों और संतुलन के लिए मेज पकड़ें। जितना हो सके पंजों पर ऊपर उठें। धीरे-धीरे नीचे आएं। 20 बार करें।"
            },
            {
                "name": "Glute Bridges",
                "steps": "Lie on your back with knees bent and feet flat. Lift your hips up. Squeeze your bottom and lower slowly. Repeat 15 times.",
                "video": "videos/glute-bridges.mp4",
                "steps_hi": "पीठ के बल लेटें, घुटने मोड़ें और तलवे फर्श पर रखें। कूल्हों को ऊपर उठाएं। कूल्हे कसें और धीरे-धीरे नीचे लाएं। 15 बार करें।"
            },
            {
                "name": "Side Leg Lifts",
                "steps": "Lie on your side. Lift your top leg up and keep it straight. Repeat 15 times.",
                "video": "videos/side-leg-lifts.mp4",
                "steps_hi": "करवट लेकर लेटें। ऊपर वाले पैर को सीधा रखकर उठाएं। 15 बार करें।"
            },
            {
                "name": "Standing Hip Kickbacks",
                "steps": "Stand and hold a counter. Kick your leg straight back behind you. Squeeze your bottom. Repeat 15 times.",
                "video": "videos/standing-hip-kickbacks.mp4",
                "steps_hi": "खड़े हों और काउंटर पकड़ें। पैर को सीधा पीछे ले जाएं। कूल्हे को कसें। 15 बार करें।"
            },
            {
                "name": "Standing Hip Side-Lifts",
                "steps": "Stand and lift your leg out to the side. Do not lean your body. Repeat 15 times.",
                "video": "videos/standing-hip-side-lifts.mp4",
                "steps_hi": "खड़े हों और पैर को बगल में उठाएं। शरीर को न झुकाएं। 15 बार करें।"
            },
            {
                "name": "Marching in Place",
                "steps": "Stand and lift your knees high towards your chest. Use a wall for balance if needed. Repeat 20 times.",
                "video": "videos/marching-in-place.mp4",
                "steps_hi": "खड़े हों और घुटनों को छाती की ओर ऊंचा उठाएं। जरूरत हो तो संतुलन के लिए दीवार का सहारा लें। 20 बार करें।"
            },
            {
                "name": "Weight Shifting",
                "steps": "Stand with feet wide. Shift your weight fully onto your right leg, then onto your left leg. Repeat 20 times.",
                "video": "videos/weight-shifting.mp4",
                "steps_hi": "पैर चौड़े खोलकर खड़े हों। सारा वजन दाएं पैर पर, फिर बाएं पैर पर डालें। 20 बार करें।"
            },
            {
                "name": "Goblet Squat",
                "steps": "Hold a light weight close to your chest with both hands. Slowly sit your hips back and down as if sitting on a chair. Stand back up slowly. Repeat 10 times. Keep your knees in line with your toes.",
                "video": "videos/goblet-squat.mp4",
                "steps_hi": "हल्का वजन दोनों हाथों से छाती के पास पकड़ें। कूल्हों को धीरे-धीरे पीछे और नीचे ले जाएँ, जैसे कुर्सी पर बैठ रहे हों। धीरे-धीरे वापस खड़े हों। 10 बार करें। घुटने पैर की उंगलियों की सीध में रखें।"
            },
            {
                "name": "Hamstring Curl with Band",
                "steps": "Stand holding a chair for support with a light band around one ankle. Slowly bend your knee, pulling your heel up behind you against the band. Lower slowly. Repeat 10 times on each side.",
                "video": "videos/hamstring-curl-with-band.mp4",
                "steps_hi": "सहारे के लिए कुर्सी पकड़कर खड़े हों और एक टखने पर हल्का बैंड लगाएँ। बैंड के विरुद्ध घुटना धीरे-धीरे मोड़कर एड़ी पीछे ऊपर लाएँ। धीरे-धीरे नीचे लाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Knee Extension with Weight",
                "steps": "Sit tall on a chair with a light weight on your ankle if advised. Slowly straighten your knee fully. Hold for 2 seconds, then lower slowly. Repeat 10 times on each side.",
                "video": "videos/knee-extension-with-weight.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें, सलाह हो तो टखने पर हल्का वजन लगाएँ। घुटने को धीरे-धीरे पूरा सीधा करें। 2 सेकंड रोकें, फिर धीरे-धीरे नीचे लाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Knee Flexion with Band (Prone)",
                "steps": "Lie face down with a light band around one ankle. Slowly bend your knee, pulling your heel towards your buttock against the band. Lower slowly. Repeat 10 times on each side.",
                "video": "videos/knee-flexion-with-band-prone.mp4",
                "steps_hi": "पेट के बल लेटें और एक टखने पर हल्का बैंड लगाएँ। बैंड के विरुद्ध घुटना धीरे-धीरे मोड़कर एड़ी नितंब की ओर लाएँ। धीरे-धीरे नीचे लाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Lateral Step-Ups",
                "steps": "Stand sideways next to a low step, holding a rail or wall for support. Step up sideways with the near leg, then step down slowly. Repeat 8 times on each side.",
                "video": "videos/lateral-step-ups.mp4",
                "steps_hi": "नीची सीढ़ी के बगल में खड़े हों और सहारे के लिए रेलिंग या दीवार पकड़ें। पास वाली टाँग से बगल की ओर सीढ़ी पर चढ़ें, फिर धीरे-धीरे नीचे उतरें। हर तरफ 8 बार करें।"
            },
            {
                "name": "Leg Press (Wall)",
                "steps": "Lie on your back with your feet flat on a wall, knees bent. Slowly push through your feet to straighten your knees, sliding your body away from the wall. Bend slowly to return. Repeat 10 times.",
                "video": "videos/leg-press-wall.mp4",
                "steps_hi": "पीठ के बल लेटें, पैर दीवार पर सीधे हों और घुटने मुड़े हों। पैरों से धीरे-धीरे धकेलकर घुटने सीधे करें, शरीर दीवार से दूर खिसके। धीरे-धीरे मोड़कर वापस आएँ। 10 बार करें।"
            },
            {
                "name": "Spanish Squat",
                "steps": "Loop a strong band behind your knees, fixed to a sturdy support, and hold a chair nearby for balance. Sit your hips back and down, keeping your shins upright. Hold for 10 seconds, then stand up slowly. Repeat 5 times. Stop if pain increases.",
                "video": "videos/spanish-squat.mp4",
                "steps_hi": "मज़बूत बैंड घुटनों के पीछे लगाकर किसी पक्के सहारे से बाँधें और संतुलन के लिए पास कुर्सी पकड़ें। कूल्हों को पीछे और नीचे ले जाएँ, पिंडलियाँ सीधी रहें। 10 सेकंड रोकें, फिर धीरे-धीरे खड़े हों। 5 बार करें। दर्द बढ़े तो रुक जाएँ।"
            }
        ],
        "Advanced Strength (ACL & Meniscus Recovery)": [
            {
                "name": "Forward Lunges",
                "steps": "Take a step forward. Slowly lower your back knee towards the floor. Push back to the start. Repeat 10 times on each leg.",
                "video": "videos/forward-lunges.mp4",
                "steps_hi": "आगे कदम लें। पीछे वाले घुटने को धीरे-धीरे फर्श की ओर नीचे लाएं। धक्का देकर शुरू की जगह पर वापस आएं। हर पैर से 10 बार करें।"
            },
            {
                "name": "Reverse Lunges",
                "steps": "Take a step backward. Lower your hips down, then step back to the front. Repeat 10 times.",
                "video": "videos/reverse-lunges.mp4",
                "steps_hi": "पीछे कदम लें। कूल्हों को नीचे लाएं, फिर कदम आगे वापस लाएं। 10 बार करें।"
            },
            {
                "name": "Single Leg Stance",
                "steps": "Stand on your painful leg. Hold a chair if needed, then try to let go. Try to balance for 30 seconds.",
                "video": "videos/single-leg-stance.mp4",
                "steps_hi": "दर्द वाले पैर पर खड़े हों। जरूरत हो तो कुर्सी पकड़ें, फिर छोड़ने की कोशिश करें। 30 सेकंड संतुलन बनाने की कोशिश करें।"
            },
            {
                "name": "Small Single Leg Squat",
                "steps": "Stand on one leg. Bend your knee a few inches and stand back up. Repeat 10 times.",
                "video": "videos/small-single-leg-squat.mp4",
                "steps_hi": "एक पैर पर खड़े हों। घुटना कुछ इंच मोड़ें और वापस खड़े हों। 10 बार करें।"
            },
            {
                "name": "Step Downs (Slow)",
                "steps": "Stand on a step. Slowly lower your good foot to touch the floor, then pull it back up. Go as slowly as possible. Repeat 12 times.",
                "video": "videos/step-downs-slow.mp4",
                "steps_hi": "सीढ़ी पर खड़े हों। अच्छे पैर को धीरे-धीरे नीचे लाकर फर्श छुआएं, फिर वापस ऊपर लाएं। जितना हो सके धीरे करें। 12 बार करें।"
            },
            {
                "name": "Bulgarian Split Squat",
                "steps": "Put your back foot on a small stool. Squat on your front leg while holding a wall for balance. Repeat 10 times.",
                "video": "videos/bulgarian-split-squat.mp4",
                "steps_hi": "पीछे वाला पैर छोटे स्टूल पर रखें। संतुलन के लिए दीवार पकड़कर आगे वाले पैर पर नीचे बैठें। 10 बार करें।"
            },
            {
                "name": "Monster Walks (Band)",
                "steps": "Place a band around your ankles. Walk forward with wide steps. Repeat for 20 steps.",
                "video": "videos/monster-walks-band.mp4",
                "steps_hi": "टखनों के चारों ओर बैंड लगाएं। चौड़े कदमों से आगे चलें। कुल 20 कदम करें।"
            },
            {
                "name": "Lateral Band Walks",
                "steps": "Place a band around your ankles. Bend your knees a little and take 10 steps to the right, then 10 steps to the left.",
                "video": "videos/lateral-band-walks.mp4",
                "steps_hi": "टखनों के चारों ओर बैंड लगाएं। घुटने थोड़ा मोड़कर 10 कदम दाईं ओर, फिर 10 कदम बाईं ओर लें।"
            },
            {
                "name": "Hip Hinge (Good Mornings)",
                "steps": "Stand tall with knees slightly bent. Bend forward at the hips and keep your back fully flat. Stand back up and squeeze your bottom. Repeat 12 times.",
                "video": "videos/hip-hinge-good-mornings.mp4",
                "steps_hi": "सीधे खड़े हों और घुटने थोड़ा मोड़ें। कूल्हों से आगे झुकें और पीठ पूरी तरह सीधी रखें। वापस खड़े हों और कूल्हे कसें। 12 बार करें।"
            },
            {
                "name": "Box Step-Overs",
                "steps": "Place a shoe or small box on the floor. Practise stepping over it forward, then backward, then sideways. Repeat 20 times.",
                "video": "videos/box-step-overs.mp4",
                "steps_hi": "फर्श पर जूता या छोटा डिब्बा रखें। आगे, फिर पीछे, फिर बगल से उसके ऊपर से कदम रखने का अभ्यास करें। 20 बार करें।"
            },
            {
                "name": "High Knee Marching (Fast)",
                "steps": "March in place quickly for 30 seconds. Keep your stomach tight and back straight.",
                "video": "videos/high-knee-marching-fast.mp4",
                "steps_hi": "जगह पर 30 सेकंड तेजी से मार्च करें। पेट कसा और पीठ सीधी रखें।"
            },
            {
                "name": "Tiptoe Walking",
                "steps": "Walk on your tiptoes for 20 steps. Keep your heels off the floor. Repeat 3 times.",
                "video": "videos/tiptoe-walking.mp4",
                "steps_hi": "पंजों पर 20 कदम चलें। एड़ियों को फर्श से ऊपर रखें। 3 बार करें।"
            },
            {
                "name": "Heel Walking",
                "steps": "Walk only on your heels for 20 steps. Keep your toes off the floor. Repeat 3 times.",
                "video": "videos/heel-walking.mp4",
                "steps_hi": "केवल एड़ियों पर 20 कदम चलें। पंजों को फर्श से ऊपर रखें। 3 बार करें।"
            },
            {
                "name": "Balance Board Knee Bends",
                "steps": "Stand on a balance board holding a rail or wall for support. Slowly bend your knees a little, keeping the board as steady as you can. Straighten slowly. Repeat 8 times. Keep support within reach at all times.",
                "video": "videos/balance-board-knee-bends.mp4",
                "steps_hi": "सहारे के लिए रेलिंग या दीवार पकड़कर बैलेंस बोर्ड पर खड़े हों। घुटनों को थोड़ा धीरे-धीरे मोड़ें, बोर्ड को जितना हो सके स्थिर रखें। धीरे-धीरे सीधे करें। 8 बार करें। सहारा हमेशा पहुँच में रखें।"
            },
            {
                "name": "Lateral Step-Downs",
                "steps": "Stand sideways on a low step, holding a rail or wall for support. Slowly lower the free foot down to tap the floor beside the step. Push back up slowly. Repeat 8 times on each side.",
                "video": "videos/lateral-step-downs.mp4",
                "steps_hi": "नीची सीढ़ी पर बगल की ओर खड़े हों और सहारे के लिए रेलिंग या दीवार पकड़ें। खाली पैर को धीरे-धीरे नीचे ले जाकर सीढ़ी के बगल में फर्श छुएँ। धीरे-धीरे वापस ऊपर धकेलें। हर तरफ 8 बार करें।"
            },
            {
                "name": "Nordic Curl (Assisted)",
                "steps": "Kneel on a soft mat with your ankles held firmly by a partner or fixed support, with a cushion in front of you. Slowly lean forward from the knees as far as you can control, using your hands to help. Push back up with your hands. Repeat 5 times. Stop if you feel sharp pain.",
                "video": "videos/nordic-curl-assisted.mp4",
                "steps_hi": "नरम मैट पर घुटनों के बल बैठें, टखने साथी या पक्के सहारे से मज़बूती से पकड़े हों और सामने गद्दा हो। घुटनों से धीरे-धीरे आगे झुकें, जितना नियंत्रण में हो, हाथों की मदद लें। हाथों से धकेलकर वापस ऊपर आएँ। 5 बार करें। तेज़ दर्द हो तो रुक जाएँ।"
            },
            {
                "name": "Single Leg Sit-to-Stand",
                "steps": "Sit on a chair with one foot flat on the floor and the other lifted slightly, holding support nearby. Slowly stand up on one leg, then sit back down slowly. Repeat 5 times on each side. Use your hands for help if needed.",
                "video": "videos/single-leg-sit-to-stand.mp4",
                "steps_hi": "कुर्सी पर बैठें, एक पैर फर्श पर सीधा हो और दूसरा हल्का उठा हो, सहारा पास पकड़ें। एक टाँग पर धीरे-धीरे खड़े हों, फिर धीरे-धीरे वापस बैठें। हर तरफ 5 बार करें। ज़रूरत हो तो हाथों की मदद लें।"
            }
        ],
        "Flexibility & Kneecap Control": [
            {
                "name": "Hamstring Stretch (Towel)",
                "steps": "Lie on your back. Loop a towel around your foot. Pull your straight leg up. Hold for 30 seconds.",
                "video": "videos/hamstring-stretch-towel.mp4",
                "steps_hi": "पीठ के बल लेटें। पैर के चारों ओर तौलिया डालें। सीधे पैर को ऊपर खींचें। 30 सेकंड रोकें।"
            },
            {
                "name": "Standing Quad Stretch",
                "steps": "Stand and hold a chair for balance. Reach back and hold your ankle. Pull your heel towards your bottom. Hold for 30 seconds.",
                "video": "videos/standing-quad-stretch.mp4",
                "steps_hi": "खड़े हों और संतुलन के लिए कुर्सी पकड़ें। पीछे हाथ ले जाकर टखना पकड़ें। एड़ी को कूल्हे की ओर खींचें। 30 सेकंड रोकें।"
            },
            {
                "name": "Wall Calf Stretch",
                "steps": "Place your hands on a wall with one foot back. Keep your back heel flat and leg straight. Lean forward until you feel a stretch. Hold for 30 seconds.",
                "video": "videos/wall-calf-stretch.mp4",
                "steps_hi": "एक पैर पीछे रखकर हाथ दीवार पर रखें। पीछे वाली एड़ी फर्श पर और पैर सीधा रखें। खिंचाव महसूस होने तक आगे झुकें। 30 सेकंड रोकें।"
            },
            {
                "name": "IT Band Stretch",
                "steps": "Stand and cross your legs. Reach your arm over your head and bend away from the back leg. Hold for 30 seconds.",
                "video": "videos/it-band-stretch.mp4",
                "steps_hi": "खड़े हों और पैर आपस में क्रॉस करें। हाथ सिर के ऊपर ले जाकर पीछे वाले पैर से दूर झुकें। 30 सेकंड रोकें।"
            },
            {
                "name": "VMO Ball Squeeze",
                "steps": "Sit with your leg straight and a small ball under your knee. Squeeze the ball and tighten your thigh. Hold for 10 seconds. Repeat 10 times.",
                "video": "videos/vmo-ball-squeeze.mp4",
                "steps_hi": "पैर सीधा करके बैठें और घुटने के नीचे छोटी गेंद रखें। गेंद को दबाएं और जांघ कसें। 10 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Heel Taps (Front)",
                "steps": "Stand on a small step. Tap your heel on the floor in front of you and bring it back. Repeat 15 times.",
                "video": "videos/heel-taps-front.mp4",
                "steps_hi": "छोटी सीढ़ी पर खड़े हों। सामने फर्श पर एड़ी छुआएं और वापस लाएं। 15 बार करें।"
            },
            {
                "name": "Wall Ball Squeeze",
                "steps": "Stand with your side to a wall. Hold a ball between the wall and your outside knee. Press into the ball. Hold for 10 seconds.",
                "video": "videos/wall-ball-squeeze.mp4",
                "steps_hi": "दीवार की ओर बगल करके खड़े हों। दीवार और बाहरी घुटने के बीच गेंद रखें। गेंद में दबाव डालें। 10 सेकंड रोकें।"
            },
            {
                "name": "Knee Isometrics (Seated)",
                "steps": "Sit in a chair. Press your heels back against the legs of the chair. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/knee-isometrics-seated.mp4",
                "steps_hi": "कुर्सी पर बैठें। एड़ियों को कुर्सी के पैरों के विरुद्ध पीछे दबाएं। 5 सेकंड रोकें। 15 बार करें।"
            }
        ]
    },
    "Ankle & Foot": {
        "Early Mobility & Sprain Recovery": [
            {
                "name": "Ankle Circles",
                "steps": "Lift your foot off the floor. Draw a large circle with your big toe. Do 15 circles clockwise and 15 circles counter-clockwise.",
                "video": "videos/ankle-circles.mp4",
                "steps_hi": "पैर को फर्श से उठाएं। बड़े पंजे से बड़ा गोला बनाएं। 15 गोले घड़ी की दिशा में और 15 गोले उलटी दिशा में बनाएं।"
            },
            {
                "name": "Ankle Alphabet",
                "steps": "Imagine your big toe is a pen. Write the capital letters A through Z in the air. Move only your ankle, not your whole leg.",
                "video": "videos/ankle-alphabet.mp4",
                "steps_hi": "सोचें कि बड़ा पंजा कलम है। हवा में A से Z तक बड़े अक्षर लिखें। केवल टखना हिलाएं, पूरा पैर नहीं।"
            },
            {
                "name": "Towel Foot Stretch",
                "steps": "Sit with your leg straight in front of you. Loop a towel around the ball of your foot. Gently pull the towel towards you until you feel a stretch in your calf. Hold for 30 seconds.",
                "video": "videos/towel-foot-stretch.mp4",
                "steps_hi": "पैर सामने सीधा करके बैठें। पंजे के नीचे वाले हिस्से के चारों ओर तौलिया डालें। तौलिए को धीरे-धीरे अपनी ओर खींचें जब तक पिंडली में खिंचाव महसूस हो। 30 सेकंड रोकें।"
            },
            {
                "name": "Ankle Windshield Wipers",
                "steps": "Keep your heel on the floor. Point your toes to the right, then to the left, without moving your knee. Repeat 20 times.",
                "video": "videos/ankle-windshield-wipers.mp4",
                "steps_hi": "एड़ी फर्श पर रखें। घुटना हिलाए बिना पंजों को दाईं ओर, फिर बाईं ओर घुमाएं। 20 बार करें।"
            },
            {
                "name": "Big Toe Lifts",
                "steps": "Keep your foot flat on the floor. Lift only your big toe and keep the other four toes down. Repeat 15 times. This is good for balance.",
                "video": "videos/big-toe-lifts.mp4",
                "steps_hi": "तलवा फर्श पर रखें। केवल बड़ा पंजा उठाएं और बाकी चार पंजे नीचे रखें। 15 बार करें। यह संतुलन के लिए अच्छा है।"
            },
            {
                "name": "Four-Toe Lifts",
                "steps": "Keep your foot flat on the floor. Lift your outer four toes and keep your big toe pressed down. Repeat 15 times.",
                "video": "videos/four-toe-lifts.mp4",
                "steps_hi": "तलवा फर्श पर रखें। बाहरी चार पंजे उठाएं और बड़ा पंजा दबाकर नीचे रखें। 15 बार करें।"
            },
            {
                "name": "Sitting Heel Raises",
                "steps": "Sit in a chair with feet flat. Lift your heels as high as you can and keep your toes on the floor. Repeat 20 times.",
                "video": "videos/sitting-heel-raises.mp4",
                "steps_hi": "कुर्सी पर बैठें और तलवे फर्श पर रखें। पंजे फर्श पर रखकर एड़ियों को जितना हो सके ऊपर उठाएं। 20 बार करें।"
            },
            {
                "name": "Sitting Toe Raises",
                "steps": "Sit in a chair with feet flat. Lift your toes and the front of your foot and keep your heels on the floor. Repeat 20 times.",
                "video": "videos/sitting-toe-raises.mp4",
                "steps_hi": "कुर्सी पर बैठें और तलवे फर्श पर रखें। एड़ियां फर्श पर रखकर पंजे और पैर का आगे वाला हिस्सा उठाएं। 20 बार करें।"
            },
            {
                "name": "Ankle Side-Press (Isometric)",
                "steps": "Sit and place your foot against a table leg or wall. Push the outside of your foot into the wall without moving it. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/ankle-side-press-isometric.mp4",
                "steps_hi": "बैठें और पैर को मेज के पैर या दीवार से लगाएं। पैर हिलाए बिना उसके बाहरी हिस्से को दीवार में दबाएं। 5 सेकंड रोकें। 10 बार करें।"
            }
        ],
        "Plantar Fasciitis & Heel Pain": [
            {
                "name": "Frozen Bottle Roll",
                "steps": "Sit in a chair. Place a frozen water bottle under the arch of your foot. Roll your foot back and forth with firm pressure for 5 minutes.",
                "video": "videos/frozen-bottle-roll.mp4",
                "steps_hi": "कुर्सी पर बैठें। तलवे के बीच वाले हिस्से के नीचे जमी हुई पानी की बोतल रखें। मजबूती से दबाकर पैर को आगे-पीछे 5 मिनट घुमाएं।"
            },
            {
                "name": "Tennis Ball Arch Roll",
                "steps": "Place a tennis ball or golf ball under your foot. Roll it around the sore spots in your arch for 2 minutes.",
                "video": "videos/tennis-ball-arch-roll.mp4",
                "steps_hi": "पैर के नीचे टेनिस गेंद या गोल्फ गेंद रखें। तलवे के दर्द वाले हिस्सों पर उसे 2 मिनट घुमाएं।"
            },
            {
                "name": "Toe Towel Curls",
                "steps": "Sit with your foot flat on a towel on a smooth floor. Use your toes to scrunch the towel towards you. Repeat 10 times.",
                "video": "videos/toe-towel-curls.mp4",
                "steps_hi": "चिकने फर्श पर तौलिए पर तलवा रखकर बैठें। पंजों से तौलिए को अपनी ओर समेटें। 10 बार करें।"
            },
            {
                "name": "Manual Toe Stretch",
                "steps": "Sit and cross your foot over your knee. Pull your toes back towards your shin with your hand until you feel a stretch in your arch. Hold for 30 seconds.",
                "video": "videos/manual-toe-stretch.mp4",
                "steps_hi": "बैठें और पैर को घुटने पर रखें। हाथ से पंजों को पिंडली की ओर पीछे खींचें जब तक तलवे में खिंचाव महसूस हो। 30 सेकंड रोकें।"
            },
            {
                "name": "Seated Calf Stretch",
                "steps": "Sit on the edge of a chair. Stretch one leg out and pull your toes back towards you with your hand or a strap. Hold for 30 seconds.",
                "video": "videos/seated-calf-stretch.mp4",
                "steps_hi": "कुर्सी के किनारे पर बैठें। एक पैर फैलाएं और हाथ या पट्टे से पंजों को अपनी ओर पीछे खींचें। 30 सेकंड रोकें।"
            },
            {
                "name": "Step Arch Stretch",
                "steps": "Stand with the balls of your feet on the edge of a step. Let your heels hang off and slowly lower them towards the floor. Hold for 30 seconds.",
                "video": "videos/step-arch-stretch.mp4",
                "steps_hi": "पंजों के नीचे वाले हिस्से को सीढ़ी के किनारे पर रखकर खड़े हों। एड़ियों को बाहर लटकने दें और धीरे-धीरे फर्श की ओर नीचे लाएं। 30 सेकंड रोकें।"
            },
            {
                "name": "Toe Spreads",
                "steps": "Spread all your toes apart as wide as possible. Hold for 3 seconds. Repeat 15 times.",
                "video": "videos/toe-spreads.mp4",
                "steps_hi": "सभी पंजों को जितना हो सके अलग-अलग फैलाएं। 3 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "The Penny Press",
                "steps": "Place a coin under the ball of your big toe. Press down on the coin as hard as you can without curling your toes. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/the-penny-press.mp4",
                "steps_hi": "बड़े पंजे के नीचे वाले हिस्से के नीचे सिक्का रखें। पंजे मोड़े बिना सिक्के को जितना हो सके दबाएं। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "Wall Calf Stretch (Straight Leg)",
                "steps": "Stand facing a wall with hands on it. Step one foot back with the heel flat and knee straight. Lean forward until you feel a stretch. Hold for 30 seconds.",
                "video": "videos/wall-calf-stretch-straight-leg.mp4",
                "steps_hi": "दीवार की ओर मुंह करके हाथ दीवार पर रखकर खड़े हों। एक पैर पीछे लें, एड़ी फर्श पर और घुटना सीधा रखें। खिंचाव महसूस होने तक आगे झुकें। 30 सेकंड रोकें।"
            }
        ],
        "Ankle Strengthening (Bands & Weights)": [
            {
                "name": "Band Pull-Ups (Dorsiflexion)",
                "steps": "Fix a band to a table leg and loop it over your toes. Pull your toes up towards your shin against the band. Repeat 15 times.",
                "video": "videos/band-pull-ups-dorsiflexion.mp4",
                "steps_hi": "बैंड को मेज के पैर से बांधें और पंजों पर डालें। बैंड के विरुद्ध पंजों को पिंडली की ओर ऊपर खींचें। 15 बार करें।"
            },
            {
                "name": "Band Push-Downs (Plantarflexion)",
                "steps": "Hold the ends of a band and loop the middle under your foot. Push your foot down, like pressing a gas pedal. Repeat 20 times.",
                "video": "videos/band-push-downs-plantarflexion.mp4",
                "steps_hi": "बैंड के दोनों सिरे पकड़ें और बीच वाला हिस्सा पैर के नीचे डालें। पैर को नीचे दबाएं, जैसे गाड़ी का पैडल दबा रहे हों। 20 बार करें।"
            },
            {
                "name": "Band Pull-Outs (Eversion)",
                "steps": "Loop a band around both feet. Keep your heels together and turn your toes outward against the band. Repeat 15 times.",
                "video": "videos/band-pull-outs-eversion.mp4",
                "steps_hi": "दोनों पैरों के चारों ओर बैंड डालें। एड़ियां साथ रखें और बैंड के विरुद्ध पंजों को बाहर की ओर घुमाएं। 15 बार करें।"
            },
            {
                "name": "Band Pull-Inwards (Inversion)",
                "steps": "Cross your legs and loop a band around the bottom foot. Pull the foot inward towards your other leg against the band. Repeat 15 times.",
                "video": "videos/band-pull-inwards-inversion.mp4",
                "steps_hi": "पैर आपस में क्रॉस करें और नीचे वाले पैर के चारों ओर बैंड डालें। बैंड के विरुद्ध पैर को अंदर की ओर दूसरे पैर की तरफ खींचें। 15 बार करें।"
            },
            {
                "name": "Standing Calf Raises",
                "steps": "Stand and hold a counter for balance. Rise up on your tiptoes. Lower down slowly. Repeat 20 times.",
                "video": "videos/standing-calf-raises.mp4",
                "steps_hi": "खड़े हों और संतुलन के लिए काउंटर पकड़ें। पंजों पर ऊपर उठें। धीरे-धीरे नीचे आएं। 20 बार करें।"
            },
            {
                "name": "Single Leg Calf Raise",
                "steps": "Stand on one leg. Rise up on your tiptoes. Repeat 12 times. Focus on control.",
                "video": "videos/single-leg-calf-raise.mp4",
                "steps_hi": "एक पैर पर खड़े हों। पंजों पर ऊपर उठें। 12 बार करें। नियंत्रण पर ध्यान दें।"
            },
            {
                "name": "Heel Walks",
                "steps": "Lift your toes off the floor and walk only on your heels. Take 20 small steps. Repeat 3 times.",
                "video": "videos/heel-walks.mp4",
                "steps_hi": "पंजों को फर्श से उठाएं और केवल एड़ियों पर चलें। 20 छोटे कदम लें। 3 बार करें।"
            },
            {
                "name": "Toe Walks",
                "steps": "Rise up on your tiptoes and walk. Take 20 small steps. Repeat 3 times.",
                "video": "videos/toe-walks.mp4",
                "steps_hi": "पंजों पर ऊपर उठें और चलें। 20 छोटे कदम लें। 3 बार करें।"
            },
            {
                "name": "Bent Knee Calf Raises",
                "steps": "Stand and slightly bend your knees. Rise up on your tiptoes while keeping the knees bent. This works the lower calf muscle. Repeat 15 times.",
                "video": "videos/bent-knee-calf-raises.mp4",
                "steps_hi": "खड़े हों और घुटने थोड़ा मोड़ें। घुटने मोड़े रखकर पंजों पर ऊपर उठें। इससे पिंडली की नीचे वाली मांसपेशी काम करती है। 15 बार करें।"
            },
            {
                "name": "Bridge with Heel Raise",
                "steps": "Lie on your back with knees bent. Lift your hips into a bridge. While holding the bridge, lift your heels off the floor. Repeat 15 times.",
                "video": "videos/bridge-with-heel-raise.mp4",
                "steps_hi": "पीठ के बल लेटें और घुटने मोड़ें। कूल्हों को उठाकर पुल जैसी स्थिति बनाएं। उसी स्थिति में एड़ियों को फर्श से उठाएं। 15 बार करें।"
            }
        ],
        "Balance & Proprioception": [
            {
                "name": "Single Leg Stance (Eyes Closed)",
                "steps": "Balance on one leg. Slowly close your eyes. Try to keep your balance for 15-20 seconds. Stand near a wall for safety.",
                "video": "videos/single-leg-stance-eyes-closed.mp4",
                "steps_hi": "एक पैर पर संतुलन बनाएं। धीरे-धीरे आंखें बंद करें। 15-20 सेकंड संतुलन बनाए रखने की कोशिश करें। सुरक्षा के लिए दीवार के पास खड़े हों।"
            },
            {
                "name": "Tandem Walking",
                "steps": "Walk in a straight line, placing your heel directly in front of your toes for each step. Take 15 steps.",
                "video": "videos/tandem-walking.mp4",
                "steps_hi": "सीधी रेखा में चलें और हर कदम में एड़ी को पंजों के ठीक आगे रखें। 15 कदम लें।"
            },
            {
                "name": "Pillow Balance",
                "steps": "Stand on a couch cushion or pillow with one foot. Try to balance for 30 seconds. The wobbly surface makes your ankle muscles work harder.",
                "video": "videos/pillow-balance.mp4",
                "steps_hi": "एक पैर से सोफे के गद्दे या तकिए पर खड़े हों। 30 सेकंड संतुलन बनाने की कोशिश करें। हिलती सतह से टखने की मांसपेशियों को अधिक काम करना पड़ता है।"
            },
            {
                "name": "Single Leg Clock Reaches",
                "steps": "Stand on one leg. Tap your other foot at 12, 3, 6, and 9 o'clock positions. Repeat 5 times.",
                "video": "videos/single-leg-clock-reaches.mp4",
                "steps_hi": "एक पैर पर खड़े हों। दूसरे पैर से 12, 3, 6 और 9 बजे वाली जगहों को छुएं। 5 बार करें।"
            },
            {
                "name": "Wall Taps (One Leg)",
                "steps": "Stand on one leg facing a wall. Reach out and gently tap the wall at different heights while staying balanced. Repeat 15 times.",
                "video": "videos/wall-taps-one-leg.mp4",
                "steps_hi": "दीवार की ओर मुंह करके एक पैर पर खड़े हों। संतुलन बनाए रखकर हाथ फैलाएं और अलग-अलग ऊंचाइयों पर दीवार को धीरे से छुएं। 15 बार करें।"
            },
            {
                "name": "Forward Hops (Stick the Landing)",
                "steps": "Hop forward on your painful leg. Land softly with a slightly bent knee and hold your balance for 3 seconds. Repeat 10 times.",
                "video": "videos/forward-hops-stick-the-landing.mp4",
                "steps_hi": "दर्द वाले पैर पर आगे कूदें। घुटना थोड़ा मोड़कर धीरे से उतरें और 3 सेकंड संतुलन बनाए रखें। 10 बार करें।"
            },
            {
                "name": "Side-to-Side Hops",
                "steps": "Hop sideways over an imaginary line. Land softly and hold your balance. Repeat 10 times.",
                "video": "videos/side-to-side-hops.mp4",
                "steps_hi": "सोची हुई रेखा के ऊपर से बगल में कूदें। धीरे से उतरें और संतुलन बनाए रखें। 10 बार करें।"
            },
            {
                "name": "Star Reach",
                "steps": "Stand on one leg. Reach your hands as far forward, then as far side to side as you can without falling.",
                "video": "videos/star-reach.mp4",
                "steps_hi": "एक पैर पर खड़े हों। गिरे बिना हाथों को जितना हो सके आगे, फिर दोनों ओर फैलाएं।"
            }
        ],
        "Functional & Advanced Training": [
            {
                "name": "Step Downs (Slow & Controlled)",
                "steps": "Stand on a step. Slowly lower your good foot to touch the floor, then bring it back up. The ankle on the step should do all the work. Repeat 12 times.",
                "video": "videos/step-downs-slow-and-controlled.mp4",
                "steps_hi": "सीढ़ी पर खड़े हों। अच्छे पैर को धीरे-धीरे नीचे लाकर फर्श छुआएं, फिर वापस ऊपर लाएं। सीढ़ी पर रखा टखना ही सारा काम करे। 12 बार करें।"
            },
            {
                "name": "Lateral Lunges",
                "steps": "Step out wide to the side. Bend that knee and keep the other leg straight. Push back to the centre. Repeat 10 times.",
                "video": "videos/lateral-lunges.mp4",
                "steps_hi": "बगल में चौड़ा कदम लें। उस घुटने को मोड़ें और दूसरा पैर सीधा रखें। धक्का देकर बीच में वापस आएं। 10 बार करें।"
            },
            {
                "name": "Squat with Heel Lift",
                "steps": "Do a squat. At the bottom of the squat, lift your heels off the floor, then stand back up. Repeat 12 times.",
                "video": "videos/squat-with-heel-lift.mp4",
                "steps_hi": "नीचे बैठने जैसी स्थिति में जाएं। सबसे नीचे एड़ियों को फर्श से उठाएं, फिर वापस खड़े हों। 12 बार करें।"
            },
            {
                "name": "Calf Stretch (Bent Knee)",
                "steps": "Face a wall in a calf stretch position. Slightly bend your back knee and keep the heel flat. Hold for 30 seconds. This stretches the deep Achilles area.",
                "video": "videos/calf-stretch-bent-knee.mp4",
                "steps_hi": "दीवार की ओर मुंह करके पिंडली खिंचाव वाली स्थिति में आएं। पीछे वाले घुटने को थोड़ा मोड़ें और एड़ी फर्श पर रखें। 30 सेकंड रोकें। इससे एड़ी के पीछे का गहरा हिस्सा खिंचता है।"
            },
            {
                "name": "Heel-to-Toe Rocking",
                "steps": "Stand with feet hip-width apart. Rock forward onto your toes, then back onto your heels. Repeat 20 times.",
                "video": "videos/heel-to-toe-rocking.mp4",
                "steps_hi": "पैर कूल्हों की चौड़ाई पर रखकर खड़े हों। आगे पंजों पर, फिर पीछे एड़ियों पर झुकें। 20 बार करें।"
            },
            {
                "name": "Single Leg Knee Bends",
                "steps": "Stand on one leg. Bend your knee a few inches and stand back up. Repeat 15 times.",
                "video": "videos/single-leg-knee-bends.mp4",
                "steps_hi": "एक पैर पर खड़े हों। घुटना कुछ इंच मोड़ें और वापस खड़े हों। 15 बार करें।"
            }
        ]
    },
    "Thoracic Spine & Posture": {
        "1. Unlocking Mid-Back Stiffness (Mobility)": [
            {
                "name": "Cat-Cow Stretch",
                "steps": "Come on your hands and knees. Arch your back up towards the ceiling like an angry cat. Then let your stomach sink towards the floor and look up slightly. Move slowly between both positions 15 times.",
                "video": "videos/cat-cow-stretch.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएँ। गुस्से वाली बिल्ली की तरह पीठ को छत की ओर ऊपर उठाएँ। फिर पेट को फर्श की ओर नीचे जाने दें और थोड़ा ऊपर देखें। दोनों स्थितियों के बीच धीरे-धीरे 15 बार जाएँ।"
            },
            {
                "name": "The 'Open Book' Stretch",
                "steps": "Lie on your side with your knees bent and both arms together in front of you. Slowly lift your top arm and reach it behind you towards the floor. Follow your hand with your eyes and hold for 5 seconds. Repeat 10 times on each side.",
                "video": "videos/the-open-book-stretch.mp4",
                "steps_hi": "घुटने मोड़कर करवट लेकर लेटें और दोनों बाज़ू सामने एक साथ रखें। ऊपर वाले बाज़ू को धीरे-धीरे उठाकर पीछे फर्श की ओर ले जाएँ। आँखों से हाथ को देखें और 5 सेकंड रोकें। हर तरफ 10 बार करें।"
            },
            {
                "name": "Thread the Needle",
                "steps": "Start on your hands and knees. Reach one arm under your body and across to the other side. Let your shoulder drop towards the floor and hold for 15 seconds. Repeat 5 times on each side.",
                "video": "videos/thread-the-needle.mp4",
                "steps_hi": "हाथों और घुटनों के बल शुरू करें। एक बाज़ू को शरीर के नीचे से दूसरी तरफ ले जाएँ। कंधे को फर्श की ओर नीचे जाने दें और 15 सेकंड रोकें। हर तरफ 5 बार करें।"
            },
            {
                "name": "Wall Rotations",
                "steps": "Stand sideways against a wall with the leg closest to the wall in front. Reach both arms forward. Trace a large circle with your outside arm along the wall behind you. Repeat 10 times on each side.",
                "video": "videos/wall-rotations.mp4",
                "steps_hi": "दीवार के पास बगल की ओर खड़े हों और दीवार के पास वाला पैर आगे रखें। दोनों बाज़ू आगे फैलाएँ। बाहर वाले बाज़ू से दीवार के साथ पीछे बड़ा घेरा बनाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Seated Chair Twist",
                "steps": "Sit tall in a chair. Twist your body to the right and use the back of the chair to pull yourself a little further. Hold for 10 seconds. Repeat 5 times on each side.",
                "video": "videos/seated-chair-twist.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें। शरीर को दाईं ओर घुमाएँ और कुर्सी की पीठ पकड़कर खुद को थोड़ा और घुमाएँ। 10 सेकंड रोकें। हर तरफ 5 बार करें।"
            },
            {
                "name": "The 'Bow and Arrow'",
                "steps": "Sit or stand with your arms reaching forward. Pull one elbow back as if pulling a bow string, and twist your upper back. Repeat 15 times on each side.",
                "video": "videos/the-bow-and-arrow.mp4",
                "steps_hi": "बाज़ू आगे फैलाकर बैठें या खड़े हों। धनुष की डोरी खींचने की तरह एक कोहनी पीछे खींचें और पीठ के ऊपरी हिस्से को घुमाएँ। हर तरफ 15 बार करें।"
            },
            {
                "name": "Foam Roller Arching",
                "steps": "Lie down with a foam roller placed across your mid-back. Support your head with your hands. Gently arch backwards over the roller. Move the roller up or down and repeat 5 times.",
                "video": "videos/foam-roller-arching.mp4",
                "steps_hi": "पीठ के बीच वाले हिस्से के नीचे आड़ा फोम रोलर रखकर लेटें। हाथों से सिर को सहारा दें। रोलर के ऊपर धीरे-धीरे पीछे की ओर झुकें। रोलर को ऊपर या नीचे ले जाएँ और 5 बार करें।"
            },
            {
                "name": "Bench Thoracic Stretch",
                "steps": "Kneel in front of a chair or bench. Place your elbows on the bench and drop your head between your arms. Sit back towards your heels and hold for 30 seconds.",
                "video": "videos/bench-thoracic-stretch.mp4",
                "steps_hi": "कुर्सी या बेंच के सामने घुटनों के बल बैठें। कोहनियाँ बेंच पर रखें और सिर को बाज़ुओं के बीच नीचे जाने दें। एड़ियों की ओर पीछे बैठें और 30 सेकंड रोकें।"
            },
            {
                "name": "Side-Bending Reach",
                "steps": "Stand with your feet wide apart. Reach one arm overhead and bend to the side. Push your ribs out to the side for a deep stretch. Hold for 15 seconds.",
                "video": "videos/side-bending-reach.mp4",
                "steps_hi": "पैर फैलाकर खड़े हों। एक बाज़ू सिर के ऊपर ले जाएँ और तरफ में झुकें। गहरे खिंचाव के लिए पसलियों को तरफ में बाहर धकेलें। 15 सेकंड रोकें।"
            },
            {
                "name": "Prone Hands-Behind-Head Arch",
                "steps": "Lie on your stomach with your hands behind your head. Lift your chest and elbows off the floor. Hold for 3 seconds. Repeat 10 times.",
                "video": "videos/prone-hands-behind-head-arch.mp4",
                "steps_hi": "हाथ सिर के पीछे रखकर पेट के बल लेटें। छाती और कोहनियों को फर्श से ऊपर उठाएँ। 3 सेकंड रोकें। 10 बार करें।"
            }
        ],
        "2. Posture & Shoulder Blade Strength (Anti-Hunch)": [
            {
                "name": "Brugger’s Posture Break",
                "steps": "Sit at the edge of your chair with your feet wide apart. Turn your palms out, tuck your chin in and pinch your shoulder blades together. Take 3 deep breaths. Repeat every hour at work.",
                "video": "videos/bruggers-posture-break.mp4",
                "steps_hi": "कुर्सी के किनारे पर पैर फैलाकर बैठें। हथेलियाँ बाहर की ओर घुमाएँ, ठुड्डी अंदर खींचें और कंधों के पिछले हिस्से को पास लाएँ। 3 गहरी साँसें लें। काम के दौरान हर घंटे दोहराएँ।"
            },
            {
                "name": "Scapular Squeezes",
                "steps": "Sit tall and let your arms hang. Pinch your shoulder blades together as if holding a pencil between them. Hold for 5 seconds. Repeat 15 times.",
                "video": "videos/scapular-squeezes.mp4",
                "steps_hi": "सीधे बैठें और बाज़ुओं को लटकने दें। कंधों के पिछले हिस्से को ऐसे पास लाएँ जैसे बीच में पेंसिल पकड़ी हो। 5 सेकंड रोकें। 15 बार करें।"
            },
            {
                "name": "The 'W' Pull",
                "steps": "Hold your arms up so they form the letter W. Pull your elbows down and back, squeezing your shoulder blades together. Repeat 15 times.",
                "video": "videos/the-w-pull.mp4",
                "steps_hi": "बाज़ुओं को ऊपर उठाकर डब्ल्यू अक्षर का आकार बनाएँ। कोहनियों को नीचे और पीछे खींचें और कंधों के पिछले हिस्से को पास लाएँ। 15 बार करें।"
            },
            {
                "name": "The 'Y' Lift",
                "steps": "Stand and raise your arms up in a Y shape. Squeeze your shoulder blades down towards your back pockets. Repeat 15 times.",
                "video": "videos/the-y-lift.mp4",
                "steps_hi": "खड़े होकर बाज़ुओं को वाई आकार में ऊपर उठाएँ। कंधों के पिछले हिस्से को नीचे, पिछली जेबों की ओर दबाएँ। 15 बार करें।"
            },
            {
                "name": "Prone 'T' Raise",
                "steps": "Lie on your stomach with your arms out to the sides in a T shape. Lift your arms towards the ceiling with your thumbs up. Repeat 15 times.",
                "video": "videos/prone-t-raise.mp4",
                "steps_hi": "पेट के बल लेटें और बाज़ुओं को दोनों तरफ टी आकार में फैलाएँ। अंगूठे ऊपर रखकर बाज़ुओं को छत की ओर उठाएँ। 15 बार करें।"
            },
            {
                "name": "Floor Cobras",
                "steps": "Lie on your stomach with your arms at your sides and palms down. Lift your chest and turn your thumbs towards the ceiling. Repeat 12 times.",
                "video": "videos/floor-cobras.mp4",
                "steps_hi": "पेट के बल लेटें, बाज़ू शरीर के पास और हथेलियाँ नीचे रखें। छाती उठाएँ और अंगूठों को छत की ओर घुमाएँ। 12 बार करें।"
            },
            {
                "name": "Doorway Chest Opener",
                "steps": "Place both forearms on a door frame. Step one foot forward until you feel a stretch in your chest. Hold for 30 seconds. This is good for slumped shoulders.",
                "video": "videos/doorway-chest-opener.mp4",
                "steps_hi": "दोनों बाज़ुओं के अगले हिस्से दरवाज़े की चौखट पर रखें। एक पैर आगे बढ़ाएँ, जब तक छाती में खिंचाव महसूस हो। 30 सेकंड रोकें। यह झुके हुए कंधों के लिए अच्छा है।"
            },
            {
                "name": "Chin Tucks (Seated)",
                "steps": "Look straight ahead. Pull your chin straight back to make a double chin. Repeat 15 times. This helps fix forward head posture.",
                "video": "videos/chin-tucks-seated.mp4",
                "steps_hi": "सीधे सामने देखें। दोहरी ठुड्डी बनाने की तरह ठुड्डी को सीधे पीछे खींचें। 15 बार करें। इससे आगे झुके सिर की मुद्रा ठीक होती है।"
            }
        ],
        "3. Rib Expansion & Breathing": [
            {
                "name": "Deep Belly Breathing",
                "steps": "Place one hand on your chest and the other on your belly. Breathe in through your nose so only the hand on your belly rises. Breathe out slowly through your mouth. Repeat 10 times.",
                "video": "videos/deep-belly-breathing.mp4",
                "steps_hi": "एक हाथ छाती पर और दूसरा पेट पर रखें। नाक से साँस लें ताकि केवल पेट वाला हाथ ऊपर उठे। मुँह से धीरे-धीरे साँस छोड़ें। 10 बार करें।"
            },
            {
                "name": "Rib Cage Expansion",
                "steps": "Wrap a towel or your hands around your lower ribs. Breathe in and try to push your hands outward with your ribs. Repeat 10 times.",
                "video": "videos/rib-cage-expansion.mp4",
                "steps_hi": "निचली पसलियों के चारों ओर तौलिया या हाथ रखें। साँस लें और पसलियों से हाथों को बाहर धकेलने की कोशिश करें। 10 बार करें।"
            },
            {
                "name": "Pursed Lip Breathing",
                "steps": "Breathe in through your nose. Breathe out slowly through puckered lips. Repeat 5 times.",
                "video": "videos/pursed-lip-breathing.mp4",
                "steps_hi": "नाक से साँस लें। होंठों को गोल करके धीरे-धीरे साँस छोड़ें। 5 बार करें।"
            },
            {
                "name": "Seated Side-Reach Breath",
                "steps": "Reach one arm overhead and bend to the side. Take a deep breath into the side being stretched. Repeat 5 times on each side.",
                "video": "videos/seated-side-reach-breath.mp4",
                "steps_hi": "एक बाज़ू सिर के ऊपर ले जाएँ और तरफ में झुकें। जिस तरफ खिंचाव हो रहा है, उस तरफ गहरी साँस लें। हर तरफ 5 बार करें।"
            },
            {
                "name": "Stomach Vacuum",
                "steps": "Breathe out all your air. Pull your belly button in as tight as you can and hold. Hold for 5 seconds. Repeat 5 times.",
                "video": "videos/stomach-vacuum.mp4",
                "steps_hi": "सारी हवा बाहर छोड़ें। नाभि को जितना हो सके अंदर खींचें और रोकें। 5 सेकंड रोकें। 5 बार करें।"
            }
        ],
        "4. Desk & Office Relief (Quick Breaks)": [
            {
                "name": "Over-the-Chair Arch",
                "steps": "Sit in a chair with a low back. Clasp your hands behind your head. Lean back over the top of the chair. Repeat 10 times.",
                "video": "videos/over-the-chair-arch.mp4",
                "steps_hi": "नीची पीठ वाली कुर्सी पर बैठें। हाथों को सिर के पीछे जोड़ें। कुर्सी के ऊपरी हिस्से के ऊपर पीछे झुकें। 10 बार करें।"
            },
            {
                "name": "Desk Press-Away",
                "steps": "Sit at your desk and place your hands on its edge. Push the desk away and drop your head between your arms. Hold for 20 seconds.",
                "video": "videos/desk-press-away.mp4",
                "steps_hi": "मेज़ के पास बैठें और हाथ मेज़ के किनारे पर रखें। मेज़ को दूर धकेलें और सिर को बाज़ुओं के बीच नीचे जाने दें। 20 सेकंड रोकें।"
            },
            {
                "name": "Shoulder Blade Circles",
                "steps": "Roll your shoulders in large circles, moving the shoulder blades. Do 15 circles backwards.",
                "video": "videos/shoulder-blade-circles.mp4",
                "steps_hi": "कंधों को बड़े घेरों में घुमाएँ और कंधों के पिछले हिस्से को हिलाएँ। पीछे की ओर 15 घेरे करें।"
            },
            {
                "name": "Seated Figure-4 (Posture)",
                "steps": "Sit tall and cross one ankle over your knee. Keep your back straight and lean forward slightly. Hold for 30 seconds on each side.",
                "video": "videos/seated-figure-4-posture.mp4",
                "steps_hi": "सीधे बैठें और एक टखना घुटने के ऊपर रखें। पीठ सीधी रखें और थोड़ा आगे झुकें। हर तरफ 30 सेकंड रोकें।"
            },
            {
                "name": "Standing 'I' Wall Stretch",
                "steps": "Stand with your back to a wall. Reach both arms straight up and touch the wall with your thumbs. Repeat 15 times.",
                "video": "videos/standing-i-wall-stretch.mp4",
                "steps_hi": "दीवार की ओर पीठ करके खड़े हों। दोनों बाज़ू सीधे ऊपर फैलाएँ और अंगूठों से दीवार छुएँ। 15 बार करें।"
            },
            {
                "name": "Neck Side Stretch",
                "steps": "Sit on one hand. Tilt your head to the opposite side. Hold for 20 seconds on each side.",
                "video": "videos/neck-side-stretch.mp4",
                "steps_hi": "एक हाथ के ऊपर बैठें। सिर को दूसरी तरफ झुकाएँ। हर तरफ 20 सेकंड रोकें।"
            },
            {
                "name": "The 'High-V' Stretch",
                "steps": "Clasp your hands behind your back. Pull your hands down and away from your bottom. Hold for 20 seconds.",
                "video": "videos/the-high-v-stretch.mp4",
                "steps_hi": "हाथों को पीठ के पीछे जोड़ें। हाथों को नीचे और नितंबों से दूर खींचें। 20 सेकंड रोकें।"
            }
        ],
        "5. Functional & Advanced Stability": [
            {
                "name": "Bird-Dog (Mid-Back Focus)",
                "steps": "Come on your hands and knees. Reach the opposite arm and leg out. Keep your back as flat as a table. Repeat 10 times on each side.",
                "video": "videos/bird-dog-mid-back-focus.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएँ। विपरीत बाज़ू और पैर को बाहर फैलाएँ। पीठ को मेज़ की तरह सपाट रखें। हर तरफ 10 बार करें।"
            },
            {
                "name": "Quadruped Rotation",
                "steps": "Come on your hands and knees and place one hand behind your head. Touch your elbow to the opposite wrist, then rotate it towards the ceiling. Repeat 10 times on each side.",
                "video": "videos/quadruped-rotation.mp4",
                "steps_hi": "हाथों और घुटनों के बल आएँ और एक हाथ सिर के पीछे रखें। कोहनी को विपरीत कलाई से छुएँ, फिर उसे छत की ओर घुमाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Squat with Overhead Reach",
                "steps": "Squat down and touch the floor. Stand up and reach both arms towards the ceiling. Repeat 15 times.",
                "video": "videos/squat-with-overhead-reach.mp4",
                "steps_hi": "नीचे बैठकर फर्श छुएँ। खड़े हों और दोनों बाज़ू छत की ओर फैलाएँ। 15 बार करें।"
            },
            {
                "name": "Standing Windmills",
                "steps": "Stand with your feet wide apart and arms out like a T. Bend and touch your right hand to your left foot. Repeat 10 times on each side.",
                "video": "videos/standing-windmills.mp4",
                "steps_hi": "पैर फैलाकर खड़े हों और बाज़ुओं को टी आकार में फैलाएँ। झुककर दाएँ हाथ से बायाँ पैर छुएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Lunge with Twist",
                "steps": "Step forward into a lunge. Twist your upper body towards the front leg. Repeat 10 times on each side.",
                "video": "videos/lunge-with-twist.mp4",
                "steps_hi": "एक पैर आगे बढ़ाकर झुकें। शरीर के ऊपरी हिस्से को आगे वाले पैर की ओर घुमाएँ। हर तरफ 10 बार करें।"
            },
            {
                "name": "Superman (Mid-Back Squeeze)",
                "steps": "Lie on your stomach. Lift your arms and chest, and pinch your shoulder blades together. Repeat 12 times.",
                "video": "videos/superman-mid-back-squeeze.mp4",
                "steps_hi": "पेट के बल लेटें। बाज़ू और छाती उठाएँ और कंधों के पिछले हिस्से को पास लाएँ। 12 बार करें।"
            },
            {
                "name": "Farmer's Walk (Posture Check)",
                "steps": "Hold a heavy bag in each hand. Walk for 1 minute while keeping your chest up and head tall.",
                "video": "videos/farmers-walk-posture-check.mp4",
                "steps_hi": "हर हाथ में एक भारी थैला पकड़ें। छाती ऊपर और सिर ऊँचा रखते हुए 1 मिनट चलें।"
            },
            {
                "name": "Wall Slide Squat",
                "steps": "Lean against a wall. Slide down into a squat while keeping your arms in the wall angel position. Repeat 10 times.",
                "video": "videos/wall-slide-squat.mp4",
                "steps_hi": "दीवार से टिककर खड़े हों। बाज़ुओं को दीवार पर ऊपर-नीचे सरकाने वाली स्थिति में रखते हुए नीचे बैठने की स्थिति में सरकें। 10 बार करें।"
            },
            {
                "name": "Single Leg Stance (with Reach)",
                "steps": "Stand on one leg. Reach both arms forward and twist from side to side. Repeat 10 times.",
                "video": "videos/single-leg-stance-with-reach.mp4",
                "steps_hi": "एक पैर पर खड़े हों। दोनों बाज़ू आगे फैलाएँ और दोनों तरफ घुमाएँ। 10 बार करें।"
            },
            {
                "name": "The 'Good Morning' Hinge",
                "steps": "Place your hands behind your head with your feet shoulder-width apart. Bend forward at the hips with a perfectly straight back. Repeat 15 times.",
                "video": "videos/the-good-morning-hinge.mp4",
                "steps_hi": "हाथ सिर के पीछे रखें और पैर कंधों की चौड़ाई पर रखें। पीठ पूरी तरह सीधी रखकर कूल्हों से आगे झुकें। 15 बार करें।"
            },
            {
                "name": "Prone Flutter Kicks",
                "steps": "Lie on your stomach. Lift your arms and legs slightly and flutter them up and down. Continue for 30 seconds.",
                "video": "videos/prone-flutter-kicks.mp4",
                "steps_hi": "पेट के बल लेटें। बाज़ुओं और पैरों को थोड़ा उठाएँ और ऊपर-नीचे फड़फड़ाएँ। 30 सेकंड तक जारी रखें।"
            },
            {
                "name": "Standing 'Y-T-W' Sequence",
                "steps": "Raise your arms to the Y position, then the T position, then the W position. Squeeze your shoulder blades in each position. Repeat 10 times.",
                "video": "videos/standing-y-t-w-sequence.mp4",
                "steps_hi": "बाज़ुओं को वाई स्थिति में, फिर टी स्थिति में, फिर डब्ल्यू स्थिति में उठाएँ। हर स्थिति में कंधों के पिछले हिस्से को पास लाएँ। 10 बार करें।"
            },
            {
                "name": "Wall Push-Offs",
                "steps": "Stand facing a wall with your arms out. Fall towards the wall and push back quickly using your shoulder blades. Repeat 15 times.",
                "video": "videos/wall-push-offs.mp4",
                "steps_hi": "बाज़ू फैलाकर दीवार की ओर मुँह करके खड़े हों। दीवार की ओर झुकें और कंधों के पिछले हिस्से का उपयोग करके तेज़ी से पीछे धकेलें। 15 बार करें।"
            },
            {
                "name": "Bent-Over Row (No Weight)",
                "steps": "Lean forward with a flat back. Pull your elbows towards the ceiling and squeeze your shoulder blades hard. Repeat 20 times.",
                "video": "videos/bent-over-row-no-weight.mp4",
                "steps_hi": "पीठ सपाट रखकर आगे झुकें। कोहनियों को छत की ओर खींचें और कंधों के पिछले हिस्से को ज़ोर से पास लाएँ। 20 बार करें।"
            },
            {
                "name": "Back-to-Wall Chin Tucks",
                "steps": "Stand against a wall. Tuck your chin in and try to touch the back of your neck to the wall. Repeat 15 times.",
                "video": "videos/back-to-wall-chin-tucks.mp4",
                "steps_hi": "दीवार से लगकर खड़े हों। ठुड्डी अंदर खींचें और गर्दन के पिछले हिस्से को दीवार से छूने की कोशिश करें। 15 बार करें।"
            },
            {
                "name": "Torso Rotations (Band)",
                "steps": "Hold a band attached to a door. Pull the band across your body using your core and mid-back. Repeat 15 times on each side.",
                "video": "videos/torso-rotations-band.mp4",
                "steps_hi": "दरवाज़े से बंधा पट्टा पकड़ें। पेट और पीठ के बीच वाले हिस्से का उपयोग करके पट्टे को शरीर के सामने से खींचें। हर तरफ 15 बार करें।"
            },
            {
                "name": "The 'Star' Reach",
                "steps": "Stand on one leg. Reach your arms out in all directions while keeping your back tall. Repeat 5 times on each leg.",
                "video": "videos/the-star-reach.mp4",
                "steps_hi": "एक पैर पर खड़े हों। पीठ सीधी और ऊँची रखते हुए बाज़ुओं को सभी दिशाओं में फैलाएँ। हर पैर पर 5 बार करें।"
            }
        ]
    },
    "Neuro & Balance": {
        "1. Basic Balance & Fall Prevention": [
            {
                "name": "Feet Together Stand",
                "steps": "Stand near a corner or counter for safety. Bring your feet together so they touch. Stand still without holding on for 30 seconds.",
                "video": "videos/feet-together-stand.mp4",
                "steps_hi": "सुरक्षा के लिए किसी कोने या काउंटर के पास खड़े हों। दोनों पैर मिलाकर खड़े हों। बिना पकड़े 30 सेकंड स्थिर खड़े रहें।"
            },
            {
                "name": "Heel-to-Toe Stand",
                "steps": "Stand near a wall or counter for safety. Place one foot just in front of the other, heel touching toe. Look straight ahead and hold for 20 seconds, then switch feet.",
                "video": "videos/heel-to-toe-stand.mp4",
                "steps_hi": "सुरक्षा के लिए दीवार या काउंटर के पास खड़े हों। एक पैर दूसरे के ठीक आगे रखें, एड़ी अंगूठे को छुए। सामने देखें और 20 सेकंड रुकें, फिर पैर बदलें।"
            },
            {
                "name": "Eyes-Closed Balance",
                "steps": "Stand with feet together near a wall. When you feel steady, slowly close your eyes. Stay balanced for 15 seconds, and open your eyes at once if you feel wobbly.",
                "video": "videos/eyes-closed-balance.mp4",
                "steps_hi": "दीवार के पास दोनों पैर मिलाकर खड़े हों। स्थिर महसूस होने पर धीरे-धीरे आंखें बंद करें। 15 सेकंड संतुलन बनाए रखें, लड़खड़ाहट लगे तो तुरंत आंखें खोलें।"
            },
            {
                "name": "Weight Shifting (Circle)",
                "steps": "Stand tall near a counter for safety. Slowly shift your weight in a circle: front, right, back, left. Repeat 10 circles.",
                "video": "videos/weight-shifting-circle.mp4",
                "steps_hi": "सुरक्षा के लिए काउंटर के पास सीधे खड़े हों। धीरे-धीरे शरीर का भार गोले में घुमाएं: आगे, दाएं, पीछे, बाएं। 10 गोले करें।"
            },
            {
                "name": "Rocking Horse",
                "steps": "Stand near a counter with one foot in front of the other. Rock forward onto your front toes, then back onto your back heel. Repeat 15 times.",
                "video": "videos/rocking-horse.mp4",
                "steps_hi": "काउंटर के पास एक पैर आगे और एक पीछे रखकर खड़े हों। आगे वाले पैर के पंजे पर झुकें, फिर पीछे वाली एड़ी पर आएं। 15 बार करें।"
            },
            {
                "name": "Head Turns while Standing",
                "steps": "Stand with feet together near a counter. Slowly turn your head right, then left, while keeping your balance. Repeat 10 times.",
                "video": "videos/head-turns-while-standing.mp4",
                "steps_hi": "काउंटर के पास दोनों पैर मिलाकर खड़े हों। संतुलन बनाए रखते हुए धीरे-धीरे सिर दाएं, फिर बाएं घुमाएं। 10 बार करें।"
            },
            {
                "name": "Looking Up and Down (Balance)",
                "steps": "Stand tall near a counter for safety. Slowly look up at the ceiling, then down at your toes. Repeat 10 times.",
                "video": "videos/looking-up-and-down-balance.mp4",
                "steps_hi": "सुरक्षा के लिए काउंटर के पास सीधे खड़े हों। धीरे-धीरे छत की ओर देखें, फिर पैर के अंगूठों की ओर देखें। 10 बार करें।"
            },
            {
                "name": "Standing Tummy Bracing",
                "steps": "Stand tall and tighten your stomach muscles. Hold for 10 seconds while breathing normally. Repeat 10 times.",
                "video": "videos/standing-tummy-bracing.mp4",
                "steps_hi": "सीधे खड़े होकर पेट की मांसपेशियां कसें। सामान्य सांस लेते हुए 10 सेकंड रोकें। 10 बार करें।"
            }
        ],
        "2. Dizziness & Vertigo (Vestibular)": [
            {
                "name": "Gaze Stabilization (Side-to-Side)",
                "steps": "Hold your thumb at arm's length and keep your eyes fixed on it. Slowly move your head side to side, keeping the thumb in focus. Do this for 1 minute, and stop if you feel very dizzy.",
                "video": "videos/gaze-stabilization-side-to-side.mp4",
                "steps_hi": "अंगूठा हाथ की दूरी पर रखें और आंखें उस पर टिकाएं। अंगूठे पर नजर रखते हुए धीरे-धीरे सिर दाएं-बाएं घुमाएं। 1 मिनट करें, ज्यादा चक्कर आए तो रुक जाएं।"
            },
            {
                "name": "Gaze Stabilization (Up and Down)",
                "steps": "Hold your thumb out and keep your eyes fixed on it. Slowly move your head up and down, keeping the thumb in focus. Do this for 1 minute, and stop if you feel very dizzy.",
                "video": "videos/gaze-stabilization-up-and-down.mp4",
                "steps_hi": "अंगूठा आगे रखें और आंखें उस पर टिकाएं। अंगूठे पर नजर रखते हुए धीरे-धीरे सिर ऊपर-नीचे करें। 1 मिनट करें, ज्यादा चक्कर आए तो रुक जाएं।"
            },
            {
                "name": "Smooth Tracking",
                "steps": "Hold your thumb out and move it slowly side to side. Follow it with your eyes only, without moving your head. Repeat 20 times.",
                "video": "videos/smooth-tracking.mp4",
                "steps_hi": "अंगूठा आगे रखकर धीरे-धीरे दाएं-बाएं घुमाएं। सिर हिलाए बिना केवल आंखों से अंगूठे को देखें। 20 बार करें।"
            },
            {
                "name": "Brandt-Daroff Exercise",
                "steps": "Sit on the edge of your bed. Quickly lie down on your right side with your head turned up, and stay for 30 seconds until dizziness stops. Sit up and repeat on the left side.",
                "video": "videos/brandt-daroff-exercise.mp4",
                "steps_hi": "बिस्तर के किनारे बैठें। जल्दी से दाईं ओर लेटें और सिर ऊपर की ओर घुमाएं, चक्कर रुकने तक 30 सेकंड रहें। बैठकर बाईं ओर भी ऐसा ही करें।"
            },
            {
                "name": "Walking with Head Turns",
                "steps": "Walk slowly in a straight line, with support nearby. Turn your head right for 2 steps, then left for 2 steps. Repeat for 10 steps.",
                "video": "videos/walking-with-head-turns.mp4",
                "steps_hi": "सहारा पास रखते हुए धीरे-धीरे सीधी रेखा में चलें। 2 कदम सिर दाएं घुमाएं, फिर 2 कदम बाएं घुमाएं। कुल 10 कदम करें।"
            },
            {
                "name": "Walking with Head Nods",
                "steps": "Walk slowly, with support nearby. Look up for 2 steps, then down for 2 steps. Repeat for 10 steps.",
                "video": "videos/walking-with-head-nods.mp4",
                "steps_hi": "सहारा पास रखते हुए धीरे-धीरे चलें। 2 कदम ऊपर देखें, फिर 2 कदम नीचे देखें। कुल 10 कदम करें।"
            },
            {
                "name": "The 'Target' Jump",
                "steps": "Put two sticky notes on a wall 2 feet apart. Quickly move your eyes from one note to the other without moving your head. Repeat 20 times.",
                "video": "videos/the-target-jump.mp4",
                "steps_hi": "दीवार पर 2 फुट की दूरी पर दो चिपकने वाले कागज लगाएं। सिर हिलाए बिना जल्दी-जल्दी आंखें एक कागज से दूसरे पर ले जाएं। 20 बार करें।"
            },
            {
                "name": "Sit-to-Stand with Eyes Closed",
                "steps": "Sit in a strong chair with support nearby. Close your eyes and slowly stand up. Open your eyes when you feel steady, and repeat 5 times.",
                "video": "videos/sit-to-stand-with-eyes-closed.mp4",
                "steps_hi": "मजबूत कुर्सी पर बैठें और सहारा पास रखें। आंखें बंद करके धीरे-धीरे खड़े हों। स्थिर महसूस होने पर आंखें खोलें, 5 बार करें।"
            },
            {
                "name": "Ball Toss (Balance)",
                "steps": "Stand tall near a counter and toss a tennis ball from one hand to the other. Follow the ball with your eyes. Repeat for 1 minute.",
                "video": "videos/ball-toss-balance.mp4",
                "steps_hi": "काउंटर के पास सीधे खड़े होकर गेंद एक हाथ से दूसरे हाथ में उछालें। आंखों से गेंद को देखें। 1 मिनट तक करें।"
            },
            {
                "name": "Ear-to-Shoulder (Vestibular)",
                "steps": "Tilt your head toward one shoulder, then the other. Keep your eyes open and fixed on a spot on the wall. Repeat 10 times.",
                "video": "videos/ear-to-shoulder-vestibular.mp4",
                "steps_hi": "सिर एक कंधे की ओर झुकाएं, फिर दूसरे कंधे की ओर। आंखें खुली रखें और दीवार पर एक जगह देखें। 10 बार करें।"
            }
        ],
        "3. Parkinson’s & Large Movement (BIG Style)": [
            {
                "name": "The BIG Step Forward",
                "steps": "Take a very large step forward with your right foot, with support nearby. Swing both arms wide and high, stomp the foot down firmly, and return. Repeat 10 times.",
                "video": "videos/the-big-step-forward.mp4",
                "steps_hi": "सहारा पास रखते हुए दाएं पैर से बहुत बड़ा कदम आगे लें। दोनों बांहें चौड़ी और ऊंची घुमाएं, पैर मजबूती से रखें और वापस आएं। 10 बार करें।"
            },
            {
                "name": "The BIG Step Sideways",
                "steps": "Take a huge step to the right, with support nearby. Reach your arms out as wide as you can. Step back to the centre and repeat 10 times.",
                "video": "videos/the-big-step-sideways.mp4",
                "steps_hi": "सहारा पास रखते हुए दाईं ओर बहुत बड़ा कदम लें। बांहें जितनी हो सके उतनी चौड़ी फैलाएं। बीच में वापस आएं और 10 बार करें।"
            },
            {
                "name": "The BIG Reach (Up and Down)",
                "steps": "Reach both arms as high as you can toward the ceiling. Then reach down with a big movement and touch your toes. Repeat 10 times.",
                "video": "videos/the-big-reach-up-and-down.mp4",
                "steps_hi": "दोनों बांहें छत की ओर जितना हो सके उतना ऊंचा उठाएं। फिर बड़े हाव-भाव से नीचे झुककर पैर के अंगूठे छुएं। 10 बार करें।"
            },
            {
                "name": "Sitting Big Twists",
                "steps": "Sit at the edge of a chair. Reach your right arm all the way behind you and look at it. Do the same with the left arm, and repeat 10 times.",
                "video": "videos/sitting-big-twists.mp4",
                "steps_hi": "कुर्सी के किनारे बैठें। दाईं बांह पूरी तरह पीछे ले जाएं और उसे देखें। बाईं बांह से भी ऐसा ही करें, 10 बार करें।"
            },
            {
                "name": "High-Knee Marching",
                "steps": "March in place near a counter, lifting your knees as high as you can. Swing your arms in a big way. Do this for 1 minute.",
                "video": "videos/high-knee-marching.mp4",
                "steps_hi": "काउंटर के पास जगह पर चलते हुए घुटने जितना हो सके उतना ऊंचा उठाएं। बांहें बड़े हाव-भाव से घुमाएं। 1 मिनट तक करें।"
            },
            {
                "name": "Fingertip Tapping (Fast)",
                "steps": "Tap your thumb to each finger as fast and as wide as you can. Open your hand fully between each tap. Repeat 20 times.",
                "video": "videos/fingertip-tapping-fast.mp4",
                "steps_hi": "अंगूठे को हर उंगली से जितना तेज और चौड़ा हो सके उतना छुएं। हर बार हाथ पूरा खोलें। 20 बार करें।"
            },
            {
                "name": "Power Rocking",
                "steps": "Sit and reach both arms forward. Rock your body forward and backward with a big, strong movement. Repeat 15 times.",
                "video": "videos/power-rocking.mp4",
                "steps_hi": "बैठकर दोनों बांहें आगे फैलाएं। शरीर को बड़े और मजबूत हाव-भाव से आगे-पीछे झुलाएं। 15 बार करें।"
            },
            {
                "name": "Standing Star Reach",
                "steps": "Stand with feet wide near a counter for safety. Reach your arms out like a star. Lean and reach toward different points of the star with large movements.",
                "video": "videos/standing-star-reach.mp4",
                "steps_hi": "सुरक्षा के लिए काउंटर के पास पैर चौड़े करके खड़े हों। बांहें तारे की तरह फैलाएं। बड़े हाव-भाव से तारे के अलग-अलग सिरों की ओर झुककर हाथ बढ़ाएं।"
            },
            {
                "name": "Rhythmic Clapping",
                "steps": "Clap your hands together firmly, then tap your knees. Keep a steady, loud rhythm for 1 minute.",
                "video": "videos/rhythmic-clapping.mp4",
                "steps_hi": "हाथों से जोर से ताली बजाएं, फिर घुटनों को थपथपाएं। 1 मिनट तक एक जैसी तेज लय बनाए रखें।"
            },
            {
                "name": "Big Arm Circles",
                "steps": "Swing your arms in the largest circles you can. Move slowly and feel the full movement. Repeat 10 times.",
                "video": "videos/big-arm-circles.mp4",
                "steps_hi": "बांहों को जितने बड़े हो सकें उतने बड़े गोले में घुमाएं। धीरे-धीरे चलें और पूरा हिलना महसूस करें। 10 बार करें।"
            }
        ],
        "4. Stroke & Coordination (Weak Side Focus)": [
            {
                "name": "Weak Side Weight Shift",
                "steps": "Stand near a counter and hold it for safety. Gently lean until most of your weight is on your weaker leg. Hold for 5 seconds and repeat 10 times.",
                "video": "videos/weak-side-weight-shift.mp4",
                "steps_hi": "काउंटर के पास खड़े होकर सुरक्षा के लिए उसे पकड़ें। धीरे-धीरे झुकें ताकि अधिक भार कमजोर पैर पर आए। 5 सेकंड रोकें और 10 बार करें।"
            },
            {
                "name": "Clasped Arm Raises",
                "steps": "Clasp your hands together in front of you. Use your strong arm to help lift your weak arm overhead. Lower slowly and repeat 10 times.",
                "video": "videos/clasped-arm-raises.mp4",
                "steps_hi": "सामने दोनों हाथ आपस में जोड़ें। मजबूत बांह की मदद से कमजोर बांह सिर के ऊपर उठाएं। धीरे-धीरे नीचे लाएं और 10 बार करें।"
            },
            {
                "name": "Table Slides (Affected Side)",
                "steps": "Sit at a table with your weak arm on a cloth. Slide the arm forward as far as it can go, then pull it back. Repeat 15 times.",
                "video": "videos/table-slides-affected-side.mp4",
                "steps_hi": "मेज के पास बैठें और कमजोर बांह कपड़े पर रखें। बांह जितना हो सके उतना आगे सरकाएं, फिर वापस खींचें। 15 बार करें।"
            },
            {
                "name": "Heel Taps (Sitting)",
                "steps": "Sit in a chair. Lift the heel of your weak leg and tap it on the floor. Repeat 20 times.",
                "video": "videos/heel-taps-sitting.mp4",
                "steps_hi": "कुर्सी पर बैठें। कमजोर पैर की एड़ी उठाकर फर्श पर थपथपाएं। 20 बार करें।"
            },
            {
                "name": "Toe Taps (Sitting)",
                "steps": "Sit in a chair and keep your heel on the floor. Lift the front of your weak foot and tap your toes. Repeat 20 times.",
                "video": "videos/toe-taps-sitting.mp4",
                "steps_hi": "कुर्सी पर बैठें और एड़ी फर्श पर रखें। कमजोर पैर का अगला हिस्सा उठाकर अंगूठे थपथपाएं। 20 बार करें।"
            },
            {
                "name": "Assisted Knee Extension",
                "steps": "Sit in a chair. Use your strong leg to help lift and straighten your weak leg. Hold for 3 seconds and repeat 10 times.",
                "video": "videos/assisted-knee-extension.mp4",
                "steps_hi": "कुर्सी पर बैठें। मजबूत पैर की मदद से कमजोर पैर उठाकर सीधा करें। 3 सेकंड रोकें और 10 बार करें।"
            },
            {
                "name": "Hand-to-Mouth Practice",
                "steps": "Slowly move your weak hand from your lap to your mouth, like eating. Repeat 15 times.",
                "video": "videos/hand-to-mouth-practice.mp4",
                "steps_hi": "कमजोर हाथ को गोद से धीरे-धीरे मुंह तक ले जाएं, जैसे खाना खा रहे हों। 15 बार करें।"
            },
            {
                "name": "Grip and Release",
                "steps": "Squeeze a soft sponge with your weak hand. Try to fully open your fingers to release it. Repeat 15 times.",
                "video": "videos/grip-and-release.mp4",
                "steps_hi": "कमजोर हाथ से नरम स्पंज दबाएं। उंगलियां पूरी खोलकर उसे छोड़ने की कोशिश करें। 15 बार करें।"
            },
            {
                "name": "Sitting Side-Leans",
                "steps": "Sit on a bed or a chair without arms, with support nearby. Lean toward your weak side and support yourself with your elbow. Push back to the centre and repeat 10 times.",
                "video": "videos/sitting-side-leans.mp4",
                "steps_hi": "बिस्तर या बिना बांह वाली कुर्सी पर बैठें और सहारा पास रखें। कमजोर ओर झुकें और कोहनी से सहारा लें। बीच में वापस आएं और 10 बार करें।"
            },
            {
                "name": "Bilateral Reach",
                "steps": "Reach both arms forward to touch a wall. Make sure both hands touch at the same time. Repeat 15 times.",
                "video": "videos/bilateral-reach.mp4",
                "steps_hi": "दोनों बांहें आगे बढ़ाकर दीवार छुएं। ध्यान रखें कि दोनों हाथ एक साथ छुएं। 15 बार करें।"
            }
        ],
        "5. Gait & Cognitive Walking (Dual Task)": [
            {
                "name": "Tandem Walking (Line Walk)",
                "steps": "Walk in a straight line, putting your heel directly in front of your toes. Take 15 steps. Use a wall for balance if you need it.",
                "video": "videos/tandem-walking-line-walk.mp4",
                "steps_hi": "सीधी रेखा में चलें और एड़ी को अंगूठों के ठीक आगे रखें। 15 कदम चलें। जरूरत हो तो संतुलन के लिए दीवार का सहारा लें।"
            },
            {
                "name": "Side Stepping",
                "steps": "Face a wall or counter and hold it if needed. Take 10 steps to the right, then 10 steps to the left. Keep your steps even.",
                "video": "videos/side-stepping.mp4",
                "steps_hi": "दीवार या काउंटर की ओर मुंह करें और जरूरत हो तो उसे पकड़ें। 10 कदम दाएं चलें, फिर 10 कदम बाएं चलें। कदम बराबर रखें।"
            },
            {
                "name": "Walking while Counting",
                "steps": "Walk at a normal pace with support nearby. While walking, count backward from 100 by 3: 100, 97, 94. This helps the brain and body work together.",
                "video": "videos/walking-while-counting.mp4",
                "steps_hi": "सहारा पास रखते हुए सामान्य गति से चलें। चलते हुए 100 से 3 घटाकर उल्टी गिनती करें: 100, 97, 94। इससे दिमाग और शरीर साथ काम करते हैं।"
            },
            {
                "name": "Walking while Naming Things",
                "steps": "Walk through the house, using support if needed. Name every object you see out loud as you pass it. Continue for 2 minutes.",
                "video": "videos/walking-while-naming-things.mp4",
                "steps_hi": "जरूरत हो तो सहारा लेते हुए घर में चलें। पास से गुजरते समय हर दिखने वाली चीज का नाम जोर से बोलें। 2 मिनट तक करें।"
            },
            {
                "name": "Braiding Steps (Grapevine)",
                "steps": "Near a counter, step to the side with your right foot. Cross your left foot in front, step to the side again, then cross the left foot behind. Repeat for 10 steps.",
                "video": "videos/braiding-steps-grapevine.mp4",
                "steps_hi": "काउंटर के पास दाएं पैर से बगल में कदम लें। बायां पैर आगे से पार करें, फिर बगल में कदम लें और बायां पैर पीछे से पार करें। 10 कदम करें।"
            },
            {
                "name": "Obstacle Step-Overs",
                "steps": "Place small items, like shoes, on the floor near a wall. Carefully step over each one with high knees, holding support if needed. Repeat for 5 items.",
                "video": "videos/obstacle-step-overs.mp4",
                "steps_hi": "दीवार के पास फर्श पर जूतों जैसी छोटी चीजें रखें। जरूरत हो तो सहारा पकड़कर घुटने ऊंचे उठाते हुए सावधानी से हर चीज के ऊपर से कदम रखें। 5 चीजों के लिए करें।"
            },
            {
                "name": "The 'Stop and Turn'",
                "steps": "Walk forward quickly where there is clear space and support nearby. When you hear a timer or cue, stop at once and turn 180 degrees. Repeat 5 times.",
                "video": "videos/the-stop-and-turn.mp4",
                "steps_hi": "खाली जगह में सहारा पास रखते हुए तेज चलें। आवाज या संकेत सुनते ही तुरंत रुकें और 180 डिग्री घूम जाएं। 5 बार करें।"
            },
            {
                "name": "Walking with a Tray",
                "steps": "Walk while holding a tray or a plastic cup of water. Try not to spill it. Walk for 1 minute.",
                "video": "videos/walking-with-a-tray.mp4",
                "steps_hi": "ट्रे या पानी का प्लास्टिक कप पकड़कर चलें। पानी गिराने से बचें। 1 मिनट तक चलें।"
            },
            {
                "name": "Corner Turns",
                "steps": "Practice walking around corners or furniture in a tight circle, with support nearby. Go both clockwise and counter-clockwise.",
                "video": "videos/corner-turns.mp4",
                "steps_hi": "सहारा पास रखते हुए कोनों या फर्नीचर के चारों ओर छोटे गोले में चलने का अभ्यास करें। घड़ी की दिशा में और उल्टी दिशा में भी चलें।"
            }
        ]
    },
    "Respiratory & Specialty": {
        "1. Breathing & Lung Health": [
            {
                "name": "Whistle Breathing (Pursed Lip)",
                "steps": "Breathe in through your nose. Pucker your lips like you are going to whistle. Breathe out through your lips as slowly as you can, and repeat 10 times.",
                "video": "videos/whistle-breathing-pursed-lip.mp4",
                "steps_hi": "नाक से सांस अंदर लें। होंठ ऐसे गोल करें जैसे सीटी बजानी हो। होंठों से जितना धीरे हो सके सांस बाहर छोड़ें, 10 बार करें।"
            },
            {
                "name": "Rib Expansion Breathing",
                "steps": "Wrap your hands around your lower ribs. Breathe in deeply and push your hands outward with your ribs. Breathe out fully and repeat 10 times.",
                "video": "videos/rib-expansion-breathing.mp4",
                "steps_hi": "दोनों हाथ निचली पसलियों के चारों ओर रखें। गहरी सांस लें और पसलियों से हाथों को बाहर धकेलें। पूरी सांस बाहर छोड़ें और 10 बार करें।"
            },
            {
                "name": "Box Breathing (4-4-4-4)",
                "steps": "Breathe in for 4 seconds, then hold for 4 seconds. Breathe out for 4 seconds, then hold for 4 seconds. Repeat 5 times, and stop if you feel dizzy.",
                "video": "videos/box-breathing-4-4-4-4.mp4",
                "steps_hi": "4 सेकंड सांस अंदर लें, फिर 4 सेकंड रोकें। 4 सेकंड सांस बाहर छोड़ें, फिर 4 सेकंड रोकें। 5 बार करें, चक्कर आए तो रुक जाएं।"
            },
            {
                "name": "The 'Huff' Cough",
                "steps": "Take a medium breath in. Open your mouth wide and squeeze the air out fast, like fogging a mirror. Do this 3 times to help clear your lungs.",
                "video": "videos/the-huff-cough.mp4",
                "steps_hi": "बीच की गहरी सांस अंदर लें। मुंह पूरा खोलकर हवा तेजी से बाहर निकालें, जैसे शीशे पर भाप बनानी हो। फेफड़े साफ करने में मदद के लिए 3 बार करें।"
            },
            {
                "name": "Shoulder-Back Breathing",
                "steps": "Sit tall and pull your shoulders back. Take a deep breath into the top of your chest. Breathe out, relax, and repeat 10 times.",
                "video": "videos/shoulder-back-breathing.mp4",
                "steps_hi": "सीधे बैठकर कंधे पीछे खींचें। छाती के ऊपरी हिस्से में गहरी सांस लें। सांस बाहर छोड़कर आराम करें, 10 बार करें।"
            },
            {
                "name": "Segmental Breathing (Side)",
                "steps": "Place one hand on the side of your ribs. Breathe in and try to send the air only into that hand. Repeat 10 times on each side.",
                "video": "videos/segmental-breathing-side.mp4",
                "steps_hi": "एक हाथ पसलियों के बगल में रखें। सांस अंदर लें और हवा केवल उसी हाथ की ओर भेजने की कोशिश करें। हर ओर 10 बार करें।"
            },
            {
                "name": "Straw Breathing",
                "steps": "Imagine you are breathing through a straw. Take a normal breath in, then blow out through a tiny hole in your lips. Repeat 10 times.",
                "video": "videos/straw-breathing.mp4",
                "steps_hi": "सोचें कि आप नली से सांस ले रहे हैं। सामान्य सांस अंदर लें, फिर होंठों के छोटे छेद से हवा बाहर निकालें। 10 बार करें।"
            },
            {
                "name": "Deep Breath & Reach",
                "steps": "Breathe in and reach both arms overhead. Breathe out and lower your arms. Repeat 10 times.",
                "video": "videos/deep-breath-and-reach.mp4",
                "steps_hi": "सांस अंदर लेते हुए दोनों बांहें सिर के ऊपर उठाएं। सांस बाहर छोड़ते हुए बांहें नीचे लाएं। 10 बार करें।"
            },
            {
                "name": "Sniffing Breath",
                "steps": "Take 3 short sniffs in through your nose without breathing out. Then let out one long breath. Repeat 5 times.",
                "video": "videos/sniffing-breath.mp4",
                "steps_hi": "सांस बाहर छोड़े बिना नाक से 3 छोटी सांसें अंदर लें। फिर एक लंबी सांस बाहर छोड़ें। 5 बार करें।"
            },
            {
                "name": "Bubble Blowing (Imaginary)",
                "steps": "Take a deep breath. Blow out long and steady, as if blowing a huge bubble. Repeat 10 times.",
                "video": "videos/bubble-blowing-imaginary.mp4",
                "steps_hi": "गहरी सांस लें। लंबी और एक जैसी हवा बाहर निकालें, जैसे बड़ा बुलबुला बनाना हो। 10 बार करें।"
            },
            {
                "name": "Sighing Release",
                "steps": "Take a deep breath in. Let out a loud, heavy sigh. Repeat 5 times to relax your chest.",
                "video": "videos/sighing-release.mp4",
                "steps_hi": "गहरी सांस अंदर लें। जोर से लंबी आह भरते हुए सांस छोड़ें। छाती को आराम देने के लिए 5 बार करें।"
            },
            {
                "name": "Chest Wall Stretch",
                "steps": "Clasp your hands behind your head. Pull your elbows back and take a deep breath. Repeat 5 times.",
                "video": "videos/chest-wall-stretch.mp4",
                "steps_hi": "दोनों हाथ सिर के पीछे जोड़ें। कोहनियां पीछे खींचें और गहरी सांस लें। 5 बार करें।"
            },
            {
                "name": "Incentive Spirometer (Deep Fill)",
                "steps": "Put the mouthpiece in and breathe in as deep and slow as you can. Try to keep the ball or piston up for 3 seconds. Repeat 10 times every hour after surgery.",
                "video": "videos/incentive-spirometer-deep-fill.mp4",
                "steps_hi": "मुंह वाला हिस्सा मुंह में रखें और जितनी गहरी और धीमी सांस हो सके लें। गेंद या पिस्टन को 3 सेकंड ऊपर रखने की कोशिश करें। ऑपरेशन के बाद हर घंटे 10 बार करें।"
            },
            {
                "name": "Forward Lean Breathing",
                "steps": "Sit and lean forward with your elbows on your knees. Take slow, calm breaths. This helps when you feel short of breath; get help at once if you have chest pain.",
                "video": "videos/forward-lean-breathing.mp4",
                "steps_hi": "बैठकर कोहनियां घुटनों पर रखते हुए आगे झुकें। धीमी और शांत सांसें लें। सांस फूलने पर यह मदद करता है; छाती में दर्द हो तो तुरंत मदद लें।"
            }
        ],
        "2. Pelvic Floor Strength & Control": [
            {
                "name": "The Slow Squeeze (Kegel)",
                "steps": "Imagine you are trying to stop the flow of urine. Squeeze and lift those inner muscles. Hold for 5 seconds, then fully relax, and repeat 10 times.",
                "video": "videos/the-slow-squeeze-kegel.mp4",
                "steps_hi": "सोचें कि आप पेशाब रोकने की कोशिश कर रहे हैं। अंदर की उन मांसपेशियों को कसकर ऊपर खींचें। 5 सेकंड रोकें, फिर पूरा आराम दें, 10 बार करें।"
            },
            {
                "name": "Fast Squeezes (Flicks)",
                "steps": "Quickly squeeze and release your pelvic muscles. Do 10 quick squeezes in a row. Rest, then repeat 3 times.",
                "video": "videos/fast-squeezes-flicks.mp4",
                "steps_hi": "पेल्विक मांसपेशियों को जल्दी-जल्दी कसें और छोड़ें। एक साथ 10 बार जल्दी कसें। आराम करके 3 बार दोहराएं।"
            },
            {
                "name": "The Elevator Lift",
                "steps": "Squeeze your pelvic muscles gently, then tighter, then as tight as you can. Slowly release step by step. Rest and repeat if comfortable.",
                "video": "videos/the-elevator-lift.mp4",
                "steps_hi": "पेल्विक मांसपेशियों को पहले हल्का कसें, फिर ज्यादा कसें, फिर जितना हो सके उतना कसें। धीरे-धीरे कदम-दर-कदम छोड़ें। आराम करके ठीक लगे तो दोहराएं।"
            },
            {
                "name": "Squeeze and Bridge",
                "steps": "Lie on your back with knees bent and squeeze your pelvic muscles. Keep holding while you lift your hips into a bridge. Lower slowly and repeat 10 times.",
                "video": "videos/squeeze-and-bridge.mp4",
                "steps_hi": "घुटने मोड़कर पीठ के बल लेटें और पेल्विक मांसपेशियां कसें। कसकर रखते हुए कूल्हे उठाकर पुल जैसी स्थिति बनाएं। धीरे-धीरे नीचे लाएं और 10 बार करें।"
            },
            {
                "name": "Seated Pelvic Lift",
                "steps": "Sit tall in a chair. Try to lift your pelvic muscles off the seat without moving your legs. Hold for 5 seconds and repeat 10 times.",
                "video": "videos/seated-pelvic-lift.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें। पैर हिलाए बिना पेल्विक मांसपेशियों को सीट से ऊपर उठाने की कोशिश करें। 5 सेकंड रोकें और 10 बार करें।"
            },
            {
                "name": "Tummy Drawing (Lower Abs)",
                "steps": "Lie on your back. Gently pull your lower tummy in toward your spine while breathing normally. Hold for 10 seconds and repeat 10 times.",
                "video": "videos/tummy-drawing-lower-abs.mp4",
                "steps_hi": "पीठ के बल लेटें। सामान्य सांस लेते हुए निचले पेट को धीरे-धीरे रीढ़ की ओर अंदर खींचें। 10 सेकंड रोकें और 10 बार करें।"
            },
            {
                "name": "Butterfly Opening (Relaxation)",
                "steps": "Lie on your back with feet together and knees out to the sides. Breathe deeply and let your pelvic area relax fully. Hold for 1 minute.",
                "video": "videos/butterfly-opening-relaxation.mp4",
                "steps_hi": "पैर मिलाकर और घुटने बगल में खोलकर पीठ के बल लेटें। गहरी सांस लें और पेल्विक हिस्से को पूरा आराम दें। 1 मिनट तक रहें।"
            },
            {
                "name": "Knee-Fall Outs",
                "steps": "Lie on your back with knees bent. Slowly let one knee fall to the side while keeping your tummy still. Pull it back and repeat 10 times on each side.",
                "video": "videos/knee-fall-outs.mp4",
                "steps_hi": "घुटने मोड़कर पीठ के बल लेटें। पेट स्थिर रखते हुए एक घुटना धीरे-धीरे बगल में गिरने दें। वापस लाएं और हर ओर 10 बार करें।"
            },
            {
                "name": "Squat Breathing",
                "steps": "Hold a counter and go into a small squat. Take a deep breath and feel your pelvic floor relax. Stand back up and repeat 10 times.",
                "video": "videos/squat-breathing.mp4",
                "steps_hi": "काउंटर पकड़कर छोटा सा बैठने जैसा झुकें। गहरी सांस लें और पेल्विक तल को ढीला महसूस करें। वापस खड़े हों और 10 बार करें।"
            },
            {
                "name": "Child's Pose (Pelvic Release)",
                "steps": "Kneel and sit on your heels. Reach forward and breathe deeply into your lower back and pelvic area. Hold for 30 seconds.",
                "video": "videos/childs-pose-pelvic-release.mp4",
                "steps_hi": "घुटनों के बल बैठकर एड़ियों पर बैठें। आगे हाथ बढ़ाएं और निचली पीठ व पेल्विक हिस्से में गहरी सांस लें। 30 सेकंड रोकें।"
            }
        ],
        "3. Jaw (TMJ) & Facial Exercises": [
            {
                "name": "The Big Smile",
                "steps": "Smile as wide as you can. Hold for 5 seconds, then relax. Repeat 10 times.",
                "video": "videos/the-big-smile.mp4",
                "steps_hi": "जितना चौड़ा हो सके उतना मुस्कुराएं। 5 सेकंड रोकें, फिर आराम दें। 10 बार करें।"
            },
            {
                "name": "Pucker Up",
                "steps": "Pucker your lips like you are going to kiss. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/pucker-up.mp4",
                "steps_hi": "होंठ ऐसे गोल करें जैसे चुंबन करना हो। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Eyebrow Raises",
                "steps": "Lift your eyebrows as high as you can, like you look surprised. Hold for 3 seconds. Repeat 10 times.",
                "video": "videos/eyebrow-raises.mp4",
                "steps_hi": "भौंहें जितना ऊंचा हो सके उठाएं, जैसे हैरान हों। 3 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Tongue to Roof (Jaw Rest)",
                "steps": "Place the tip of your tongue on the roof of your mouth, just behind your teeth. This is the resting position for your jaw. Keep it there for 1 minute.",
                "video": "videos/tongue-to-roof-jaw-rest.mp4",
                "steps_hi": "जीभ की नोक मुंह की छत पर दांतों के ठीक पीछे रखें। यह जबड़े की आराम वाली स्थिति है। 1 मिनट तक ऐसे रखें।"
            },
            {
                "name": "Jaw Side-to-Side",
                "steps": "Open your mouth slightly. Gently move your jaw to the right, then to the left. Repeat 10 times.",
                "video": "videos/jaw-side-to-side.mp4",
                "steps_hi": "मुंह थोड़ा खोलें। जबड़ा धीरे-धीरे दाएं, फिर बाएं ले जाएं। 10 बार करें।"
            },
            {
                "name": "Resisted Jaw Opening",
                "steps": "Place two fingers under your chin. Try to open your mouth while your fingers push up slightly. Repeat 10 times.",
                "video": "videos/resisted-jaw-opening.mp4",
                "steps_hi": "ठुड्डी के नीचे दो उंगलियां रखें। उंगलियां हल्का ऊपर दबाते हुए मुंह खोलने की कोशिश करें। 10 बार करें।"
            },
            {
                "name": "Jaw Circles (Gentle)",
                "steps": "Move your jaw in a slow, gentle circle. Do 5 circles each way.",
                "video": "videos/jaw-circles-gentle.mp4",
                "steps_hi": "जबड़े को धीरे-धीरे हल्के गोले में घुमाएं। हर दिशा में 5 गोले करें।"
            },
            {
                "name": "Tongue Clicks",
                "steps": "Make a loud clicking sound with your tongue against the roof of your mouth. Repeat 20 times. This helps with jaw position.",
                "video": "videos/tongue-clicks.mp4",
                "steps_hi": "जीभ को मुंह की छत से लगाकर जोर से क्लिक जैसी आवाज करें। 20 बार करें। इससे जबड़े की स्थिति में मदद मिलती है।"
            },
            {
                "name": "Goldfish Exercises",
                "steps": "Place a finger on your jaw joint near your ear. Open your mouth halfway and close it. Repeat 15 times.",
                "video": "videos/goldfish-exercises.mp4",
                "steps_hi": "कान के पास जबड़े के जोड़ पर उंगली रखें। मुंह आधा खोलें और बंद करें। 15 बार करें।"
            },
            {
                "name": "Cheek Puffs",
                "steps": "Puff your cheeks out with air. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/cheek-puffs.mp4",
                "steps_hi": "गालों में हवा भरकर फुलाएं। 5 सेकंड रोकें। 10 बार करें।"
            }
        ],
        "4. Swelling & Drainage (Lymphedema)": [
            {
                "name": "Arm Drainage Stroke",
                "steps": "Use your other hand to gently stroke the skin from your wrist toward your shoulder. Use very light pressure, like petting a cat. Repeat for 2 minutes.",
                "video": "videos/arm-drainage-stroke.mp4",
                "steps_hi": "दूसरे हाथ से कलाई से कंधे की ओर त्वचा पर धीरे-धीरे हाथ फेरें। बहुत हल्का दबाव रखें, जैसे बिल्ली को सहलाना हो। 2 मिनट तक करें।"
            },
            {
                "name": "Leg Drainage Stroke",
                "steps": "Stroke the skin from your ankle up toward your hip. Always move toward your heart. Repeat for 2 minutes.",
                "video": "videos/leg-drainage-stroke.mp4",
                "steps_hi": "टखने से कूल्हे की ओर त्वचा पर हाथ फेरें। हमेशा दिल की ओर बढ़ें। 2 मिनट तक करें।"
            },
            {
                "name": "Fist Squeeze & Release",
                "steps": "Make a tight fist, then spread your fingers wide. Repeat 20 times quickly. This helps pump fluid out of the hand.",
                "video": "videos/fist-squeeze-and-release.mp4",
                "steps_hi": "मुट्ठी कसकर बंद करें, फिर उंगलियां चौड़ी फैलाएं। तेजी से 20 बार करें। इससे हाथ से तरल बाहर निकलने में मदद मिलती है।"
            },
            {
                "name": "Elbow Pumps",
                "steps": "Bend and straighten your elbow 20 times. This helps clear fluid from the lower arm.",
                "video": "videos/elbow-pumps.mp4",
                "steps_hi": "कोहनी को 20 बार मोड़ें और सीधा करें। इससे निचली बांह से तरल साफ होने में मदद मिलती है।"
            },
            {
                "name": "Ankle Pumps (Drainage)",
                "steps": "Move your feet up and down 30 times. This helps pump fluid out of the legs.",
                "video": "videos/ankle-pumps-drainage.mp4",
                "steps_hi": "पैर 30 बार ऊपर-नीचे करें। इससे पैरों से तरल बाहर निकलने में मदद मिलती है।"
            },
            {
                "name": "Deep Neck Drainage",
                "steps": "Use your fingertips to gently stroke from behind your ears down toward your collarbone. Repeat 10 times.",
                "video": "videos/deep-neck-drainage.mp4",
                "steps_hi": "उंगलियों के सिरों से कानों के पीछे से हंसली की ओर धीरे-धीरे हाथ फेरें। 10 बार करें।"
            },
            {
                "name": "Shoulder Shrugs (Fluid)",
                "steps": "Shrug your shoulders up and down 15 times. This helps clear the upper chest area.",
                "video": "videos/shoulder-shrugs-fluid.mp4",
                "steps_hi": "कंधे 15 बार ऊपर-नीचे उठाएं। इससे छाती के ऊपरी हिस्से को साफ करने में मदद मिलती है।"
            }
        ],
        "5. Energy & Relaxation": [
            {
                "name": "Energy Pacing (10-Minute Rule)",
                "steps": "Do a physical task for 10 minutes. Sit and rest for 5 minutes before you feel tired. This prevents a crash from over-working.",
                "video": "videos/energy-pacing-10-minute-rule.mp4",
                "steps_hi": "10 मिनट कोई शारीरिक काम करें। थकान महसूस होने से पहले 5 मिनट बैठकर आराम करें। इससे ज्यादा काम से होने वाली थकान से बचाव होता है।"
            },
            {
                "name": "Progressive Tense & Release",
                "steps": "Squeeze your feet tight, then let go. Squeeze your legs, then let go. Continue up your whole body to release deep stress.",
                "video": "videos/progressive-tense-and-release.mp4",
                "steps_hi": "पैर कसकर दबाएं, फिर छोड़ दें। टांगें कसें, फिर छोड़ दें। गहरा तनाव छोड़ने के लिए पूरे शरीर में ऊपर तक ऐसा करें।"
            },
            {
                "name": "Hand-to-Nose Focus",
                "steps": "Sit safely and close your eyes. Slowly touch your nose with your index finger. Repeat 10 times.",
                "video": "videos/hand-to-nose-focus.mp4",
                "steps_hi": "सुरक्षित बैठकर आंखें बंद करें। तर्जनी उंगली से धीरे-धीरे नाक छुएं। 10 बार करें।"
            },
            {
                "name": "Visual Relaxation",
                "steps": "Close your eyes and imagine a peaceful place. Breathe slowly for 2 minutes.",
                "video": "videos/visual-relaxation.mp4",
                "steps_hi": "आंखें बंद करके किसी शांत जगह की कल्पना करें। 2 मिनट तक धीरे-धीरे सांस लें।"
            },
            {
                "name": "Gentle Full-Body Reach",
                "steps": "While seated, reach your arms and legs out as far as they can go. Hold for 5 seconds and relax. Repeat 5 times.",
                "video": "videos/gentle-full-body-reach.mp4",
                "steps_hi": "बैठे हुए बांहें और पैर जितना हो सके उतना फैलाएं। 5 सेकंड रोककर आराम दें। 5 बार करें।"
            },
            {
                "name": "Head-to-Toe Body Scan",
                "steps": "Lie flat and close your eyes. Focus on your toes, then feet, then legs, all the way to your head. Take 5 minutes.",
                "video": "videos/head-to-toe-body-scan.mp4",
                "steps_hi": "सीधे लेटकर आंखें बंद करें। पैर के अंगूठों, फिर पैरों, फिर टांगों और सिर तक ध्यान दें। 5 मिनट लें।"
            },
            {
                "name": "Calm Hands Hold",
                "steps": "Place one hand over the other on your chest. Feel your heartbeat and take 5 slow breaths.",
                "video": "videos/calm-hands-hold.mp4",
                "steps_hi": "छाती पर एक हाथ दूसरे हाथ के ऊपर रखें। दिल की धड़कन महसूस करें और 5 धीमी सांसें लें।"
            },
            {
                "name": "Ear Massage (Stress)",
                "steps": "Gently rub your earlobes between your thumb and finger. This helps calm the nervous system. Do this for 1 minute.",
                "video": "videos/ear-massage-stress.mp4",
                "steps_hi": "कान के निचले हिस्से को अंगूठे और उंगली के बीच धीरे-धीरे रगड़ें। इससे तंत्रिका तंत्र शांत होने में मदद मिलती है। 1 मिनट तक करें।"
            }
        ]
    },
    "Simple Home & Special Rehab": {
        "Pediatric & CP": [
            {
                "name": "Supported Sitting Reach",
                "steps": "Seat the child with support. Place a toy in front and let the child reach for it. Repeat 5 times, then rest.",
                "video": "videos/supported-sitting-reach.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को सहारे के साथ बैठाएँ। सामने खिलौना रखें और बच्चे को उसकी ओर हाथ बढ़ाने दें। 5 बार करें, फिर आराम करें।"
            },
            {
                "name": "Rolling Practice (Child)",
                "steps": "Lay the child on the back. Bend one leg and roll gently to the side. Repeat 5 times on each side. Do not force.",
                "video": "videos/rolling-practice-child.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को पीठ के बल लिटाएँ। एक पैर मोड़कर धीरे-धीरे करवट दिलाएँ। हर ओर 5 बार करें। ज़बरदस्ती न करें।"
            },
            {
                "name": "Prone Head Lift (Pillow)",
                "steps": "Lay the child face down on a pillow. Show a toy in front and let the child lift the head. Continue for a short time. Stop when the child is tired.",
                "video": "videos/prone-head-lift-pillow.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को तकिए पर पेट के बल लिटाएँ। सामने खिलौना दिखाएँ और बच्चे को सिर उठाने दें। थोड़ी देर करें। बच्चा थक जाए तो रोक दें।"
            },
            {
                "name": "Quadruped Rocking (Child)",
                "steps": "Support the child on hands and knees. Rock gently forward and backward. Repeat 10 times. Stop if the child has pain or cries.",
                "video": "videos/quadruped-rocking-child.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को हाथों और घुटनों के बल सहारा दें। धीरे-धीरे आगे-पीछे हिलाएँ। 10 बार करें। बच्चे को दर्द हो या वह रोए तो रोक दें।"
            },
            {
                "name": "Kneeling Play Reach",
                "steps": "Seat the child kneeling with support. Place a toy to the side and let the child reach for it. Repeat 5 times on each side.",
                "video": "videos/kneeling-play-reach.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को सहारे के साथ घुटनों के बल बैठाएँ। बगल में खिलौना रखें और बच्चे को उसकी ओर हाथ बढ़ाने दें। हर ओर 5 बार करें।"
            },
            {
                "name": "Sit to Stand (Toy)",
                "steps": "Seat the child on a small chair. Show a toy in front and help the child stand. Repeat 5 times. You may give hand support.",
                "video": "videos/sit-to-stand-toy.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को छोटी कुर्सी पर बैठाएँ। सामने खिलौना दिखाएँ और बच्चे को खड़ा होने में मदद करें। 5 बार करें। हाथ का सहारा दे सकते हैं।"
            },
            {
                "name": "Standing Support Play",
                "steps": "Stand the child holding a sofa or table. Let the child pick up a toy with one hand. Play for 2 minutes. Stay nearby.",
                "video": "videos/standing-support-play.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को सोफ़ा या मेज़ पकड़कर खड़ा करें। बच्चे को एक हाथ से खिलौना उठाने दें। 2 मिनट खेलें। पास ही रहें।"
            },
            {
                "name": "Low Step Up (Child)",
                "steps": "Place a low step. Hold the child's hand and step up, then down. Repeat 5 times with each leg.",
                "video": "videos/low-step-up-child.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "एक नीची सीढ़ी रखें। बच्चे का हाथ पकड़कर ऊपर चढ़ाएँ, फिर नीचे उतारें। हर पैर से 5 बार करें।"
            },
            {
                "name": "Ball Sitting Balance",
                "steps": "Seat the child on a large ball with support. Move gently from side to side. Continue for 1 minute. Do not let the child fall.",
                "video": "videos/ball-sitting-balance.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को सहारे के साथ बड़ी गेंद पर बैठाएँ। धीरे-धीरे दाएँ-बाएँ हिलाएँ। 1 मिनट करें। बच्चे को गिरने न दें।"
            },
            {
                "name": "Tummy Time Play",
                "steps": "Lay the child face down with a toy in front. Let the child lift the head and chest. Practise for a short time, several times a day.",
                "video": "videos/tummy-time-play.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे को पेट के बल लिटाएँ और सामने खिलौना रखें। बच्चे को सिर और छाती उठाने दें। दिन में कई बार थोड़ी-थोड़ी देर करें।"
            },
            {
                "name": "Hand to Mouth Play",
                "steps": "Bring the child's hand gently to the mouth. Then let the child hold a toy. Repeat 5 times with each hand.",
                "video": "videos/hand-to-mouth-play.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बच्चे का हाथ धीरे-धीरे मुँह तक लाएँ। फिर बच्चे को खिलौना पकड़ने दें। हर हाथ से 5 बार करें।"
            },
            {
                "name": "Walking Holding Hands",
                "steps": "Hold both hands and walk slowly. Let the child take small steps. Walk for 2-3 minutes. Rest when tired.",
                "video": "videos/walking-holding-hands.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "दोनों हाथ पकड़कर धीरे-धीरे चलें। बच्चे को छोटे-छोटे कदम लेने दें। 2-3 मिनट चलें। थकने पर आराम करें।"
            }
        ],
        "Neuro Simple (SCI, MS, GBS)": [
            {
                "name": "Bed Rolling Practice",
                "steps": "Lie on your back with knees bent. Roll the shoulder and hip to turn onto your side. Repeat 5 times on each side.",
                "video": "videos/bed-rolling-practice.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "पीठ के बल लेटें और घुटने मोड़ लें। कंधा और कूल्हा घुमाकर करवट लें। हर ओर 5 बार करें।"
            },
            {
                "name": "Sit Edge Balance (Support)",
                "steps": "Sit on the edge of the bed with feet on the floor. Slowly release hand support. Hold for 10 seconds. Keep someone nearby.",
                "video": "videos/sit-edge-balance-support.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "पैर ज़मीन पर रखकर बिस्तर के किनारे बैठें। धीरे-धीरे हाथ का सहारा छोड़ें। 10 सेकंड रुकें। किसी को पास रखें।"
            },
            {
                "name": "Seated Weight Shift",
                "steps": "Sit on a chair. Shift your weight to one side, then the other. Repeat 10 times slowly.",
                "video": "videos/seated-weight-shift.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पर बैठें। वज़न एक ओर ले जाएँ, फिर दूसरी ओर। धीरे-धीरे 10 बार करें।"
            },
            {
                "name": "Pressure Relief Lean",
                "steps": "While seated, lean forward or to the side. Relieve pressure for 30 seconds. Repeat every 30 minutes.",
                "video": "videos/pressure-relief-lean.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बैठे हुए आगे या बगल की ओर झुकें। 30 सेकंड दबाव कम करें। हर 30 मिनट में दोहराएँ।"
            },
            {
                "name": "Seated Marching (Neuro)",
                "steps": "Sit upright on a chair. Lift one knee, then the other. Repeat 10 times on each side, slowly.",
                "video": "videos/seated-marching-neuro.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पर सीधे बैठें। एक घुटना उठाएँ, फिर दूसरा। धीरे-धीरे हर ओर 10 बार करें।"
            },
            {
                "name": "Assisted Leg Slide",
                "steps": "Lie down and place a towel under the leg. Bend the knee, then straighten it. Repeat 10 times. You may take help.",
                "video": "videos/assisted-leg-slide.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "लेट जाएँ और पैर के नीचे तौलिया रखें। घुटना मोड़ें, फिर सीधा करें। 10 बार करें। मदद ले सकते हैं।"
            },
            {
                "name": "Seated Ankle Pumps",
                "steps": "Sit and move the foot up and down, like using a pump. Repeat 20 times, 3 times daily.",
                "video": "videos/seated-ankle-pumps.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बैठकर पैर ऊपर-नीचे करें, जैसे पंप चला रहे हों। 20 बार करें, दिन में 3 बार।"
            },
            {
                "name": "Table Top Arm Slide",
                "steps": "Place the hand on a table. Slide the hand forward on a towel. Repeat 10 times. Stop if shoulder pain occurs.",
                "video": "videos/table-top-arm-slide.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "हाथ मेज़ पर रखें। तौलिए पर हाथ आगे सरकाएँ। 10 बार करें। कंधे में दर्द हो तो रोक दें।"
            },
            {
                "name": "Finger Spread Practice",
                "steps": "Open the hand and spread the fingers. Then make a fist. Repeat 15 times slowly.",
                "video": "videos/finger-spread-practice.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "हाथ खोलकर उँगलियाँ फैलाएँ। फिर मुट्ठी बनाएँ। धीरे-धीरे 15 बार करें।"
            },
            {
                "name": "Heel Shin Slide",
                "steps": "Lie down and place the heel on the opposite leg. Slide slowly from knee to ankle. Repeat 5 times on each side.",
                "video": "videos/heel-shin-slide.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "लेटकर एड़ी दूसरे पैर पर रखें। घुटने से टखने तक धीरे-धीरे सरकाएँ। हर ओर 5 बार करें।"
            },
            {
                "name": "Sit to Stand (Support)",
                "steps": "Hold a chair and stand up. Sit down slowly. Repeat 5-8 times. Keep support nearby.",
                "video": "videos/sit-to-stand-support.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पकड़कर खड़े हों। धीरे-धीरे बैठें। 5-8 बार करें। सहारा पास रखें।"
            },
            {
                "name": "Standing Weight Shift (Counter)",
                "steps": "Stand holding a counter. Shift weight onto one leg, then the other. Repeat 10 times. Take care not to fall.",
                "video": "videos/standing-weight-shift-counter.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "काउंटर पकड़कर खड़े हों। वज़न एक पैर पर ले जाएँ, फिर दूसरे पर। 10 बार करें। गिरने से बचें।"
            },
            {
                "name": "Rest Break Breathing",
                "steps": "Sit and breathe slowly. Rest before becoming tired. Divide tasks into small parts.",
                "video": "videos/rest-break-breathing.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बैठकर धीरे-धीरे साँस लें। थकने से पहले आराम करें। काम को छोटे-छोटे हिस्सों में बाँटें।"
            },
            {
                "name": "Assisted Arm Raise (Neuro)",
                "steps": "Lift the weaker arm with the stronger arm. Hold at the top for 3 seconds. Repeat 10 times. Do not jerk.",
                "video": "videos/assisted-arm-raise-neuro.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कमज़ोर बाँह को मज़बूत बाँह से उठाएँ। ऊपर 3 सेकंड रुकें। 10 बार करें। झटका न दें।"
            }
        ],
        "Fracture & Post-Op Simple": [
            {
                "name": "Finger Pumps (Cast Care)",
                "steps": "Open and close the fingers. Keep the hand raised above heart level. Repeat 20 times. Inform the doctor if swelling increases.",
                "video": "videos/finger-pumps-cast-care.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "उँगलियाँ खोलें और बंद करें। हाथ दिल की ऊँचाई से ऊपर रखें। 20 बार करें। सूजन बढ़े तो डॉक्टर को बताएँ।"
            },
            {
                "name": "Elbow Bend Straighten (Assisted)",
                "steps": "Bend the elbow with help from the other hand. Then straighten it slowly. Repeat 10 times. Stop if pain is severe.",
                "video": "videos/elbow-bend-straighten-assisted.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "दूसरे हाथ की मदद से कोहनी मोड़ें। फिर धीरे-धीरे सीधी करें। 10 बार करें। तेज़ दर्द हो तो रोक दें।"
            },
            {
                "name": "Wrist Up Down (Support)",
                "steps": "Rest the forearm on a table. Move the wrist up and down. Repeat 10 times, only with the doctor's permission.",
                "video": "videos/wrist-up-down-support.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बाँह का अगला हिस्सा मेज़ पर रखें। कलाई ऊपर-नीचे करें। 10 बार करें, केवल डॉक्टर की अनुमति से।"
            },
            {
                "name": "Grip Towel Squeeze",
                "steps": "Squeeze a towel in the fist. Hold for 3 seconds, then release. Repeat 10 times.",
                "video": "videos/grip-towel-squeeze.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "मुट्ठी में तौलिया दबाएँ। 3 सेकंड रोकें, फिर छोड़ें। 10 बार करें।"
            },
            {
                "name": "Hip Squeeze (Isometric)",
                "steps": "Lie down and tighten the hip muscles. Hold for 5 seconds. Repeat 10 times. Do not hold your breath.",
                "video": "videos/hip-squeeze-isometric.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "लेटकर कूल्हे की मांसपेशियाँ कसें। 5 सेकंड रोकें। 10 बार करें। साँस न रोकें।"
            },
            {
                "name": "Knee Press Towel",
                "steps": "Place a towel under the knee. Press the knee downward. Hold for 5 seconds. Repeat 10 times.",
                "video": "videos/knee-press-towel.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "घुटने के नीचे तौलिया रखें। घुटने को नीचे दबाएँ। 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Heel Slide (Bed)",
                "steps": "Lie down and slide the heel on the bed. Bend the knee, then straighten it. Repeat 10 times slowly.",
                "video": "videos/heel-slide-bed.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "लेटकर बिस्तर पर एड़ी सरकाएँ। घुटना मोड़ें, फिर सीधा करें। धीरे-धीरे 10 बार करें।"
            },
            {
                "name": "Ankle Up Down (Bed)",
                "steps": "Lie down and move the ankle up and down, like using a pump. Repeat 20 times. This helps reduce swelling.",
                "video": "videos/ankle-up-down-bed.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "लेटकर टखना ऊपर-नीचे करें, जैसे पंप चला रहे हों। 20 बार करें। इससे सूजन कम होने में मदद मिलती है।"
            },
            {
                "name": "Toe Wiggle Circulation",
                "steps": "Move the toes. Open and close them. Repeat 20 times.",
                "video": "videos/toe-wiggle-circulation.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "पैर की उँगलियाँ हिलाएँ। उन्हें खोलें और बंद करें। 20 बार करें।"
            },
            {
                "name": "Seated Knee Straighten",
                "steps": "Sit on a chair. Straighten one knee and hold for 3 seconds. Repeat 10 times on each side.",
                "video": "videos/seated-knee-straighten.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पर बैठें। एक घुटना सीधा करके 3 सेकंड रोकें। हर ओर 10 बार करें।"
            },
            {
                "name": "Standing Hip Side Lift (Support)",
                "steps": "Hold a chair. Lift the leg to the side, keeping the body straight. Repeat 10 times on each side. Follow the weight-bearing rule.",
                "video": "videos/standing-hip-side-lift-support.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पकड़ें। शरीर सीधा रखकर पैर बगल की ओर उठाएँ। हर ओर 10 बार करें। वज़न डालने के नियम का पालन करें।"
            },
            {
                "name": "Mini Squat (Chair Support)",
                "steps": "Stand holding a chair. Bend slightly as if beginning to sit. Repeat 8 times. Stop if pain increases.",
                "video": "videos/mini-squat-chair-support.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पकड़कर खड़े हों। बैठने की शुरुआत की तरह थोड़ा झुकें। 8 बार करें। दर्द बढ़े तो रोक दें।"
            },
            {
                "name": "Stair Step Practice (Rail)",
                "steps": "Hold the rail and place the stronger leg up first. Take one step, then rest. Practise only with the doctor's permission.",
                "video": "videos/stair-step-practice-rail.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "रेलिंग पकड़ें और मज़बूत पैर पहले ऊपर रखें। एक सीढ़ी चढ़ें, फिर आराम करें। केवल डॉक्टर की अनुमति से करें।"
            },
            {
                "name": "Shoulder Pendulum (Small)",
                "steps": "Lean on a table and let the arm hang. Make small circles. Repeat 20 times. Do not force.",
                "video": "videos/shoulder-pendulum-small.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "मेज़ पर झुकें और बाँह लटकी रहने दें। छोटे-छोटे घेरे बनाएँ। 20 बार करें। ज़बरदस्ती न करें।"
            }
        ],
        "Cardiac & Breathing Simple": [
            {
                "name": "Slow Walk (Talk Test)",
                "steps": "Walk slowly at a speed that allows talking. Start with 5-10 minutes. Stop immediately if chest pain or breathlessness occurs.",
                "video": "videos/slow-walk-talk-test.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "इतनी धीमी गति से चलें कि बात कर सकें। 5-10 मिनट से शुरू करें। सीने में दर्द या साँस फूले तो तुरंत रोक दें।"
            },
            {
                "name": "Chair Sit Stand (Slow)",
                "steps": "Stand up slowly from a chair. Sit down slowly. Repeat 5-8 times. Rest if breathless.",
                "video": "videos/chair-sit-stand-slow.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी से धीरे-धीरे खड़े हों। धीरे-धीरे बैठें। 5-8 बार करें। साँस फूले तो आराम करें।"
            },
            {
                "name": "Seated Arm Raise Breathing",
                "steps": "Raise the arms while breathing in. Lower them while breathing out. Repeat 10 times slowly.",
                "video": "videos/seated-arm-raise-breathing.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "साँस लेते हुए बाँहें उठाएँ। साँस छोड़ते हुए नीचे लाएँ। धीरे-धीरे 10 बार करें।"
            },
            {
                "name": "Counter Heel Raises",
                "steps": "Hold a counter. Raise the heels, then lower slowly. Repeat 10 times.",
                "video": "videos/counter-heel-raises.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "काउंटर पकड़ें। एड़ियाँ उठाएँ, फिर धीरे-धीरे नीचे लाएँ। 10 बार करें।"
            },
            {
                "name": "Step Touch Side",
                "steps": "Step one leg to the side and return. Step the other leg to the side. Continue slowly for 1 minute.",
                "video": "videos/step-touch-side.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "एक पैर बगल में ले जाएँ और वापस लाएँ। दूसरा पैर बगल में ले जाएँ। धीरे-धीरे 1 मिनट करें।"
            },
            {
                "name": "Shoulder Roll Breathing",
                "steps": "Breathe in and roll the shoulders. Breathe out and relax. Repeat 10 times.",
                "video": "videos/shoulder-roll-breathing.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "साँस लेकर कंधे घुमाएँ। साँस छोड़कर ढीला छोड़ें। 10 बार करें।"
            },
            {
                "name": "Huff Cough (Pillow Support)",
                "steps": "Press a pillow against the chest. Open the mouth and breathe out forcefully. Repeat 3 times to clear secretions.",
                "video": "videos/huff-cough-pillow-support.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "सीने पर तकिया दबाएँ। मुँह खोलकर ज़ोर से साँस बाहर निकालें। बलगम साफ़ करने के लिए 3 बार करें।"
            },
            {
                "name": "Stair Slow One Step",
                "steps": "Hold the rail. Climb one step, then rest. Stop and inform the doctor if chest pain occurs.",
                "video": "videos/stair-slow-one-step.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "रेलिंग पकड़ें। एक सीढ़ी चढ़ें, फिर आराम करें। सीने में दर्द हो तो रोकें और डॉक्टर को बताएँ।"
            }
        ],
        "Mahila / Antenatal-Postnatal": [
            {
                "name": "Wall Pelvic Tilt (Pregnancy)",
                "steps": "Stand with the back against a wall. Press the lower back toward the wall. Repeat 10 times slowly.",
                "video": "videos/wall-pelvic-tilt-pregnancy.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "पीठ दीवार से लगाकर खड़े हों। कमर के निचले हिस्से को दीवार की ओर दबाएँ। धीरे-धीरे 10 बार करें।"
            },
            {
                "name": "Cat Cow (Pregnancy)",
                "steps": "Come onto hands and knees. Round the back upward, then lower it. Repeat 10 times. Do not strain the abdomen.",
                "video": "videos/cat-cow-pregnancy.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "हाथों और घुटनों के बल आएँ। पीठ ऊपर की ओर गोल करें, फिर नीचे लाएँ। 10 बार करें। पेट पर ज़ोर न डालें।"
            },
            {
                "name": "Side Lying Leg Lift (Pregnancy)",
                "steps": "Lie on your side and lift the upper leg. Lower it slowly. Repeat 10 times on each side.",
                "video": "videos/side-lying-leg-lift-pregnancy.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "करवट लेकर लेटें और ऊपर वाला पैर उठाएँ। धीरे-धीरे नीचे लाएँ। हर ओर 10 बार करें।"
            },
            {
                "name": "Diaphragm Breathing (Baby)",
                "steps": "Sit and breathe in through the nose. Let the abdomen rise while the chest stays relaxed. Take 10 slow breaths.",
                "video": "videos/diaphragm-breathing-baby.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बैठकर नाक से साँस लें। पेट ऊपर उठने दें और सीना ढीला रखें। 10 धीमी साँसें लें।"
            },
            {
                "name": "Wall Squat Small (Pregnancy)",
                "steps": "Hold a wall and squat slightly. Keep the knees behind the toes. Repeat 8 times. Stop if dizziness occurs.",
                "video": "videos/wall-squat-small-pregnancy.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "दीवार पकड़कर थोड़ा बैठने जैसी स्थिति में जाएँ। घुटने पैर की उँगलियों के पीछे रखें। 8 बार करें। चक्कर आए तो रोक दें।"
            },
            {
                "name": "Calf Stretch Wall (Pregnancy)",
                "steps": "Hold a wall with one leg behind. Keep the heel on the floor and feel the stretch. Hold for 20 seconds on each side.",
                "video": "videos/calf-stretch-wall-pregnancy.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "एक पैर पीछे रखकर दीवार पकड़ें। एड़ी ज़मीन पर रखें और खिंचाव महसूस करें। हर ओर 20 सेकंड रोकें।"
            },
            {
                "name": "Postnatal Tummy Draw",
                "steps": "Lie down and draw the abdomen inward. Keep breathing and hold for 5 seconds. Repeat 10 times.",
                "video": "videos/postnatal-tummy-draw.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "लेटकर पेट अंदर खींचें। साँस लेते रहें और 5 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Heel Slide (Postnatal)",
                "steps": "Lie down and slide the heel to bend the knee. Straighten slowly. Repeat 10 times on each side.",
                "video": "videos/heel-slide-postnatal.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "लेटकर एड़ी सरकाकर घुटना मोड़ें। धीरे-धीरे सीधा करें। हर ओर 10 बार करें।"
            },
            {
                "name": "Short Frequent Walk",
                "steps": "Walk slowly at home for 5 minutes. Repeat several times a day. Inform the doctor if bleeding or pain increases.",
                "video": "videos/short-frequent-walk.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "घर में 5 मिनट धीरे-धीरे चलें। दिन में कई बार करें। खून आए या दर्द बढ़े तो डॉक्टर को बताएँ।"
            },
            {
                "name": "Seated Pelvic Floor Squeeze",
                "steps": "Sit and tighten the pelvic floor muscles. Hold for 5 seconds, then relax fully. Repeat 10 times.",
                "video": "videos/seated-pelvic-floor-squeeze.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बैठकर पेल्विक फ्लोर की मांसपेशियाँ कसें। 5 सेकंड रोकें, फिर पूरी तरह ढीला छोड़ें। 10 बार करें।"
            }
        ],
        "Buzurg / Frailty Simple": [
            {
                "name": "Chair Stand (Hands)",
                "steps": "Hold the chair arms. Stand up and sit down slowly. Repeat 5-8 times.",
                "video": "videos/chair-stand-hands.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी के बाजू पकड़ें। धीरे-धीरे खड़े हों और बैठें। 5-8 बार करें।"
            },
            {
                "name": "Seated Knee Lift",
                "steps": "Sit on a chair. Lift one knee and lower it. Repeat 10 times on each side.",
                "video": "videos/seated-knee-lift.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पर बैठें। एक घुटना उठाएँ और नीचे लाएँ। हर ओर 10 बार करें।"
            },
            {
                "name": "Heel Toe Rocking (Chair)",
                "steps": "Sit and raise the heels. Then raise the toes. Repeat 15 times.",
                "video": "videos/heel-toe-rocking-chair.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बैठकर एड़ियाँ उठाएँ। फिर पैर की उँगलियाँ उठाएँ। 15 बार करें।"
            },
            {
                "name": "Standing March (Counter)",
                "steps": "Hold a counter. March slowly on the spot. Continue for 1 minute.",
                "video": "videos/standing-march-counter.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "काउंटर पकड़ें। एक ही जगह धीरे-धीरे कदम उठाएँ। 1 मिनट करें।"
            },
            {
                "name": "Side Step (Counter)",
                "steps": "Hold a counter and step to the side. Return to the starting position. Repeat 8 times on each side.",
                "video": "videos/side-step-counter.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "काउंटर पकड़कर बगल में कदम लें। शुरू की जगह पर वापस आएँ। हर ओर 8 बार करें।"
            },
            {
                "name": "Reach and Return",
                "steps": "Stand holding a chair. Reach one hand forward and return. Repeat 8 times on each side. Do not fall.",
                "video": "videos/reach-and-return.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पकड़कर खड़े हों। एक हाथ आगे बढ़ाएँ और वापस लाएँ। हर ओर 8 बार करें। गिरने से बचें।"
            },
            {
                "name": "Sit Tall Breathing",
                "steps": "Sit upright. Take slow, deep breaths. Take 10 breaths.",
                "video": "videos/sit-tall-breathing.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "सीधे बैठें। धीमी और गहरी साँस लें। 10 साँसें लें।"
            },
            {
                "name": "Indoor Short Walk",
                "steps": "Walk at home with support. Walk for 5 minutes with rest breaks. Sit down if dizziness occurs.",
                "video": "videos/indoor-short-walk.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "सहारे के साथ घर में चलें। आराम के साथ 5 मिनट चलें। चक्कर आए तो बैठ जाएँ।"
            }
        ],
        "Pain / CRPS / Rheumatology Simple": [
            {
                "name": "Gentle Joint Circles",
                "steps": "Move the painful joint in small circles. Do not force. Repeat 10 times in each direction.",
                "video": "videos/gentle-joint-circles.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "दर्द वाले जोड़ को छोटे-छोटे घेरों में घुमाएँ। ज़बरदस्ती न करें। हर दिशा में 10 बार करें।"
            },
            {
                "name": "Warm Water Hand Movement",
                "steps": "Place the hand in warm water. Open and close the fingers. Continue for 5 minutes. The water should not be too hot.",
                "video": "videos/warm-water-hand-movement.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "हाथ गुनगुने पानी में रखें। उँगलियाँ खोलें और बंद करें। 5 मिनट करें। पानी ज़्यादा गर्म न हो।"
            },
            {
                "name": "Mirror Hand Movement",
                "steps": "Place a mirror in the middle. Move the unaffected hand and watch it in the mirror. Continue slowly for 5 minutes.",
                "video": "videos/mirror-hand-movement.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बीच में शीशा रखें। ठीक वाले हाथ को हिलाएँ और शीशे में देखें। धीरे-धीरे 5 मिनट करें।"
            },
            {
                "name": "Soft Cloth Desensitise",
                "steps": "Touch the painful area with a soft cloth. Keep it gentle. Do not force. Continue for 2 minutes. Stop if symptoms increase.",
                "video": "videos/soft-cloth-desensitise.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "दर्द वाली जगह को मुलायम कपड़े से छुएँ। हल्का रखें। ज़बरदस्ती न करें। 2 मिनट करें। तकलीफ़ बढ़े तो रोक दें।"
            },
            {
                "name": "Tendon Glide Fingers",
                "steps": "Straighten the fingers. Make a hook, then a fist. Repeat 10 times.",
                "video": "videos/tendon-glide-fingers.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "उँगलियाँ सीधी करें। हुक जैसी स्थिति बनाएँ, फिर मुट्ठी बनाएँ। 10 बार करें।"
            },
            {
                "name": "Shoulder Blade Squeeze Gentle",
                "steps": "Pull the shoulder blades backward. Hold for 3 seconds. Repeat 10 times.",
                "video": "videos/shoulder-blade-squeeze-gentle.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कंधे की हड्डियों को पीछे खींचें। 3 सेकंड रोकें। 10 बार करें।"
            },
            {
                "name": "Neck Side Tilt Small",
                "steps": "Tilt the ear toward the shoulder. Keep the movement small. Do not force. Repeat 8 times on each side.",
                "video": "videos/neck-side-tilt-small.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कान को कंधे की ओर झुकाएँ। हलचल छोटी रखें। ज़बरदस्ती न करें। हर ओर 8 बार करें।"
            },
            {
                "name": "Seated Hip March (RA)",
                "steps": "Sit on a chair. Lift one knee, then the other. Repeat 10 times on each side. Rest if swelling increases.",
                "video": "videos/seated-hip-march-ra.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पर बैठें। एक घुटना उठाएँ, फिर दूसरा। हर ओर 10 बार करें। सूजन बढ़े तो आराम करें।"
            },
            {
                "name": "Ankle Circles (Chair)",
                "steps": "Sit and move the ankle in circles. Move in both directions. Repeat 10 times on each side.",
                "video": "videos/ankle-circles-chair.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बैठकर टखने को घेरों में घुमाएँ। दोनों दिशाओं में घुमाएँ। हर ओर 10 बार करें।"
            },
            {
                "name": "Relaxation Breathing (Pain)",
                "steps": "Close the eyes and breathe slowly. Relax the body while breathing out. Continue for 2 minutes.",
                "video": "videos/relaxation-breathing-pain.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "आँखें बंद करके धीरे-धीरे साँस लें। साँस छोड़ते हुए शरीर ढीला छोड़ें। 2 मिनट करें।"
            }
        ],
        "Amputation, Burns, Swelling, Diabetic Foot": [
            {
                "name": "Residual Limb Hip Stretch",
                "steps": "Lie face down or stand with support. Move the hip backward and feel the stretch. Hold for 20 seconds. Repeat 3 times.",
                "video": "videos/residual-limb-hip-stretch.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "पेट के बल लेटें या सहारे के साथ खड़े हों। कूल्हे को पीछे ले जाएँ और खिंचाव महसूस करें। 20 सेकंड रोकें। 3 बार करें।"
            },
            {
                "name": "Residual Limb Knee Press",
                "steps": "Place a towel under the knee. Press downward for 5 seconds. Repeat 10 times.",
                "video": "videos/residual-limb-knee-press.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "घुटने के नीचे तौलिया रखें। 5 सेकंड नीचे दबाएँ। 10 बार करें।"
            },
            {
                "name": "Stump Desensitise Towel",
                "steps": "Rub gently with a towel. Increase pressure gradually. Continue for 2 minutes. Do not use on a wound.",
                "video": "videos/stump-desensitise-towel.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "तौलिए से धीरे-धीरे रगड़ें। दबाव धीरे-धीरे बढ़ाएँ। 2 मिनट करें। घाव पर न करें।"
            },
            {
                "name": "Balance Standing (Amputee Support)",
                "steps": "Stand holding a counter. Bring weight equally to both sides. Continue for 1 minute. Keep someone nearby.",
                "video": "videos/balance-standing-amputee-support.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "काउंटर पकड़कर खड़े हों। वज़न दोनों ओर बराबर लाएँ। 1 मिनट करें। किसी को पास रखें।"
            },
            {
                "name": "Seated Trunk Turn",
                "steps": "Sit on a chair. Turn the body to one side. Repeat 8 times on each side.",
                "video": "videos/seated-trunk-turn.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "कुर्सी पर बैठें। शरीर एक ओर घुमाएँ। हर ओर 8 बार करें।"
            },
            {
                "name": "Scar Stretch Gentle",
                "steps": "Stretch the scar area gently. Stop if pain is severe. Hold for 20 seconds. Repeat 3 times. Ask the doctor about cream.",
                "video": "videos/scar-stretch-gentle.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "निशान वाली जगह को धीरे-धीरे खींचें। तेज़ दर्द हो तो रोक दें। 20 सेकंड रोकें। 3 बार करें। क्रीम के बारे में डॉक्टर से पूछें।"
            },
            {
                "name": "Finger Spread (Burns)",
                "steps": "Spread the fingers apart. Then close them. Repeat 15 times. Keep the hand raised to reduce swelling.",
                "video": "videos/finger-spread-burns.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "उँगलियाँ फैलाएँ। फिर बंद करें। 15 बार करें। सूजन कम करने के लिए हाथ ऊपर रखें।"
            },
            {
                "name": "Arm Elevation Pump",
                "steps": "Rest the arm raised on a pillow. Open and close the fist. Repeat 20 times.",
                "video": "videos/arm-elevation-pump.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बाँह तकिए पर ऊपर रखकर आराम दें। मुट्ठी खोलें और बंद करें। 20 बार करें।"
            },
            {
                "name": "Leg Elevation Ankle Pump",
                "steps": "Rest the leg raised on a pillow. Move the ankle up and down. Repeat 30 times.",
                "video": "videos/leg-elevation-ankle-pump.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "पैर तकिए पर ऊपर रखकर आराम दें। टखना ऊपर-नीचे करें। 30 बार करें।"
            },
            {
                "name": "Toe Spread (Diabetic Foot)",
                "steps": "Spread the toes apart. Then relax. Repeat 15 times. Check for wounds.",
                "video": "videos/toe-spread-diabetic-foot.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "पैर की उँगलियाँ फैलाएँ। फिर ढीला छोड़ें। 15 बार करें। घाव की जाँच करें।"
            },
            {
                "name": "Foot Inspection Routine",
                "steps": "Inspect the soles daily with a mirror. Inform the doctor if redness or a wound is present. Do not walk barefoot.",
                "video": "videos/foot-inspection-routine.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "रोज़ शीशे से पैर के तलवे देखें। लालिमा या घाव हो तो डॉक्टर को बताएँ। नंगे पैर न चलें।"
            },
            {
                "name": "Seated Foot Circles",
                "steps": "Sit and move the foot in circles. Move in both directions. Repeat 10 times on each side.",
                "video": "videos/seated-foot-circles.mp4",
                "level": "Easy",
                "simple": true,
                "steps_hi": "बैठकर पैर को घेरों में घुमाएँ। दोनों दिशाओं में घुमाएँ। हर ओर 10 बार करें।"
            }
        ]
    },
    "Women Health": {
        "Pregnancy — First Trimester": [
            {
                "name": "Seated Pelvic Rocking (Pregnancy)",
                "steps": "Sit tall on a firm chair with feet flat and hands on thighs, then gently rock the pelvis forward to arch the lower back slightly and backward to round it, moving slowly with your breath. Do 10–12 slow rocks for 2 sets. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/seated-pelvic-rocking-pregnancy.mp4",
                "steps_hi": "मज़बूत कुर्सी पर पैर ज़मीन पर रखकर और हाथ जाँघों पर रखकर सीधे बैठें, फिर साँस के साथ धीरे-धीरे पेल्विस को आगे की ओर झुकाकर कमर को हल्का सा मोड़ें और पीछे की ओर झुकाकर गोल करें। 10–12 धीमी रॉकिंग के 2 सेट करें। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Prenatal Hip Circles Standing",
                "steps": "Stand with feet hip-width apart, knees soft and hands on your hips, holding a chair for balance if needed, and draw slow wide circles with your hips like a hula hoop. Do 8 circles each direction for 2 sets, breathing normally. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/prenatal-hip-circles-standing.mp4",
                "steps_hi": "पैरों को कूल्हों की चौड़ाई पर रखकर, घुटने हल्के मोड़कर और हाथ कूल्हों पर रखकर खड़े हों, ज़रूरत हो तो संतुलन के लिए कुर्सी पकड़ें, और कूल्हों से हूला हूप की तरह धीरे-धीरे बड़े गोले बनाएँ। हर दिशा में 8 गोले, 2 सेट करें और सामान्य रूप से साँस लें। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Neck Shoulder Release (Pregnancy)",
                "steps": "Sit tall with feet flat, gently tilt your head toward one shoulder while lifting and rolling both shoulders up, back and down in a slow circle. Do 8 slow shoulder rolls each direction, keeping the neck stretch mild and pain-free. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/neck-shoulder-release-pregnancy.mp4",
                "steps_hi": "पैर ज़मीन पर रखकर सीधे बैठें, सिर को धीरे से एक कंधे की ओर झुकाएँ और दोनों कंधों को ऊपर उठाकर पीछे और नीचे की ओर धीरे-धीरे गोले में घुमाएँ। हर दिशा में 8 धीमे शोल्डर रोल करें, गर्दन का खिंचाव हल्का और बिना दर्द के रखें। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Seated Ankle Circles (Pregnancy)",
                "steps": "Sit tall on a chair, straighten one leg slightly off the floor and slowly circle the foot from the ankle in a full round movement. Do 10 circles each direction on each foot to help circulation and reduce swelling. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/seated-ankle-circles-pregnancy.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें, एक पैर को ज़मीन से हल्का ऊपर उठाकर सीधा करें और टखने से पैर को धीरे-धीरे पूरे गोले में घुमाएँ। रक्त संचार बेहतर करने और सूजन कम करने के लिए हर पैर से हर दिशा में 10 गोले बनाएँ। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Gentle March in Place (Pregnancy)",
                "steps": "Stand tall holding a counter or chair for support and march gently on the spot, lifting each knee only to a comfortable height while breathing steadily. March for 1–2 minutes, rest, and repeat 3–4 times at a pace where you can still talk. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/gentle-march-in-place-pregnancy.mp4",
                "steps_hi": "सहारे के लिए काउंटर या कुर्सी पकड़कर सीधे खड़े हों और जगह पर धीरे-धीरे मार्च करें, हर घुटने को केवल आरामदायक ऊँचाई तक उठाएँ और स्थिर साँस लें। 1–2 मिनट मार्च करें, आराम करें और इतनी गति से 3–4 बार दोहराएँ कि आप बात भी कर सकें। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            }
        ],
        "Pregnancy — Second Trimester": [
            {
                "name": "Side Lying Clamshell (Pregnancy)",
                "steps": "Lie on your side with head on a pillow, knees bent and feet together, then open the top knee upward like a clamshell without rolling your pelvis back. Do 10–12 slow lifts each side for 2 sets, lowering with control; side-lying avoids lying flat on your back. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/side-lying-clamshell-pregnancy.mp4",
                "steps_hi": "सिर तकिए पर रखकर करवट लेटें, घुटने मोड़ें और पैर साथ रखें, फिर पेल्विस को पीछे घुमाए बिना ऊपर वाले घुटने को सीपी की तरह ऊपर खोलें। हर तरफ़ 10–12 धीमी लिफ्ट के 2 सेट करें और नियंत्रण से नीचे लाएँ; करवट लेटने से पीठ के बल सीधा लेटने से बचा जा सकता है। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Standing Glute Kickback Support (Pregnancy)",
                "steps": "Stand holding a chair, keep your trunk tall and slowly move one straight leg backward from the hip, squeezing the buttock without arching your back. Do 10–12 kickbacks each leg for 2 sets, returning the foot down with control. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/standing-glute-kickback-support-pregnancy.mp4",
                "steps_hi": "कुर्सी पकड़कर खड़े हों, धड़ सीधा रखें और एक सीधे पैर को कूल्हे से धीरे-धीरे पीछे ले जाएँ, कमर मोड़े बिना नितंब को कसें। हर पैर से 10–12 किकबैक के 2 सेट करें और पैर को नियंत्रण से नीचे लाएँ। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Seated Figure-4 Stretch (Pregnancy)",
                "steps": "Sit tall on a chair, place one ankle over the opposite knee to make a figure-4, then gently press the top knee down or lean forward slightly from the hips until you feel a mild buttock stretch. Hold 20–30 seconds each side and repeat 2–3 times, without bouncing. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/seated-figure-4-stretch-pregnancy.mp4",
                "steps_hi": "कुर्सी पर सीधे बैठें, एक टखने को दूसरे घुटने पर रखकर फ़िगर-4 बनाएँ, फिर ऊपर वाले घुटने को धीरे से नीचे दबाएँ या कूल्हों से हल्का आगे झुकें जब तक नितंब में हल्का खिंचाव महसूस हो। हर तरफ़ 20–30 सेकंड रोकें और बिना उछाले 2–3 बार दोहराएँ। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Seated Thoracic Rotation (Pregnancy)",
                "steps": "Sit tall with feet flat and arms crossed over your chest, then slowly rotate your upper body to one side keeping your hips facing forward, and return to centre. Do 8 rotations each side for 2 sets, moving only as far as comfortable. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/seated-thoracic-rotation-pregnancy.mp4",
                "steps_hi": "पैर ज़मीन पर रखकर और बाँहें छाती पर क्रॉस करके सीधे बैठें, फिर कूल्हों को आगे की ओर स्थिर रखते हुए ऊपरी शरीर को धीरे से एक तरफ़ घुमाएँ और बीच में वापस आएँ। हर तरफ़ 8 रोटेशन के 2 सेट करें, केवल उतना ही घुमाएँ जितना आरामदायक हो। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Mini Lunge Support (Pregnancy)",
                "steps": "Stand in a short split stance holding a counter or chair, bend both knees a little to lower straight down, then push through the front foot to stand tall again. Do 8–10 mini lunges each leg for 2 sets, keeping the movement small and pain-free. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/mini-lunge-support-pregnancy.mp4",
                "steps_hi": "काउंटर या कुर्सी पकड़कर छोटे स्प्लिट स्टांस में खड़े हों, दोनों घुटने हल्के मोड़कर सीधे नीचे उतरें, फिर आगे वाले पैर से धक्का देकर फिर सीधे खड़े हो जाएँ। हर पैर से 8–10 मिनी लंज के 2 सेट करें, गति छोटी और बिना दर्द के रखें। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            }
        ],
        "Pregnancy — Third Trimester / Labour Taiyaari": [
            {
                "name": "Deep Squat Hold Support (Pregnancy)",
                "steps": "Hold a counter or sturdy chair, place feet wide with toes turned out, and lower into a deep squat with heels down as far as comfortable, keeping your chest lifted. Hold 20–30 seconds while breathing slowly, stand up with support, and repeat 3–5 times; skip this if your doctor has advised against squatting. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/deep-squat-hold-support-pregnancy.mp4",
                "steps_hi": "काउंटर या मज़बूत कुर्सी पकड़ें, पैर चौड़े रखकर पंजे बाहर की ओर करें, और एड़ियाँ ज़मीन पर रखते हुए आरामदायक गहराई तक डीप स्क्वाट में उतरें, छाती ऊपर रखें। धीरे साँस लेते हुए 20–30 सेकंड रोकें, सहारे से खड़े हों और 3–5 बार दोहराएँ; अगर डॉक्टर ने स्क्वाट करने से मना किया हो तो यह न करें। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Prenatal Butterfly Sitting",
                "steps": "Sit on the floor or bed with back supported, soles of the feet together and knees falling open, gently pressing the knees down with your hands as you breathe out. Hold 30–60 seconds and repeat 3–4 times, keeping the stretch mild and never forcing the knees. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/prenatal-butterfly-sitting.mp4",
                "steps_hi": "पीठ को सहारा देकर फ़र्श या बिस्तर पर बैठें, पैरों के तलवे साथ जोड़ें और घुटने खुलने दें, साँस छोड़ते हुए हाथों से घुटनों को धीरे से नीचे दबाएँ। 30–60 सेकंड रोकें और 3–4 बार दोहराएँ, खिंचाव हल्का रखें और घुटनों को कभी ज़बरदस्ती न दबाएँ। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Pelvic Floor Relaxation Breathing (Labour)",
                "steps": "Lie on your left side with a pillow between your knees and one hand on your belly; breathe in slowly letting the belly and pelvic floor soften and drop, then breathe out long and slow without squeezing. Practise for 2–3 minutes, learning to fully relax the pelvic floor for labour. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/pelvic-floor-relaxation-breathing-labour.mp4",
                "steps_hi": "बाईं करवट लेटें, घुटनों के बीच तकिया रखें और एक हाथ पेट पर रखें; धीरे साँस अंदर लें और पेट व पेल्विक फ़्लोर को नरम होकर ढीला छोड़ें, फिर बिना कसे लंबी धीमी साँस बाहर छोड़ें। 2–3 मिनट अभ्यास करें और प्रसव के लिए पेल्विक फ़्लोर को पूरी तरह ढीला छोड़ना सीखें। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Hands Knees Hip Sway (Labour)",
                "steps": "Come onto hands and knees on a mat with wrists under shoulders and knees under hips, then slowly sway your hips side to side and in small circles while breathing out long and slow. Continue for 1–2 minutes during practice or between contractions, resting in child's pose whenever needed. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/hands-knees-hip-sway-labour.mp4",
                "steps_hi": "मैट पर हाथों और घुटनों के बल आएँ, कलाई कंधों के नीचे और घुटने कूल्हों के नीचे रखें, फिर लंबी धीमी साँस छोड़ते हुए कूल्हों को धीरे-धीरे इधर-उधर और छोटे गोलों में हिलाएँ। अभ्यास के दौरान या संकुचनों के बीच 1–2 मिनट जारी रखें और ज़रूरत पड़ने पर चाइल्ड पोज़ में आराम करें। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Birth Breathing Practice",
                "steps": "Sit tall on a birth ball or chair with feet flat and hands on your knees or belly; breathe in slowly through the nose, then breathe out long and slow through soft lips as if blowing out a candle, letting the pelvic floor relax. Practise 6–8 slow breaths, resting normally between rounds, so this pattern is ready for contractions. Stop and seek medical advice if there is bleeding, pain, dizziness, contractions, fluid leak or reduced baby movement.",
                "video": "videos/birth-breathing-practice.mp4",
                "steps_hi": "बर्थ बॉल या कुर्सी पर पैर ज़मीन पर रखकर और हाथ घुटनों या पेट पर रखकर सीधे बैठें; नाक से धीरे साँस अंदर लें, फिर मोमबत्ती बुझाने की तरह नरम होंठों से लंबी धीमी साँस बाहर छोड़ें और पेल्विक फ़्लोर को ढीला छोड़ें। 6–8 धीमी साँसों का अभ्यास करें, बीच में सामान्य आराम करें, ताकि यह तरीका संकुचनों के लिए तैयार रहे। अगर रक्तस्राव, दर्द, चक्कर, संकुचन (कॉन्ट्रैक्शन), पानी का रिसाव हो या बच्चे की हलचल कम लगे तो रुकें और डॉक्टर की सलाह लें।"
            }
        ],
        "Postnatal — Normal Delivery, Week-wise": [
            {
                "name": "Postnatal Breathing Activation (Day 1)",
                "steps": "Lie on your back with knees bent or sit supported, place one hand on your lower tummy, breathe in gently so the tummy rises, then breathe out slowly drawing the lower tummy in very gently as if hugging the baby inside. Do 5–8 slow breaths, 3–4 times a day from day 1, keeping it pain-free and never holding your breath. Stop and seek medical advice if there is heavy bleeding, pain, dizziness, fever or the stitches pull or hurt.",
                "video": "videos/postnatal-breathing-activation-day-1.mp4",
                "steps_hi": "घुटने मोड़कर पीठ के बल लेटें या सहारे से बैठें, एक हाथ पेट के निचले हिस्से पर रखें, धीरे साँस अंदर लें जिससे पेट ऊपर उठे, फिर धीरे साँस बाहर छोड़ते हुए निचले पेट को बहुत हल्के से अंदर खींचें जैसे अंदर बच्चे को गले लगा रही हों। पहले दिन से दिन में 3–4 बार 5–8 धीमी साँसें लें, बिना दर्द के रखें और साँस कभी न रोकें। अगर ज़्यादा रक्तस्राव, दर्द, चक्कर, बुखार हो या टाँके खिंचें या दुखें तो रुकें और डॉक्टर की सलाह लें।"
            },
            {
                "name": "Pelvic Floor Activation (Week 1)",
                "steps": "Lying on your back with knees bent, gently squeeze and lift the pelvic floor as if stopping urine, hold 3-5 seconds, then fully relax; repeat 8-10 times, 2-3 times a day. Breathe normally and keep buttocks and thighs relaxed. Stop and seek medical advice if bleeding increases, pain worsens, or you feel heaviness or leaking.",
                "video": "videos/pelvic-floor-activation-week-1.mp4",
                "steps_hi": "घुटने मोड़कर पीठ के बल लेटें, पेशाब रोकने की तरह पेल्विक फ्लोर को हल्के से दबाकर ऊपर उठाएँ, 3-5 सेकंड रोकें, फिर पूरी तरह ढीला छोड़ें; 8-10 बार दोहराएँ, दिन में 2-3 बार। सामान्य साँस लें और नितंब व जाँघें ढीली रखें। अगर खून बहना बढ़े, दर्द बढ़े, या भारीपन या पेशाब लीक महसूस हो तो रुकें और डॉक्टर से सलाह लें।"
            },
            {
                "name": "Glute Squeeze (Postnatal)",
                "steps": "Lying with knees bent and feet flat, squeeze both buttocks together, hold 5 seconds, then relax; repeat 10 times for 2 sets. Keep breathing and do not arch your back or hold your breath. Stop if pain increases, bleeding increases, or you feel pelvic heaviness.",
                "video": "videos/glute-squeeze-postnatal.mp4",
                "steps_hi": "घुटने मोड़कर और पैर फर्श पर रखकर लेटें, दोनों नितंबों को एक साथ दबाएँ, 5 सेकंड रोकें, फिर ढीला छोड़ें; 10 बार, 2 सेट करें। साँस लेते रहें, कमर न मोड़ें और साँस न रोकें। अगर दर्द बढ़े, खून बहना बढ़े या पेल्विस में भारीपन महसूस हो तो रुक जाएँ।"
            },
            {
                "name": "Standing March (Postnatal Week 2)",
                "steps": "Stand tall holding a chair or counter for support and march slowly in place, lifting each knee only to a comfortable height for 30-60 seconds, resting as needed. Keep breathing and stand tall without leaning. Stop if bleeding increases, you feel heaviness or leaking, dizziness, or pain.",
                "video": "videos/standing-march-postnatal-week-2.mp4",
                "steps_hi": "कुर्सी या काउंटर का सहारा लेकर सीधे खड़े हों और धीरे-धीरे जगह पर मार्च करें, हर घुटना आरामदायक ऊँचाई तक उठाएँ, 30-60 सेकंड तक, ज़रूरत पर आराम करें। साँस लेते रहें और झुके बिना सीधे खड़े रहें। अगर खून बहना बढ़े, भारीपन या लीक महसूस हो, चक्कर आए या दर्द हो तो रुक जाएँ।"
            },
            {
                "name": "Bridge (Postnatal Week 4)",
                "steps": "Lying with knees bent, breathe out, squeeze the pelvic floor and lift your hips until shoulders, hips and knees form a line, hold 3-5 seconds, then lower slowly; repeat 8-12 times. Keep ribs down and do not arch your back. Stop if you feel heaviness, leaking, pain, or bleeding increases.",
                "video": "videos/bridge-postnatal-week-4.mp4",
                "steps_hi": "घुटने मोड़कर लेटें, साँस छोड़ते हुए पेल्विक फ्लोर दबाएँ और कूल्हे उठाएँ जब तक कंधे, कूल्हे और घुटने एक रेखा में न आ जाएँ, 3-5 सेकंड रोकें, फिर धीरे-धीरे नीचे लाएँ; 8-12 बार दोहराएँ। पसलियाँ नीचे रखें और कमर न मोड़ें। भारीपन, लीक, दर्द महसूस हो या खून बहना बढ़े तो रुक जाएँ।"
            },
            {
                "name": "Core Marching Lying (Postnatal Week 6)",
                "steps": "Lying with knees bent, breathe out and gently draw in the lower tummy, then lift one foot a little like marching while keeping your pelvis still; alternate sides for 6-8 repetitions each. Keep the tummy flat with no doming and keep breathing. Stop if you see doming, feel heaviness or leaking, pain, or bleeding increases.",
                "video": "videos/core-marching-lying-postnatal-week-6.mp4",
                "steps_hi": "घुटने मोड़कर लेटें, साँस छोड़ते हुए पेट के निचले हिस्से को हल्के से अंदर खींचें, फिर पेल्विस को स्थिर रखते हुए मार्च की तरह एक पैर थोड़ा उठाएँ; बारी-बारी से हर तरफ 6-8 बार करें। पेट सपाट रखें, उभार (डोमिंग) न आने दें और साँस लेते रहें। अगर पेट पर उभार दिखे, भारीपन या लीक महसूस हो, दर्द हो या खून बहना बढ़े तो रुक जाएँ।"
            }
        ],
        "Postnatal — C-Section Recovery": [
            {
                "name": "C-Section Scar Breathing Support",
                "steps": "Sit half-reclined with pillows behind your back and hold a pillow gently over your scar with both hands. Breathe in slowly so the tummy rises under the pillow, then breathe out slowly; repeat 5-10 breaths, several times a day. Stop and seek medical advice if scar pain increases, the scar opens or leaks, you have fever, or bleeding increases.",
                "video": "videos/c-section-scar-breathing-support.mp4",
                "steps_hi": "पीछे तकिए लगाकर आधा लेटकर बैठें और दोनों हाथों से घाव (स्कार) के ऊपर हल्के से तकिया पकड़ें। धीरे-धीरे साँस अंदर लें ताकि तकिए के नीचे पेट उठे, फिर धीरे-धीरे साँस छोड़ें; 5-10 साँसें दोहराएँ, दिन में कई बार। अगर स्कार का दर्द बढ़े, घाव खुले या रिसाव हो, बुखार हो या खून बहना बढ़े तो रुकें और डॉक्टर से सलाह लें।"
            },
            {
                "name": "C-Section Log Roll Bed Mobility",
                "steps": "Bend your knees, roll onto your side as one unit while supporting your scar with one hand, then push up with your arms and swing your legs down to sit on the bed edge. Move slowly and breathe out as you sit up; practise each time you get out of bed. Stop and seek help if scar pain is sharp, the scar opens, you feel dizzy, or bleeding increases.",
                "video": "videos/c-section-log-roll-bed-mobility.mp4",
                "steps_hi": "घुटने मोड़ें, एक हाथ से स्कार को सहारा देते हुए पूरे शरीर को एक साथ करवट पर घुमाएँ, फिर बाज़ुओं से धक्का देकर उठें और पैर नीचे लाकर बिस्तर के किनारे बैठें। धीरे-धीरे चलें और बैठते समय साँस छोड़ें; बिस्तर से उठते समय हर बार यही तरीका अपनाएँ। अगर स्कार में तेज़ दर्द हो, घाव खुले, चक्कर आए या खून बहना बढ़े तो रुकें और मदद लें।"
            },
            {
                "name": "C-Section Pillow Cough Support",
                "steps": "Sit upright and hug a pillow firmly over your scar before coughing, laughing or sneezing, leaning slightly forward as you cough. This support reduces pulling on the scar; repeat whenever needed. Seek medical advice if scar pain keeps increasing, the scar opens or leaks, you have fever, or coughing brings up blood.",
                "video": "videos/c-section-pillow-cough-support.mp4",
                "steps_hi": "सीधे बैठें और खाँसने, हँसने या छींकने से पहले स्कार के ऊपर तकिया कसकर पकड़ें, खाँसते समय थोड़ा आगे झुकें। यह सहारा स्कार पर खिंचाव कम करता है; ज़रूरत पड़ने पर हर बार करें। अगर स्कार का दर्द बढ़ता रहे, घाव खुले या रिसाव हो, बुखार हो या खाँसी में खून आए तो डॉक्टर से सलाह लें।"
            },
            {
                "name": "C-Section Walking Progression",
                "steps": "Walk upright for short, frequent walks, starting with a few minutes around the home and adding a little time each day as comfort allows, supporting the scar lightly if needed. Rest before you feel exhausted and keep breathing normally. Stop and seek advice if bleeding increases, scar pain worsens, you have fever, or you feel heaviness or leaking.",
                "video": "videos/c-section-walking-progression.mp4",
                "steps_hi": "सीधे खड़े होकर छोटी-छोटी, बार-बार सैर करें, घर में कुछ मिनट से शुरू करें और आराम के अनुसार हर दिन थोड़ा समय बढ़ाएँ, ज़रूरत हो तो स्कार को हल्का सहारा दें। थकने से पहले आराम करें और सामान्य साँस लें। अगर खून बहना बढ़े, स्कार का दर्द बढ़े, बुखार हो या भारीपन या लीक महसूस हो तो रुकें और सलाह लें।"
            },
            {
                "name": "C-Section Abdominal Activation (Week 3)",
                "steps": "Lying with knees bent and hands resting on the lower tummy, breathe out and gently draw the tummy in away from your hands, hold 3-5 seconds, then relax; repeat 8-10 times. Keep the movement gentle with no doming and keep breathing. Stop if scar pain increases, the scar opens, bleeding increases, or you feel heaviness.",
                "video": "videos/c-section-abdominal-activation-week-3.mp4",
                "steps_hi": "घुटने मोड़कर लेटें, हाथ पेट के निचले हिस्से पर रखें, साँस छोड़ते हुए पेट को हल्के से हाथों से दूर अंदर खींचें, 3-5 सेकंड रोकें, फिर ढीला छोड़ें; 8-10 बार दोहराएँ। हरकत हल्की रखें, पेट पर उभार न आने दें और साँस लेते रहें। अगर स्कार का दर्द बढ़े, घाव खुले, खून बहना बढ़े या भारीपन महसूस हो तो रुक जाएँ।"
            }
        ],
        "Diastasis Recti — Pet ki Muscle ka Gap": [
            {
                "name": "Heel Tap Diastasis Safe",
                "steps": "Lying with both legs in tabletop, breathe out, gently draw in the tummy and slowly tap one heel toward the floor, then return; alternate sides for 6-8 repetitions each. Keep the tummy flat with no doming and the back still; make the tap smaller if needed. Stop if you see doming, feel heaviness or leaking, or have pain.",
                "video": "videos/heel-tap-diastasis-safe.mp4",
                "steps_hi": "दोनों पैर टेबलटॉप स्थिति में रखकर लेटें, साँस छोड़ते हुए पेट हल्के से अंदर खींचें और धीरे-धीरे एक एड़ी फर्श की तरफ छुआएँ, फिर वापस लाएँ; बारी-बारी से हर तरफ 6-8 बार करें। पेट सपाट रखें, उभार न आने दें और कमर स्थिर रखें; ज़रूरत हो तो एड़ी कम नीचे ले जाएँ। अगर उभार दिखे, भारीपन या लीक महसूस हो या दर्द हो तो रुक जाएँ।"
            },
            {
                "name": "Dead Bug Diastasis Safe",
                "steps": "Lying with arms up and legs in tabletop, breathe out and slowly extend the opposite arm and leg only as far as the tummy stays flat, then return; alternate sides for 6-8 repetitions each. Move slowly with no doming and keep breathing throughout. Stop if doming appears, you feel heaviness or leaking, or back pain increases.",
                "video": "videos/dead-bug-diastasis-safe.mp4",
                "steps_hi": "बाज़ू ऊपर और पैर टेबलटॉप स्थिति में रखकर लेटें, साँस छोड़ते हुए विपरीत बाज़ू और पैर को उतना ही फैलाएँ जितना पेट सपाट रहे, फिर वापस लाएँ; बारी-बारी से हर तरफ 6-8 बार करें। धीरे-धीरे चलें, उभार न आने दें और पूरे समय साँस लेते रहें। अगर उभार आए, भारीपन या लीक महसूस हो या कमर दर्द बढ़े तो रुक जाएँ।"
            },
            {
                "name": "Side Plank Knees Diastasis",
                "steps": "Lie on your side on your forearm with knees bent, breathe out and lift the hips until the body forms a straight line from head to knees, hold 5-10 seconds, then lower; repeat 5-8 times each side. Keep the tummy flat with no doming and breathe normally. Stop if you see doming, feel heaviness or leaking, or shoulder or back pain increases.",
                "video": "videos/side-plank-knees-diastasis.mp4",
                "steps_hi": "करवट लेटकर बाज़ू के सहारे रहें, घुटने मोड़ें, साँस छोड़ते हुए कूल्हे उठाएँ जब तक शरीर सिर से घुटनों तक सीधी रेखा में न आ जाए, 5-10 सेकंड रोकें, फिर नीचे लाएँ; हर तरफ 5-8 बार दोहराएँ। पेट सपाट रखें, उभार न आने दें और सामान्य साँस लें। अगर उभार दिखे, भारीपन या लीक महसूस हो या कंधे या कमर का दर्द बढ़े तो रुक जाएँ।"
            },
            {
                "name": "Standing Band Press Diastasis",
                "steps": "Stand side-on to a band anchored at chest height, hold it at your chest, breathe out and press your hands straight forward without letting the trunk rotate, hold 2-3 seconds, then return; repeat 8-10 times each side. Keep hips and ribs facing forward with no tummy doming. Stop if doming appears, you feel heaviness or leaking, or pain increases.",
                "video": "videos/standing-band-press-diastasis.mp4",
                "steps_hi": "छाती की ऊँचाई पर बंधे बैंड के बगल में खड़े हों, बैंड छाती के पास पकड़ें, साँस छोड़ते हुए हाथ सीधे आगे दबाएँ बिना धड़ को घूमने दिए, 2-3 सेकंड रोकें, फिर वापस लाएँ; हर तरफ 8-10 बार दोहराएँ। कूल्हे और पसलियाँ आगे की ओर रखें, पेट पर उभार न आने दें। अगर उभार आए, भारीपन या लीक महसूस हो या दर्द बढ़े तो रुक जाएँ।"
            }
        ],
        "Pelvic Floor — Peshab Leak / Prolapse": [
            {
                "name": "Knack Before Cough Practice",
                "steps": "Sit tall and practise squeezing and lifting the pelvic floor first, then cough while holding the squeeze, and relax fully afterwards; repeat 5-8 times. Use this 'knack' before every real cough, sneeze or lift to prevent leaking. Stop and seek advice if leaking or heaviness worsens, or you have pain.",
                "video": "videos/knack-before-cough-practice.mp4",
                "steps_hi": "सीधे बैठें और पहले पेल्विक फ्लोर को दबाकर ऊपर उठाने का अभ्यास करें, फिर दबाव बनाए रखते हुए खाँसें, बाद में पूरी तरह ढीला छोड़ें; 5-8 बार दोहराएँ। लीक रोकने के लिए हर असली खाँसी, छींक या वज़न उठाने से पहले यह 'नैक' तकनीक अपनाएँ। अगर लीक या भारीपन बढ़े या दर्द हो तो रुकें और सलाह लें।"
            },
            {
                "name": "Bladder Urge Calming Squeeze",
                "steps": "When a strong urge comes, stop, sit or stand still, breathe slowly and do 5-6 quick pelvic floor squeezes until the urge wave passes, then walk calmly to the toilet. Practise this daily and do not rush or hover. Seek medical advice if leaking or heaviness worsens, you have pain or burning, fever, or blood in urine.",
                "video": "videos/bladder-urge-calming-squeeze.mp4",
                "steps_hi": "जब पेशाब की तेज़ इच्छा आए, रुक जाएँ, बैठे या खड़े स्थिर रहें, धीरे-धीरे साँस लें और इच्छा की लहर शांत होने तक पेल्विक फ्लोर के 5-6 तेज़ दबाव करें, फिर शांत होकर शौचालय जाएँ। रोज़ अभ्यास करें, जल्दबाज़ी न करें। अगर लीक या भारीपन बढ़े, दर्द या जलन हो, बुखार हो या पेशाब में खून आए तो डॉक्टर से सलाह लें।"
            },
            {
                "name": "Prolapse Hip Elevation Rest",
                "steps": "Lie on your back with two pillows under your hips so the pelvis is raised, knees bent and feet flat, and rest while breathing slowly for 5-10 minutes, 2-3 times a day. This eases heaviness or bulge feeling; get up slowly afterwards and stop and seek review if you have pain, bleeding or the bulge does not settle.",
                "video": "videos/prolapse-hip-elevation-rest.mp4",
                "steps_hi": "पीठ के बल लेटें और कूल्हों के नीचे दो तकिए रखकर पेल्विस को ऊँचा उठाएँ, घुटने मोड़कर पैर समतल रखें और धीरे-धीरे साँस लेते हुए 5-10 मिनट आराम करें, दिन में 2-3 बार। इससे भारीपन या उभार जैसा महसूस होना कम होता है; बाद में धीरे से उठें और दर्द, रक्तस्राव हो या उभार कम न हो तो रुककर डॉक्टर से सलाह लें।"
            },
            {
                "name": "Pelvic Floor Endurance Hold",
                "steps": "Sit tall and squeeze and lift the pelvic floor as if stopping urine and wind, holding steadily for up to 10 seconds while breathing normally, then relax fully; repeat 8-10 times. Keep buttocks and thighs relaxed, and stop if you feel pain, heaviness or bulge pressure increasing.",
                "video": "videos/pelvic-floor-endurance-hold.mp4",
                "steps_hi": "सीधे बैठें और पेशाब व हवा रोकने की तरह पेल्विक फ्लोर को कसकर ऊपर उठाएँ, सामान्य साँस लेते हुए 10 सेकंड तक स्थिर रखें, फिर पूरी तरह ढीला छोड़ें; 8-10 बार दोहराएँ। नितंब और जाँघें ढीली रखें, और दर्द, भारीपन या उभार का दबाव बढ़े तो रुक जाएँ।"
            },
            {
                "name": "Standing Pelvic Floor Lift",
                "steps": "Stand tall with one hand on your lower tummy, squeeze and lift the pelvic floor for 5 seconds, then relax completely; repeat 8-10 times. Breathe out gently as you lift and avoid holding your breath, stopping if heaviness, bulge or pain appears.",
                "video": "videos/standing-pelvic-floor-lift.mp4",
                "steps_hi": "एक हाथ निचले पेट पर रखकर सीधे खड़े हों, पेल्विक फ्लोर को कसकर 5 सेकंड ऊपर उठाएँ, फिर पूरी तरह ढीला छोड़ें; 8-10 बार दोहराएँ। उठाते समय धीरे से साँस छोड़ें और साँस न रोकें, भारीपन, उभार या दर्द हो तो रुक जाएँ।"
            }
        ],
        "PCOS": [
            {
                "name": "PCOS Brisk Walk Intervals",
                "steps": "Walk briskly for 1 minute so breathing is faster but you can still speak in short phrases, then walk easily for 2 minutes; repeat for 20-30 minutes total on most days. Wear supportive shoes, and slow down or stop if you feel chest pain, severe breathlessness or dizziness.",
                "video": "videos/pcos-brisk-walk-intervals.mp4",
                "steps_hi": "1 मिनट तेज़ चलें ताकि साँस तेज़ हो पर छोटे वाक्य बोल सकें, फिर 2 मिनट आसान गति से चलें; कुल 20-30 मिनट तक अधिकांश दिनों में दोहराएँ। सहायक जूते पहनें, और सीने में दर्द, तेज़ साँस फूलना या चक्कर आए तो धीरे करें या रुक जाएँ।"
            },
            {
                "name": "PCOS Chair Squat Strength",
                "steps": "Stand in front of a chair, sit back slowly until you lightly touch the seat, then push through your heels to stand; do 8-12 repetitions for 2-3 sets. Keep knees tracking over toes and chest lifted, and stop if you have sharp knee, hip or back pain or feel dizzy.",
                "video": "videos/pcos-chair-squat-strength.mp4",
                "steps_hi": "कुर्सी के सामने खड़े हों, धीरे से पीछे बैठकर सीट को हल्के से छुएँ, फिर एड़ियों से ज़ोर लगाकर खड़े हों; 8-12 बार, 2-3 सेट करें। घुटने पैरों की उँगलियों की दिशा में रखें और छाती उठी रखें, घुटने, कूल्हे या पीठ में तेज़ दर्द हो या चक्कर आए तो रुक जाएँ।"
            },
            {
                "name": "PCOS Band Row Strength",
                "steps": "Sit tall holding a resistance band anchored in front of you, pull your elbows back and squeeze the shoulder blades for 2 seconds, then return slowly; do 10-15 repetitions for 2-3 sets. Keep shoulders down away from ears, and stop if you feel shoulder, neck or back pain.",
                "video": "videos/pcos-band-row-strength.mp4",
                "steps_hi": "सामने बंधे रेजिस्टेंस बैंड को पकड़कर सीधे बैठें, कोहनियाँ पीछे खींचकर कंधों की हड्डियों को 2 सेकंड कसें, फिर धीरे से लौटें; 10-15 बार, 2-3 सेट करें। कंधे कानों से दूर नीचे रखें, और कंधे, गर्दन या पीठ में दर्द हो तो रुक जाएँ।"
            }
        ],
        "Menopause / Haddi Kamzori": [
            {
                "name": "Menopause Balance Support",
                "steps": "Stand beside a sturdy chair or counter with one hand lightly on it, lift one foot slightly and balance for up to 30 seconds, then change sides; repeat 3-4 times each side. Keep a support within reach at all times, and stop and sit down if you feel dizzy or unsteady.",
                "video": "videos/menopause-balance-support.mp4",
                "steps_hi": "मज़बूत कुर्सी या काउंटर के पास एक हाथ हल्के से उस पर रखकर खड़े हों, एक पैर थोड़ा उठाकर 30 सेकंड तक संतुलन बनाएँ, फिर दूसरी तरफ करें; हर तरफ 3-4 बार दोहराएँ। सहारा हमेशा पहुँच में रखें, और चक्कर आए या अस्थिर लगें तो रुककर बैठ जाएँ।"
            },
            {
                "name": "Osteoporosis Heel Drop",
                "steps": "Hold a counter for support, rise up onto your toes, then let your heels drop down with a small, controlled thud; repeat 10-15 times for 2 sets. Keep the drop small and knees soft, and avoid this exercise or stop if you have foot, ankle, knee or back pain, or feel dizzy.",
                "video": "videos/osteoporosis-heel-drop.mp4",
                "steps_hi": "काउंटर पकड़कर सहारा लें, पंजों पर ऊपर उठें, फिर एड़ियों को छोटे, नियंत्रित झटके के साथ नीचे गिरने दें; 10-15 बार, 2 सेट करें। गिराव छोटा रखें और घुटने ढीले रखें, पैर, टखने, घुटने या पीठ में दर्द हो या चक्कर आए तो यह व्यायाम न करें या रुक जाएँ।"
            },
            {
                "name": "Menopause Band Squat",
                "steps": "Place a loop band just above your knees, squat down slowly pressing knees gently out into the band, then stand; do 8-12 repetitions for 2-3 sets, holding support if needed. Keep heels down and back straight without rounding, and stop if you have knee or back pain or dizziness.",
                "video": "videos/menopause-band-squat.mp4",
                "steps_hi": "घुटनों के ठीक ऊपर लूप बैंड लगाएँ, घुटनों को बैंड में हल्के से बाहर दबाते हुए धीरे से स्क्वाट करें, फिर खड़े हों; ज़रूरत हो तो सहारा पकड़कर 8-12 बार, 2-3 सेट करें। एड़ियाँ नीचे और पीठ बिना झुकाए सीधी रखें, घुटने या पीठ में दर्द हो या चक्कर आए तो रुक जाएँ।"
            },
            {
                "name": "Spine Extension Osteoporosis Safe",
                "steps": "Lie face down with a small pillow under your hips, prop up gently on your forearms to lift the chest while keeping hips down, hold 5-10 seconds, then lower; repeat 6-10 times. Keep the movement pain-free and avoid rounding the back forward, stopping if back pain increases or you feel dizzy when getting up.",
                "video": "videos/spine-extension-osteoporosis-safe.mp4",
                "steps_hi": "कूल्हों के नीचे छोटा तकिया रखकर पेट के बल लेटें, कूल्हे नीचे रखते हुए बाजुओं के सहारे धीरे से छाती उठाएँ, 5-10 सेकंड रखें, फिर नीचे आएँ; 6-10 बार दोहराएँ। गति दर्द-रहित रखें और पीठ को आगे न झुकाएँ, पीठ दर्द बढ़े या उठते समय चक्कर आए तो रुक जाएँ।"
            }
        ],
        "Breastfeeding / Breast Surgery": [
            {
                "name": "Breastfeeding Neck Stretch",
                "steps": "Sit supported with your baby resting safely on a pillow, gently tilt one ear toward the shoulder with light hand pressure and hold 15-20 seconds, then change sides; repeat 2-3 times each side. Keep the stretch gentle with no pulling pain, and stop if you feel dizziness, arm tingling or neck pain.",
                "video": "videos/breastfeeding-neck-stretch.mp4",
                "steps_hi": "सहारे के साथ बैठें और बच्चे को तकिए पर सुरक्षित रखें, हल्के हाथ के दबाव से एक कान को कंधे की ओर झुकाकर 15-20 सेकंड रखें, फिर दूसरी तरफ करें; हर तरफ 2-3 बार दोहराएँ। खिंचाव हल्का रखें, खींचने वाला दर्द न हो, और चक्कर, बाजू में झुनझुनी या गर्दन दर्द हो तो रुक जाएँ।"
            },
            {
                "name": "Breastfeeding Shoulder Blade Squeeze",
                "steps": "Sit tall with your baby supported on a pillow, draw your elbows back and squeeze the shoulder blades together for 5 seconds, then relax; repeat 8-10 times. Keep shoulders down and breathe normally, stopping if you feel neck, shoulder or scar pain.",
                "video": "videos/breastfeeding-shoulder-blade-squeeze.mp4",
                "steps_hi": "बच्चे को तकिए पर सहारा देकर सीधे बैठें, कोहनियाँ पीछे खींचकर कंधों की हड्डियों को 5 सेकंड कसें, फिर ढीला छोड़ें; 8-10 बार दोहराएँ। कंधे नीचे रखें और सामान्य साँस लें, गर्दन, कंधे या निशान (स्कार) में दर्द हो तो रुक जाएँ।"
            },
            {
                "name": "Post Mastectomy Wall Climb",
                "steps": "Stand facing a wall and walk the fingers of the operated-side arm up the wall as high as comfortable, hold 5 seconds, then walk back down; repeat 5-8 times. Move only into a gentle stretch, and stop and seek advice if scar pain is sharp, the arm swells, or the wound pulls or opens.",
                "video": "videos/post-mastectomy-wall-climb.mp4",
                "steps_hi": "दीवार की ओर खड़े होकर ऑपरेशन वाली बाजू की उँगलियों को दीवार पर आरामदायक ऊँचाई तक ऊपर चलाएँ, 5 सेकंड रखें, फिर नीचे चलाएँ; 5-8 बार दोहराएँ। केवल हल्के खिंचाव तक जाएँ, और निशान में तेज़ दर्द हो, बाजू में सूजन आए या घाव खिंचे/खुले तो रुककर सलाह लें।"
            },
            {
                "name": "Post Mastectomy Shoulder Pendulum",
                "steps": "Lean forward supporting yourself with the other hand on a chair, let the operated-side arm hang relaxed and swing it in small gentle circles for 30-60 seconds each direction. Keep the movement small and pain-free, and stop if scar pain increases or the arm becomes swollen or heavy.",
                "video": "videos/post-mastectomy-shoulder-pendulum.mp4",
                "steps_hi": "दूसरे हाथ से कुर्सी का सहारा लेकर आगे झुकें, ऑपरेशन वाली बाजू को ढीला लटकाकर छोटे हल्के गोल घुमाव में हर दिशा में 30-60 सेकंड घुमाएँ। गति छोटी और दर्द-रहित रखें, और निशान का दर्द बढ़े या बाजू में सूजन/भारीपन आए तो रुक जाएँ।"
            },
            {
                "name": "Arm Drainage Elevation Breast Surgery",
                "steps": "Sit with the operated-side arm raised on pillows above heart level and gently stroke with the other hand from hand toward shoulder for 3-5 minutes, several times a day. Use very light pressure only, and seek medical advice promptly if arm swelling increases, or you notice redness, warmth, fever or scar pain.",
                "video": "videos/arm-drainage-elevation-breast-surgery.mp4",
                "steps_hi": "ऑपरेशन वाली बाजू को तकियों पर दिल के स्तर से ऊपर उठाकर बैठें और दूसरे हाथ से हाथ से कंधे की ओर 3-5 मिनट हल्के से सहलाएँ, दिन में कई बार। बहुत हल्का दबाव ही रखें, और बाजू की सूजन बढ़े, या लालिमा, गर्माहट, बुखार या निशान में दर्द हो तो तुरंत चिकित्सकीय सलाह लें।"
            }
        ]
    },
    "Pediatric": {
        "0-3 Mahine — Tummy Time Progression": [
            {
                "name": "Tummy Time Chest Lift (2-3 Month)",
                "steps": "Stay beside your baby and supervise at all times. Place your baby on the tummy on a firm mat with a toy in front. Encourage your baby to lift the head and chest and look at the toy, hold for 2-3 seconds, then rest. Repeat 5-8 times, 2-3 times a day. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/tummy-time-chest-lift-2-3-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को सख्त चटाई पर पेट के बल लिटाएँ और सामने खिलौना रखें। बच्चे को सिर और छाती उठाकर खिलौना देखने के लिए प्रोत्साहित करें, 2-3 सेकंड रोकें, फिर आराम दें। 5-8 बार करें, दिन में 2-3 बार। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Tummy Time Elbow Support (3 Month)",
                "steps": "Stay beside your baby and supervise at all times. Place your baby on the tummy with elbows under the shoulders and a toy in front. Let your baby push up on the forearms and reach one hand towards the toy. Hold 5-10 seconds, rest, and repeat 5-8 times. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/tummy-time-elbow-support-3-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को पेट के बल लिटाएँ, कोहनियाँ कंधों के नीचे रखें और सामने खिलौना रखें। बच्चे को बाँहों के सहारे ऊपर उठने और एक हाथ खिलौने की ओर बढ़ाने दें। 5-10 सेकंड रोकें, आराम दें और 5-8 बार दोहराएँ। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Side Lying Play Reach (0-3 Month)",
                "steps": "Stay beside your baby and supervise at all times. Lay your baby on one side on a mat with a small pillow under the head and support the back gently with your hand. Place a toy in front so your baby brings both hands together towards it. Play 1-2 minutes on each side. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/side-lying-play-reach-0-3-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को चटाई पर एक करवट लिटाएँ, सिर के नीचे छोटा तकिया रखें और पीठ को हाथ से हल्का सहारा दें। सामने खिलौना रखें ताकि बच्चा दोनों हाथ उसकी ओर लाए। हर तरफ 1-2 मिनट खेलें। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Visual Tracking Head Turn (0-3 Month)",
                "steps": "Stay beside your baby and supervise at all times. Lay your baby on the back on a mat. Hold a bright toy about 25-30 cm above the face and move it slowly from side to side so your baby follows it with the eyes and turns the head. Repeat 5-6 times each side. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/visual-tracking-head-turn-0-3-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को चटाई पर पीठ के बल लिटाएँ। एक चमकीला खिलौना चेहरे से लगभग 25-30 सेमी ऊपर पकड़ें और धीरे-धीरे इधर-उधर घुमाएँ ताकि बच्चा आँखों से देखे और सिर घुमाए। हर तरफ 5-6 बार दोहराएँ। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Supported Head Control Sitting (3 Month)",
                "steps": "Sit behind your baby and supervise at all times. Support your baby in sitting by holding the trunk firmly with both hands, with a toy in front. Let your baby practise holding the head up in the middle for 5-10 seconds, then rest against you. Repeat 5-8 times. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/supported-head-control-sitting-3-month.mp4",
                "steps_hi": "बच्चे के पीछे बैठें और हमेशा निगरानी करें। दोनों हाथों से बच्चे के धड़ को मज़बूती से पकड़कर बैठने में सहारा दें और सामने खिलौना रखें। बच्चे को सिर बीच में 5-10 सेकंड उठाकर रखने का अभ्यास कराएँ, फिर अपने सहारे आराम दें। 5-8 बार दोहराएँ। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            }
        ],
        "4-6 Mahine — Palatna aur Baithna": [
            {
                "name": "Rolling Back to Tummy (4-6 Month)",
                "steps": "Stay beside your baby and supervise at all times. Lay your baby on the back on a mat with a toy to one side. Gently guide one leg across the body and support at the hip while your baby turns the head and reaches towards the toy to roll onto the tummy. Practise 3-5 times to each side. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/rolling-back-to-tummy-4-6-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को चटाई पर पीठ के बल लिटाएँ और एक तरफ खिलौना रखें। एक पैर को धीरे से शरीर के पार ले जाएँ और कूल्हे पर सहारा दें, जबकि बच्चा सिर घुमाकर खिलौने की ओर हाथ बढ़ाकर पेट के बल पलटे। हर तरफ 3-5 बार अभ्यास करें। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Pivot in Tummy Time (5 Month)",
                "steps": "Stay beside your baby and supervise at all times. Place your baby on the tummy on a mat and move a toy slowly to one side. Encourage your baby to push with the arms and turn the body around towards the toy. Practise 3-4 turns to each side. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/pivot-in-tummy-time-5-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को चटाई पर पेट के बल लिटाएँ और खिलौने को धीरे से एक तरफ ले जाएँ। बच्चे को हाथों से धक्का देकर शरीर को खिलौने की ओर घुमाने के लिए प्रोत्साहित करें। हर तरफ 3-4 बार घुमाने का अभ्यास करें। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Tripod Sitting Support (6 Month)",
                "steps": "Sit behind your baby and supervise at all times. Sit your baby on a mat with legs wide apart and both hands on the floor in front for support, like a tripod. Keep your hands ready at the hips and place a toy in front. Hold 10-20 seconds, rest, and repeat 5 times. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/tripod-sitting-support-6-month.mp4",
                "steps_hi": "बच्चे के पीछे बैठें और हमेशा निगरानी करें। बच्चे को चटाई पर पैर फैलाकर बैठाएँ और दोनों हाथ सामने ज़मीन पर सहारे के लिए रखें, जैसे तिपाई। अपने हाथ कूल्हों के पास तैयार रखें और सामने खिलौना रखें। 10-20 सेकंड रोकें, आराम दें और 5 बार दोहराएँ। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Reaching in Sitting (6 Month)",
                "steps": "Sit behind your baby and supervise at all times. Sit your baby on a mat and support at the hips. Place a toy in front and to the side so your baby leans and reaches for it with one hand while the other hand supports on the floor. Repeat 5 times to each side. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/reaching-in-sitting-6-month.mp4",
                "steps_hi": "बच्चे के पीछे बैठें और हमेशा निगरानी करें। बच्चे को चटाई पर बैठाएँ और कूल्हों पर सहारा दें। खिलौना सामने और बगल में रखें ताकि बच्चा झुककर एक हाथ से उसे पकड़े, जबकि दूसरा हाथ ज़मीन पर सहारा दे। हर तरफ 5 बार दोहराएँ। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Feet to Mouth Play (5 Month)",
                "steps": "Stay beside your baby and supervise at all times. Lay your baby on the back on a mat. Gently help your baby lift the legs, hold the feet with the hands, and bring the feet towards the mouth in play. Hold 5 seconds, lower slowly, and repeat 5-8 times. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/feet-to-mouth-play-5-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को चटाई पर पीठ के बल लिटाएँ। धीरे से बच्चे के पैर उठाने, हाथों से पैर पकड़ने और खेल-खेल में पैरों को मुँह की ओर लाने में मदद करें। 5 सेकंड रोकें, धीरे से नीचे रखें और 5-8 बार दोहराएँ। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            }
        ],
        "7-9 Mahine — Rengna": [
            {
                "name": "Commando Crawl Practice (7 Month)",
                "steps": "Stay beside your baby and supervise at all times. Place your baby on the tummy on a mat with a toy just in front. Encourage your baby to pull with the forearms and push with the feet to crawl forward on the tummy towards the toy. Practise for 2-3 minutes with rests. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/commando-crawl-practice-7-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को चटाई पर पेट के बल लिटाएँ और ठीक सामने खिलौना रखें। बच्चे को बाँहों से खींचकर और पैरों से धक्का देकर पेट के बल खिलौने की ओर रेंगने के लिए प्रोत्साहित करें। आराम के साथ 2-3 मिनट अभ्यास करें। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Hands Knees Crawling (8-9 Month)",
                "steps": "Stay beside your baby and supervise at all times. Place your baby on hands and knees on a mat with a toy in front. Encourage crawling forwards by moving opposite arm and leg together, supporting at the hips only if needed. Practise for 2-3 minutes with rests. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/hands-knees-crawling-8-9-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को चटाई पर हाथों और घुटनों के बल रखें और सामने खिलौना रखें। विपरीत हाथ और पैर एक साथ बढ़ाकर आगे रेंगने के लिए प्रोत्साहित करें, ज़रूरत हो तभी कूल्हों पर सहारा दें। आराम के साथ 2-3 मिनट अभ्यास करें। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Sitting to Hands Knees Transition",
                "steps": "Stay beside your baby and supervise at all times. Sit your baby on a mat with a toy in front. Encourage your baby to lean forward, place both hands on the floor, and lift the bottom up onto hands and knees, supporting at the hip if needed. Repeat 5-8 times slowly. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/sitting-to-hands-knees-transition.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को चटाई पर बैठाएँ और सामने खिलौना रखें। बच्चे को आगे झुककर दोनों हाथ ज़मीन पर रखने और नितंब उठाकर हाथों-घुटनों पर आने के लिए प्रोत्साहित करें, ज़रूरत हो तो कूल्हे पर सहारा दें। धीरे-धीरे 5-8 बार दोहराएँ। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Kneeling at Sofa Play (9 Month)",
                "steps": "Stay beside your baby and supervise at all times. Kneel your baby at a stable sofa with a toy on the seat and support at the hips. Encourage your baby to hold the sofa, lift the bottom up into tall kneeling, and reach for the toy. Hold 5-10 seconds and repeat 5-8 times. Stop if your baby cries, seems in pain, or looks tired.",
                "video": "videos/kneeling-at-sofa-play-9-month.mp4",
                "steps_hi": "अपने बच्चे के पास रहें और हमेशा निगरानी करें। बच्चे को स्थिर सोफ़े के पास घुटनों के बल रखें, सीट पर खिलौना रखें और कूल्हों पर सहारा दें। बच्चे को सोफ़ा पकड़कर नितंब उठाकर सीधे घुटनों पर आने और खिलौना पकड़ने के लिए प्रोत्साहित करें। 5-10 सेकंड रोकें और 5-8 बार दोहराएँ। यदि बच्चा रोए, दर्द लगे या थका हुआ लगे तो रोक दें।"
            },
            {
                "name": "Pull to Stand Sofa (9 Month)",
                "steps": "Place a favourite toy on the sofa seat and kneel close beside your baby on a soft mat. Let baby hold the sofa edge with both hands and pull up from kneeling to standing in their own time. Support gently at the hips only if needed; do not pull baby up by the arms. Let baby stand and play for 10-20 seconds, then help them lower down slowly. Repeat 3-5 times, always staying within arm's reach. Stop if baby cries, seems in pain, or is tired.",
                "video": "videos/pull-to-stand-sofa-9-month.mp4",
                "steps_hi": "सोफ़े की सीट पर बच्चे का पसंदीदा खिलौना रखें और नरम मैट पर बच्चे के पास घुटनों के बल बैठें। बच्चे को दोनों हाथों से सोफ़े का किनारा पकड़कर अपने समय पर घुटनों से खड़े होने दें। ज़रूरत हो तो कूल्हों पर हल्का सहारा दें; बच्चे को बाँहों से खींचकर न उठाएँ। बच्चे को 10-20 सेकंड खड़े होकर खेलने दें, फिर धीरे-धीरे नीचे बैठने में मदद करें। 3-5 बार करें और हमेशा हाथ की पहुँच में रहें। यदि बच्चा रोए, दर्द लगे या थक जाए तो रोक दें।"
            }
        ],
        "10-12 Mahine — Khada Hona, Chalna": [
            {
                "name": "Cruising Along Sofa (10 Month)",
                "steps": "Stand baby holding the sofa edge with both hands, with a favourite toy placed a little to one side on the seat. Encourage baby to take small side steps along the sofa towards the toy. Stay close behind baby with your hands ready near the hips, but let baby do the stepping. Practise 2-3 trips along the sofa in each direction, with rest in between. Keep the floor clear and soft. Stop if baby cries, seems in pain, or is tired.",
                "video": "videos/cruising-along-sofa-10-month.mp4",
                "steps_hi": "बच्चे को दोनों हाथों से सोफ़े का किनारा पकड़कर खड़ा करें और सीट पर एक तरफ़ थोड़ी दूरी पर पसंदीदा खिलौना रखें। बच्चे को खिलौने की ओर सोफ़े के साथ-साथ छोटे-छोटे बग़ल के कदम लेने के लिए प्रोत्साहित करें। बच्चे के पीछे कूल्हों के पास हाथ तैयार रखकर पास रहें, लेकिन कदम बच्चे को ही लेने दें। बीच में आराम देते हुए हर दिशा में सोफ़े के साथ 2-3 बार अभ्यास करें। फ़र्श साफ़ और नरम रखें। यदि बच्चा रोए, दर्द लगे या थक जाए तो रोक दें।"
            },
            {
                "name": "Standing Without Support Practice (11 Month)",
                "steps": "On a soft mat, help baby stand near the sofa, then let baby let go of the support when ready. Kneel in front of baby with your arms open and ready to catch, and encourage baby to stand alone for a few seconds, holding a small toy with both hands if it helps. Start with 3-5 seconds and build up slowly to 10-20 seconds. Repeat 4-6 times with sitting rest in between. Never leave baby standing alone. Stop if baby cries, seems in pain, or is tired.",
                "video": "videos/standing-without-support-practice-11-month.mp4",
                "steps_hi": "नरम मैट पर बच्चे को सोफ़े के पास खड़ा होने में मदद करें, फिर तैयार होने पर बच्चे को सहारा छोड़ने दें। बच्चे के सामने बाँहें खोलकर पकड़ने के लिए तैयार घुटनों के बल बैठें और बच्चे को कुछ सेकंड अकेले खड़े होने के लिए प्रोत्साहित करें; मदद मिले तो दोनों हाथों में छोटा खिलौना पकड़ा सकते हैं। 3-5 सेकंड से शुरू करें और धीरे-धीरे 10-20 सेकंड तक बढ़ाएँ। बीच में बैठकर आराम देते हुए 4-6 बार करें। बच्चे को खड़ा करके कभी अकेला न छोड़ें। यदि बच्चा रोए, दर्द लगे या थक जाए तो रोक दें।"
            },
            {
                "name": "First Steps Between Parents (12 Month)",
                "steps": "Two parents sit or kneel on a soft mat facing each other, about 2-3 small steps apart. One parent holds baby standing, facing the other parent, who calls baby with open arms and a favourite toy. Let go gently and let baby take 1-3 steps on their own; the receiving parent catches baby with a hug. Do not pull baby by the hands or rush them. Repeat 4-6 times, swapping sides, with rest in between. Stop if baby cries, seems in pain, or is tired.",
                "video": "videos/first-steps-between-parents-12-month.mp4",
                "steps_hi": "दोनों माता-पिता नरम मैट पर आमने-सामने, लगभग 2-3 छोटे कदमों की दूरी पर बैठें या घुटनों के बल बैठें। एक माता-पिता बच्चे को दूसरे की ओर मुँह करके खड़ा पकड़ें, और दूसरा बाँहें खोलकर पसंदीदा खिलौने के साथ बच्चे को बुलाए। धीरे से छोड़ें और बच्चे को अपने आप 1-3 कदम लेने दें; सामने वाला माता-पिता बच्चे को गले लगाकर पकड़ ले। बच्चे को हाथों से न खींचें और जल्दी न करें। बीच में आराम देते हुए तरफ़ बदलकर 4-6 बार करें। यदि बच्चा रोए, दर्द लगे या थक जाए तो रोक दें।"
            },
            {
                "name": "Squat to Pick Toy (12 Month)",
                "steps": "Place a toy on the floor in front of baby while baby stands holding the sofa or your hand with one hand. Encourage baby to bend the knees and squat down to pick up the toy, keeping heels down as much as possible, then stand back up. Stay close with a hand ready near baby's back. Repeat 4-6 times, placing the toy down again each time. Stop if baby cries, seems in pain, or is tired.",
                "video": "videos/squat-to-pick-toy-12-month.mp4",
                "steps_hi": "बच्चा एक हाथ से सोफ़ा या आपका हाथ पकड़कर खड़ा हो, तो उसके सामने फ़र्श पर खिलौना रखें। बच्चे को घुटने मोड़कर, एड़ियाँ जितना हो सके नीचे रखते हुए, उकड़ू बैठकर खिलौना उठाने और फिर खड़े होने के लिए प्रोत्साहित करें। बच्चे की पीठ के पास हाथ तैयार रखकर पास रहें। हर बार खिलौना फिर नीचे रखकर 4-6 बार करें। यदि बच्चा रोए, दर्द लगे या थक जाए तो रोक दें।"
            },
            {
                "name": "Push Walker Toy Walk (12 Month)",
                "steps": "Use a sturdy push-walker toy on a flat, clear floor, not a seated baby walker. Help baby stand behind it holding the handle with both hands, and let baby push it forward taking small steps. Walk beside baby with your hands ready, and slow the walker down if it rolls too fast. Practise for 2-3 short walks of a few steps, with sitting rest in between. Keep away from stairs and edges. Stop if baby cries, seems in pain, or is tired.",
                "video": "videos/push-walker-toy-walk-12-month.mp4",
                "steps_hi": "समतल, साफ़ फ़र्श पर मज़बूत धक्का देने वाला वॉकर खिलौना इस्तेमाल करें, बैठने वाला बेबी वॉकर नहीं। बच्चे को उसके पीछे दोनों हाथों से हैंडल पकड़कर खड़ा होने में मदद करें और छोटे कदम लेते हुए उसे आगे धकेलने दें। बच्चे के बग़ल में हाथ तैयार रखकर चलें, और वॉकर तेज़ लुढ़के तो उसे धीमा करें। बीच में बैठकर आराम देते हुए कुछ कदमों की 2-3 छोटी चाल का अभ्यास करें। सीढ़ियों और किनारों से दूर रखें। यदि बच्चा रोए, दर्द लगे या थक जाए तो रोक दें।"
            }
        ],
        "CP — Stretching aur Positioning": [
            {
                "name": "Hamstring Stretch Lying (CP Child)",
                "steps": "Lay your child on their back on a mat with a small pillow under the head and one knee bent with the foot flat. Gently lift the other leg, keeping the knee as straight as is comfortable, supporting the calf and heel with your hands. Stop at a gentle stretch feeling only; never force or bounce the leg. Hold for 20-30 seconds, then lower slowly. Repeat 2-3 times on each leg, as advised by your therapist. Stop if your child cries, resists strongly, or seems in pain.",
                "video": "videos/hamstring-stretch-lying-cp-child.mp4",
                "steps_hi": "अपने बच्चे को मैट पर पीठ के बल लिटाएँ, सिर के नीचे छोटा तकिया रखें और एक घुटना मोड़कर पैर समतल रखें। दूसरे पैर को धीरे से उठाएँ, घुटना जितना आरामदायक हो उतना सीधा रखें और पिंडली व एड़ी को हाथों से सहारा दें। केवल हल्का खिंचाव महसूस होने पर रुकें; पैर को कभी ज़बरदस्ती न करें और न झटका दें। 20-30 सेकंड रोकें, फिर धीरे से नीचे रखें। अपने थेरेपिस्ट की सलाह अनुसार हर पैर पर 2-3 बार करें। यदि बच्चा रोए, ज़ोर से विरोध करे या दर्द लगे तो रोक दें।"
            },
            {
                "name": "Hip Adductor Stretch Butterfly (CP Child)",
                "steps": "Sit your child with back support, soles of the feet together and knees bent out to the sides, with small pillows under the knees. Gently guide the knees down and out a little with your hands until you feel a gentle stretch in the inner thighs. Never press down hard or force the knees to the floor. Hold for 20-30 seconds, then relax. Repeat 2-3 times, as advised by your therapist, and keep your child entertained with a toy. Stop if your child cries, resists strongly, or seems in pain.",
                "video": "videos/hip-adductor-stretch-butterfly-cp-child.mp4",
                "steps_hi": "अपने बच्चे को पीठ के सहारे के साथ बिठाएँ, दोनों पैरों के तलवे आपस में मिलाएँ, घुटने दोनों ओर मोड़कर बाहर रखें और घुटनों के नीचे छोटे तकिए रखें। हाथों से घुटनों को धीरे से थोड़ा नीचे और बाहर की ओर ले जाएँ, जब तक जाँघों के अंदरूनी हिस्से में हल्का खिंचाव महसूस हो। कभी ज़ोर से न दबाएँ और घुटनों को फ़र्श तक ज़बरदस्ती न ले जाएँ। 20-30 सेकंड रोकें, फिर ढीला छोड़ें। अपने थेरेपिस्ट की सलाह अनुसार 2-3 बार करें और खिलौने से बच्चे का मन लगाए रखें। यदि बच्चा रोए, ज़ोर से विरोध करे या दर्द लगे तो रोक दें।"
            },
            {
                "name": "Calf Stretch Standing Support (CP Child)",
                "steps": "Stand your child holding a sofa or table with both hands, with your hands supporting the hips. Place one foot back with the knee straight and the heel pressed down on the floor, and bend the front knee a little until a gentle stretch is felt in the back calf. Never force the heel down or push through pain. Hold for 20-30 seconds, then relax. Repeat 2-3 times on each leg, as advised by your therapist. Stop if your child cries, resists strongly, or seems in pain.",
                "video": "videos/calf-stretch-standing-support-cp-child.mp4",
                "steps_hi": "अपने बच्चे को दोनों हाथों से सोफ़ा या मेज़ पकड़कर खड़ा करें और अपने हाथों से कूल्हों को सहारा दें। एक पैर पीछे रखें, घुटना सीधा रखें और एड़ी फ़र्श पर दबाकर रखें, फिर सामने वाला घुटना थोड़ा मोड़ें जब तक पीछे वाली पिंडली में हल्का खिंचाव महसूस हो। एड़ी को कभी ज़बरदस्ती नीचे न दबाएँ और दर्द के बावजूद आगे न बढ़ाएँ। 20-30 सेकंड रोकें, फिर ढीला छोड़ें। अपने थेरेपिस्ट की सलाह अनुसार हर पैर पर 2-3 बार करें। यदि बच्चा रोए, ज़ोर से विरोध करे या दर्द लगे तो रोक दें।"
            },
            {
                "name": "Prone Lying Positioning (CP Child)",
                "steps": "Place your child lying on their tummy on a mat, with a small pillow or rolled towel under the chest so the head can lift and look forward, arms forward and legs straight and slightly apart. Put a favourite toy in front to encourage looking up and reaching. Stay beside your child the whole time and check breathing and comfort. Start with 5 minutes and build up as advised by your therapist, a few times a day. Change position sooner if your child cries, seems in pain, or is uncomfortable.",
                "video": "videos/prone-lying-positioning-cp-child.mp4",
                "steps_hi": "अपने बच्चे को मैट पर पेट के बल लिटाएँ, छाती के नीचे छोटा तकिया या लिपटा तौलिया रखें ताकि सिर उठाकर आगे देख सके, बाँहें आगे रखें और पैर सीधे व थोड़े अलग रखें। ऊपर देखने और हाथ बढ़ाने के लिए प्रोत्साहित करने हेतु सामने पसंदीदा खिलौना रखें। पूरे समय बच्चे के पास रहें और साँस व आराम की जाँच करें। 5 मिनट से शुरू करें और थेरेपिस्ट की सलाह अनुसार दिन में कुछ बार धीरे-धीरे बढ़ाएँ। यदि बच्चा रोए, दर्द लगे या असहज हो तो पहले ही स्थिति बदल दें।"
            },
            {
                "name": "Side Lying Positioning Pillow (CP Child)",
                "steps": "Lay your child on one side on a mat or bed, with a pillow under the head keeping the neck straight, a pillow between the bent knees, and a pillow behind the back for support. Keep the top arm forward and check that your child is comfortable and breathing easily. Stay nearby and check the position regularly. Keep the position for 20-30 minutes at a time, or as advised by your therapist, and change sides through the day. Change position sooner if your child cries, seems in pain, or is uncomfortable.",
                "video": "videos/side-lying-positioning-pillow-cp-child.mp4",
                "steps_hi": "अपने बच्चे को मैट या बिस्तर पर एक करवट लिटाएँ, गर्दन सीधी रखने के लिए सिर के नीचे तकिया, मुड़े हुए घुटनों के बीच तकिया और सहारे के लिए पीठ के पीछे तकिया रखें। ऊपर वाली बाँह आगे रखें और जाँचें कि बच्चा आराम में है और साँस आसानी से ले रहा है। पास रहें और स्थिति की नियमित जाँच करें। एक बार में 20-30 मिनट, या थेरेपिस्ट की सलाह अनुसार, इस स्थिति में रखें और दिन भर करवट बदलते रहें। यदि बच्चा रोए, दर्द लगे या असहज हो तो पहले ही स्थिति बदल दें।"
            },
            {
                "name": "Supported Standing Frame Time (CP Child)",
                "steps": "Place your child in the standing frame exactly as fitted by your therapist, with feet flat on the footplates and chest, hip and knee supports snug but not tight. Stay beside your child the whole time, put a favourite toy on the tray, and check skin, breathing and comfort regularly. Start with 10-15 minutes and build up slowly as advised by your therapist. Never leave your child alone in the frame. Take your child out sooner if they cry, seem in pain, or look uncomfortable or pale.",
                "video": "videos/supported-standing-frame-time-cp-child.mp4",
                "steps_hi": "अपने बच्चे को थेरेपिस्ट द्वारा ठीक किए गए तरीके से स्टैंडिंग फ्रेम में रखें, पैर फुटप्लेट पर समतल रखें और छाती, कूल्हे व घुटने के सहारे ठीक से लगाएँ लेकिन कसकर नहीं। पूरे समय बच्चे के पास रहें, ट्रे पर पसंदीदा खिलौना रखें और त्वचा, साँस व आराम की नियमित जाँच करें। 10-15 मिनट से शुरू करें और थेरेपिस्ट की सलाह अनुसार धीरे-धीरे बढ़ाएँ। बच्चे को फ्रेम में कभी अकेला न छोड़ें। यदि बच्चा रोए, दर्द लगे, या असहज या पीला दिखे तो पहले ही बाहर निकाल लें।"
            }
        ],
        "Torticollis — Gardan Tedhi": [
            {
                "name": "Torticollis Neck Side Stretch (Baby)",
                "steps": "Hold baby sitting supported on your lap or on a mat, facing forward. With one hand gently steady baby's shoulder, and with the other hand softly guide baby's head so the ear moves a little away from the tight side, as shown by your therapist. Use only a small, gentle movement; never force or pull the head. Hold for 5-10 seconds, then return to the centre. Repeat 3-5 times, a few times a day, as advised by your therapist. Stop if baby cries, resists strongly, or seems in pain.",
                "video": "videos/torticollis-neck-side-stretch-baby.mp4",
                "steps_hi": "बच्चे को अपनी गोद में या मैट पर सहारे के साथ, सामने की ओर मुँह करके बिठाकर पकड़ें। एक हाथ से बच्चे के कंधे को धीरे से स्थिर रखें और दूसरे हाथ से बच्चे के सिर को नरमी से इस तरह ले जाएँ कि कान जकड़ी हुई तरफ़ से थोड़ा दूर जाए, जैसा आपके थेरेपिस्ट ने दिखाया हो। केवल छोटी, हल्की गति करें; सिर को कभी ज़बरदस्ती न करें और न खींचें। 5-10 सेकंड रोकें, फिर बीच में वापस लाएँ। थेरेपिस्ट की सलाह अनुसार दिन में कुछ बार, 3-5 बार करें। यदि बच्चा रोए, ज़ोर से विरोध करे या दर्द लगे तो रोक दें।"
            },
            {
                "name": "Torticollis Head Turn Play (Baby)",
                "steps": "Sit baby supported on a mat or on your lap, with your hand gently supporting baby's trunk. Hold a bright toy or rattle on the side baby finds hard to turn towards, as advised by your therapist, and move it slowly to encourage baby to turn the head and follow it. Keep baby's body still and let the head do the turning; never force the head around. Play for 1-2 minutes at a time, a few times a day. Stop if baby cries, resists strongly, or seems in pain.",
                "video": "videos/torticollis-head-turn-play-baby.mp4",
                "steps_hi": "बच्चे को मैट पर या अपनी गोद में सहारे के साथ बिठाएँ और हाथ से बच्चे के धड़ को हल्का सहारा दें। थेरेपिस्ट की सलाह अनुसार, जिस तरफ़ सिर घुमाना बच्चे के लिए कठिन है उस तरफ़ चमकीला खिलौना या झुनझुना पकड़ें और उसे धीरे-धीरे हिलाकर बच्चे को सिर घुमाकर उसे देखने के लिए प्रोत्साहित करें। बच्चे के शरीर को स्थिर रखें और सिर को ही घूमने दें; सिर को कभी ज़बरदस्ती न घुमाएँ। एक बार में 1-2 मिनट, दिन में कुछ बार खेलें। यदि बच्चा रोए, ज़ोर से विरोध करे या दर्द लगे तो रोक दें।"
            },
            {
                "name": "Torticollis Tummy Time Turn",
                "steps": "Lay your baby on the tummy on a firm mat, with you sitting close by at all times. Hold a colourful toy on the side your baby finds hard to turn towards, at eye level. Wait for your baby to lift the head and turn to look at the toy. Do not force the head. Repeat 5 to 8 turns, 2 to 3 times a day, with short rests in between. Stop if your baby cries a lot, seems in pain, or cannot lift the head. Ask your physiotherapist if unsure.",
                "video": "videos/torticollis-tummy-time-turn.mp4",
                "steps_hi": "बच्चे को सख्त चटाई पर पेट के बल लिटाएँ और हर समय पास बैठकर ध्यान रखें। एक रंग-बिरंगा खिलौना उस तरफ आँख की ऊँचाई पर रखें जिधर बच्चा सिर घुमाने में मुश्किल महसूस करता है। बच्चे के सिर उठाकर खिलौने की तरफ घुमाने का इंतज़ार करें, सिर को ज़बरदस्ती न घुमाएँ। 5 से 8 बार करें, दिन में 2 से 3 बार, बीच में छोटा आराम दें। यदि बच्चा बहुत रोए, दर्द लगे या सिर न उठा पाए तो रोक दें। शक हो तो अपने फिज़ियोथेरेपिस्ट से पूछें।"
            }
        ],
        "Toe Walking — Panjo par Chalna": [
            {
                "name": "Heel Walking Game (Child)",
                "steps": "Stand close beside your child on a flat, non-slippery floor and hold a hand if balance is poor. Make it a game: ask your child to walk slowly on the heels, with the toes lifted up. Walk 5 to 10 small steps, rest, then repeat 3 to 4 times. Praise every step where the heel touches the floor first. Stop if there is pain, repeated falling, or your child cries. Do not force the toes up.",
                "video": "videos/heel-walking-game-child.mp4",
                "steps_hi": "समतल, न फिसलने वाली ज़मीन पर बच्चे के पास खड़े हों और संतुलन कमज़ोर हो तो हाथ पकड़ें। खेल की तरह बच्चे को एड़ियों पर धीरे-धीरे चलने को कहें, पंजे ऊपर उठे रहें। 5 से 10 छोटे कदम चलें, आराम करें, फिर 3 से 4 बार दोहराएँ। हर उस कदम पर तारीफ़ करें जहाँ एड़ी पहले ज़मीन को छुए। दर्द, बार-बार गिरना या रोना हो तो रोक दें, पंजों को ज़बरदस्ती ऊपर न करें।"
            },
            {
                "name": "Calf Stretch Wall Game (Child)",
                "steps": "Stand your child facing a wall, hands on the wall, with you standing close behind for support. Put one foot back with the knee straight and the heel flat on the floor. Bend the front knee a little. Lean gently towards the wall until a mild stretch is felt in the back calf. Hold 15 to 20 seconds. Repeat 3 times on each leg, once or twice a day. Put a sticker on the wall as a target to make it fun. Stop if there is pain or crying. The heel must stay down; never bounce or push hard.",
                "video": "videos/calf-stretch-wall-game-child.mp4",
                "steps_hi": "बच्चे को दीवार की ओर मुँह करके खड़ा करें, हाथ दीवार पर रखें और आप सहारे के लिए पीछे पास खड़े हों। एक पैर पीछे रखें, घुटना सीधा और एड़ी ज़मीन पर सपाट रखें, आगे वाला घुटना थोड़ा मोड़ें। दीवार की ओर हल्का झुकें जब तक पीछे की पिंडली में हल्का खिंचाव महसूस हो, 15 से 20 सेकंड रोकें। हर पैर पर 3 बार करें, दिन में एक या दो बार। दर्द या रोना हो तो रोक दें, एड़ी नीचे रहनी चाहिए, उछालें या ज़ोर से न धकेलें।"
            },
            {
                "name": "Squat Play Heels Down (Child)",
                "steps": "Place a toy on the floor and stand close beside your child for support. Ask your child to squat down slowly to pick up the toy, keeping both heels flat on the floor. Hold the squat for 3 to 5 seconds while playing, then stand up slowly. Repeat 5 to 8 times, 2 sets, once a day. Hold a hand or a chair if balance is poor. Stop if there is pain, the heels keep lifting with distress, or your child cries.",
                "video": "videos/squat-play-heels-down-child.mp4",
                "steps_hi": "ज़मीन पर खिलौना रखें और सहारे के लिए बच्चे के पास खड़े हों। बच्चे को दोनों एड़ियाँ ज़मीन पर सपाट रखकर धीरे-धीरे बैठकर खिलौना उठाने को कहें। खेलते हुए 3 से 5 सेकंड उसी स्थिति में रहें, फिर धीरे-धीरे खड़े हों। 5 से 8 बार करें, 2 सेट, दिन में एक बार। संतुलन कमज़ोर हो तो हाथ या कुर्सी पकड़ें। दर्द हो, एड़ियाँ परेशानी के साथ उठती रहें या बच्चा रोए तो रोक दें।"
            }
        ],
        "Flat Foot — Chapta Pair": [
            {
                "name": "Toe Yoga Arch Lift (Child)",
                "steps": "Let your child stand barefoot holding a chair for balance, with you sitting close by to watch the feet. Ask your child to lift only the big toe up, keeping the small toes flat on the floor. Hold 3 seconds. Then press the big toe down and lift the small toes. Hold 3 seconds. Repeat 5 times on each foot, once a day. It should feel like a game, not a strain. Stop if there is pain, cramp, or crying. Small movements are fine in the beginning.",
                "video": "videos/toe-yoga-arch-lift-child.mp4",
                "steps_hi": "बच्चे को नंगे पैर कुर्सी पकड़कर खड़ा करें और आप पास बैठकर पैर देखें। बच्चे को केवल अँगूठा ऊपर उठाने को कहें, छोटी उँगलियाँ ज़मीन पर सपाट रहें, 3 सेकंड रोकें। फिर अँगूठा नीचे दबाकर छोटी उँगलियाँ उठाएँ, 3 सेकंड रोकें। हर पैर पर 5 बार करें, दिन में एक बार। यह खेल जैसा लगना चाहिए, ज़ोर जैसा नहीं। दर्द, ऐंठन या रोना हो तो रोक दें, शुरुआत में छोटी गति भी ठीक है।"
            },
            {
                "name": "Short Foot Exercise (Child)",
                "steps": "Let your child stand barefoot holding a chair, with you close by. The foot should be flat on the floor. Ask your child to gently pull the ball of the foot towards the heel, making a small arch, without curling the toes. Hold the arch for 5 seconds, then relax fully. Repeat 5 to 8 times on each foot, once a day. Stop if there is pain, cramp, or crying. Do not let the toes grip or curl hard.",
                "video": "videos/short-foot-exercise-child.mp4",
                "steps_hi": "बच्चे को नंगे पैर कुर्सी पकड़कर खड़ा करें, आप पास रहें और पैर ज़मीन पर सपाट रहे। बच्चे को पैर के अगले हिस्से को एड़ी की ओर हल्का खींचकर छोटी चाप बनाने को कहें, उँगलियाँ न मोड़ें। चाप को 5 सेकंड रोकें, फिर पूरी तरह ढीला छोड़ें। हर पैर पर 5 से 8 बार करें, दिन में एक बार। दर्द, ऐंठन या रोना हो तो रोक दें, उँगलियों को ज़ोर से पकड़ने या मोड़ने न दें।"
            },
            {
                "name": "Heel Raise Arch Support (Child)",
                "steps": "Let your child stand holding a chair or wall for balance, with you standing close by. Ask your child to rise slowly up onto the toes, keeping the ankles straight and not rolling out. Hold at the top for 3 seconds, then lower the heels down slowly. Repeat 8 to 10 times, 2 sets, once a day. Stop if there is pain, cramp, repeated loss of balance, or crying.",
                "video": "videos/heel-raise-arch-support-child.mp4",
                "steps_hi": "बच्चे को संतुलन के लिए कुर्सी या दीवार पकड़कर खड़ा करें और आप पास खड़े हों। बच्चे को धीरे-धीरे पंजों पर ऊपर उठने को कहें, टखने सीधे रहें और बाहर न मुड़ें। ऊपर 3 सेकंड रोकें, फिर एड़ियाँ धीरे-धीरे नीचे लाएँ। 8 से 10 बार करें, 2 सेट, दिन में एक बार। दर्द, ऐंठन, बार-बार संतुलन बिगड़ना या रोना हो तो रोक दें।"
            }
        ],
        "Down Syndrome / Development Slow": [
            {
                "name": "Sit to Stand Repetition (Down Syndrome)",
                "steps": "Sit your child on a firm chair with feet flat on the floor. Stand in front, close enough to support. Hold both hands lightly, or let your child push on the chair if able. Ask your child to lean forward a little and stand up slowly. Give only as much help as needed. Sit back down slowly and repeat 5 to 8 times, 2 sets, once a day, with rests. Stop if there is pain, breathlessness, dizziness, or crying. Never pull your child up by the arms.",
                "video": "videos/sit-to-stand-repetition-down-syndrome.mp4",
                "steps_hi": "बच्चे को सख्त कुर्सी पर बिठाएँ, पैर ज़मीन पर सपाट रहें और आप सामने सहारे के लिए पास खड़े हों। दोनों हाथ हल्के से पकड़ें, या बच्चा सक्षम हो तो कुर्सी पर धक्का देने दें। बच्चे को थोड़ा आगे झुककर धीरे-धीरे खड़े होने को कहें, केवल उतनी मदद दें जितनी ज़रूरी हो। धीरे-धीरे वापस बैठें और 5 से 8 बार करें, 2 सेट, दिन में एक बार, आराम के साथ। दर्द, साँस फूलना, चक्कर या रोना हो तो रोक दें, बच्चे को बाँहों से खींचकर कभी न उठाएँ।"
            },
            {
                "name": "Stair Climbing Support (Child)",
                "steps": "Use a low, safe step or staircase with a handrail. Stay right beside or behind your child at all times. Let your child hold the rail with one hand and your hand with the other. Step up slowly, one step at a time, placing the whole foot on the step. Practise 4 to 6 steps up and down, 2 to 3 rounds, once a day, with rests. Stop if there is pain, fear, breathlessness, or crying. Never leave your child alone on stairs.",
                "video": "videos/stair-climbing-support-child.mp4",
                "steps_hi": "रेलिंग वाली नीची, सुरक्षित सीढ़ी लें और हर समय बच्चे के ठीक बगल में या पीछे रहें। बच्चे को एक हाथ से रेलिंग और दूसरे से आपका हाथ पकड़ने दें। एक-एक सीढ़ी धीरे-धीरे चढ़ें, पूरा पैर सीढ़ी पर रखें। 4 से 6 सीढ़ियाँ ऊपर-नीचे करें, 2 से 3 चक्कर, दिन में एक बार, आराम के साथ। दर्द, डर, साँस फूलना या रोना हो तो रोक दें, बच्चे को सीढ़ियों पर कभी अकेला न छोड़ें।"
            },
            {
                "name": "Ball Throw Catch Standing (Child)",
                "steps": "Stand facing your child at a short distance on a flat floor. Use a soft, light ball. Ask your child to stand with feet a little apart for balance. Stay close enough to support if needed. Throw the ball gently to chest height and let your child catch with both hands. Throw and catch 8 to 10 times, 2 sets, once a day. Move a little farther only when it becomes easy. Stop if there is pain, repeated falling, fear, or crying.",
                "video": "videos/ball-throw-catch-standing-child.mp4",
                "steps_hi": "समतल ज़मीन पर थोड़ी दूरी पर बच्चे के सामने खड़े हों और नरम, हल्की गेंद लें। बच्चे को संतुलन के लिए पैर थोड़े फैलाकर खड़ा करें, ज़रूरत पर सहारे के लिए पास रहें। गेंद को छाती की ऊँचाई तक हल्के से फेंकें और बच्चे को दोनों हाथों से पकड़ने दें। 8 से 10 बार फेंकें-पकड़ें, 2 सेट, दिन में एक बार। दर्द, बार-बार गिरना, डर या रोना हो तो रोक दें।"
            },
            {
                "name": "Balance Beam Line Walk (Child)",
                "steps": "Stick a straight tape line on the floor, or use a very low beam. Walk right beside your child. Hold one hand lightly if balance is poor, and let the other arm stay out for balance. Ask your child to walk slowly along the line, placing one foot in front of the other. Walk 6 to 10 steps, turn with your help, and repeat 3 to 4 times. Stop if there is pain, fear, repeated falling, or crying. Keep the area clear of furniture edges.",
                "video": "videos/balance-beam-line-walk-child.mp4",
                "steps_hi": "ज़मीन पर सीधी टेप की रेखा लगाएँ या बहुत नीची बीम लें और बच्चे के ठीक बगल में चलें। संतुलन कमज़ोर हो तो एक हाथ हल्के से पकड़ें और दूसरी बाँह संतुलन के लिए बाहर रहने दें। बच्चे को रेखा पर धीरे-धीरे चलने को कहें, एक पैर दूसरे के आगे रखें। 6 से 10 कदम चलें, आपकी मदद से मुड़ें और 3 से 4 बार दोहराएँ। दर्द, डर, बार-बार गिरना या रोना हो तो रोक दें और आसपास फ़र्नीचर के किनारे न हों।"
            }
        ],
        "School Posture": [
            {
                "name": "School Bag Posture Check",
                "steps": "Check the bag weight first: it should not be more than about 10 percent of your child's body weight. Put both straps on both shoulders and tighten them so the bag sits snug on the upper back, not hanging low. Ask your child to stand tall: head up, shoulders back, tummy gently in. Stand nearby and check from the side. Practise this check every school morning for 1 minute before leaving home. Stop and see a doctor or physiotherapist if there is back, neck, or shoulder pain, or numbness in the arms.",
                "video": "videos/school-bag-posture-check.mp4",
                "steps_hi": "पहले बैग का वज़न जाँचें, यह बच्चे के शरीर के वज़न के लगभग 10 प्रतिशत से अधिक नहीं होना चाहिए। दोनों पट्टे दोनों कंधों पर डालें और कसें ताकि बैग पीठ के ऊपरी हिस्से पर ठीक बैठे, नीचे न लटके। बच्चे को सीधा खड़ा करें, सिर ऊपर, कंधे पीछे, पेट हल्का अंदर, आप पास खड़े होकर बगल से जाँचें। स्कूल जाने से पहले हर सुबह 1 मिनट यह जाँच करें। पीठ, गर्दन या कंधे में दर्द हो या बाँहों में सुन्नपन हो तो डॉक्टर या फिज़ियोथेरेपिस्ट को दिखाएँ।"
            },
            {
                "name": "Desk Sitting Posture (Child)",
                "steps": "Sit your child on a chair with the back supported and both feet flat on the floor or on a footrest. Keep hips and knees at about 90 degrees, and the book or copy at a comfortable reading distance. Ask your child to sit tall with shoulders relaxed, not leaning far over the desk. Practise good sitting for study time, with a movement break every 30 to 40 minutes. Check posture as a parent now and then. Stop and seek advice if there is neck, back, or shoulder pain, or headache while studying.",
                "video": "videos/desk-sitting-posture-child.mp4",
                "steps_hi": "बच्चे को कुर्सी पर बिठाएँ, पीठ को सहारा मिले और दोनों पैर ज़मीन या फुटरेस्ट पर सपाट रहें। कूल्हे और घुटने लगभग 90 डिग्री पर रखें और किताब आरामदायक पढ़ने की दूरी पर रखें। बच्चे को कंधे ढीले रखकर सीधा बैठने को कहें, मेज़ पर बहुत आगे न झुके। पढ़ाई के समय सही बैठने का अभ्यास करें और हर 30 से 40 मिनट में हिलने-डुलने का विराम लें। गर्दन, पीठ या कंधे में दर्द हो या पढ़ते समय सिरदर्द हो तो सलाह लें।"
            },
            {
                "name": "Wall Posture Angel (Child)",
                "steps": "Stand your child with the back against a wall, heels a little away from the wall, with you standing nearby. Touch the back of the head, upper back, and hips lightly to the wall. Keep the chin gently tucked. Bend the elbows like a goalpost, then slide the arms slowly up the wall like an angel, as far as comfortable. Slide back down slowly. Repeat 6 to 8 times, once a day. Stop if there is shoulder, neck, or back pain, or your child cries. Do not force the arms to touch the wall.",
                "video": "videos/wall-posture-angel-child.mp4",
                "steps_hi": "बच्चे को दीवार से पीठ लगाकर खड़ा करें, एड़ियाँ दीवार से थोड़ी दूर रहें और आप पास खड़े हों। सिर का पिछला हिस्सा, पीठ का ऊपरी हिस्सा और कूल्हे हल्के से दीवार को छुएँ, ठुड्डी हल्की अंदर रखें। कोहनियाँ गोलपोस्ट की तरह मोड़ें, फिर बाँहों को दीवार पर धीरे-धीरे ऊपर सरकाएँ, जितना आरामदायक हो। धीरे-धीरे वापस नीचे लाएँ, 6 से 8 बार करें, दिन में एक बार। कंधे, गर्दन या पीठ में दर्द हो या बच्चा रोए तो रोक दें, बाँहों को दीवार से छूने के लिए ज़बरदस्ती न करें।"
            }
        ]
    },
    "Post-Op Protocol": {
        "TKR (Knee Replacement)": [
            {
                "name": "TKR Heel Slide Week 1",
                "steps": "Week 1 after knee replacement. Lie on your back and slowly slide your heel towards you to bend the operated knee as far as comfortable, then slide it back straight. Repeat 10 times, 3 times a day. Keep the wound clean and dry; stop and inform your doctor if wound pain, redness or swelling increases.",
                "video": "videos/tkr-heel-slide-week-1.mp4",
                "steps_hi": "घुटना बदलने के पहले हफ्ते में। पीठ के बल लेटकर एड़ी धीरे-धीरे अपनी ओर खिसकाकर ऑपरेशन वाला घुटना आराम की सीमा तक मोड़ें, फिर सीधा करें। 10 बार करें, दिन में 3 बार। घाव साफ और सूखा रखें; घाव में दर्द, लालिमा या सूजन बढ़े तो रोककर डॉक्टर को बताएँ।"
            },
            {
                "name": "TKR Straight Leg Raise Week 2",
                "steps": "Week 2 after knee replacement. Lie on your back, tighten the thigh muscle, keep the knee fully straight and lift the leg about 6 inches. Hold 3 seconds and lower slowly. Repeat 10 times. Do not let the knee bend during the lift; stop if wound pain or swelling increases.",
                "video": "videos/tkr-straight-leg-raise-week-2.mp4",
                "steps_hi": "घुटना बदलने के दूसरे हफ्ते में। पीठ के बल लेटकर जाँघ की मांसपेशी कसें, घुटना पूरी तरह सीधा रखकर पैर लगभग 6 इंच उठाएँ। 3 सेकंड रोककर धीरे नीचे लाएँ। 10 बार करें। उठाते समय घुटना मुड़ने न दें; घाव का दर्द या सूजन बढ़े तो रोक दें।"
            },
            {
                "name": "TKR Sit to Stand Week 4",
                "steps": "Week 4 after knee replacement. Sit on a firm chair, feet flat under the knees. Lean slightly forward and stand up, using the chair arms only if needed. Sit down slowly. Repeat 8-10 times. Keep a support nearby and stop if pain or swelling increases the next day.",
                "video": "videos/tkr-sit-to-stand-week-4.mp4",
                "steps_hi": "घुटना बदलने के चौथे हफ्ते में। मजबूत कुर्सी पर बैठें, पैर घुटनों के नीचे जमीन पर रखें। थोड़ा आगे झुककर खड़े हों, ज़रूरत हो तभी कुर्सी के बाजू का सहारा लें। धीरे बैठें। 8-10 बार करें। पास में सहारा रखें; अगले दिन दर्द या सूजन बढ़े तो रोक दें।"
            },
            {
                "name": "TKR Stair Training Week 6",
                "steps": "Week 6 after knee replacement. Hold the rail. Going up, place the non-operated leg first, then the operated leg, one step at a time. Coming down, place the operated leg first. Practise 5 steps, rest, and repeat. Always use the rail and stop if pain or swelling increases.",
                "video": "videos/tkr-stair-training-week-6.mp4",
                "steps_hi": "घुटना बदलने के छठे हफ्ते में। रेलिंग पकड़ें। ऊपर चढ़ते समय पहले बिना ऑपरेशन वाला पैर, फिर ऑपरेशन वाला पैर एक-एक सीढ़ी रखें। नीचे उतरते समय पहले ऑपरेशन वाला पैर रखें। 5 सीढ़ी करके आराम करें, फिर दोहराएँ। हमेशा रेलिंग पकड़ें; दर्द या सूजन बढ़े तो रोक दें।"
            }
        ],
        "THR (Hip Replacement)": [
            {
                "name": "THR Ankle Pump Week 1",
                "steps": "Week 1 after hip replacement. Lie on your back with a pillow between your legs. Move both ankles up and down like a pump, 20 times every hour while awake. This helps blood flow and reduces swelling. Follow hip precautions: do not bend the hip beyond 90 degrees, do not cross your legs and do not turn the foot inward.",
                "video": "videos/thr-ankle-pump-week-1.mp4",
                "steps_hi": "कूल्हा बदलने के पहले हफ्ते में। पैरों के बीच तकिया रखकर पीठ के बल लेटें। दोनों टखने पंप की तरह ऊपर-नीचे करें, जागते समय हर घंटे 20 बार। इससे खून का बहाव बना रहता है और सूजन कम होती है। कूल्हे की सावधानी रखें: कूल्हा 90 डिग्री से ज़्यादा न मोड़ें, पैर एक-दूसरे पर न चढ़ाएँ और पंजा अंदर न घुमाएँ।"
            },
            {
                "name": "THR Hip Abduction Lying Week 2",
                "steps": "Week 2 after hip replacement. Lie on your back and slowly slide the operated leg out to the side, keeping the toes pointing up, then slide it back. Repeat 10 times. Follow hip precautions: do not cross the midline, do not bend the hip beyond 90 degrees and do not turn the foot inward. Stop if wound pain or swelling increases.",
                "video": "videos/thr-hip-abduction-lying-week-2.mp4",
                "steps_hi": "कूल्हा बदलने के दूसरे हफ्ते में। पीठ के बल लेटकर ऑपरेशन वाला पैर पंजा ऊपर रखते हुए धीरे-धीरे बगल में खिसकाएँ, फिर वापस लाएँ। 10 बार करें। कूल्हे की सावधानी रखें: पैर बीच की रेखा पार न करे, कूल्हा 90 डिग्री से ज़्यादा न मोड़ें, पंजा अंदर न घुमाएँ। घाव का दर्द या सूजन बढ़े तो रोक दें।"
            },
            {
                "name": "THR Standing Hip Extension Week 4",
                "steps": "Week 4 after hip replacement. Stand holding a counter. Slowly move the operated leg backward, keeping the knee straight and body upright. Hold 3 seconds and return. Repeat 10 times. Follow hip precautions and do not lean forward from the hip beyond 90 degrees.",
                "video": "videos/thr-standing-hip-extension-week-4.mp4",
                "steps_hi": "कूल्हा बदलने के चौथे हफ्ते में। काउंटर पकड़कर खड़े हों। घुटना सीधा और शरीर सीधा रखते हुए ऑपरेशन वाला पैर धीरे पीछे ले जाएँ। 3 सेकंड रोककर वापस लाएँ। 10 बार करें। कूल्हे की सावधानी रखें और कूल्हे से 90 डिग्री से ज़्यादा आगे न झुकें।"
            },
            {
                "name": "THR Gait Training Walker to Stick",
                "steps": "After hip replacement, walk with the walker first, taking small even steps and putting weight through the operated leg as your doctor allows. When your physiotherapist says you are ready, progress to a stick in the opposite hand. Walk 5-10 minutes, rest, and repeat. Follow hip precautions; stop if wound pain or swelling increases.",
                "video": "videos/thr-gait-training-walker-to-stick.mp4",
                "steps_hi": "कूल्हा बदलने के बाद पहले वॉकर से छोटे बराबर कदम लेकर चलें और डॉक्टर की अनुमति के अनुसार ऑपरेशन वाले पैर पर वज़न डालें। जब फिजियोथेरेपिस्ट कहें, तब उल्टे हाथ में छड़ी पर आएँ। 5-10 मिनट चलकर आराम करें, फिर दोहराएँ। कूल्हे की सावधानी रखें; घाव का दर्द या सूजन बढ़े तो रोक दें।"
            }
        ],
        "ACL Surgery": [
            {
                "name": "ACL Knee Extension Towel Week 1",
                "steps": "Week 1 after ACL surgery. Sit or lie with a rolled towel under your heel so the knee hangs straight. Let gravity straighten the knee fully for 5-10 minutes. Full straightening early is very important. Repeat 3-4 times a day. Stop and inform your doctor if wound pain or swelling increases.",
                "video": "videos/acl-knee-extension-towel-week-1.mp4",
                "steps_hi": "ACL सर्जरी के पहले हफ्ते में। एड़ी के नीचे लिपटा तौलिया रखकर बैठें या लेटें ताकि घुटना सीधा लटके। गुरुत्व से घुटना 5-10 मिनट पूरी तरह सीधा होने दें। शुरू में घुटना पूरा सीधा होना बहुत ज़रूरी है। दिन में 3-4 बार करें। घाव का दर्द या सूजन बढ़े तो रोककर डॉक्टर को बताएँ।"
            },
            {
                "name": "ACL Quad Activation Week 1",
                "steps": "Week 1 after ACL surgery. Lie on your back with a small towel under the knee. Tighten the front thigh muscle and press the knee down into the towel. Hold 5 seconds and relax. Repeat 15 times, several times a day. Keep breathing normally; stop if wound pain or swelling increases.",
                "video": "videos/acl-quad-activation-week-1.mp4",
                "steps_hi": "ACL सर्जरी के पहले हफ्ते में। घुटने के नीचे छोटा तौलिया रखकर पीठ के बल लेटें। जाँघ की आगे वाली मांसपेशी कसकर घुटना तौलिए में दबाएँ। 5 सेकंड रोककर ढीला छोड़ें। 15 बार करें, दिन में कई बार। साँस सामान्य रखें; घाव का दर्द या सूजन बढ़े तो रोक दें।"
            },
            {
                "name": "ACL Single Leg Balance Week 6",
                "steps": "Week 6 after ACL surgery, only if your physiotherapist allows. Stand near a counter and balance on the operated leg with the knee slightly bent. Hold 20-30 seconds, repeat 5 times. Keep support within reach. Stop if the knee gives way, or pain or swelling increases.",
                "video": "videos/acl-single-leg-balance-week-6.mp4",
                "steps_hi": "ACL सर्जरी के छठे हफ्ते में, केवल फिजियोथेरेपिस्ट की अनुमति से। काउंटर के पास खड़े होकर ऑपरेशन वाले पैर पर घुटना हल्का मोड़कर संतुलन बनाएँ। 20-30 सेकंड रोकें, 5 बार करें। सहारा हाथ की पहुँच में रखें। घुटना लड़खड़ाए या दर्द-सूजन बढ़े तो रोक दें।"
            },
            {
                "name": "ACL Hop Landing Practice Month 4",
                "steps": "Month 4 after ACL surgery, only after strength and balance tests and your physiotherapist's clearance. Hop forward a short distance and land softly on the operated leg, knee bent and in line with the toes. Hold the landing 3 seconds. Repeat 5 times. Stop if pain or swelling increases; do not return to sport without clearance.",
                "video": "videos/acl-hop-landing-practice-month-4.mp4",
                "steps_hi": "ACL सर्जरी के चौथे महीने में, केवल ताकत-संतुलन की जाँच और फिजियोथेरेपिस्ट की अनुमति के बाद। थोड़ी दूरी आगे कूदकर ऑपरेशन वाले पैर पर नरम उतरें, घुटना मुड़ा और पंजे की सीध में रहे। उतरकर 3 सेकंड रुकें। 5 बार करें। दर्द या सूजन बढ़े तो रोक दें; अनुमति बिना खेल में न लौटें।"
            }
        ],
        "Spine Surgery": [
            {
                "name": "Spine Surgery Log Roll Technique",
                "steps": "After spine surgery, roll like a log: bend your knees, keep shoulders and hips moving together as one unit, and roll to your side without twisting the back. Then push up with your arms to sit, keeping the back straight. Practise slowly with help nearby. Do not bend, twist or lift.",
                "video": "videos/spine-surgery-log-roll-technique.mp4",
                "steps_hi": "रीढ़ की सर्जरी के बाद लट्ठे की तरह करवट लें: घुटने मोड़ें, कंधे और कूल्हे एक साथ एक ही इकाई की तरह घुमाकर करवट लें, पीठ न मरोड़ें। फिर बाँहों से धक्का देकर पीठ सीधी रखते हुए बैठें। पास में मदद रखकर धीरे अभ्यास करें। झुकना, मरोड़ना या वज़न उठाना नहीं है।"
            },
            {
                "name": "Spine Surgery Walking Program Week 1",
                "steps": "Week 1 after spine surgery. Walk short distances inside the home several times a day, standing tall, and increase a little each day as comfortable. Rest before you get tired. Do not bend, twist or lift anything heavy. Stop and inform your doctor if leg pain, numbness or wound pain increases.",
                "video": "videos/spine-surgery-walking-program-week-1.mp4",
                "steps_hi": "रीढ़ की सर्जरी के पहले हफ्ते में। दिन में कई बार घर के अंदर छोटी दूरी सीधे खड़े होकर चलें और आराम के अनुसार रोज़ थोड़ा बढ़ाएँ। थकने से पहले आराम करें। झुकना, मरोड़ना या भारी वज़न उठाना नहीं है। पैर का दर्द, सुन्नपन या घाव का दर्द बढ़े तो रोककर डॉक्टर को बताएँ।"
            },
            {
                "name": "Spine Surgery Core Activation Week 4",
                "steps": "Week 4 after spine surgery, only if your doctor allows. Lie on your back with knees bent. Gently draw the lower tummy in as if tightening a belt, keep breathing, hold 5 seconds and relax. Repeat 10 times. Keep the back still; do not bend, twist or lift. Stop if pain increases.",
                "video": "videos/spine-surgery-core-activation-week-4.mp4",
                "steps_hi": "रीढ़ की सर्जरी के चौथे हफ्ते में, केवल डॉक्टर की अनुमति से। घुटने मोड़कर पीठ के बल लेटें। पेटी कसने की तरह निचला पेट हल्का अंदर खींचें, साँस लेते रहें, 5 सेकंड रोककर ढीला छोड़ें। 10 बार करें। पीठ स्थिर रखें; झुकना, मरोड़ना या वज़न उठाना नहीं है। दर्द बढ़े तो रोक दें।"
            },
            {
                "name": "Spine Surgery Hip Hinge Training",
                "steps": "After spine surgery, learn to bend from the hips, not the back. Stand tall, push your hips backward with a straight back and slightly bent knees, as if closing a door with your hips, then stand up by squeezing the buttocks. Repeat 8-10 times. Do not round or twist the back, and do not lift heavy weight.",
                "video": "videos/spine-surgery-hip-hinge-training.mp4",
                "steps_hi": "रीढ़ की सर्जरी के बाद पीठ से नहीं, कूल्हों से झुकना सीखें। सीधे खड़े होकर पीठ सीधी और घुटने हल्के मोड़कर कूल्हे पीछे धकेलें, जैसे कूल्हों से दरवाज़ा बंद कर रहे हों, फिर नितंब कसकर खड़े हों। 8-10 बार करें। पीठ गोल या मरोड़ें नहीं और भारी वज़न न उठाएँ।"
            }
        ],
        "Rotator Cuff Surgery": [
            {
                "name": "Rotator Cuff Pendulum Week 1",
                "steps": "Week 1 after rotator cuff surgery. Keep the sling on except for exercises your surgeon allows. Lean on a table with the good arm, let the operated arm hang loose and move it in small gentle circles using body movement, not shoulder muscle. Do 20 circles each way. Do not lift the arm actively; stop if wound pain increases.",
                "video": "videos/rotator-cuff-pendulum-week-1.mp4",
                "steps_hi": "रोटेटर कफ सर्जरी के पहले हफ्ते में। स्लिंग पहने रखें, केवल सर्जन की अनुमति वाले व्यायाम के समय उतारें। अच्छे हाथ से मेज़ का सहारा लेकर ऑपरेशन वाली बाँह ढीली लटकाएँ और शरीर की गति से छोटे हल्के गोले बनाएँ, कंधे की मांसपेशी से नहीं। हर दिशा में 20 गोले करें। बाँह खुद ऊपर न उठाएँ; घाव का दर्द बढ़े तो रोक दें।"
            },
            {
                "name": "Rotator Cuff Assisted Elevation Week 3",
                "steps": "Week 3 after rotator cuff surgery, within the limit your surgeon sets. Lie on your back and use the good arm, holding a stick, to slowly lift the operated arm up as far as allowed. Lower slowly. Repeat 10 times. The operated arm stays relaxed; do not push through sharp pain or beyond the allowed range.",
                "video": "videos/rotator-cuff-assisted-elevation-week-3.mp4",
                "steps_hi": "रोटेटर कफ सर्जरी के तीसरे हफ्ते में, सर्जन की तय सीमा के अंदर। पीठ के बल लेटकर अच्छे हाथ से डंडी पकड़कर ऑपरेशन वाली बाँह धीरे-धीरे अनुमत सीमा तक उठाएँ। धीरे नीचे लाएँ। 10 बार करें। ऑपरेशन वाली बाँह ढीली रहे; तेज़ दर्द के बावजूद या सीमा से आगे ज़ोर न लगाएँ।"
            },
            {
                "name": "Rotator Cuff Isometric Week 6",
                "steps": "Week 6 after rotator cuff surgery, only if your surgeon allows. Stand in a doorway with the operated elbow bent and close to your body. Gently press the back of the wrist outward into the door frame without moving the arm. Hold 5 seconds and relax. Repeat 10 times with light effort only. Stop if pain increases.",
                "video": "videos/rotator-cuff-isometric-week-6.mp4",
                "steps_hi": "रोटेटर कफ सर्जरी के छठे हफ्ते में, केवल सर्जन की अनुमति से। दरवाज़े के बीच खड़े हों, ऑपरेशन वाली कोहनी मोड़कर शरीर से लगाएँ। बाँह हिलाए बिना कलाई का पिछला हिस्सा हल्का बाहर की ओर चौखट में दबाएँ। 5 सेकंड रोककर ढीला छोड़ें। केवल हल्का ज़ोर लगाकर 10 बार करें। दर्द बढ़े तो रोक दें।"
            },
            {
                "name": "Rotator Cuff Band External Rotation Week 8",
                "steps": "Week 8 after rotator cuff surgery, only if your physiotherapist allows. Stand with elbow bent and tucked to your side, a towel between elbow and body. Hold a light band and rotate the forearm outward, keeping the elbow still. Return slowly. Repeat 10 times. Use light resistance; stop if pain increases.",
                "video": "videos/rotator-cuff-band-external-rotation-week-8.mp4",
                "steps_hi": "रोटेटर कफ सर्जरी के आठवें हफ्ते में, केवल फिजियोथेरेपिस्ट की अनुमति से। कोहनी मोड़कर शरीर से लगाएँ, कोहनी और शरीर के बीच तौलिया रखें। हल्का बैंड पकड़कर कोहनी स्थिर रखते हुए अग्रबाँह बाहर घुमाएँ। धीरे वापस लाएँ। 10 बार करें। हल्का प्रतिरोध रखें; दर्द बढ़े तो रोक दें।"
            }
        ]
    },
    "Sports": {
        "Running — Calf, Achilles & Shin": [
            {
                "name": "Soleus Calf Raise Bent Knee (Runner)",
                "steps": "Stand facing a wall with fingertips lightly touching for balance, bend both knees about 30 degrees and keep them bent as you rise onto the balls of your feet, pushing through the big toe, then lower slowly over 3 seconds. Do 3 sets of 12-15 repetitions, progressing to one leg or adding a backpack load when it feels easy. Calf effort and Achilles pain up to 3-4/10 are acceptable if they settle by the next morning, but stop if there is sharp pain, swelling, or pain that is worse the next day.",
                "video": "videos/soleus-calf-raise-bent-knee-runner.mp4",
                "steps_hi": "दीवार की ओर मुँह करके खड़े हों और संतुलन के लिए उंगलियों से हल्का सहारा लें, दोनों घुटने लगभग 30 डिग्री मोड़ें और घुटने मुड़े रखते हुए पंजों पर ऊपर उठें, बड़े अंगूठे से धक्का दें, फिर 3 सेकंड में धीरे-धीरे नीचे आएँ। 3 सेट में 12-15 बार करें, आसान लगने पर एक पैर से करें या पीठ पर बैग का भार बढ़ाएँ। पिंडली में मेहनत और एड़ी के पीछे 3-4/10 तक दर्द ठीक है यदि अगली सुबह तक शांत हो जाए, लेकिन तेज़ दर्द, सूजन या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Achilles Eccentric Heel Drop (Runner)",
                "steps": "Stand with the forefoot on the edge of a step, rise up on both feet, lift the good foot, then slowly lower the affected heel below the step over 3-4 seconds, first with the knee straight and then with the knee slightly bent. Do 3 sets of 15 repetitions of each version once or twice daily as advised, adding backpack load only when body weight becomes easy. Achilles pain up to 3-4/10 during the exercise is acceptable for tendon loading if it settles within 24 hours, but stop and seek review if there is sharp pain, swelling, or morning stiffness that keeps worsening.",
                "video": "videos/achilles-eccentric-heel-drop-runner.mp4",
                "steps_hi": "सीढ़ी के किनारे पर पंजा रखकर खड़े हों, दोनों पैरों से ऊपर उठें, अच्छा पैर उठा लें, फिर प्रभावित एड़ी को 3-4 सेकंड में धीरे-धीरे सीढ़ी से नीचे ले जाएँ, पहले घुटना सीधा रखकर और फिर घुटना हल्का मोड़कर। सलाह के अनुसार हर तरीके से 3 सेट में 15 बार दिन में एक या दो बार करें, शरीर का भार आसान होने पर ही बैग का भार बढ़ाएँ। टेंडन पर भार डालते समय 3-4/10 तक दर्द ठीक है यदि 24 घंटे में शांत हो जाए, लेकिन तेज़ दर्द, सूजन या सुबह की अकड़न लगातार बढ़ने पर रोककर जाँच कराएँ।"
            },
            {
                "name": "Return to Run Hop in Place",
                "steps": "Once you can walk briskly without a limp, stand tall and do small, quiet hops in place on both feet landing softly on the forefoot with knees tracking over the toes, progressing to hopping on one leg when advised. Do 3 sets of 20-30 seconds or about 30 hops, on alternate days, before progressing to run-walk intervals. Pain should stay at 2-3/10 or less with no limp or swelling, and stop if there is sharp pain or symptoms are worse the next day.",
                "video": "videos/return-to-run-hop-in-place.mp4",
                "steps_hi": "जब आप बिना लंगड़ाए तेज़ चल सकें, तो सीधे खड़े होकर दोनों पैरों पर जगह पर छोटे, हल्के उछाल लें, पंजे पर नरम उतरें और घुटने पैर की उंगलियों की दिशा में रखें, सलाह मिलने पर एक पैर पर उछलने की ओर बढ़ें। एक दिन छोड़कर 3 सेट में 20-30 सेकंड या लगभग 30 उछाल करें, फिर दौड़-चाल के अंतराल की ओर बढ़ें। दर्द 2-3/10 या उससे कम रहना चाहिए, लंगड़ाहट या सूजन नहीं होनी चाहिए, और तेज़ दर्द होने या अगले दिन लक्षण बढ़ने पर रोक दें।"
            },
            {
                "name": "Tibialis Toe Raise Wall (Shin Pain)",
                "steps": "Stand with your back against a wall and heels about 30 centimetres away from it, then lift the toes and front of the feet up towards the shins and lower them slowly without bending the knees. Do 3 sets of 15-20 repetitions daily, moving the feet further from the wall to make it harder. A burn in the front of the shin is expected, but stop if there is sharp shin pain, numbness, tingling, or swelling, or if shin pain is worse the next day.",
                "video": "videos/tibialis-toe-raise-wall-shin-pain.mp4",
                "steps_hi": "पीठ दीवार से लगाकर खड़े हों और एड़ियाँ दीवार से लगभग 30 सेंटीमीटर दूर रखें, फिर घुटने मोड़े बिना पैर की उंगलियाँ और पंजे का आगे का हिस्सा पिंडली की ओर उठाएँ और धीरे-धीरे नीचे लाएँ। रोज़ 3 सेट में 15-20 बार करें, कठिन बनाने के लिए पैर दीवार से और दूर रखें। पिंडली के आगे जलन महसूस होना सामान्य है, लेकिन तेज़ पिंडली दर्द, सुन्नपन, झुनझुनी या सूजन होने पर, या अगले दिन पिंडली का दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Bent Knee Calf Hold Isometric (Runner)",
                "steps": "Stand on one or both feet with the knee bent about 30 degrees, rise to about mid-height onto the forefoot and hold still without letting the heel drop or the knee straighten, using a wall for balance. Hold for 30-45 seconds, rest for 1 minute, and repeat 5 times once or twice daily. Pain should ease during the hold or stay at 3-4/10 or less, and stop if there is sharp Achilles pain, swelling, or pain that is worse the next day.",
                "video": "videos/bent-knee-calf-hold-isometric-runner.mp4",
                "steps_hi": "एक या दोनों पैरों पर खड़े हों, घुटना लगभग 30 डिग्री मोड़ें, पंजे पर लगभग आधी ऊँचाई तक उठें और एड़ी गिराए या घुटना सीधा किए बिना स्थिर रोकें, संतुलन के लिए दीवार का सहारा लें। 30-45 सेकंड रोकें, 1 मिनट आराम करें और दिन में एक या दो बार 5 बार दोहराएँ। रोकने के दौरान दर्द कम होना चाहिए या 3-4/10 या उससे कम रहना चाहिए, और एड़ी के पीछे तेज़ दर्द, सूजन या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Single Leg Calf Raise Endurance Test",
                "steps": "Stand on one leg with the knee straight and fingertips lightly on a wall, then rise as high as possible onto the forefoot and lower fully at a steady pace of about one repetition every 2 seconds. Count the repetitions until the height drops, the knee bends, or you cannot continue, then repeat on the other side to compare, doing only one test per side. Stop the test if there is sharp Achilles or calf pain, swelling, or loss of balance, and do not retest daily if soreness is worse the next day.",
                "video": "videos/single-leg-calf-raise-endurance-test.mp4",
                "steps_hi": "एक पैर पर घुटना सीधा रखकर खड़े हों और उंगलियों से दीवार का हल्का सहारा लें, फिर पंजे पर जितना हो सके ऊँचा उठें और लगभग हर 2 सेकंड में एक बार की स्थिर गति से पूरी तरह नीचे आएँ। ऊँचाई घटने, घुटना मुड़ने या आगे न कर पाने तक गिनती करें, फिर तुलना के लिए दूसरे पैर से करें, हर पैर से केवल एक बार जाँच करें। एड़ी के पीछे या पिंडली में तेज़ दर्द, सूजन या संतुलन बिगड़ने पर जाँच रोक दें, और अगले दिन दर्द बढ़ा हो तो रोज़ दोबारा जाँच न करें।"
            },
            {
                "name": "Pogo Jump Ankle Stiffness (Runner)",
                "steps": "Stand tall with fairly stiff ankles and only a slight bend in the knees and hips, then do small, quick, springy bounces on the forefoot, spending as little time on the ground as possible and landing quietly. Do 3-5 sets of 10-20 contacts with full rest between sets, 2-3 times per week, only when calf raises and hopping in place are comfortable. Pain should stay at 2-3/10 or less, and stop if there is sharp Achilles or shin pain, swelling, or symptoms that are worse the next day.",
                "video": "videos/pogo-jump-ankle-stiffness-runner.mp4",
                "steps_hi": "सीधे खड़े हों, टखने काफी कड़े रखें और घुटनों व कूल्हों में केवल हल्का मोड़ रखें, फिर पंजे पर छोटे, तेज़, उछालदार बाउंस करें, ज़मीन पर कम से कम समय बिताएँ और हल्के से उतरें। सेट के बीच पूरा आराम लेकर 3-5 सेट में 10-20 बार करें, हफ्ते में 2-3 बार, केवल तब जब पिंडली उठाना और जगह पर उछलना आरामदायक हो। दर्द 2-3/10 या उससे कम रहना चाहिए, और एड़ी के पीछे या पिंडली में तेज़ दर्द, सूजन या अगले दिन लक्षण बढ़ने पर रोक दें।"
            }
        ],
        "Running — Hamstring, Hip & IT Band": [
            {
                "name": "Nordic Hamstring Lowering Partner Hold",
                "steps": "Kneel on a cushion with a partner firmly holding your ankles or your feet anchored, keep the body in a straight line from knees to head with hips extended, and lower yourself slowly towards the floor from the knees as far as you can control before catching yourself with your hands and pushing back up. Do 3 sets of 3-5 slow repetitions twice a week, gradually increasing the lowering range over weeks. Strong hamstring effort and mild soreness for 24-48 hours are expected, but stop if there is a sharp pull, cramp that does not settle, or pain above 4/10.",
                "video": "videos/nordic-hamstring-lowering-partner-hold.mp4",
                "steps_hi": "गद्दी पर घुटनों के बल बैठें, साथी आपके टखने मज़बूती से पकड़े या पैर कहीं अटके हों, कूल्हे सीधे रखकर घुटनों से सिर तक शरीर एक सीधी रेखा में रखें, और घुटनों से धीरे-धीरे ज़मीन की ओर उतना झुकें जितना नियंत्रित कर सकें, फिर हाथों से सहारा लेकर वापस ऊपर आएँ। हफ्ते में दो बार 3 सेट में 3-5 धीमे दोहराव करें, हफ्तों में धीरे-धीरे झुकने की सीमा बढ़ाएँ। जांघ के पीछे तेज़ मेहनत और 24-48 घंटे हल्का दर्द सामान्य है, लेकिन तेज़ खिंचाव, न रुकने वाली ऐंठन या 4/10 से अधिक दर्द होने पर रोक दें।"
            },
            {
                "name": "Runner Single Leg Hip Hinge Reach",
                "steps": "Stand on one leg with a soft knee, hinge from the hips sending the other leg straight behind you while reaching the opposite hand towards the standing foot or a cone, keeping the pelvis level and the standing knee tracking over the toes, then return by squeezing the glute. Do 3 sets of 6-8 slow repetitions on each side. A mild hamstring stretch and balance wobble are normal, but stop if there is sharp hamstring, hip, or back pain, swelling, or pain that is worse the next day.",
                "video": "videos/runner-single-leg-hip-hinge-reach.mp4",
                "steps_hi": "एक पैर पर घुटना हल्का मोड़कर खड़े हों, कूल्हों से झुकते हुए दूसरा पैर सीधा पीछे ले जाएँ और विपरीत हाथ खड़े पैर या कोन की ओर बढ़ाएँ, श्रोणि समतल रखें और खड़ा घुटना पैर की उंगलियों की दिशा में रखें, फिर नितंब दबाकर वापस आएँ। हर पैर से 3 सेट में 6-8 धीमे दोहराव करें। जांघ के पीछे हल्का खिंचाव और संतुलन का डगमगाना सामान्य है, लेकिन जांघ के पीछे, कूल्हे या पीठ में तेज़ दर्द, सूजन या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "IT Band Side Plank Hip Drop",
                "steps": "Lie in a side plank on your forearm with the body in a straight line, slowly lower the hips a few centimetres towards the floor without rolling forwards or backwards, then lift back up by pushing through the underneath hip. Do 3 sets of 8-12 repetitions on each side, or hold the top position for up to 30 seconds if repetitions are too hard. Effort in the outer hip is expected, but stop if there is sharp outer knee, hip, or shoulder pain, or if pain is worse the next day.",
                "video": "videos/it-band-side-plank-hip-drop.mp4",
                "steps_hi": "कोहनी के सहारे करवट प्लैंक में लेटें, शरीर एक सीधी रेखा में रखें, आगे या पीछे लुढ़के बिना कूल्हों को कुछ सेंटीमीटर ज़मीन की ओर धीरे-धीरे नीचे ले जाएँ, फिर नीचे वाले कूल्हे से धक्का देकर वापस ऊपर उठाएँ। हर तरफ 3 सेट में 8-12 बार करें, या दोहराव कठिन हो तो ऊपरी स्थिति 30 सेकंड तक रोकें। कूल्हे के बाहरी हिस्से में मेहनत महसूस होना सामान्य है, लेकिन घुटने के बाहरी हिस्से, कूल्हे या कंधे में तेज़ दर्द होने पर, या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Hamstring Bridge Walkout (Runner)",
                "steps": "Lie on your back with knees bent and feet flat, lift the hips into a bridge, then walk the heels out in small steps keeping the hips level and the pelvis from tilting, and walk the feet back in before lowering down. Do 3 sets of 4-6 walkouts, resting between sets. A hamstring burn or mild cramp that eases with rest is common, but stop if there is a sharp pull in the hamstring, back pain, or soreness that is clearly worse the next day.",
                "video": "videos/hamstring-bridge-walkout-runner.mp4",
                "steps_hi": "पीठ के बल लेटें, घुटने मोड़ें और पैर सपाट रखें, कूल्हे उठाकर ब्रिज बनाएँ, फिर कूल्हे समतल रखते हुए और श्रोणि झुकाए बिना एड़ियों को छोटे कदमों से आगे ले जाएँ, और नीचे आने से पहले पैर वापस लाएँ। सेट के बीच आराम लेकर 3 सेट में 4-6 बार करें। जांघ के पीछे जलन या आराम से ठीक होने वाली हल्की ऐंठन आम है, लेकिन जांघ के पीछे तेज़ खिंचाव, पीठ दर्द, या अगले दिन स्पष्ट रूप से बढ़ा दर्द होने पर रोक दें।"
            },
            {
                "name": "Standing Hip Aeroplane Rotation",
                "steps": "Stand on one leg and hinge forwards with the other leg behind you and arms out to the sides like aeroplane wings, then slowly rotate the pelvis and trunk open towards the standing leg side and back closed while keeping the standing knee aligned over the toes. Do 3 sets of 5-6 rotations in each direction on each side. Balance wobble and hip effort are normal, but stop if there is sharp hip, groin, or back pain, or pain that is worse the next day.",
                "video": "videos/standing-hip-aeroplane-rotation.mp4",
                "steps_hi": "एक पैर पर खड़े होकर आगे झुकें, दूसरा पैर पीछे रखें और बाँहें हवाई जहाज़ के पंखों की तरह बगल में फैलाएँ, फिर खड़े घुटने को पैर की उंगलियों की दिशा में रखते हुए श्रोणि और धड़ को धीरे-धीरे खुले और बंद घुमाएँ। हर पैर पर हर दिशा में 3 सेट में 5-6 बार घुमाएँ। संतुलन का डगमगाना और कूल्हे में मेहनत सामान्य है, लेकिन कूल्हे, जांघ के जोड़ या पीठ में तेज़ दर्द होने पर, या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Lateral Band Walk Runner",
                "steps": "Place a resistance band just above the knees or around the ankles, sit into a quarter squat with toes pointing forwards, and step sideways keeping tension on the band and knees pushed out over the toes without letting the feet come together. Do 3 sets of 10-12 steps in each direction. A burn in the outer hips is expected, but stop if there is sharp outer knee or hip pain, the knees keep caving in despite slowing down, or pain is worse the next day.",
                "video": "videos/lateral-band-walk-runner.mp4",
                "steps_hi": "प्रतिरोध बैंड घुटनों के ठीक ऊपर या टखनों के चारों ओर लगाएँ, पैर की उंगलियाँ आगे रखकर चौथाई स्क्वाट में बैठें, और बैंड में तनाव बनाए रखते हुए तथा घुटने उंगलियों की दिशा में बाहर रखते हुए बगल की ओर कदम बढ़ाएँ, पैर आपस में न मिलने दें। हर दिशा में 3 सेट में 10-12 कदम करें। कूल्हों के बाहरी हिस्से में जलन सामान्य है, लेकिन घुटने के बाहरी हिस्से या कूल्हे में तेज़ दर्द होने, धीमा करने पर भी घुटने अंदर गिरते रहने, या अगले दिन दर्द बढ़ने पर रोक दें।"
            }
        ],
        "Cricket — Bowler, Thrower & Batting": [
            {
                "name": "Fast Bowler Shoulder External Rotation Band",
                "steps": "Stand side-on to a band anchored at elbow height, tuck the elbow into your side with a small towel between elbow and ribs and the elbow bent to 90 degrees, then rotate the forearm outwards like opening a gate while keeping the elbow still and the wrist straight, and return slowly. Do 3 sets of 12-15 repetitions on each side, progressing the band resistance gradually. Mild shoulder effort is acceptable, but stop if there is sharp or pinching shoulder pain, numbness or tingling down the arm, or pain that is worse the next day.",
                "video": "videos/fast-bowler-shoulder-external-rotation-band.mp4",
                "steps_hi": "कोहनी की ऊँचाई पर लगे बैंड की ओर करवट करके खड़े हों, कोहनी को बगल में रखें, कोहनी और पसलियों के बीच छोटा तौलिया रखें और कोहनी 90 डिग्री मोड़ें, फिर कोहनी स्थिर और कलाई सीधी रखते हुए बाँह को दरवाज़ा खोलने की तरह बाहर घुमाएँ और धीरे-धीरे वापस लाएँ। हर तरफ 3 सेट में 12-15 बार करें, बैंड का प्रतिरोध धीरे-धीरे बढ़ाएँ। कंधे में हल्की मेहनत ठीक है, लेकिन कंधे में तेज़ या चुभने वाला दर्द, बाँह में सुन्नपन या झुनझुनी, या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Cricket Side Strain Oblique Hold",
                "steps": "Lie in a side plank on your forearm with knees bent for an easier version or legs straight for a harder version, lift the hips so the body forms a straight line, keep the ribs down and breathe steadily without letting the pelvis drop or roll. Hold for 20-40 seconds, rest, and repeat 4-5 times on each side. Effort in the side abdominal muscles is expected, but stop if there is sharp pain in the side, ribs, or groin, pain above 3-4/10, or pain that is worse the next day.",
                "video": "videos/cricket-side-strain-oblique-hold.mp4",
                "steps_hi": "कोहनी के सहारे करवट प्लैंक में लेटें, आसान तरीके के लिए घुटने मोड़ें या कठिन तरीके के लिए पैर सीधे रखें, कूल्हे उठाकर शरीर को एक सीधी रेखा में रखें, पसलियाँ नीचे रखें और श्रोणि गिराए या लुढ़काए बिना स्थिर साँस लें। 20-40 सेकंड रोकें, आराम करें और हर तरफ 4-5 बार दोहराएँ। पेट की बगल वाली मांसपेशियों में मेहनत सामान्य है, लेकिन बगल, पसलियों या जांघ के जोड़ में तेज़ दर्द, 3-4/10 से अधिक दर्द, या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Thrower Sleeper Stretch Shoulder",
                "steps": "Lie on the affected side with the shoulder and elbow both bent to 90 degrees and the upper arm in line with the body, then use the other hand to gently push the forearm down towards the floor until you feel a stretch at the back of the shoulder, keeping the shoulder blade from rolling forwards. Hold gently for 30 seconds and repeat 3-4 times daily, using only light pressure. A mild stretch is acceptable, but stop if there is sharp or pinching pain at the front of the shoulder, numbness or tingling, or pain lasting into the next day.",
                "video": "videos/thrower-sleeper-stretch-shoulder.mp4",
                "steps_hi": "प्रभावित तरफ करवट लेटें, कंधा और कोहनी दोनों 90 डिग्री मोड़ें और ऊपरी बाँह शरीर की रेखा में रखें, फिर दूसरे हाथ से बाँह को धीरे-धीरे ज़मीन की ओर दबाएँ जब तक कंधे के पीछे खिंचाव महसूस हो, कंधे की हड्डी को आगे न लुढ़कने दें। हल्के दबाव से 30 सेकंड रोकें और रोज़ 3-4 बार दोहराएँ। हल्का खिंचाव ठीक है, लेकिन कंधे के आगे तेज़ या चुभने वाला दर्द, सुन्नपन या झुनझुनी, या अगले दिन तक रहने वाला दर्द होने पर रोक दें।"
            },
            {
                "name": "Bowler Landing Leg Single Leg Squat",
                "steps": "Stand on the landing leg in front of a chair or box, squat down slowly touching the chair lightly while keeping the knee tracking over the toes, the pelvis level and the trunk leaning slightly forwards, then drive up through the whole foot. Do 3 sets of 6-10 repetitions on each side, lowering the chair height as control improves. Mild thigh effort and pain up to 3/10 are acceptable, but stop if there is sharp knee or Achilles pain, swelling, the knee repeatedly caves inwards, or pain is worse the next day.",
                "video": "videos/bowler-landing-leg-single-leg-squat.mp4",
                "steps_hi": "कुर्सी या बॉक्स के सामने लैंडिंग वाले पैर पर खड़े हों, घुटना पैर की उंगलियों की दिशा में, श्रोणि समतल और धड़ हल्का आगे झुकाकर धीरे-धीरे नीचे बैठें और कुर्सी को हल्का छुएँ, फिर पूरे पैर से धक्का देकर ऊपर उठें। हर पैर से 3 सेट में 6-10 बार करें, नियंत्रण सुधरने पर कुर्सी की ऊँचाई घटाएँ। जांघ में हल्की मेहनत और 3/10 तक दर्द ठीक है, लेकिन घुटने या एड़ी के पीछे तेज़ दर्द, सूजन, घुटना बार-बार अंदर गिरने, या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Batting Rotation Medicine Ball Throw",
                "steps": "Stand side-on to a wall in an athletic stance holding a light medicine ball of about 2-3 kilograms at hip height, rotate the hips first and then the trunk to throw the ball against the wall as in a batting swing, then catch or collect it and reset fully before the next throw. Do 3 sets of 6-8 throws on each side with rest between sets, focusing on speed without losing balance. Stop if there is sharp pain in the side, back, or shoulder, or if side soreness is clearly worse the next day.",
                "video": "videos/batting-rotation-medicine-ball-throw.mp4",
                "steps_hi": "दीवार की ओर करवट करके खेल की मुद्रा में खड़े हों, कूल्हे की ऊँचाई पर लगभग 2-3 किलोग्राम की हल्की मेडिसिन बॉल पकड़ें, पहले कूल्हे और फिर धड़ घुमाकर बल्लेबाज़ी के स्विंग की तरह गेंद दीवार पर फेंकें, फिर गेंद पकड़ें या उठाएँ और अगले फेंक से पहले पूरी तरह तैयार हों। सेट के बीच आराम लेकर हर तरफ 3 सेट में 6-8 बार फेंकें, संतुलन खोए बिना गति पर ध्यान दें। बगल, पीठ या कंधे में तेज़ दर्द होने पर, या अगले दिन बगल का दर्द स्पष्ट रूप से बढ़ने पर रोक दें।"
            },
            {
                "name": "Wicket Keeper Deep Squat Mobility",
                "steps": "Stand with feet slightly wider than hip width and toes turned out, hold a support if needed, and sit down into a deep squat keeping the heels down as far as possible and the chest up, then gently shift weight from side to side or lift one heel at a time before standing back up. Do 3 sets of 6-8 slow squats or hold the deep position for 30-45 seconds. A stretch in the hips and ankles is acceptable, but stop if there is sharp knee pain, a pinching pain in the hip or groin, numbness, or swelling afterwards.",
                "video": "videos/wicket-keeper-deep-squat-mobility.mp4",
                "steps_hi": "पैर कूल्हों की चौड़ाई से थोड़े अधिक खोलकर और उंगलियाँ बाहर की ओर करके खड़े हों, ज़रूरत हो तो सहारा पकड़ें, और एड़ियाँ जितना हो सके ज़मीन पर तथा छाती ऊपर रखते हुए गहरे स्क्वाट में बैठें, फिर धीरे-धीरे भार एक तरफ से दूसरी तरफ ले जाएँ या एक-एक एड़ी उठाएँ और वापस खड़े हों। 3 सेट में 6-8 धीमे स्क्वाट करें या गहरी स्थिति 30-45 सेकंड रोकें। कूल्हों और टखनों में खिंचाव ठीक है, लेकिन घुटने में तेज़ दर्द, कूल्हे या जांघ के जोड़ में चुभन, सुन्नपन, या बाद में सूजन होने पर रोक दें।"
            }
        ],
        "Football — Groin, Ankle & ACL Return": [
            {
                "name": "Copenhagen Plank Straight Leg (Football)",
                "steps": "Lie in a side plank on your forearm with the top straight leg resting on a bench or chair and the body in a straight line, then lift the lower leg up to meet the top leg and lower it slowly without letting the hips drop, starting with a bent top knee if the straight leg version is too hard. Do 3 sets of 6-10 repetitions or 20-30 second holds on each side, 2-3 times per week. Groin effort, mild soreness, and pain up to 3-4/10 are acceptable if they settle within 24 hours, but stop if there is a sharp groin pull or pain that is worse the next day.",
                "video": "videos/copenhagen-plank-straight-leg-football.mp4",
                "steps_hi": "कोहनी के सहारे करवट प्लैंक में लेटें, ऊपर वाला सीधा पैर बेंच या कुर्सी पर रखें और शरीर एक सीधी रेखा में रखें, फिर कूल्हे गिराए बिना नीचे वाला पैर ऊपर वाले पैर तक उठाएँ और धीरे-धीरे नीचे लाएँ, सीधा पैर कठिन हो तो ऊपर वाला घुटना मोड़कर शुरू करें। हर तरफ 3 सेट में 6-10 बार या 20-30 सेकंड रोककर करें, हफ्ते में 2-3 बार। जांघ के जोड़ में मेहनत, हल्का दर्द और 3-4/10 तक दर्द ठीक है यदि 24 घंटे में शांत हो जाए, लेकिन जांघ के जोड़ में तेज़ खिंचाव या अगले दिन दर्द बढ़ने पर रोक दें।"
            },
            {
                "name": "Ankle Sprain Balance Reach Progression",
                "steps": "Stand on the injured leg with a soft knee and reach the other foot as far as you can forwards, sideways and diagonally, tapping lightly without putting weight through it, keeping your knee in line with your toes. Do 6-8 reaches in each direction for 2-3 sets on each side, progressing to eyes closed or an unstable surface only when steady. Stop if you feel sharp pain, giving way or increased swelling afterwards, and hold support nearby until your balance is reliable.",
                "video": "videos/ankle-sprain-balance-reach-progression.mp4",
                "steps_hi": "चोट वाले पैर पर घुटना हल्का मोड़कर खड़े हों और दूसरे पैर को आगे, बगल में और तिरछा जितना हो सके उतना ले जाकर बिना वजन डाले हल्के से छुएं, घुटने को पंजे की दिशा में रखें। हर दिशा में 6-8 बार, 2-3 सेट दोनों तरफ करें, और संतुलन पक्का होने पर ही आँखें बंद करके या अस्थिर सतह पर आगे बढ़ें। तेज दर्द, पैर मुड़ने या बाद में सूजन बढ़ने पर रुक जाएं, और संतुलन विश्वसनीय होने तक पास में सहारा रखें।"
            },
            {
                "name": "ACL Return to Sport Lateral Hop",
                "steps": "Only when cleared by your surgeon or physiotherapist, hop sideways off one leg and land on the other, absorbing the landing with hip and knee bent and the knee tracking over the second toe, not caving inwards. Stick each landing for 2 seconds, doing 4-6 hops each way for 3 sets with full rest between sets. Stop if you feel sharp pain, swelling, instability or loss of landing control, and do not progress distance or speed until landings are quiet and aligned.",
                "video": "videos/acl-return-to-sport-lateral-hop.mp4",
                "steps_hi": "केवल सर्जन या फिजियोथेरेपिस्ट की अनुमति मिलने पर ही एक पैर से बगल में उछलें और दूसरे पैर पर उतरें, कूल्हा और घुटना मोड़कर लैंडिंग संभालें और घुटने को दूसरे पंजे की दिशा में रखें, अंदर न गिरने दें। हर लैंडिंग पर 2 सेकंड रुकें, हर दिशा में 4-6 उछाल के 3 सेट करें और सेटों के बीच पूरा आराम लें। तेज दर्द, सूजन, अस्थिरता या लैंडिंग पर नियंत्रण खोने पर रुक जाएं, और लैंडिंग शांत व सीधी होने तक दूरी या गति न बढ़ाएं।"
            },
            {
                "name": "Football Groin Squeeze Ball Between Knees",
                "steps": "Lie on your back with knees bent and a ball or pillow between your knees, then squeeze it firmly by bringing your thighs together without holding your breath. Hold each squeeze for 5-10 seconds and repeat 8-12 times for 2-3 sets, building effort gradually as pain allows. You should feel work in the inner thigh, not sharp groin pain; stop and seek review if pain is sharp, worsening or lingers into the next day.",
                "video": "videos/football-groin-squeeze-ball-between-knees.mp4",
                "steps_hi": "पीठ के बल लेटें, घुटने मोड़ें और घुटनों के बीच गेंद या तकिया रखें, फिर सांस रोके बिना जांघों को आपस में लाकर उसे मजबूती से दबाएं। हर दबाव 5-10 सेकंड रोकें और 8-12 बार, 2-3 सेट दोहराएं, दर्द की अनुमति के अनुसार धीरे-धीरे जोर बढ़ाएं। मेहनत जांघ के अंदर महसूस होनी चाहिए, कमर के जोड़ में तेज दर्द नहीं; दर्द तेज हो, बढ़ता जाए या अगले दिन तक बना रहे तो रुककर जांच कराएं।"
            },
            {
                "name": "Change of Direction Plant and Cut Drill",
                "steps": "Jog forwards, plant your outside foot firmly, lower your hips and push off to cut at 45 degrees, keeping your planted knee aligned over your toes and not collapsing inwards as you change direction. Start at half speed with 4-6 cuts each side for 3 sets, increasing speed only when every plant is controlled and pain-free. Stop if you feel sharp pain, swelling or instability, and return to straight-line running drills if cutting form breaks down.",
                "video": "videos/change-of-direction-plant-and-cut-drill.mp4",
                "steps_hi": "आगे हल्का दौड़ें, बाहरी पैर मजबूती से जमाएं, कूल्हे नीचे करें और 45 डिग्री पर दिशा बदलने के लिए धक्का दें, जमे हुए घुटने को पंजे की दिशा में रखें और अंदर न गिरने दें। आधी गति से शुरू करके हर तरफ 4-6 कट के 3 सेट करें, और हर कदम नियंत्रित व दर्द-रहित होने पर ही गति बढ़ाएं। तेज दर्द, सूजन या अस्थिरता महसूस हो तो रुक जाएं, और दिशा बदलने का तरीका बिगड़े तो सीधी दौड़ के अभ्यास पर वापस जाएं।"
            },
            {
                "name": "Single Leg Landing Soft Knee Drill",
                "steps": "Step or hop off a low step and land on one leg, landing quietly on the forefoot then heel with hip and knee bending to absorb force and the knee tracking over the second toe. Hold the landing still for 3 seconds, doing 5-8 landings per leg for 3 sets, progressing height only when landings stay soft and aligned. Stop if you feel sharp pain, swelling or the knee repeatedly caves inwards, and do not attempt higher jumps until cleared.",
                "video": "videos/single-leg-landing-soft-knee-drill.mp4",
                "steps_hi": "नीची सीढ़ी से कदम रखें या उछलकर एक पैर पर उतरें, पहले पंजे के अगले भाग फिर एड़ी पर शांति से उतरें और कूल्हा-घुटना मोड़कर झटका संभालें, घुटने को दूसरे पंजे की दिशा में रखें। लैंडिंग पर 3 सेकंड स्थिर रुकें, हर पैर से 5-8 लैंडिंग के 3 सेट करें, और लैंडिंग नरम व सीधी रहने पर ही ऊंचाई बढ़ाएं। तेज दर्द, सूजन हो या घुटना बार-बार अंदर गिरे तो रुक जाएं, और अनुमति मिलने तक ऊंची छलांग का प्रयास न करें।"
            }
        ],
        "Gym — Squat, Deadlift, Bench & Lower Back": [
            {
                "name": "Goblet Squat Form Check Heels Down",
                "steps": "Hold a dumbbell or kettlebell at your chest, stand with feet shoulder-width apart, and squat by sitting your hips down between your heels while keeping your whole foot flat, chest tall and knees tracking over your toes. Do 8-12 slow reps for 3 sets, using a depth you can control without your heels lifting or lower back rounding. Stop if you feel sharp knee, hip or back pain, and reduce the weight or depth if your form breaks down.",
                "video": "videos/goblet-squat-form-check-heels-down.mp4",
                "steps_hi": "डंबल या केटलबेल छाती पर पकड़ें, पैर कंधों जितने चौड़े रखकर खड़े हों और पूरा तलवा जमीन पर, छाती उठी हुई व घुटने पंजों की दिशा में रखते हुए कूल्हों को एड़ियों के बीच नीचे बैठाएं। धीरे-धीरे 8-12 बार के 3 सेट करें, उतनी ही गहराई तक जाएं जितनी एड़ी उठे बिना या कमर गोल हुए बिना संभाल सकें। घुटने, कूल्हे या पीठ में तेज दर्द हो तो रुक जाएं, और तरीका बिगड़े तो वजन या गहराई कम करें।"
            },
            {
                "name": "Hip Hinge Deadlift Dowel Drill",
                "steps": "Hold a dowel or broomstick along your back touching your head, upper back and tailbone, then push your hips backwards with soft knees until you feel a hamstring stretch, keeping all three contact points on the stick. Do 8-10 slow reps for 3 sets, standing tall by squeezing your glutes at the top. Stop if you feel sharp back or hamstring pain, and shorten the range if the dowel lifts away from your back.",
                "video": "videos/hip-hinge-deadlift-dowel-drill.mp4",
                "steps_hi": "एक छड़ी या झाड़ू की डंडी पीठ पर सिर, ऊपरी पीठ और पूंछ की हड्डी से छूती हुई पकड़ें, फिर घुटने हल्के मोड़कर कूल्हों को पीछे धकेलें जब तक जांघ के पीछे खिंचाव महसूस हो, तीनों संपर्क बिंदु छड़ी पर बनाए रखें। धीरे-धीरे 8-10 बार के 3 सेट करें और ऊपर आकर कूल्हे दबाते हुए सीधे खड़े हों। पीठ या जांघ के पीछे तेज दर्द हो तो रुक जाएं, और छड़ी पीठ से हटे तो गति की सीमा कम करें।"
            },
            {
                "name": "Bench Press Shoulder Blade Set Up",
                "steps": "Lie on the bench with feet planted, squeeze your shoulder blades together and down into the bench, and keep a small natural arch as you unrack the bar and lower it under control to mid-chest with wrists straight. Press up for 6-10 reps for 3 sets, keeping your shoulder blades set and elbows at about 45-75 degrees from your body. Stop if you feel sharp shoulder pain or pinching, use a spotter or safety arms, and reduce load if your shoulders roll forwards.",
                "video": "videos/bench-press-shoulder-blade-set-up.mp4",
                "steps_hi": "बेंच पर लेटें, पैर जमीन पर जमाएं, कंधों की हड्डियों को आपस में और नीचे बेंच में दबाएं और हल्का स्वाभाविक मोड़ रखते हुए बार उठाकर कलाई सीधी रखते हुए नियंत्रण से छाती के बीच तक नीचे लाएं। 6-10 बार के 3 सेट ऊपर धकेलें, कंधों की हड्डियां जमी हुई और कोहनियां शरीर से लगभग 45-75 डिग्री पर रखें। कंधे में तेज दर्द या चुभन हो तो रुक जाएं, सहायक या सुरक्षा भुजाओं का उपयोग करें, और कंधे आगे लुढ़कें तो वजन कम करें।"
            },
            {
                "name": "Romanian Deadlift Band Form",
                "steps": "Stand on a resistance band holding the ends at your thighs, then push your hips back with soft knees and a flat back, sliding your hands down your legs until you feel a strong hamstring stretch. Drive your hips forwards to stand tall for 10-12 reps for 3 sets, keeping the band close to your body throughout. Stop if you feel sharp back or hamstring pain, and reduce range or band tension if your back rounds.",
                "video": "videos/romanian-deadlift-band-form.mp4",
                "steps_hi": "रेजिस्टेंस बैंड पर खड़े होकर उसके सिरे जांघों के पास पकड़ें, फिर घुटने हल्के मोड़कर और पीठ सीधी रखकर कूल्हे पीछे धकेलें, हाथ पैरों पर नीचे सरकाते हुए जब तक जांघ के पीछे तेज खिंचाव महसूस हो। कूल्हों को आगे लाकर सीधे खड़े हों, 10-12 बार के 3 सेट करें और बैंड को पूरे समय शरीर के पास रखें। पीठ या जांघ के पीछे तेज दर्द हो तो रुक जाएं, और पीठ गोल हो तो सीमा या बैंड का तनाव कम करें।"
            },
            {
                "name": "Overhead Press Ribs Down Control",
                "steps": "Stand tall holding dumbbells at shoulder height, squeeze your glutes and brace your core with ribs down, then press overhead without arching your lower back or flaring your ribs. Lower slowly for 8-10 reps for 3 sets, finishing with biceps near your ears and wrists stacked over elbows. Stop if you feel sharp shoulder or back pain, and reduce the weight if you have to lean back to complete a rep.",
                "video": "videos/overhead-press-ribs-down-control.mp4",
                "steps_hi": "डंबल कंधों की ऊंचाई पर पकड़कर सीधे खड़े हों, कूल्हे दबाएं और पसलियां नीचे रखते हुए पेट कसें, फिर कमर मोड़े या पसलियां फैलाए बिना सिर के ऊपर धकेलें। धीरे-धीरे नीचे लाते हुए 8-10 बार के 3 सेट करें, अंत में बाजू कानों के पास और कलाई कोहनी के ऊपर रखें। कंधे या पीठ में तेज दर्द हो तो रुक जाएं, और कोई बार पूरा करने के लिए पीछे झुकना पड़े तो वजन कम करें।"
            },
            {
                "name": "Gym Lower Back Extension Hold Prone",
                "steps": "Lie face down with arms by your sides or crossed on your chest, gently lift your chest and head a small amount by using your back and glute muscles while keeping your neck neutral and hips on the floor. Hold for 5-10 seconds and repeat 6-10 times for 2-3 sets, breathing normally throughout. Stop if you feel sharp back pain, leg pain, numbness or tingling, and keep the lift small rather than forcing height.",
                "video": "videos/gym-lower-back-extension-hold-prone.mp4",
                "steps_hi": "पेट के बल लेटें, बाजू बगल में या छाती पर क्रॉस रखें, गर्दन सीधी और कूल्हे जमीन पर रखते हुए पीठ व कूल्हों की मांसपेशियों से छाती और सिर हल्का सा उठाएं। 5-10 सेकंड रोकें और 6-10 बार, 2-3 सेट दोहराएं, पूरे समय सामान्य सांस लेते रहें। पीठ में तेज दर्द, पैर में दर्द, सुन्नपन या झुनझुनी हो तो रुक जाएं, और ऊंचाई जबरदस्ती बढ़ाने के बजाय उठान छोटा रखें।"
            }
        ],
        "Racket & Golf — Tennis, Badminton, Golf": [
            {
                "name": "Tennis Elbow Eccentric Wrist Lowering",
                "steps": "Rest your forearm on a table with wrist over the edge, palm down, holding a light weight, use your other hand to lift the wrist up, then slowly lower it over 3-4 seconds using only the affected side. Do 10-15 slow lowerings for 2-3 sets once daily, increasing weight only when pain during and after stays mild. Stop if pain is sharp or clearly worse the next day, and seek review if elbow pain persists or grip weakens.",
                "video": "videos/tennis-elbow-eccentric-wrist-lowering.mp4",
                "steps_hi": "बाजू का अगला हिस्सा मेज पर रखें, कलाई किनारे से बाहर और हथेली नीचे रखकर हल्का वजन पकड़ें, दूसरे हाथ से कलाई ऊपर उठाएं, फिर केवल प्रभावित तरफ से 3-4 सेकंड में धीरे-धीरे नीचे लाएं। धीरे-धीरे 10-15 बार नीचे लाने के 2-3 सेट दिन में एक बार करें, और दौरान व बाद में दर्द हल्का रहे तभी वजन बढ़ाएं। दर्द तेज हो या अगले दिन स्पष्ट रूप से बढ़ा हो तो रुक जाएं, और कोहनी का दर्द बना रहे या पकड़ कमजोर हो तो जांच कराएं।"
            },
            {
                "name": "Badminton Overhead Smash Shoulder Band",
                "steps": "Anchor a band low behind you, hold it with your racket arm in a cocked overhead position with elbow bent, then pull forwards and down as in a smash while rotating your trunk and keeping your shoulder down away from your ear. Do 10-12 controlled reps for 2-3 sets, returning slowly to the start each time. Stop if you feel sharp shoulder pain, pinching or clicking with pain, and lighten the band if you shrug or arch your back.",
                "video": "videos/badminton-overhead-smash-shoulder-band.mp4",
                "steps_hi": "बैंड को पीछे नीचे बांधें, रैकेट वाले हाथ से कोहनी मोड़कर सिर के ऊपर स्मैश वाली स्थिति में पकड़ें, फिर धड़ घुमाते हुए और कंधे को कान से दूर नीचे रखते हुए आगे व नीचे खींचें। नियंत्रण से 10-12 बार के 2-3 सेट करें और हर बार धीरे-धीरे शुरुआती स्थिति में लौटें। कंधे में तेज दर्द, चुभन या दर्द के साथ आवाज हो तो रुक जाएं, और कंधा उठे या कमर मुड़े तो बैंड हल्का करें।"
            },
            {
                "name": "Golf Rotation Hip Shoulder Separation",
                "steps": "Stand in a golf stance with arms crossed over your chest, keep your hips facing forwards and rotate your shoulders and upper back as far as comfortable, then reverse by rotating your hips while keeping your shoulders still. Do 8-10 slow rotations each way for 2-3 sets, moving only through a pain-free range. Stop if you feel sharp back, hip or shoulder pain, and make the movement smaller if you lose balance or hold your breath.",
                "video": "videos/golf-rotation-hip-shoulder-separation.mp4",
                "steps_hi": "गोल्फ की मुद्रा में बाजू छाती पर क्रॉस करके खड़े हों, कूल्हों को आगे की ओर रखकर कंधे व ऊपरी पीठ आरामदायक सीमा तक घुमाएं, फिर कंधे स्थिर रखकर कूल्हे घुमाकर उल्टा करें। हर दिशा में धीरे-धीरे 8-10 घुमाव के 2-3 सेट करें और केवल दर्द-रहित सीमा में चलें। पीठ, कूल्हे या कंधे में तेज दर्द हो तो रुक जाएं, और संतुलन बिगड़े या सांस रुके तो गति छोटी करें।"
            },
            {
                "name": "Racket Player Split Step Reaction",
                "steps": "Do a small two-footed split-step hop and land softly on the balls of your feet with knees bent and aligned over your toes, then immediately push off one step forwards, sideways or backwards as if reacting to a shot. Repeat for 20-30 seconds for 3-4 sets with rest between sets, staying light and balanced on each landing. Stop if you feel sharp pain, swelling or instability, and slow down if landings become heavy or knees cave inwards.",
                "video": "videos/racket-player-split-step-reaction.mp4",
                "steps_hi": "दोनों पैरों से छोटी स्प्लिट-स्टेप उछाल करें और घुटने मोड़कर पंजों की दिशा में रखते हुए पैरों के अगले भाग पर नरम उतरें, फिर शॉट पर प्रतिक्रिया की तरह तुरंत एक कदम आगे, बगल में या पीछे धक्का दें। 20-30 सेकंड दोहराएं, 3-4 सेट करें और सेटों के बीच आराम लें, हर लैंडिंग हल्की व संतुलित रखें। तेज दर्द, सूजन या अस्थिरता हो तो रुक जाएं, और लैंडिंग भारी हो या घुटने अंदर गिरें तो गति धीमी करें।"
            }
        ],
        "Warm-Up, Mobility & Return-to-Sport Test": [
            {
                "name": "Dynamic Warm Up Leg Swing Front Side",
                "steps": "Hold a wall or fence for balance and swing one leg forwards and backwards like a pendulum, keeping your trunk tall and hips facing forwards, then swing it across your body side to side. Do 10-15 easy swings in each direction per leg for 2 sets, gradually increasing range as you warm up without forcing the stretch. Stop if you feel sharp groin, hip or hamstring pain, and keep swings smaller if you have to twist or lean to gain height.",
                "video": "videos/dynamic-warm-up-leg-swing-front-side.mp4",
                "steps_hi": "संतुलन के लिए दीवार या बाड़ पकड़ें और एक पैर को पेंडुलम की तरह आगे-पीछे झुलाएं, धड़ सीधा और कूल्हे आगे की ओर रखें, फिर उसे शरीर के आर-पार बगल में झुलाएं। हर पैर से हर दिशा में 10-15 आसान झुलाव के 2 सेट करें और गर्म होते हुए बिना जबरदस्ती खिंचाव के सीमा धीरे-धीरे बढ़ाएं। कमर के जोड़, कूल्हे या जांघ के पीछे तेज दर्द हो तो रुक जाएं, और ऊंचाई के लिए मुड़ना या झुकना पड़े तो झुलाव छोटा रखें।"
            },
            {
                "name": "Single Leg Hop for Distance Test",
                "steps": "Only when cleared for hop testing, stand on one leg behind a line, hop as far forwards as you can and land on the same leg, sticking the landing for 2 seconds with knee aligned over your toes before measuring the distance. Do up to 3 measured hops per leg after a practice hop, comparing sides rather than chasing a single best effort. Stop the test if you feel sharp pain, swelling, instability or cannot stick the landing, and do not test if you have not been cleared.",
                "video": "videos/single-leg-hop-for-distance-test.mp4",
                "steps_hi": "केवल हॉप परीक्षण की अनुमति मिलने पर एक पैर पर रेखा के पीछे खड़े हों, जितना हो सके उतना आगे उछलें और उसी पैर पर उतरें, दूरी नापने से पहले घुटना पंजे की दिशा में रखकर 2 सेकंड स्थिर रुकें। एक अभ्यास उछाल के बाद हर पैर से अधिकतम 3 नापी हुई उछाल करें और एक सर्वश्रेष्ठ प्रयास के पीछे भागने के बजाय दोनों तरफ की तुलना करें। तेज दर्द, सूजन, अस्थिरता हो या लैंडिंग पर रुक न पाएं तो परीक्षण बंद करें, और अनुमति न मिली हो तो परीक्षण न करें।"
            },
            {
                "name": "Y Reach Balance Test Sport",
                "steps": "Stand on one leg at the centre of a Y shape taped on the floor and reach the other foot as far as possible forwards, then back-inside and back-outside, tapping lightly while keeping your stance knee aligned over your toes. Do 3 measured reaches in each direction per leg after practice attempts, recording the best controlled reach on each side. Stop if you feel sharp pain, swelling or repeated loss of balance, and do not use this as a return-to-sport pass mark without professional guidance.",
                "video": "videos/y-reach-balance-test-sport.mp4",
                "steps_hi": "फर्श पर टेप से बने Y आकार के केंद्र में एक पैर पर खड़े हों और दूसरे पैर को आगे, फिर पीछे-अंदर और पीछे-बाहर जितना हो सके उतना ले जाकर हल्के से छुएं, खड़े पैर का घुटना पंजे की दिशा में रखें। अभ्यास प्रयासों के बाद हर पैर से हर दिशा में 3 नापी हुई पहुंच करें और हर तरफ की सर्वश्रेष्ठ नियंत्रित पहुंच दर्ज करें। तेज दर्द, सूजन या बार-बार संतुलन खोने पर रुक जाएं, और पेशेवर मार्गदर्शन के बिना इसे खेल में वापसी का उत्तीर्ण मानक न मानें।"
            },
            {
                "name": "World Greatest Stretch Athlete",
                "steps": "Step into a deep lunge, place both hands inside your front foot, drop your back knee if needed, then rotate your chest open by reaching one arm to the ceiling while keeping your front knee tracking over your toes. Hold each position for 3-5 seconds and repeat 4-6 times per side for 2 sets, moving slowly between the lunge, rotation and hamstring stretch. Stop if you feel sharp hip, groin, knee or back pain, and shorten the lunge if you cannot keep your heel down or trunk steady.",
                "video": "videos/world-greatest-stretch-athlete.mp4",
                "steps_hi": "गहरे लंज में कदम रखें, दोनों हाथ आगे वाले पैर के अंदर रखें, जरूरत हो तो पिछला घुटना नीचे रखें, फिर आगे वाला घुटना पंजे की दिशा में रखते हुए एक बाजू छत की ओर ले जाकर छाती खोलते हुए घुमाएं। हर स्थिति 3-5 सेकंड रोकें और हर तरफ 4-6 बार, 2 सेट दोहराएं, लंज, घुमाव और जांघ के पीछे के खिंचाव के बीच धीरे-धीरे चलें। कूल्हे, कमर के जोड़, घुटने या पीठ में तेज दर्द हो तो रुक जाएं, और एड़ी नीचे या धड़ स्थिर न रख पाएं तो लंज छोटा करें।"
            },
            {
                "name": "Triple Hop Landing Control Test",
                "steps": "Only when cleared for hop testing, perform three consecutive forward hops on the same leg, landing each time with hip and knee bent, knee aligned over your toes and trunk steady, then stick the final landing for 2 seconds and measure the total distance. Do up to 3 attempts per leg after a practice run, comparing distance and landing quality between sides. Stop the test if you feel sharp pain, swelling, instability or the knee repeatedly caves inwards, and do not test without clearance.",
                "video": "videos/triple-hop-landing-control-test.mp4",
                "steps_hi": "केवल हॉप परीक्षण की अनुमति मिलने पर उसी पैर से लगातार तीन आगे की उछाल करें, हर बार कूल्हा-घुटना मोड़कर, घुटना पंजे की दिशा में और धड़ स्थिर रखकर उतरें, फिर अंतिम लैंडिंग पर 2 सेकंड रुककर कुल दूरी नापें। अभ्यास के बाद हर पैर से अधिकतम 3 प्रयास करें और दोनों तरफ की दूरी व लैंडिंग की गुणवत्ता की तुलना करें। तेज दर्द, सूजन, अस्थिरता हो या घुटना बार-बार अंदर गिरे तो परीक्षण बंद करें, और अनुमति के बिना परीक्षण न करें।"
            }
        ]
    },
    "Desk Worker": {
        "2-Minute Desk Break Routine": [
            {
                "name": "Two Minute Desk Break Full Routine",
                "steps": "Every hour, stand up for 2 minutes. Reach both arms overhead, bend gently to each side, roll your shoulders and march on the spot. Sit back down tall and relaxed.",
                "video": "videos/two-minute-desk-break-full-routine.mp4",
                "steps_hi": "हर घंटे 2 मिनट के लिए खड़े हो जाइए। दोनों बाजू सिर के ऊपर उठाइए, धीरे-धीरे दोनों तरफ झुकिए, कंधे घुमाइए और जगह पर मार्च कीजिए। फिर सीधे बैठ जाइए।"
            },
            {
                "name": "Desk Sit to Stand Every Hour",
                "steps": "Stand up from your chair without pushing with your hands, stand tall for 5 seconds, then sit down slowly. Repeat 5 times every hour.",
                "video": "videos/desk-sit-to-stand-every-hour.mp4",
                "steps_hi": "कुर्सी से बिना हाथों का सहारा लिए खड़े हो जाइए, 5 सेकंड सीधे खड़े रहिए, फिर धीरे से बैठ जाइए। हर घंटे 5 बार दोहराइए।"
            },
            {
                "name": "Desk March and Arm Swing Break",
                "steps": "Stand beside your desk and march on the spot for 1 minute, lifting your knees comfortably and swinging your arms. Breathe normally throughout.",
                "video": "videos/desk-march-and-arm-swing-break.mp4",
                "steps_hi": "मेज़ के पास खड़े होकर 1 मिनट जगह पर मार्च कीजिए, घुटने आराम से उठाइए और बाजू झुलाइए। सामान्य रूप से सांस लेते रहिए।"
            },
            {
                "name": "Water Break Walk Reminder Drill",
                "steps": "Keep a water bottle away from your desk. Every hour, walk to refill it, drink a glass of water and walk back slowly. Repeat through the working day.",
                "video": "videos/water-break-walk-reminder-drill.mp4",
                "steps_hi": "पानी की बोतल मेज़ से दूर रखिए। हर घंटे उठकर बोतल भरिए, एक गिलास पानी पीजिए और धीरे-धीरे वापस आइए। पूरे कार्य दिवस में दोहराइए।"
            }
        ],
        "Neck, Shoulder and Headache": [
            {
                "name": "Desk Neck Side Stretch Ear to Shoulder",
                "steps": "Sit tall. Tilt your ear toward one shoulder until you feel a gentle stretch, using your hand lightly. Hold 20 seconds, then repeat on the other side.",
                "video": "videos/desk-neck-side-stretch-ear-to-shoulder.mp4",
                "steps_hi": "सीधे बैठिए। कान को एक कंधे की ओर झुकाइए जब तक हल्का खिंचाव महसूस हो, हाथ का हल्का सहारा लीजिए। 20 सेकंड रोकिए, फिर दूसरी तरफ दोहराइए।"
            },
            {
                "name": "Desk Shoulder Shrug Drop Release",
                "steps": "Lift both shoulders up toward your ears, hold 3 seconds, then drop them down and relax completely. Repeat 8 times.",
                "video": "videos/desk-shoulder-shrug-drop-release.mp4",
                "steps_hi": "दोनों कंधे कानों की ओर उठाइए, 3 सेकंड रोकिए, फिर नीचे छोड़कर पूरी तरह ढीला कर दीजिए। 8 बार दोहराइए।"
            },
            {
                "name": "Screen Headache Suboccipital Release",
                "steps": "Place your fingertips at the base of your skull. Press gently and nod your chin down a little. Hold 20-30 seconds and breathe slowly. Stop if pain increases.",
                "video": "videos/screen-headache-suboccipital-release.mp4",
                "steps_hi": "उंगलियों के सिरे खोपड़ी के नीचे वाले हिस्से पर रखिए। हल्का दबाव दीजिए और ठुड्डी थोड़ा नीचे झुकाइए। 20-30 सेकंड रोककर धीरे सांस लीजिए। दर्द बढ़े तो रुक जाइए।"
            },
            {
                "name": "Desk Chin Tuck Screen Distance",
                "steps": "Sit tall looking at the screen. Gently draw your chin straight back, making a double chin, hold 5 seconds, then relax. Repeat 10 times.",
                "video": "videos/desk-chin-tuck-screen-distance.mp4",
                "steps_hi": "स्क्रीन की ओर देखते हुए सीधे बैठिए। ठुड्डी को धीरे से सीधा पीछे खींचिए, 5 सेकंड रोकिए, फिर ढीला छोड़िए। 10 बार दोहराइए।"
            },
            {
                "name": "Desk Upper Trap Stretch Hand Under Chair",
                "steps": "Hold the side of your chair with one hand. Tilt your head away from that side until the neck and shoulder stretch. Hold 20 seconds each side.",
                "video": "videos/desk-upper-trap-stretch-hand-under-chair.mp4",
                "steps_hi": "एक हाथ से कुर्सी का किनारा पकड़िए। सिर को उस तरफ से दूर झुकाइए जब तक गर्दन-कंधे में खिंचाव आए। हर तरफ 20 सेकंड रोकिए।"
            },
            {
                "name": "Desk Shoulder Blade Pinch Hold",
                "steps": "Sit tall with elbows bent. Squeeze your shoulder blades together and slightly down, hold 5 seconds, then relax. Repeat 10 times.",
                "video": "videos/desk-shoulder-blade-pinch-hold.mp4",
                "steps_hi": "कोहनियां मोड़कर सीधे बैठिए। कंधों की हड्डियों को आपस में और हल्का नीचे दबाइए, 5 सेकंड रोकिए, फिर ढीला छोड़िए। 10 बार दोहराइए।"
            }
        ],
        "Wrist, Hand and Forearm": [
            {
                "name": "Desk Wrist Prayer Stretch Break",
                "steps": "Press your palms together in front of your chest and slowly lower your hands until the wrists stretch gently. Hold 20 seconds. Repeat 3 times.",
                "video": "videos/desk-wrist-prayer-stretch-break.mp4",
                "steps_hi": "छाती के सामने हथेलियां जोड़िए और हाथों को धीरे-धीरे नीचे लाइए जब तक कलाई में हल्का खिंचाव आए। 20 सेकंड रोकिए। 3 बार दोहराइए।"
            },
            {
                "name": "Mouse Hand Finger Spread Band",
                "steps": "Place a rubber band around your fingers and thumb. Spread your fingers wide against the band, hold 3 seconds, then close slowly. Repeat 10 times.",
                "video": "videos/mouse-hand-finger-spread-band.mp4",
                "steps_hi": "उंगलियों और अंगूठे के चारों ओर रबर बैंड लगाइए। बैंड के खिलाफ उंगलियां चौड़ी फैलाइए, 3 सेकंड रोकिए, फिर धीरे बंद कीजिए। 10 बार दोहराइए।"
            },
            {
                "name": "Desk Forearm Rotation Palm Up Down",
                "steps": "Keep your elbow tucked at your side and bent. Slowly turn your palm up, then palm down, moving only the forearm. Repeat 10 times each way.",
                "video": "videos/desk-forearm-rotation-palm-up-down.mp4",
                "steps_hi": "कोहनी को शरीर से सटाकर मोड़े रखिए। केवल अग्रबाहु घुमाते हुए हथेली धीरे-धीरे ऊपर, फिर नीचे कीजिए। हर तरफ 10 बार दोहराइए।"
            },
            {
                "name": "Typing Wrist Neutral Position Check",
                "steps": "While typing, keep your wrists straight and floating, not bent up or resting on the desk edge. Check every 20 minutes and shake your hands out.",
                "video": "videos/typing-wrist-neutral-position-check.mp4",
                "steps_hi": "टाइप करते समय कलाइयां सीधी और हवा में रखिए, न ऊपर मुड़ी हों न मेज़ के किनारे पर टिकी हों। हर 20 मिनट में जांचिए और हाथ झटक लीजिए।"
            },
            {
                "name": "Desk Thumb Stretch Screen Hand",
                "steps": "Gently pull your thumb away from your palm with the other hand until the base of the thumb stretches. Hold 20 seconds each side.",
                "video": "videos/desk-thumb-stretch-screen-hand.mp4",
                "steps_hi": "दूसरे हाथ से अंगूठे को हथेली से धीरे दूर खींचिए जब तक अंगूठे के आधार में खिंचाव आए। हर तरफ 20 सेकंड रोकिए।"
            }
        ],
        "Eye Strain": [
            {
                "name": "Eye Strain 20-20-20 Rule Practice",
                "steps": "Every 20 minutes, look away from the screen at something about 20 feet away for 20 seconds. Blink slowly a few times, then return to work.",
                "video": "videos/eye-strain-20-20-20-rule-practice.mp4",
                "steps_hi": "हर 20 मिनट में स्क्रीन से नजर हटाकर लगभग 20 फीट दूर की किसी चीज को 20 सेकंड देखिए। धीरे-धीरे कुछ बार पलकें झपकाइए, फिर काम पर लौटिए।"
            },
            {
                "name": "Desk Eye Palming Relaxation",
                "steps": "Rub your palms warm, then cup them gently over your closed eyes without pressing. Rest for 30-60 seconds and breathe slowly.",
                "video": "videos/desk-eye-palming-relaxation.mp4",
                "steps_hi": "हथेलियां रगड़कर गर्म कीजिए, फिर बंद आंखों पर बिना दबाए हल्के से रखिए। 30-60 सेकंड आराम कीजिए और धीरे सांस लीजिए।"
            }
        ],
        "Back, Thoracic and Sitting Posture": [
            {
                "name": "Desk Thoracic Extension Chair Back",
                "steps": "Sit with the chair back at your mid-back, hands behind your head. Gently arch backwards over the chair, hold 5 seconds, then return. Repeat 8 times.",
                "video": "videos/desk-thoracic-extension-chair-back.mp4",
                "steps_hi": "कुर्सी की पीठ को पीठ के बीच में रखकर बैठिए, हाथ सिर के पीछे रखिए। कुर्सी के सहारे धीरे पीछे झुकिए, 5 सेकंड रोकिए, फिर वापस आइए। 8 बार दोहराइए।"
            },
            {
                "name": "Sitting Posture Feet Flat Screen Eye Level",
                "steps": "Set your chair so feet rest flat, knees level with hips, and the top of the screen is at eye level about an arm's length away. Recheck whenever you sit down.",
                "video": "videos/sitting-posture-feet-flat-screen-eye-level.mp4",
                "steps_hi": "कुर्सी ऐसी रखिए कि पैर जमीन पर सपाट रहें, घुटने कूल्हों के बराबर हों और स्क्रीन का ऊपरी हिस्सा आंखों के बराबर, लगभग एक बाजू की दूरी पर हो। हर बार बैठने पर जांचिए।"
            },
            {
                "name": "Desk Seated Cat Cow Chair",
                "steps": "Sit near the front of the chair, hands on knees. Round your back and tuck your chin, then arch your back and lift your chest. Move slowly 8 times.",
                "video": "videos/desk-seated-cat-cow-chair.mp4",
                "steps_hi": "कुर्सी के आगे वाले हिस्से पर बैठिए, हाथ घुटनों पर रखिए। पीठ गोल करके ठुड्डी झुकाइए, फिर पीठ मोड़कर छाती उठाइए। धीरे-धीरे 8 बार कीजिए।"
            },
            {
                "name": "Desk Lumbar Roll Support Set Up",
                "steps": "Place a small roll or cushion in the curve of your lower back. Sit back into it so your back stays supported and tall while you work.",
                "video": "videos/desk-lumbar-roll-support-set-up.mp4",
                "steps_hi": "कमर के मोड़ में छोटा रोल या कुशन रखिए। उससे सटकर बैठिए ताकि काम करते समय पीठ को सहारा मिले और आप सीधे बैठे रहें।"
            },
            {
                "name": "Desk Seated Figure Four Hip Open",
                "steps": "Sit tall and rest one ankle on the opposite knee. Lean forward gently from the hips until the buttock stretches. Hold 20 seconds each side.",
                "video": "videos/desk-seated-figure-four-hip-open.mp4",
                "steps_hi": "सीधे बैठकर एक टखना दूसरे घुटने पर रखिए। कूल्हों से धीरे आगे झुकिए जब तक नितंब में खिंचाव आए। हर तरफ 20 सेकंड रोकिए।"
            },
            {
                "name": "Desk Standing Back Extension Hands on Hips",
                "steps": "Stand with hands on your hips. Gently lean backwards, looking slightly up, hold 3 seconds, then return to standing tall. Repeat 8 times.",
                "video": "videos/desk-standing-back-extension-hands-on-hips.mp4",
                "steps_hi": "हाथ कूल्हों पर रखकर खड़े होइए। धीरे-धीरे पीछे झुकिए, नजर हल्की ऊपर रखिए, 3 सेकंड रोकिए, फिर सीधे खड़े हो जाइए। 8 बार दोहराइए।"
            }
        ],
        "Hip Flexor, Glute and Legs": [
            {
                "name": "Desk Hip Flexor Lunge Stretch Standing",
                "steps": "Step one foot back into a small lunge, tuck your tailbone under and shift forward until the front of the back hip stretches. Hold 20 seconds each side.",
                "video": "videos/desk-hip-flexor-lunge-stretch-standing.mp4",
                "steps_hi": "एक पैर पीछे रखकर छोटा लंज बनाइए, पूंछ की हड्डी अंदर दबाइए और आगे बढ़िए जब तक पीछे वाले कूल्हे के आगे खिंचाव आए। हर तरफ 20 सेकंड रोकिए।"
            },
            {
                "name": "Desk Glute Squeeze Standing Break",
                "steps": "Stand tall and squeeze both buttocks firmly for 5 seconds, then relax fully. Repeat 10 times during a standing break.",
                "video": "videos/desk-glute-squeeze-standing-break.mp4",
                "steps_hi": "सीधे खड़े होकर दोनों नितंब 5 सेकंड कसकर दबाइए, फिर पूरी तरह ढीला छोड़िए। खड़े होने के विराम में 10 बार दोहराइए।"
            },
            {
                "name": "Desk Calf Raise Behind Chair",
                "steps": "Hold the back of a chair for balance. Rise up onto your toes, hold 2 seconds, then lower slowly. Repeat 12 times.",
                "video": "videos/desk-calf-raise-behind-chair.mp4",
                "steps_hi": "संतुलन के लिए कुर्सी की पीठ पकड़िए। पंजों पर ऊपर उठिए, 2 सेकंड रोकिए, फिर धीरे नीचे आइए। 12 बार दोहराइए।"
            },
            {
                "name": "Desk Ankle Pump Under Table",
                "steps": "While seated, pump your feet up and down from the ankles, toes up then toes down. Continue for 30 seconds every hour to reduce swelling.",
                "video": "videos/desk-ankle-pump-under-table.mp4",
                "steps_hi": "बैठे-बैठे टखनों से पैर ऊपर-नीचे कीजिए, पंजे ऊपर फिर पंजे नीचे। सूजन कम करने के लिए हर घंटे 30 सेकंड कीजिए।"
            }
        ],
        "Standing Desk, Walking and Stairs": [
            {
                "name": "Standing Desk Weight Shift Routine",
                "steps": "While working standing, shift your weight slowly from one foot to the other every few minutes. Keep knees soft and stand tall.",
                "video": "videos/standing-desk-weight-shift-routine.mp4",
                "steps_hi": "खड़े होकर काम करते समय हर कुछ मिनट में वजन धीरे-धीरे एक पैर से दूसरे पैर पर बदलिए। घुटने हल्के ढीले और शरीर सीधा रखिए।"
            },
            {
                "name": "Walking Meeting Posture Walk",
                "steps": "Walk tall with chin level, shoulders relaxed and arms swinging naturally. Take comfortable steps and breathe steadily through the meeting.",
                "video": "videos/walking-meeting-posture-walk.mp4",
                "steps_hi": "ठुड्डी बराबर, कंधे ढीले और बाजू स्वाभाविक रूप से झुलाते हुए सीधे चलिए। आरामदायक कदम लीजिए और पूरी बैठक में स्थिर सांस लीजिए।"
            },
            {
                "name": "Office Stair Climb Two Flights",
                "steps": "Use the stairs instead of the lift for two flights. Hold the rail lightly, place your whole foot on each step and climb at a comfortable pace.",
                "video": "videos/office-stair-climb-two-flights.mp4",
                "steps_hi": "लिफ्ट की जगह दो मंजिल सीढ़ियां चढ़िए। रेलिंग हल्के से पकड़िए, हर सीढ़ी पर पूरा पैर रखिए और आरामदायक गति से चढ़िए।"
            }
        ]
    }
};
if (typeof window !== 'undefined') window.EXERCISE_LIBRARY = EXERCISE_LIBRARY;
