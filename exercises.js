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
    }
};
if (typeof window !== 'undefined') window.EXERCISE_LIBRARY = EXERCISE_LIBRARY;
