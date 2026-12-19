/* =====================================================================
   CLINIOSPHERE PMS - CLINICAL EXERCISE AUTO-SUGGESTION ENGINE
   ---------------------------------------------------------------------
   Automatically maps patient clinical diagnosis (from diagnosis.js,
   free typing, or acronyms) to evidence-based rehabilitation protocols
   from EXERCISE_LIBRARY (exercises.js).
   
   Powers:
   1. Patient Enrollment (Step 04 Home Exercise Plan HEP)
   2. Clinical HEP Library Tab (tab-exercises)
   3. Patient Detail Exercise Plan Modal (exercise-plan-modal)
   4. Enrollment HEP Library Browser Modal (enroll-hep-modal)
   ===================================================================== */

(function () {
    "use strict";

    /* =================================================================
       1. CLINICAL REHABILITATION PROTOCOLS DATABASE
       ================================================================= */

    const CLINICAL_PROTOCOLS = [
        /* ------------------ CERVICAL & SPINE ------------------ */
        {
            id: "cervical_radiculopathy",
            title: "Cervical Radiculopathy / Nerve Root Protocol",
            region: "Cervical & Upper Back",
            category: "Nerve Glides & Headaches",
            keywords: [
                "cervical radiculopathy", "radiculopathy", "cervical nerve root", "radiating neck pain",
                "cervical disc herniation", "cervical disc prolapse", "cervical slip disc", "cervical pinched nerve",
                "brachial neuralgia", "brachial plexus", "neck pain radiating to arm"
            ],
            exercises: [
                { name: "Supine Chin Tuck (The Nod)", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Unloads cervical nerve roots & activates deep flexors" },
                { name: "Median Nerve Slider", sets: "2 sets × 15 reps", freq: "Twice daily", rationale: "Restores pain-free median nerve longitudinal mobility" },
                { name: "Wall-Supported Chin Tuck", sets: "3 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "Corrects forward head posture to widen neural foramina" },
                { name: "Ulnar Nerve Slider", sets: "2 sets × 15 reps", freq: "Twice daily", rationale: "Mobilizes C8-T1 nerve roots and ulnar pathway" },
                { name: "Brugger’s Relief Position", sets: "3 breaths every hour", freq: "Hourly", rationale: "Postural decompression during prolonged sitting" },
                { name: "Serratus Wall Slides", sets: "2 sets × 12 reps", freq: "Daily", rationale: "Scapular upward rotation to support cervical spine" }
            ]
        },
        {
            id: "cervical_spondylosis",
            title: "Cervical Spondylosis & Neck Pain Protocol",
            region: "Cervical & Upper Back",
            category: "Deep Neck Flexor (DNF) & Stability",
            keywords: [
                "cervical spondylosis", "cervical pain", "neck pain", "cervical strain", "neck spasm",
                "cervical arthritis", "cervical degeneration", "stiff neck", "trapezitis", "c-spine pain",
                "cervical spine", "cervicalgia", "neck stiffness"
            ],
            exercises: [
                { name: "Supine Chin Tuck (The Nod)", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Strengthens deep neck flexors (longus colli/capitis)" },
                { name: "Active Cervical Rotation", sets: "2 sets × 10 reps", freq: "3 times daily", rationale: "Restores gentle rotational range of motion" },
                { name: "Cervical Lateral Flexion", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Lengthens tight lateral cervical structures" },
                { name: "Isometric Extension (Backward)", sets: "2 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "Strengthens posterior cervical stabilizers without joint shear" },
                { name: "Wall Angels", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Retrains scapulothoracic postural integration" },
                { name: "Upper Trap Stretch (Active)", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Releases hypertonic upper trapezius muscle" }
            ]
        },
        {
            id: "cervicogenic_headache",
            title: "Cervicogenic Headache & Suboccipital Release",
            region: "Cervical & Upper Back",
            category: "Nerve Glides & Headaches",
            keywords: [
                "cervicogenic headache", "headache", "occipital neuralgia", "suboccipital", "tension headache",
                "neck headache", "c1-c2", "cervical headache"
            ],
            exercises: [
                { name: "Suboccipital Self-Release", sets: "2-3 minutes", freq: "Twice daily", rationale: "Relieves hypertonicity of rectus capitis & obliquus muscles" },
                { name: "Supine Chin Tuck (The Nod)", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Elongates suboccipital region and activates DNF" },
                { name: "C1-C2 Self-SNAG", sets: "5-10 reps", freq: "Twice daily", rationale: "Mulligan technique to restore upper cervical facet glide" },
                { name: "Scalene Stretch", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Reduces scalene compression on thoracic outlet" },
                { name: "Brugger’s Relief Position", sets: "3 deep breaths", freq: "Hourly", rationale: "Breaks upper crossed forward-head posturing" }
            ]
        },
        {
            id: "thoracic_posture",
            title: "Thoracic Kyphosis & Postural Realignment",
            region: "Thoracic Spine & Posture",
            category: "2. Posture & Shoulder Blade Strength (Anti-Hunch)",
            keywords: [
                "postural dysfunction", "poor posture", "posture", "thoracic pain", "thoracic back pain",
                "mid back pain", "kyphosis", "dowager's hump", "dowager", "hunchback", "slouching",
                "upper crossed syndrome", "rounded shoulders", "forward head"
            ],
            exercises: [
                { name: "Cat-Cow Stretch", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Restores thoracic segmental flexion-extension mobility" },
                { name: "The 'Open Book' Stretch", sets: "10 reps each side", freq: "Twice daily", rationale: "Promotes thoracic rotation and anterior chest opening" },
                { name: "Wall Angels", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Re-educates lower trapezius and serratus anterior" },
                { name: "Scapular Squeezes", sets: "3 sets × 15 reps", freq: "3 times daily", rationale: "Strengthens rhomboids and mid-trapezius" },
                { name: "Doorway Chest Opener", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Stretches tight pectoralis major and minor" },
                { name: "Foam Roller Arching", sets: "2 minutes", freq: "Daily", rationale: "Passive extension mobilization of stiff thoracic segments" }
            ]
        },

        /* ------------------ LUMBAR SPINE & SCIATICA ------------------ */
        {
            id: "lumbar_disc_herniation",
            title: "Lumbar Disc Herniation / PIVD (McKenzie Protocol)",
            region: "Lumbar (Lower Back) & Sciatica",
            category: "1. First Aid: Acute Pain Relief (McKenzie Style)",
            keywords: [
                "lumbar disc herniation", "lumbar disc prolapse", "pivd", "slipped disc", "disc bulge",
                "disc protrusion", "disc extrusion", "herniated disc", "lumbar disc", "annular tear",
                "acute back pain with radiating"
            ],
            exercises: [
                { name: "Flat Stomach Rest", sets: "3-5 minutes", freq: "3 times daily", rationale: "Reduces acute hydrostatic intradiscal pressure" },
                { name: "Prop on Elbows", sets: "Hold 1-2 minutes", freq: "3 times daily", rationale: "McKenzie extension to promote anterior disc migration" },
                { name: "The Full Seal (Cobra)", sets: "10-15 reps (slow)", freq: "3 times daily", rationale: "Centralizes disc protrusion and relieves radiating symptoms" },
                { name: "Standing Lean Back", sets: "10 reps", freq: "Every 2 hours", rationale: "Extension in standing during work and prolonged sitting" },
                { name: "Full Bird-Dog", sets: "2 sets × 8 reps (5s hold)", freq: "Twice daily", rationale: "McGill stability training with zero spinal compressive load" }
            ]
        },
        {
            id: "sciatica_lumbar_radiculopathy",
            title: "Sciatica & Lumbar Nerve Flossing Protocol",
            region: "Lumbar (Lower Back) & Sciatica",
            category: "3. Sciatica: Nerve Flossing & Gliding",
            keywords: [
                "sciatica", "lumbar radiculopathy", "sciatic nerve", "sciatic pain", "radiating leg pain",
                "piriformis syndrome", "nerve root lumbar", "buttock pain radiating to leg"
            ],
            exercises: [
                { name: "Slump Floss (Level 1)", sets: "2 sets × 15 reps", freq: "Twice daily", rationale: "Low-tension neural mobilization of the sciatic tract" },
                { name: "Slump Floss (Level 2)", sets: "2 sets × 12 reps", freq: "Twice daily", rationale: "Dynamic neural excursion to free sciatic entrapments" },
                { name: "The Figure 4 Stretch", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Releases piriformis muscle compressing sciatic nerve" },
                { name: "Sciatic Wall Slide", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Non-provocative neural tension modulation" },
                { name: "Prop on Elbows", sets: "Hold 60 seconds", freq: "3 times daily", rationale: "Extension-based centralization of lumbar nerve root" },
                { name: "Full Bird-Dog", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Core endurance to protect irritated nerve roots" }
            ]
        },
        {
            id: "low_back_pain_mechanical",
            title: "Mechanical Low Back Pain & Lumbar Spondylosis",
            region: "Lumbar (Lower Back) & Sciatica",
            category: "4. Core Stability: The 'Big 3' & Beyond",
            keywords: [
                "low back pain", "lbp", "mechanical low back pain", "lumbar spondylosis", "lumbar degeneration",
                "lumbar pain", "lower back pain", "lumbago", "lumbar strain", "lumbar facet",
                "back ache", "back stiffness"
            ],
            exercises: [
                { name: "Angry Cat Stretch", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Gentle spinal flexion-extension joint lubrication" },
                { name: "Pelvic Tilt (Floor)", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Activates transversus abdominis and resets pelvic neutral" },
                { name: "Full Bird-Dog", sets: "3 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "McGill Big 3 core endurance without spine flexion load" },
                { name: "Full Dead Bug", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Anterior core stability and anti-extension control" },
                { name: "Bridge (Hold)", sets: "3 sets × 12 reps (5s hold)", freq: "Twice daily", rationale: "Gluteus maximus strengthening for lumbopelvic support" },
                { name: "Side Plank (on Knees)", sets: "3 sets × 20s hold", freq: "Daily", rationale: "Quadratus lumborum and lateral chain endurance" }
            ]
        },
        {
            id: "spinal_stenosis",
            title: "Lumbar Spinal Stenosis (Flexion-Biased)",
            region: "Lumbar (Lower Back) & Sciatica",
            category: "2. Flexibility: Stenosis & Arthritis Relief (Flexion)",
            keywords: [
                "spinal stenosis", "lumbar stenosis", "canal stenosis", "neurogenic claudication",
                "narrowing spinal canal", "lumbar canal stenosis", "stenosis"
            ],
            exercises: [
                { name: "One Knee to Chest", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Lumbar flexion to widen spinal canal and neural foramina" },
                { name: "Two Knees to Chest", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Decompresses posterior facet joints and foramen" },
                { name: "Child's Pose", sets: "Hold 30-45 seconds × 3", freq: "Twice daily", rationale: "Gentle lumbar flexion stretch in non-weight bearing" },
                { name: "Pelvic Tilt (Floor)", sets: "3 sets × 15 reps", freq: "Twice daily", rationale: "Posterior pelvic tilting to decrease lumbar lordosis" },
                { name: "Seated Toe Touch", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Safe seated lumbar flexion stretch" }
            ]
        },
        {
            id: "spondylolisthesis",
            title: "Spondylolisthesis & Lumbar Instability (Flexion/Core Bias)",
            region: "Lumbar (Lower Back) & Sciatica",
            category: "4. Core Stability: The 'Big 3' & Beyond",
            keywords: [
                "spondylolisthesis", "spondylolysis", "pars defect", "pars interarticularis",
                "lumbar instability", "anterolisthesis", "retrolisthesis", "spondy", "slipped vertebra"
            ],
            exercises: [
                { name: "Pelvic Tilt (Floor)", sets: "3 sets × 15 reps", freq: "Twice daily", rationale: "Posterior pelvic tilt to de-shear L5-S1 slipped vertebra" },
                { name: "Full Dead Bug", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Anti-extension deep abdominal core bracing without spinal shear" },
                { name: "Full Bird-Dog", sets: "3 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "Multifidus and gluteal endurance with neutral spine" },
                { name: "Angry Cat Stretch", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Gentle spinal flexion to offload pars interarticularis" },
                { name: "Two Knees to Chest", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Opens lumbar spinal canal and stretches tight thoracolumbar fascia" },
                { name: "Bridge (Hold)", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Gluteal stabilization to prevent excessive anterior pelvic tilt" }
            ]
        },
        {
            id: "ankylosing_spondylitis",
            title: "Ankylosing Spondylitis (AS) & Spinal Mobility Protocol",
            region: "Thoracic Spine & Posture",
            category: "1. Unlocking Mid-Back Stiffness (Mobility)",
            keywords: [
                "ankylosing spondylitis", "axial spondyloarthritis", "as spine", "bamboo spine",
                "sacroiliitis", "si joint pain", "sacroiliac joint", "inflammatory back pain"
            ],
            exercises: [
                { name: "Foam Roller Arching", sets: "2-3 minutes", freq: "Daily", rationale: "Counteracts thoracic kyphotic fusion and promotes spinal extension" },
                { name: "Cat-Cow Stretch", sets: "2 sets × 12 reps", freq: "Twice daily", rationale: "Multi-segmental axial mobility" },
                { name: "The 'Open Book' Stretch", sets: "10 reps each side", freq: "Twice daily", rationale: "Preserves ribcage and thoracic rotational excursion" },
                { name: "Doorway Chest Opener", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Prevents anterior chest collapse and maintains chest expansion" },
                { name: "Deep Belly Breathing", sets: "10 breaths", freq: "3 times daily", rationale: "Maintains vital lung capacity and costovertebral joint mobility" },
                { name: "Wall Angels", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Scapulothoracic extension and posture preservation" }
            ]
        },
        {
            id: "thoracic_outlet_syndrome",
            title: "Thoracic Outlet Syndrome (TOS) & Neurovascular Release",
            region: "Cervical & Upper Back",
            category: "Nerve Glides & Headaches",
            keywords: [
                "thoracic outlet syndrome", "tos", "scalene syndrome", "cervicothoracic pain",
                "thoracic outlet", "brachial compression", "neurovascular compression", "cervical rib"
            ],
            exercises: [
                { name: "Scalene Stretch", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Decompresses the interscalene triangle housing brachial plexus" },
                { name: "Doorway Chest Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Releases pectoralis minor space compression" },
                { name: "Scapular Squeezes (Downward)", sets: "3 sets × 12 reps", freq: "3 times daily", rationale: "Activates lower trapezius to elevate clavicle off first rib" },
                { name: "Brugger’s Relief Position", sets: "3 deep breaths", freq: "Hourly", rationale: "Restores postural upright alignment to widen thoracic outlet" },
                { name: "Serratus Wall Slides", sets: "2 sets × 12 reps", freq: "Daily", rationale: "Promotes upward rotation of scapula during arm elevation" },
                { name: "Median Nerve Slider", sets: "2 sets × 12 reps", freq: "Twice daily", rationale: "Gentle neural flossing through the thoracic and arm pathways" }
            ]
        },
        {
            id: "whiplash_disorder",
            title: "Whiplash Associated Disorder (WAD) & Neck Sprain",
            region: "Cervical & Upper Back",
            category: "Deep Neck Flexor (DNF) & Stability",
            keywords: [
                "whiplash", "wad", "whiplash injury", "cervical acceleration", "car accident neck",
                "acute neck strain", "cervical sprain", "neck sprain"
            ],
            exercises: [
                { name: "Supine Chin Tuck (The Nod)", sets: "3 sets × 10 reps (gentle)", freq: "Twice daily", rationale: "Re-recruits injured deep cervical flexors without superficial spasm" },
                { name: "DNF Endurance (Towel Roll)", sets: "Hold 15-30s", freq: "Twice daily", rationale: "Restores cervical lordotic curve support" },
                { name: "Passive Neck Rotation (Lying Down)", sets: "10 reps each side", freq: "3 times daily", rationale: "Gentle non-provocative movement to prevent muscle splinting" },
                { name: "Shoulder Rolls (Backward)", sets: "15 slow circles", freq: "3 times daily", rationale: "Relieves reflexive upper trapezius and levator muscle guarding" },
                { name: "Upper Trap Stretch (Active)", sets: "3 reps × 20s", freq: "Twice daily", rationale: "Lengthens spasm-prone neck-shoulder bridge" }
            ]
        },
        {
            id: "osteoporosis_spine",
            title: "Osteoporosis & Spine-Sparing Extensor Protocol",
            region: "Thoracic Spine & Posture",
            category: "2. Posture & Shoulder Blade Strength (Anti-Hunch)",
            keywords: [
                "osteoporosis", "osteopenia", "bone density", "low bone density", "compression fracture",
                "frail bone", "dowager's hump"
            ],
            exercises: [
                { name: "Prone Cobra (Cervical Focus)", sets: "2 sets × 8 reps (3s hold)", freq: "Daily", rationale: "Spine-sparing extensor strength without flexion risk" },
                { name: "Scapular Squeezes", sets: "3 sets × 12 reps", freq: "3 times daily", rationale: "Strengthens thoracic extensors to prevent wedge compression" },
                { name: "Wall Angels", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Postural alignment against gravity" },
                { name: "Doorway Chest Opener", sets: "3 reps × 20s", freq: "Twice daily", rationale: "Anterior chest expansion preventing rounded posture" }
            ]
        },

        /* ------------------ SHOULDER REHABILITATION ------------------ */
        {
            id: "frozen_shoulder",
            title: "Frozen Shoulder / Adhesive Capsulitis Protocol",
            region: "Shoulder Rehabilitation",
            category: "1. Early Mobility (Stiff / Frozen Shoulder)",
            keywords: [
                "adhesive capsulitis", "frozen shoulder", "shoulder stiffness", "periarthritis shoulder",
                "pas", "capsulitis", "stiff shoulder", "limited shoulder rom"
            ],
            exercises: [
                { name: "Arm Pendulum (Circles)", sets: "2 mins clockwise & counter", freq: "3 times daily", rationale: "Codman's distraction to lubricate glenohumeral joint" },
                { name: "Stick Rotation (Outward)", sets: "2 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "Restores external rotation (primary capsular deficit)" },
                { name: "Forward Wall Crawl", sets: "10 climbs forward", freq: "Twice daily", rationale: "Active-assisted overhead flexion progression" },
                { name: "Table Slide (Forward)", sets: "2 sets × 12 reps", freq: "Twice daily", rationale: "Low-friction shoulder elevation without impingement" },
                { name: "Towel Pull (Up Back)", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Restores internal rotation and behind-the-back reach" },
                { name: "Across the Chest Stretch", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Stretches tight posterior capsule" }
            ]
        },
        {
            id: "rotator_cuff_impingement",
            title: "Rotator Cuff & Shoulder Impingement Protocol",
            region: "Shoulder Rehabilitation",
            category: "4. Rotator Cuff & Strength (Bands/Weights)",
            keywords: [
                "rotator cuff", "rotator cuff injury", "rotator cuff tendinopathy", "rotator cuff tear",
                "supraspinatus", "supraspinatus tendinitis", "shoulder impingement", "shoulder impingement syndrome",
                "subacromial bursitis", "subacromial impingement", "shoulder tendinitis", "infraspinatus"
            ],
            exercises: [
                { name: "Band Pull (Outward)", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Strengthens infraspinatus & teres minor to depress humeral head" },
                { name: "Band Pull (Inward)", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Subscapularis strengthening for anterior cuff balance" },
                { name: "Forearm Wall Slides", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Serratus anterior activation for scapular upward rotation" },
                { name: "Prone 'Y' Lift", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Lower trapezius recruitment to clear subacromial space" },
                { name: "Prone 'T' Lift", sets: "2 sets × 12 reps", freq: "Daily", rationale: "Mid-trapezius and rhomboid scapular stabilizer control" },
                { name: "Wall Push-Up", sets: "2 sets × 12 reps", freq: "Daily", rationale: "Closed-chain scapular protraction stability" }
            ]
        },
        {
            id: "shoulder_instability",
            title: "Shoulder Instability & Dislocation Rehab",
            region: "Shoulder Rehabilitation",
            category: "3. Isometric Strengthening (No Movement)",
            keywords: [
                "shoulder instability", "shoulder dislocation", "shoulder subluxation", "labral tear",
                "bankart", "slap lesion", "slap tear", "hypermobile shoulder"
            ],
            exercises: [
                { name: "Doorway Push (Outward)", sets: "3 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "Isometric posterior dynamic stabilization" },
                { name: "Doorway Push (Inward)", sets: "3 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "Isometric anterior dynamic restraint" },
                { name: "Corner Blade Squeeze", sets: "3 sets × 15 reps", freq: "Twice daily", rationale: "Scapulothoracic anchoring for glenohumeral stability" },
                { name: "Side-Lying External Rotation", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Posterior cuff hypertrophy for dynamic containment" },
                { name: "Forearm Wall Slides", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Controlled upward rotation without translation" }
            ]
        },
        {
            id: "shoulder_ac_joint_ligament",
            title: "Shoulder AC Joint Sprain & Ligament Injury Protocol",
            region: "Shoulder Rehabilitation",
            category: "1. Early Mobility (Stiff / Frozen Shoulder)",
            keywords: [
                "ac joint sprain", "ac joint", "acromioclavicular", "shoulder separation",
                "acromioclavicular sprain", "shoulder ligament", "coracoclavicular", "shoulder sprain",
                "shoulder ligament injury", "shoulder ligament tear"
            ],
            exercises: [
                { name: "Arm Pendulum (Circles)", sets: "20 circles each way", freq: "3 times daily", rationale: "Gentle gravity-assisted joint decompression" },
                { name: "Doorway Push (Outward)", sets: "2 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "Strengthens posterior stabilizers without AC cross-body compression" },
                { name: "Corner Blade Squeeze", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Positions scapula in retraction to offload AC joint" },
                { name: "Stick Lift (Forward)", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Assisted forward flexion to maintain pain-free mobility" },
                { name: "Forearm Wall Slides", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Upward scapular rotation support" }
            ]
        },
        {
            id: "biceps_tendinopathy",
            title: "Biceps Tendinopathy & Anterior Shoulder Pain",
            region: "Shoulder Rehabilitation",
            category: "1. Early Mobility (Stiff / Frozen Shoulder)",
            keywords: [
                "biceps tendinopathy", "biceps tendonitis", "bicipital tendinitis", "long head of biceps",
                "anterior shoulder pain", "biceps groove", "biceps tendon"
            ],
            exercises: [
                { name: "Arm Pendulum (Circles)", sets: "20 circles each way", freq: "3 times daily", rationale: "Gentle glenohumeral clearance without biceps tendon traction" },
                { name: "Forward Wall Crawl", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Active-assisted flexion within pain-free threshold" },
                { name: "Stick Lift (Forward)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Assisted elevation reducing active long head biceps strain" },
                { name: "Corner Blade Squeeze", sets: "3 sets × 12 reps", freq: "3 times daily", rationale: "Restores posterior scapular tilt to relieve bicipital groove pinching" },
                { name: "Doorway Lean", sets: "3 reps × 20s", freq: "Twice daily", rationale: "Gentle anterior shoulder stretch" }
            ]
        },

        /* ------------------ KNEE REHABILITATION ------------------ */
        {
            id: "knee_osteoarthritis",
            title: "Knee Osteoarthritis (OA Knee) & Joint Degeneration",
            region: "Knee Rehabilitation",
            category: "Early Mobility & Arthritis Relief",
            keywords: [
                "knee osteoarthritis", "knee oa", "osteoarthritis knee", "knee arthritis", "knee degeneration",
                "degenerative knee", "knee joint stiffness", "crepitus knee", "stiff knee", "knee pain"
            ],
            exercises: [
                { name: "Thigh Squeezes", sets: "3 sets × 10 reps (10s hold)", freq: "Twice daily", rationale: "Isometric quadriceps activation without patellofemoral friction" },
                { name: "Straight Leg Lifts", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Non-weight-bearing rectus femoris strengthening" },
                { name: "Knee Straightener (Short Arc)", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Vastomedialis obliquus (VMO) terminal extension" },
                { name: "Heel Slides", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Joint lubrication and gentle synovial circulation" },
                { name: "Chair Squats (Sit to Stand)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Functional closed-chain quadriceps and glute strength" },
                { name: "Seated Leg Straightening", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Active open-chain knee extension endurance" }
            ]
        },
        {
            id: "acl_rehabilitation",
            title: "ACL Injury & Reconstruction Rehabilitation",
            region: "Knee Rehabilitation",
            category: "Advanced Strength (ACL & Meniscus Recovery)",
            keywords: [
                "acl injury", "acl reconstruction", "acl tear", "anterior cruciate ligament",
                "acl rehab", "post acl surgery", "cruciate ligament"
            ],
            exercises: [
                { name: "Thigh Squeezes", sets: "3 sets × 15 reps", freq: "3 times daily", rationale: "Reversing arthrogenic quadriceps inhibition post-injury" },
                { name: "Heel Slides", sets: "3 sets × 10 reps", freq: "3 times daily", rationale: "Achieving full symmetrical knee flexion range" },
                { name: "Terminal Knee Extension (Band)", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Restores active terminal extension without graft strain" },
                { name: "Single Leg Stance", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Proprioception and neuromuscular joint control" },
                { name: "Forward Step-Ups", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Controlled eccentric and concentric quad loading" },
                { name: "Glute Bridges", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Hamstring and gluteal synergy to assist ACL restraint" }
            ]
        },
        {
            id: "meniscus_injury",
            title: "Meniscus Tear & Post-Meniscectomy Protocol",
            region: "Knee Rehabilitation",
            category: "Advanced Strength (ACL & Meniscus Recovery)",
            keywords: [
                "meniscus injury", "meniscus tear", "meniscal tear", "meniscectomy", "medial meniscus",
                "lateral meniscus", "knee locking", "knee click"
            ],
            exercises: [
                { name: "Straight Leg Lifts", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Low-shear quadriceps strengthening" },
                { name: "Heel Slides", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Maintains flexion within pain-free non-weight-bearing zone" },
                { name: "Wall Squats", sets: "2 sets × 8 reps (shallow)", freq: "Daily", rationale: "Closed-chain compression without meniscal pinching" },
                { name: "Hamstring Stretch (Towel)", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Decompresses posterior knee compartment" },
                { name: "Clamshells", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Hip abductor control to reduce knee valgus stress" }
            ]
        },
        {
            id: "runners_knee_pfps",
            title: "Runner's Knee & Patellofemoral Pain Syndrome (PFPS)",
            region: "Knee Rehabilitation",
            category: "Flexibility & Kneecap Control",
            keywords: [
                "runners knee", "runner's knee", "runners nknee", "runner nknee", "runner knee",
                "patellofemoral pain syndrome", "pfps", "chondromalacia patellae", "chondromalacia",
                "anterior knee pain", "retropatellar pain", "kneecap pain", "knee tracking",
                "patellofemoral", "runners pain", "patellofemoral joint"
            ],
            exercises: [
                { name: "VMO Ball Squeeze", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Targeted VMO recruitment for proper medial patellar tracking" },
                { name: "Straight Leg Lifts", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Strengthens quads without patellofemoral joint compression" },
                { name: "Wall Squats", sets: "2 sets × 10 reps (shallow)", freq: "Daily", rationale: "Closed-chain eccentric quad loading within pain-free angles" },
                { name: "Clamshells", sets: "3 sets × 15 reps", freq: "Twice daily", rationale: "Gluteus medius strengthening to eliminate dynamic knee valgus" },
                { name: "Terminal Knee Extension (Band)", sets: "3 sets × 15 reps", freq: "Daily", rationale: "End-range quad control and active knee extension" },
                { name: "IT Band Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Relieves tight lateral retinacular structures that pull the kneecap" },
                { name: "Standing Quad Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Lengthens rectus femoris to decrease patellar compressive load" },
                { name: "Mini Squats", sets: "2 sets × 12 reps", freq: "Daily", rationale: "Functional lower extremity alignment training" },
                { name: "Single Leg Bridge", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Posterior chain recruitment and pelvic stability" }
            ]
        },
        {
            id: "it_band_friction",
            title: "IT Band Syndrome (ITBFS) & Lateral Knee Pain",
            region: "Knee Rehabilitation",
            category: "Flexibility & Kneecap Control",
            keywords: [
                "it band syndrome", "it band", "itb syndrome", "iliotibial band syndrome", "it band friction",
                "itbfs", "lateral knee pain", "outer knee pain", "runner's lateral knee", "iliotibial band",
                "itb friction", "iliotibial tract"
            ],
            exercises: [
                { name: "IT Band Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Relieves fascial tightness along the lateral tensor-ITB tract" },
                { name: "Clamshells", sets: "3 sets × 15 reps", freq: "Twice daily", rationale: "Addresses underlying gluteus medius weakness causing ITB overload" },
                { name: "Side Leg Lifts", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Isolates hip abductors to correct pelvis drop during running" },
                { name: "Lateral Band Walks", sets: "2 sets × 10 steps each side", freq: "Daily", rationale: "Dynamic abductor loading and pelvic horizontal stability" },
                { name: "Monster Walks (Band)", sets: "2 sets × 15 steps", freq: "Daily", rationale: "Gluteal endurance for multi-planar running mechanics" },
                { name: "Glute Bridges", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Gluteus maximus activation to assist lateral hip stability" },
                { name: "Single Leg Stance", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Single leg proprioception to stabilize dynamic knee valgus" }
            ]
        },
        {
            id: "patellar_tendinopathy",
            title: "Patellar Tendinopathy (Jumper's Knee)",
            region: "Knee Rehabilitation",
            category: "Flexibility & Kneecap Control",
            keywords: [
                "patellar tendinopathy", "jumper's knee", "jumpers knee", "jumper knee",
                "patellar tendon", "patellar tendinitis", "patellar tendonitis", "infrapatellar pain",
                "quadriceps tendinopathy", "patellar apex pain"
            ],
            exercises: [
                { name: "Knee Isometrics (Seated)", sets: "4 sets × 30s hold", freq: "Twice daily", rationale: "Isometric quadriceps loading for immediate tendon analgesia" },
                { name: "Wall Squats", sets: "3 sets × 10 reps (isometric hold)", freq: "Twice daily", rationale: "Controlled closed kinetic chain tendon remodeling" },
                { name: "Step Downs (Slow)", sets: "3 sets × 10 reps (slow eccentric)", freq: "Daily", rationale: "Eccentric decline loading to stimulate collagen synthesis" },
                { name: "Straight Leg Lifts", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Rectus femoris strengthening without excessive tendon shear" },
                { name: "Calf Raises", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Triceps surae shock-absorption support during jumping/running" },
                { name: "Standing Quad Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Reduces baseline passive resting tension on patellar tendon" },
                { name: "Forward Step-Ups", sets: "2 sets × 12 reps", freq: "Daily", rationale: "Functional quad loading through concentric range" }
            ]
        },
        {
            id: "knee_ligament_injury",
            title: "Knee Ligament Injury & Joint Instability Protocol",
            region: "Knee Rehabilitation",
            category: "Advanced Strength (ACL & Meniscus Recovery)",
            keywords: [
                "ligament injury", "knee ligament injury", "knee ligament", "ligament tear",
                "knee ligament tear", "ligament sprain", "knee sprain", "knee instability",
                "twisted knee", "joint laxity knee", "collateral ligament", "cruciate ligament",
                "ligament damage", "ligament", "sprained knee", "knee laxity"
            ],
            exercises: [
                { name: "Thigh Squeezes", sets: "3 sets × 15 reps", freq: "3 times daily", rationale: "Overcomes arthrogenic quad inhibition to protect unstable knee" },
                { name: "Straight Leg Lifts", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Non-rotational quadriceps strengthening" },
                { name: "Terminal Knee Extension (Band)", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Trains active neuromuscular terminal extension locking" },
                { name: "Heel Slides", sets: "3 sets × 10 reps", freq: "3 times daily", rationale: "Restores controlled flexion within ligament-safe range" },
                { name: "Single Leg Stance", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Proprioceptive mechanoreceptor activation for dynamic joint stability" },
                { name: "Glute Bridges", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Hamstring-glute co-contraction to stabilize knee joint translation" },
                { name: "Forward Step-Ups", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Functional concentric and eccentric quadriceps loading" },
                { name: "Pillow Squeezes", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Adductor co-activation for medial joint stability" }
            ]
        },
        {
            id: "mcl_injury",
            title: "MCL (Medial Collateral Ligament) Sprain & Inner Knee Rehab",
            region: "Knee Rehabilitation",
            category: "Early Mobility & Arthritis Relief",
            keywords: [
                "mcl injury", "mcl tear", "mcl sprain", "medial collateral ligament", "mcl",
                "inner knee ligament", "medial knee sprain", "valgus knee sprain", "inner knee pain"
            ],
            exercises: [
                { name: "Thigh Squeezes", sets: "3 sets × 15 reps (5s hold)", freq: "3 times daily", rationale: "Restores active vastus medialis obliquus (VMO) protection" },
                { name: "Straight Leg Lifts", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Strengthens knee extensors without lateral/medial torque" },
                { name: "Pillow Squeezes", sets: "3 sets × 12 reps (gentle)", freq: "Twice daily", rationale: "Adductor-VMO stabilization supporting medial joint capsule" },
                { name: "Heel Slides", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Sagittal plane range of motion without valgus stress" },
                { name: "Terminal Knee Extension (Band)", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Strengthens terminal extension locking mechanism" },
                { name: "Mini Squats", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Axial compression loading promoting MCL ligamentous remodeling" },
                { name: "Single Leg Stance", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Neuromuscular joint position sense to prevent valgus collapse" }
            ]
        },
        {
            id: "lcl_injury",
            title: "LCL (Lateral Collateral Ligament) Sprain & Outer Knee Rehab",
            region: "Knee Rehabilitation",
            category: "Early Mobility & Arthritis Relief",
            keywords: [
                "lcl injury", "lcl tear", "lcl sprain", "lateral collateral ligament", "lcl",
                "outer knee ligament", "lateral knee sprain", "varus knee sprain"
            ],
            exercises: [
                { name: "Thigh Squeezes", sets: "3 sets × 15 reps", freq: "3 times daily", rationale: "Quadriceps tone to resist varus hyperextension moments" },
                { name: "Straight Leg Lifts", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Safe non-weight-bearing knee extension endurance" },
                { name: "Side Leg Lifts", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Strengthens hip abductors for lateral pelvic stability" },
                { name: "Heel Slides", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Restores pain-free flexion in neutral sagittal plane" },
                { name: "Terminal Knee Extension (Band)", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Eliminates terminal extension lag" },
                { name: "Single Leg Stance", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Dynamic balance and coronal stability control" }
            ]
        },
        {
            id: "pcl_injury",
            title: "PCL (Posterior Cruciate Ligament) Sprain Protocol",
            region: "Knee Rehabilitation",
            category: "Early Mobility & Arthritis Relief",
            keywords: [
                "pcl injury", "pcl tear", "pcl sprain", "posterior cruciate ligament", "pcl",
                "posterior knee instability", "dashboard injury knee"
            ],
            exercises: [
                { name: "Thigh Squeezes", sets: "3 sets × 15 reps", freq: "3 times daily", rationale: "Quadriceps activation (the primary active restraint against posterior tibial sag)" },
                { name: "Straight Leg Lifts", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Closed quad firing to reduce posterior translational stress" },
                { name: "Knee Straightener (Short Arc)", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Quadriceps dominance from 30° to 0° to oppose posterior sag" },
                { name: "Terminal Knee Extension (Band)", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Active anterior tibial translation via quadriceps vector" },
                { name: "Mini Squats", sets: "2 sets × 10 reps (0-45°)", freq: "Daily", rationale: "Safe functional quadriceps loading within shallow angles" },
                { name: "Calf Raises", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Gastrocnemius and soleus stability" }
            ]
        },
        {
            id: "total_knee_replacement",
            title: "Total Knee Replacement (TKR / Arthroplasty) Protocol",
            region: "Knee Rehabilitation",
            category: "Early Mobility & Arthritis Relief",
            keywords: [
                "total knee replacement", "tkr", "knee replacement", "knee arthroplasty",
                "post tkr", "bilateral tkr", "knee prosthesis", "unicompartmental knee"
            ],
            exercises: [
                { name: "Heel Slides", sets: "3 sets × 10 reps", freq: "3 times daily", rationale: "Restores active-assisted knee flexion to 90°-110°" },
                { name: "Thigh Squeezes", sets: "3 sets × 15 reps (5s hold)", freq: "3 times daily", rationale: "Crucial for regaining voluntary quad control and eliminating extensor lag" },
                { name: "Passive Extension (Propped Heel)", sets: "3-5 minutes", freq: "3 times daily", rationale: "Gravity-assisted full knee extension (prevents flexion contracture)" },
                { name: "Knee Straightener (Short Arc)", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Terminal VMO quadriceps strength over towel roll" },
                { name: "Seated Knee Bends", sets: "3 sets × 10 reps", freq: "3 times daily", rationale: "Chair-supported active knee flexion range" },
                { name: "Straight Leg Lifts", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Tests and strengthens full active knee locking" },
                { name: "Chair Squats (Sit to Stand)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Functional weight-bearing transfer and sit-to-stand power" },
                { name: "Ankle Pumps", sets: "30 reps", freq: "Hourly", rationale: "DVT prevention and lower limb circulatory pumping" }
            ]
        },

        /* ------------------ ANKLE & FOOT ------------------ */
        {
            id: "plantar_fasciitis",
            title: "Plantar Fasciitis & Calcaneal Spur Protocol",
            region: "Ankle & Foot",
            category: "Plantar Fasciitis & Heel Pain",
            keywords: [
                "plantar fasciitis", "heel pain", "calcaneal spur", "heel spur", "morning heel pain",
                "plantar fascia", "inferior heel pain", "arch pain"
            ],
            exercises: [
                { name: "Frozen Bottle Roll", sets: "5-10 minutes", freq: "Twice daily", rationale: "Plantar fascia cryo-massage for acute inflammation and pain" },
                { name: "Tennis Ball Arch Roll", sets: "3 minutes each foot", freq: "Twice daily", rationale: "Myofascial plantar arch mobilization" },
                { name: "Toe Towel Curls", sets: "3 sets × 15 curls", freq: "Twice daily", rationale: "Intrinsic foot flexor muscle strengthening" },
                { name: "Manual Toe Stretch", sets: "3 reps × 30s hold", freq: "Before rising from bed", rationale: "Windlass mechanism stretching to prevent first-step pain" },
                { name: "Wall Calf Stretch (Straight Leg)", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Gastrocnemius lengthening to reduce Achilles-plantar tension" },
                { name: "Standing Calf Raises", sets: "3 sets × 10 reps", freq: "Daily", rationale: "High-load strength training for plantar fascia remodeling" }
            ]
        },
        {
            id: "ankle_sprain",
            title: "Ankle Sprain & Ligament Recovery Protocol",
            region: "Ankle & Foot",
            category: "Early Mobility & Sprain Recovery",
            keywords: [
                "ankle sprain", "sprained ankle", "ankle instability", "atfl", "cfl",
                "lateral ankle ligament", "twisted ankle", "ankle swelling", "chronic ankle instability",
                "ankle ligament injury", "ankle ligament", "ankle ligament sprain", "ankle ligament tear",
                "inversion ankle sprain", "atfl tear", "cfl tear", "high ankle sprain", "syndesmosis"
            ],
            exercises: [
                { name: "Ankle Alphabet", sets: "A through Z twice", freq: "3 times daily", rationale: "Multi-planar active range of motion without weight bearing" },
                { name: "Ankle Pumps", sets: "30 reps", freq: "Hourly", rationale: "Lymphatic pump to clear swelling and edema" },
                { name: "Band Pull-Outs (Eversion)", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Peroneal muscle strengthening to prevent inversion re-injury" },
                { name: "Single Leg Stance", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Proprioceptive mechanoreceptor retraining" },
                { name: "Tandem Stance (Heel-to-Toe)", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Static balance and postural perturbation control" },
                { name: "Standing Calf Raises", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Triceps surae strengthening for propulsion" }
            ]
        },
        {
            id: "achilles_tendinopathy",
            title: "Achilles Tendinopathy Protocol (Alfredson)",
            region: "Ankle & Foot",
            category: "Ankle Strengthening (Bands & Weights)",
            keywords: [
                "achilles tendinopathy", "achilles tendinitis", "achilles tendon", "retrocalcaneal bursitis",
                "achilles pain", "achilles heel"
            ],
            exercises: [
                { name: "Standing Calf Raises", sets: "3 sets × 15 reps (slow eccentric)", freq: "Twice daily", rationale: "Evidence-based eccentric tendon remodeling" },
                { name: "Wall Calf Stretch (Straight Leg)", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Gastrocnemius flexibility" },
                { name: "Calf Stretch (Bent Knee)", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Soleus isolation stretch" },
                { name: "Band Push-Downs (Plantarflexion)", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Controlled concentric-eccentric tendon loading" },
                { name: "Single Leg Stance", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Proprioceptive ankle stabilization" }
            ]
        },
        {
            id: "shin_splints",
            title: "Shin Splints (MTSS) & Lower Leg Stress Protocol",
            region: "Ankle & Foot",
            category: "Ankle Strengthening (Bands & Weights)",
            keywords: [
                "shin splints", "shin splint", "mtss", "medial tibial stress syndrome",
                "shin pain", "tibial stress", "anterior shin pain", "tibialis anterior",
                "tibialis posterior", "tibial periostitis"
            ],
            exercises: [
                { name: "Band Pull-Ups (Dorsiflexion)", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Tibialis anterior endurance and eccentric foot-slap control" },
                { name: "Standing Calf Raises", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Triceps surae strengthening to attenuate tibial impact shocks" },
                { name: "Bent Knee Calf Raises", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Soleus isolation strengthening (primary shock absorber in running)" },
                { name: "Towel Foot Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Relieves posterior compartment tension on medial tibial border" },
                { name: "Toe Towel Curls", sets: "3 sets × 15 reps", freq: "Twice daily", rationale: "Strengthens flexor digitorum longus & tibialis posterior" },
                { name: "Single Leg Stance", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Pronation control and medial arch stabilization" }
            ]
        },

        /* ------------------ ELBOW, WRIST & HAND ------------------ */
        {
            id: "tennis_elbow",
            title: "Tennis Elbow (Lateral Epicondylitis) Protocol",
            region: "Elbow, Wrist & Hand",
            category: "1. Tennis Elbow (Outer Elbow Pain)",
            keywords: [
                "tennis elbow", "lateral epicondylitis", "outer elbow pain", "lateral epicondylalgia",
                "extensor carpi radialis brevis", "ecrb", "forearm strain"
            ],
            exercises: [
                { name: "The 'Slow Lowering' (Eccentric)", sets: "3 sets × 15 reps", freq: "Daily", rationale: "Eccentric wrist extensor loading (Tyler twist equivalent)" },
                { name: "Wrist Extensor Strengthening", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Strengthens common extensor origin" },
                { name: "Wrist Stretch (Palm Down)", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Lengthens hypertonic wrist and finger extensors" },
                { name: "Hammer Rotations", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Supinator/pronator rotational endurance" },
                { name: "Fist Squeeze", sets: "2 sets × 15 reps", freq: "Daily", rationale: "Functional grip strength" }
            ]
        },
        {
            id: "golfers_elbow",
            title: "Golfer's Elbow (Medial Epicondylitis) Protocol",
            region: "Elbow, Wrist & Hand",
            category: "2. Golfer's Elbow (Inner Elbow Pain)",
            keywords: [
                "golfer's elbow", "medial epicondylitis", "inner elbow pain", "flexor tendon elbow",
                "pronator teres syndrome"
            ],
            exercises: [
                { name: "Wrist Flexion (Palm Up)", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Concentric-eccentric common flexor loading" },
                { name: "Wrist Stretch (Palm Up)", sets: "3 reps × 30s hold", freq: "Twice daily", rationale: "Stretches tight forearm flexors and pronators" },
                { name: "Squeeze a Ball", sets: "2 sets × 15 reps", freq: "Daily", rationale: "Controlled grip rehabilitation" },
                { name: "Reverse Towel Wring", sets: "2 sets × 10 twists", freq: "Daily", rationale: "Functional wrist flexion and pronation control" }
            ]
        },
        {
            id: "carpal_tunnel_syndrome",
            title: "Carpal Tunnel Syndrome & Median Nerve Health",
            region: "Elbow, Wrist & Hand",
            category: "3. Carpal Tunnel & Nerve Health (Numbness)",
            keywords: [
                "carpal tunnel syndrome", "carpal tunnel", "cts", "median nerve", "hand numbness",
                "tingling fingers", "wrist pain", "repetitive strain injury", "rsi wrist"
            ],
            exercises: [
                { name: "Median Nerve Glides (5 Steps)", sets: "2 sets × 15 reps", freq: "Twice daily", rationale: "Glides median nerve through the transverse carpal ligament" },
                { name: "Tendon Glides (The Hook)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Differential gliding of FDS and FDP flexor tendons" },
                { name: "Tendon Glides (The Tabletop)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Lumbrical excursion to prevent tunnel adhesions" },
                { name: "Prayer Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Gentle carpal tunnel and flexor stretch" },
                { name: "Reverse Prayer Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Wrist extensor and dorsal retinaculum release" }
            ]
        },
        {
            id: "de_quervains",
            title: "De Quervain's Tenosynovitis & Thumb Pain",
            region: "Elbow, Wrist & Hand",
            category: "5. Thumb Pain (De Quervain’s / Texting Thumb)",
            keywords: [
                "de quervain", "de quervain's tenosynovitis", "tenosynovitis", "thumb pain",
                "radial styloid pain", "texting thumb", "gamer thumb", "abductor pollicis longus"
            ],
            exercises: [
                { name: "Thumb Opposition", sets: "2 sets × 15 reps", freq: "Twice daily", rationale: "Gentle non-shearing thumb mobility" },
                { name: "Rubber Band Thumb Lift", sets: "3 sets × 12 reps", freq: "Daily", rationale: "Strengthens thumb abductor & extensor endurance" },
                { name: "Thumb Tuck Stretch", sets: "3 reps × 20s", freq: "Twice daily", rationale: "Gentle first extensor compartment mobilization" },
                { name: "Wrist Side-to-Side (Wiper)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Radial-ulnar deviation active range of motion" }
            ]
        },
        {
            id: "wrist_ligament_sprain",
            title: "Wrist Ligament Sprain & TFCC Stability Protocol",
            region: "Elbow, Wrist & Hand",
            category: "4. Wrist Pain & Sprains",
            keywords: [
                "wrist sprain", "wrist ligament", "tfcc", "triangular fibrocartilage", "wrist instability",
                "carpal ligament", "sprained wrist", "wrist ligament tear", "wrist ligament injury",
                "wrist pain after fall", "foosh"
            ],
            exercises: [
                { name: "Prayer Stretch", sets: "3 reps × 20s", freq: "Twice daily", rationale: "Gentle flexor-carpal stretch within comfortable limits" },
                { name: "Reverse Prayer Stretch", sets: "3 reps × 20s", freq: "Twice daily", rationale: "Dorsal ligamentous alignment stretch" },
                { name: "Wrist Side-to-Side (Wiper)", sets: "2 sets × 15 reps", freq: "Twice daily", rationale: "Active radial-ulnar deviation mobilization" },
                { name: "Isometric Wrist Hold", sets: "3 sets × 20s hold", freq: "Twice daily", rationale: "Static co-contraction of forearm musculature to stabilize carpus" },
                { name: "Tendon Glides (Full Fist)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Maintains flexor tendon excursion and prevents wrist adhesions" },
                { name: "Weight Bearing (Table)", sets: "2 sets × 10s (gentle)", freq: "Daily", rationale: "Progressive axial load tolerance training" }
            ]
        },

        /* ------------------ HIP REHABILITATION ------------------ */
        {
            id: "hip_osteoarthritis_bursitis",
            title: "Hip Osteoarthritis & Trochanteric Bursitis Protocol",
            region: "Hip Rehabilitation",
            category: "3. Strengthening (Glutes & Stability)",
            keywords: [
                "hip pain", "hip osteoarthritis", "hip oa", "trochanteric bursitis", "greater trochanteric pain",
                "hip bursitis", "gluteal tendinopathy", "hip stiffness", "groin pain hip"
            ],
            exercises: [
                { name: "Clamshells", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Gluteus medius strengthening to stabilize pelvis" },
                { name: "Glute Bridge", sets: "3 sets × 12 reps (5s hold)", freq: "Twice daily", rationale: "Gluteus maximus activation for pain-free hip extension" },
                { name: "Side-Lying Leg Lift", sets: "3 sets × 10 reps", freq: "Daily", rationale: "Hip abductor endurance to resolve Trendelenburg gait" },
                { name: "Figure 4 Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Piriformis and deep external rotator flexibility" },
                { name: "Sit-to-Stand", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Functional lower limb power and weight transfer" }
            ]
        },
        {
            id: "total_hip_replacement",
            title: "Total Hip Replacement (THR / Arthroplasty) Protocol",
            region: "Hip Rehabilitation",
            category: "1. Early Mobility (Post-Op & Acute Pain)",
            keywords: [
                "total hip replacement", "thr", "hip replacement", "hip arthroplasty",
                "post thr", "hip prosthesis", "hemiarthroplasty"
            ],
            exercises: [
                { name: "Heel Slides", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Gentle sagittal plane hip-knee mobility" },
                { name: "Bed Side-Slides (Abduction)", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Hip abductor recruitment in supine within safe precautions" },
                { name: "Glute Bridge", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Gluteus maximus activation for pelvic stability" },
                { name: "Standing Hip Flexion", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Marching motion for standing balance and hip flexor tone" },
                { name: "Standing Side Leg Lift", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Abductor strengthening to prevent Trendelenburg lurch" },
                { name: "Mini-Squats", sets: "2 sets × 10 reps", freq: "Daily", rationale: "Bilateral symmetrical weight-bearing transfer" },
                { name: "Backward Walking", sets: "2 minutes", freq: "Daily", rationale: "Promotes hip extension in gait" }
            ]
        },
        {
            id: "hamstring_quad_strain",
            title: "Hamstring & Quadriceps Muscle Strain Rehabilitation",
            region: "Hip Rehabilitation",
            category: "2. Bursitis & Flexibility Stretches",
            keywords: [
                "hamstring strain", "hamstring pull", "pulled hamstring", "hamstring tear",
                "quad strain", "quadriceps strain", "thigh muscle strain", "pulled muscle thigh",
                "thigh strain", "biceps femoris strain", "rectus femoris strain"
            ],
            exercises: [
                { name: "Hamstring Stretch (Towel)", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Restores muscle length without re-rupture tension" },
                { name: "Glute Bridges", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Synergistic posterior chain activation to support healing hamstring" },
                { name: "Straight Leg Lifts", sets: "3 sets × 12 reps", freq: "Twice daily", rationale: "Controlled quadriceps activation" },
                { name: "Heel Slides", sets: "2 sets × 12 reps", freq: "Twice daily", rationale: "Active knee flexion range of motion" },
                { name: "Lying Quad Stretch", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Restores rectus femoris flexibility" },
                { name: "Single Leg Bridge", sets: "2 sets × 8 reps", freq: "Daily", rationale: "Advanced eccentric-isometric hamstring loading" }
            ]
        },

        /* ------------------ NEUROLOGY, BALANCE & GERIATRICS ------------------ */
        {
            id: "stroke_hemiplegia",
            title: "Stroke & Hemiplegia Neuro-Rehabilitation",
            region: "Neuro & Balance",
            category: "4. Stroke & Coordination (Weak Side Focus)",
            keywords: [
                "stroke", "cva", "hemiplegia", "hemiparesis", "cerebrovascular accident",
                "stroke rehabilitation", "weak side", "flaccidity", "spasticity post stroke"
            ],
            exercises: [
                { name: "Weak Side Weight Shift", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Re-educates hemiparetic stance and proprioception" },
                { name: "Clasped Arm Raises", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Bilateral upper extremity motor synergy" },
                { name: "Table Slides (Affected Side)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Supported reaching and forward arm excursion" },
                { name: "Heel Taps (Sitting)", sets: "2 sets × 15 reps", freq: "Twice daily", rationale: "Recruits lower limb dorsiflexion and motor control" },
                { name: "Tandem Walking (Line Walk)", sets: "3 passes of 10 feet", freq: "Daily", rationale: "Dynamic balance and narrow base coordination" }
            ]
        },
        {
            id: "parkinsons_disease",
            title: "Parkinson's Disease (BIG Movement Protocol)",
            region: "Neuro & Balance",
            category: "3. Parkinson’s & Large Movement (BIG Style)",
            keywords: [
                "parkinson", "parkinson's disease", "parkinsonism", "tremor", "bradykinesia",
                "gait freezing", "shuffling gait", "rigidity"
            ],
            exercises: [
                { name: "The BIG Step Forward", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "LSVT-style training to overcome micro-stepping & freezing" },
                { name: "The BIG Step Sideways", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Expands lateral base of support and balance recovery" },
                { name: "The BIG Reach (Up and Down)", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Large-amplitude reaching to combat hypometria" },
                { name: "High-Knee Marching", sets: "2 minutes", freq: "Twice daily", rationale: "Encourages step clearance and rhythmic gait" },
                { name: "Sitting Big Twists", sets: "10 reps each side", freq: "Twice daily", rationale: "Axial trunk rotation to reduce torso rigidity" }
            ]
        },
        {
            id: "vertigo_balance_fall_risk",
            title: "Vestibular / Vertigo & Fall Prevention Protocol",
            region: "Neuro & Balance",
            category: "2. Dizziness & Vertigo (Vestibular)",
            keywords: [
                "vertigo", "bppv", "dizziness", "vestibular", "balance disorder", "fall risk",
                "unsteady gait", "geriatric fall prevention", "elderly balance", "disequilibrium"
            ],
            exercises: [
                { name: "Brandt-Daroff Exercise", sets: "5 cycles", freq: "Twice daily", rationale: "Otolith habituation for positional vertigo" },
                { name: "Gaze Stabilization (Side-to-Side)", sets: "2 sets × 30s", freq: "Twice daily", rationale: "Vestibulo-ocular reflex (VOR × 1) training" },
                { name: "One-Leg Balance", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Unipedal stance stability to prevent falls" },
                { name: "Heel-to-Toe Stand", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Tandem stance balance challenge" },
                { name: "Feet Together Stand", sets: "Hold 60 seconds", freq: "Twice daily", rationale: "Somatosensory baseline balance mastery" }
            ]
        },

        /* ------------------ SPECIALTY & RESPIRATORY ------------------ */
        {
            id: "bells_palsy",
            title: "Bell's Palsy & Facial Nerve Rehabilitation",
            region: "Respiratory & Specialty",
            category: "3. Jaw (TMJ) & Facial Exercises",
            keywords: [
                "bell's palsy", "facial palsy", "facial paralysis", "facial nerve", "mouth droop",
                "eyelid weakness", "facial asymmetry"
            ],
            exercises: [
                { name: "The Big Smile", sets: "3 sets × 10 reps (5s hold)", freq: "3 times daily", rationale: "Zygomaticus major muscle neuromuscular re-education" },
                { name: "Pucker Up", sets: "3 sets × 10 reps", freq: "3 times daily", rationale: "Orbicularis oris strength and mouth symmetry" },
                { name: "Eyebrow Raises", sets: "3 sets × 10 reps", freq: "3 times daily", rationale: "Frontalis muscle activation without synkinesis" },
                { name: "Cheek Puffs", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Buccinator motor recruitment and oral competence" },
                { name: "Tongue to Roof (Jaw Rest)", sets: "Hold 10s × 10 reps", freq: "3 times daily", rationale: "Stabilizes oral-jaw rest posture" }
            ]
        },
        {
            id: "tmj_dysfunction",
            title: "TMJ (Temporomandibular Joint) Protocol",
            region: "Respiratory & Specialty",
            category: "3. Jaw (TMJ) & Facial Exercises",
            keywords: [
                "tmj", "temporomandibular", "jaw pain", "clicking jaw", "bruxism",
                "jaw deviation", "lock jaw", "trismus", "mastication pain"
            ],
            exercises: [
                { name: "Tongue to Roof (Jaw Rest)", sets: "Hold 10s × 10 reps", freq: "3 times daily", rationale: "Prevents masseter over-activity and relaxes jaw" },
                { name: "Resisted Jaw Opening", sets: "2 sets × 10 reps (5s hold)", freq: "Twice daily", rationale: "Isometric mandibular stabilizer activation" },
                { name: "Jaw Side-to-Side", sets: "2 sets × 10 reps", freq: "Twice daily", rationale: "Restores bilateral condylar translation and lateral glide" },
                { name: "Jaw Circles (Gentle)", sets: "5 circles each way", freq: "Twice daily", rationale: "Smooth controlled mandibular range of motion" }
            ]
        },
        {
            id: "pelvic_floor",
            title: "Pelvic Floor Strength & Incontinence Protocol",
            region: "Respiratory & Specialty",
            category: "2. Pelvic Floor Strength & Control",
            keywords: [
                "pelvic floor", "incontinence", "urinary incontinence", "kegel", "stress incontinence",
                "postnatal", "postpartum", "pelvic organ prolapse", "bladder control"
            ],
            exercises: [
                { name: "The Slow Squeeze (Kegel)", sets: "3 sets × 10 reps (10s hold)", freq: "3 times daily", rationale: "Type I slow-twitch endurance for postural support" },
                { name: "Fast Squeezes (Flicks)", sets: "2 sets × 10 quick contractions", freq: "3 times daily", rationale: "Type II fast-twitch recruitment to prevent cough leaks" },
                { name: "The Elevator Lift", sets: "3 sets × 5 cycles", freq: "Twice daily", rationale: "Multi-level pelvic diaphragm voluntary control" },
                { name: "Squeeze and Bridge", sets: "3 sets × 10 reps", freq: "Twice daily", rationale: "Integrates gluteal and pelvic floor synergy" },
                { name: "Child's Pose (Pelvic Release)", sets: "Hold 60 seconds", freq: "Twice daily", rationale: "Down-trains hypertonic pelvic muscles to prevent spasm" }
            ]
        },
        {
            id: "respiratory_copd",
            title: "Respiratory & Pulmonary Rehabilitation",
            region: "Respiratory & Specialty",
            category: "1. Breathing & Lung Health",
            keywords: [
                "copd", "asthma", "respiratory", "breathing difficulty", "breathlessness",
                "dyspnea", "post covid", "pulmonary rehab", "chest physiotherapy", "lung disease"
            ],
            exercises: [
                { name: "Deep Belly Breathing", sets: "5-10 minutes", freq: "3 times daily", rationale: "Maximizes diaphragmatic excursion and oxygen saturation" },
                { name: "Whistle Breathing (Pursed Lip)", sets: "10-15 breaths", freq: "Whenever breathless", rationale: "Creates positive end-expiratory pressure to prevent airway collapse" },
                { name: "Rib Expansion Breathing", sets: "2 sets × 10 breaths", freq: "Twice daily", rationale: "Improves lateral costal mobility and vital capacity" },
                { name: "The 'Huff' Cough", sets: "3-5 huffs", freq: "Twice daily", rationale: "Clears bronchial secretions without bronchospasm" }
            ]
        },
        {
            id: "diabetic_neuropathy",
            title: "Diabetic Neuropathy & Sensory Balance Protocol",
            region: "Neuro & Balance",
            category: "1. Basic Balance & Fall Prevention",
            keywords: [
                "diabetic neuropathy", "peripheral neuropathy", "numb feet", "neuropathy",
                "sensory loss feet", "diabetic foot", "neuropathy balance", "sensory ataxia", "loss of sensation"
            ],
            exercises: [
                { name: "Feet Together Stand", sets: "3 reps × 30s", freq: "Twice daily", rationale: "Somatosensory re-weighting and balance training" },
                { name: "Tandem Stance (Heel-to-Toe)", sets: "3 reps × 20s", freq: "Twice daily", rationale: "Narrow base of support postural challenge" },
                { name: "One-Leg Balance", sets: "3 reps × 20s", freq: "Twice daily", rationale: "Single leg balance for fall reduction" },
                { name: "Ankle Pumps", sets: "30 reps", freq: "3 times daily", rationale: "Promotes distal venous return and nerve vascular perfusion" },
                { name: "Tennis Ball Arch Roll", sets: "3 minutes each foot", freq: "Twice daily", rationale: "Plantar cutaneous mechanoreceptor sensory stimulation" },
                { name: "Tiptoe Walking", sets: "20 steps", freq: "Daily", rationale: "Strengthens plantarflexors for push-off power in sensory-depleted gait" }
            ]
        },
        {
            id: "fibromyalgia_myofascial",
            title: "Fibromyalgia & Gentle Myofascial Pain Protocol",
            region: "Respiratory & Specialty",
            category: "5. Energy & Relaxation",
            keywords: [
                "fibromyalgia", "myofascial pain", "mps", "chronic widespread pain",
                "central sensitization", "body ache", "tender points", "fibro", "allodynia"
            ],
            exercises: [
                { name: "Cat-Cow Stretch", sets: "2 sets × 10 reps (slow)", freq: "Twice daily", rationale: "Low-load rhythmic mobilization calming central nervous system" },
                { name: "Child's Pose", sets: "Hold 45 seconds", freq: "Twice daily", rationale: "Whole-body myofascial relaxation and parasympathetic breathing" },
                { name: "Deep Belly Breathing", sets: "10 slow breaths", freq: "3 times daily", rationale: "Down-regulates sympathetic nervous system overdrive" },
                { name: "Progressive Tense & Release", sets: "5-10 minutes", freq: "Daily", rationale: "Trains awareness of somatic tension and releases muscle knots" },
                { name: "Gentle Full-Body Reach", sets: "5 reps", freq: "Twice daily", rationale: "Full kinetic chain stretch without provoking post-exertional flare" }
            ]
        }
    ];

    /* =================================================================
       2. SMART STRING NORMALIZATION & LOOKUP HELPERS
       ================================================================= */

    function normalizeStr(str) {
        return (str || '')
            .toLowerCase()
            .replace(/[\u2018\u2019']/g, '') // remove curly/straight apostrophes
            .replace(/[^a-z0-9]/g, '');      // keep alphanumeric
    }

    function normalizeDiagnosisQuery(str) {
        if (!str) return '';
        let s = str.toLowerCase();
        s = s.replace(/\bnknee\b/g, 'knee')
             .replace(/\bknne\b/g, 'knee')
             .replace(/\bligment\b/g, 'ligament')
             .replace(/\bligaments\b/g, 'ligament')
             .replace(/\binjry\b/g, 'injury')
             .replace(/\bsholder\b/g, 'shoulder')
             .replace(/\bshoudler\b/g, 'shoulder')
             .replace(/\bankel\b/g, 'ankle')
             .replace(/\belbo\b/g, 'elbow')
             .replace(/\bwirst\b/g, 'wrist')
             .replace(/\bsciatca\b/g, 'sciatica')
             .replace(/\bspondylsis\b/g, 'spondylosis');
        return s;
    }

    function cleanDisplayString(str) {
        return (str || '').replace(/,\s*$/, '').trim();
    }

    // Resolves an exercise from EXERCISE_LIBRARY by normalized name
    function resolveLibraryExercise(exName, preferredRegion, preferredCategory) {
        const lib = (typeof EXERCISE_LIBRARY !== 'undefined' && EXERCISE_LIBRARY) 
            ? EXERCISE_LIBRARY 
            : (window.EXERCISE_LIBRARY || null);
            
        if (!lib) return null;

        const targetNorm = normalizeStr(exName);

        // 1. Check preferred region & category first
        if (preferredRegion && preferredCategory && lib[preferredRegion] && lib[preferredRegion][preferredCategory]) {
            const match = lib[preferredRegion][preferredCategory].find(e => normalizeStr(e.name) === targetNorm);
            if (match) return { ...match, region: preferredRegion, category: preferredCategory };
        }

        // 2. Check preferred region across all categories
        if (preferredRegion && lib[preferredRegion]) {
            for (const cat of Object.keys(lib[preferredRegion])) {
                const list = lib[preferredRegion][cat] || [];
                const match = list.find(e => normalizeStr(e.name) === targetNorm);
                if (match) return { ...match, region: preferredRegion, category: cat };
            }
        }

        // 3. Search across all regions in EXERCISE_LIBRARY
        for (const reg of Object.keys(lib)) {
            for (const cat of Object.keys(lib[reg])) {
                const list = lib[reg][cat] || [];
                const match = list.find(e => normalizeStr(e.name) === targetNorm);
                if (match) return { ...match, region: reg, category: cat };
            }
        }

        // 4. Substring fallback
        for (const reg of Object.keys(lib)) {
            for (const cat of Object.keys(lib[reg])) {
                const list = lib[reg][cat] || [];
                const match = list.find(e => normalizeStr(e.name).includes(targetNorm) || targetNorm.includes(normalizeStr(e.name)));
                if (match) return { ...match, region: reg, category: cat };
            }
        }

        return null;
    }

    /* =================================================================
       3. DIAGNOSIS MATCHING & RECOMMENDATION SCORER
       ================================================================= */

    const CLINICAL_STOP_WORDS = new Set([
        "pain", "ache", "aches", "sore", "soreness", "strain", "strains", "sprain", "sprains",
        "injury", "injuries", "syndrome", "disorder", "problem", "problems", "stiffness",
        "stiff", "weakness", "weak", "dysfunction", "chronic", "acute", "subacute",
        "mild", "moderate", "severe", "bilateral", "left", "right", "both", "side",
        "post", "op", "post-op", "rehab", "rehabilitation", "management", "and", "with",
        "in", "of", "to", "for", "the", "a", "an", "at", "due"
    ]);

    function getProtocolSuggestionsRaw(diagnosisText) {
        const rawClean = cleanDisplayString(diagnosisText);
        if (!rawClean || rawClean.length < 2) return [];

        const clean = normalizeDiagnosisQuery(rawClean);

        // Split multiple diagnoses (e.g. "Cervical Spondylosis, Low Back Pain")
        const segments = clean.split(/[,;\/&]|\band\b/i)
            .map(s => s.trim())
            .filter(s => s.length > 1);

        const matchedProtocols = [];
        const seenProtocolIds = new Set();

        segments.forEach(seg => {
            const segNorm = normalizeStr(seg);
            const segLower = seg.toLowerCase();
            const segTokens = segLower.split(/[^a-z0-9]+/).filter(w => w.length > 1);
            const meaningfulTokens = segTokens.filter(w => !CLINICAL_STOP_WORDS.has(w) && w.length > 2);

            let bestSegmentProtocols = [];

            CLINICAL_PROTOCOLS.forEach(proto => {
                if (seenProtocolIds.has(proto.id)) return;

                let score = 0;
                const protoTitleNorm = normalizeStr(proto.title);
                const protoRegionNorm = normalizeStr(proto.region);

                // 1. Exact full keyword phrase match (e.g. "thoracic back pain")
                for (const kw of proto.keywords) {
                    const kwNorm = normalizeStr(kw);
                    if (segNorm === kwNorm) {
                        score += 250;
                        break;
                    } else if (segNorm.length >= 4 && (segNorm.includes(kwNorm) || kwNorm.includes(segNorm))) {
                        const lenRatio = Math.min(segNorm.length, kwNorm.length) / Math.max(segNorm.length, kwNorm.length);
                        score = Math.max(score, Math.round(110 + lenRatio * 50));
                    }
                }

                // 2. Protocol title match
                if (segNorm.includes(protoTitleNorm) || protoTitleNorm.includes(segNorm)) {
                    score = Math.max(score, 120);
                }

                // 3. Meaningful token match (only non-stop words like 'thoracic', 'kyphosis', 'cervical', 'knee')
                if (score < 100 && meaningfulTokens.length > 0) {
                    let matchedCount = 0;
                    for (const token of meaningfulTokens) {
                        const inKw = proto.keywords.some(kw => {
                            const kwWords = kw.toLowerCase().split(/[^a-z0-9]+/);
                            return kwWords.includes(token);
                        });
                        if (inKw || proto.title.toLowerCase().includes(token) || proto.region.toLowerCase().includes(token)) {
                            matchedCount++;
                        }
                    }
                    if (matchedCount > 0) {
                        const tokenScore = Math.round((matchedCount / meaningfulTokens.length) * 85);
                        score = Math.max(score, tokenScore);
                    }
                }

                // 4. Strict Anatomical Disambiguation
                // If query mentions 'thoracic', don't match lumbar, cervical, knee, etc.
                if (segTokens.includes("thoracic") && !protoRegionNorm.includes("thoracic")) score = 0;
                if ((segTokens.includes("cervical") || segTokens.includes("neck")) && !protoRegionNorm.includes("cervical")) score = 0;
                if ((segTokens.includes("lumbar") || segTokens.includes("lbp") || segTokens.includes("pivd") || segTokens.includes("sciatica") || segTokens.includes("lumbago")) && !protoRegionNorm.includes("lumbar")) score = 0;
                if ((segTokens.includes("knee") || segTokens.includes("patellofemoral") || segTokens.includes("meniscus") || segTokens.includes("acl") || segTokens.includes("mcl") || segTokens.includes("lcl") || segTokens.includes("pcl")) && !protoRegionNorm.includes("knee")) score = 0;
                if ((segTokens.includes("shoulder") || segTokens.includes("rotator") || segTokens.includes("glenohumeral") || segTokens.includes("acromioclavicular")) && !protoRegionNorm.includes("shoulder")) score = 0;
                if ((segTokens.includes("ankle") || segTokens.includes("foot") || segTokens.includes("plantar") || segTokens.includes("achilles") || segTokens.includes("atfl")) && !protoRegionNorm.includes("ankle")) score = 0;
                if ((segTokens.includes("elbow") || segTokens.includes("wrist") || segTokens.includes("hand") || segTokens.includes("carpal") || segTokens.includes("cts")) && !protoRegionNorm.includes("elbow")) score = 0;
                if ((segTokens.includes("hip") || segTokens.includes("groin")) && !protoRegionNorm.includes("hip")) score = 0;

                if (score >= 40) {
                    bestSegmentProtocols.push({ proto, score });
                }
            });

            if (bestSegmentProtocols.length > 0) {
                // Find top score in this segment
                const maxSegScore = Math.max(...bestSegmentProtocols.map(p => p.score));
                // Only take protocols with score >= 70% of max score (at most top 2)
                const qualifying = bestSegmentProtocols
                    .filter(p => p.score >= Math.max(50, maxSegScore * 0.70))
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 2);

                qualifying.forEach(q => {
                    if (!seenProtocolIds.has(q.proto.id)) {
                        matchedProtocols.push(q);
                        seenProtocolIds.add(q.proto.id);
                    }
                });
            }
        });

        // Fallback: If no exact protocol matched, search by body regions
        if (matchedProtocols.length === 0) {
            const rawLower = clean.toLowerCase();
            CLINICAL_PROTOCOLS.forEach(proto => {
                if (seenProtocolIds.has(proto.id)) return;
                const regLower = proto.region.toLowerCase();
                if (rawLower.includes("neck") && regLower.includes("cervical")) {
                    matchedProtocols.push({ proto, score: 30 });
                    seenProtocolIds.add(proto.id);
                } else if ((rawLower.includes("back") || rawLower.includes("spine")) && regLower.includes("lumbar")) {
                    matchedProtocols.push({ proto, score: 30 });
                    seenProtocolIds.add(proto.id);
                } else if (rawLower.includes("shoulder") && regLower.includes("shoulder")) {
                    matchedProtocols.push({ proto, score: 30 });
                    seenProtocolIds.add(proto.id);
                } else if (rawLower.includes("knee") && regLower.includes("knee")) {
                    matchedProtocols.push({ proto, score: 30 });
                    seenProtocolIds.add(proto.id);
                } else if ((rawLower.includes("ankle") || rawLower.includes("foot") || rawLower.includes("heel")) && regLower.includes("ankle")) {
                    matchedProtocols.push({ proto, score: 30 });
                    seenProtocolIds.add(proto.id);
                } else if ((rawLower.includes("elbow") || rawLower.includes("wrist") || rawLower.includes("hand")) && regLower.includes("elbow")) {
                    matchedProtocols.push({ proto, score: 30 });
                    seenProtocolIds.add(proto.id);
                } else if ((rawLower.includes("hip") || rawLower.includes("groin") || rawLower.includes("thigh")) && regLower.includes("hip")) {
                    matchedProtocols.push({ proto, score: 30 });
                    seenProtocolIds.add(proto.id);
                } else if ((rawLower.includes("balance") || rawLower.includes("fall") || rawLower.includes("neuro")) && regLower.includes("neuro")) {
                    matchedProtocols.push({ proto, score: 30 });
                    seenProtocolIds.add(proto.id);
                }
            });
        }

        // Sort protocols by match score descending
        matchedProtocols.sort((a, b) => b.score - a.score);

        // Compile exercise recommendations, deduplicating across protocols
        const results = [];
        const seenExNames = new Set();

        matchedProtocols.forEach(({ proto }) => {
            proto.exercises.forEach(item => {
                const normName = normalizeStr(item.name);
                if (seenExNames.has(normName)) return;
                seenExNames.add(normName);

                // Fetch full exercise metadata from EXERCISE_LIBRARY
                const libObj = resolveLibraryExercise(item.name, proto.region, proto.category);

                results.push({
                    name: libObj ? libObj.name : item.name,
                    region: libObj ? libObj.region : proto.region,
                    category: libObj ? libObj.category : proto.category,
                    steps: libObj ? libObj.steps : "",
                    video: libObj ? libObj.video : "",
                    setsReps: item.sets || "3 sets × 10 reps",
                    frequency: item.freq || "Twice daily",
                    rationale: item.rationale || "Evidence-based clinical stabilization",
                    protocolTitle: proto.title
                });
            });
        });

        return results;
    }


    /* =================================================================
       SIMPLE EXERCISE SYSTEM (EXSIMPLE-20261213)
       Default sirf 5-6 easy exercises. Baaki "Aur exercises dikhao" me.
       Har diagnosis (371) -> assessment family -> simple plan.
       ================================================================= */
    const SIMPLE_PLANS = {
        cervical: ["Active Cervical Rotation","Seated Chin Tuck with Finger Cue","Cervical Lateral Flexion","Isometric Flexion (Forward)","Scapular Squeezes (Downward)","Upper Trap Stretch (Active)","Wall Angels","Supine Chin Tuck (The Nod)","Doorway Chest Stretch","Brugger’s Relief Position"],
        cervicalRad: ["Supine Chin Tuck (The Nod)","Median Nerve Slider","Active Cervical Rotation","Wall-Supported Chin Tuck","Scapular Squeezes (Downward)","Brugger’s Relief Position","Ulnar Nerve Slider","Serratus Wall Slides","Isometric Extension (Backward)","Upper Trap Stretch (Active)"],
        thoracic: ["Cat-Cow Stretch","The 'Open Book' Stretch","Scapular Squeezes","Doorway Chest Opener","Deep Belly Breathing","Seated Chair Twist","Wall Angels","Thread the Needle","Brugger’s Posture Break","Rib Cage Expansion"],
        lumbar: ["Angry Cat Stretch","Pelvic Tilt (Floor)","One Knee to Chest","Bridge (Hold)","Bird-Dog (Arm Only)","Dead Bug (Foot Taps)","Full Bird-Dog","Child's Pose","Knee Rolls (Side to Side)","Side Plank (on Knees)"],
        lumbarRad: ["Prop on Elbows","Slump Floss (Level 1)","The Figure 4 Stretch","Pelvic Tilt (Floor)","Bridge (Hold)","Standing Lean Back","Sciatic Wall Slide","Bird-Dog (Leg Only)","Wall Hamstring Stretch","Full Bird-Dog"],
        stenosis: ["One Knee to Chest","Two Knees to Chest","Child's Pose","Pelvic Tilt (Floor)","Seated Toe Touch","Angry Cat Stretch","Bridge (Hold)","Dead Bug (Foot Taps)","Seated Pelvic Tilt","Knee Rolls (Side to Side)"],
        shoulderFrozen: ["Arm Pendulum (Circles)","Table Slide (Forward)","Forward Wall Crawl","Stick Lift (Forward)","Stick Rotation (Outward)","Shoulder Rolls (Backward)","Side Wall Crawl","Towel Pull (Up Back)","Across the Chest Stretch","Doorway Lean"],
        shoulder: ["Arm Pendulum (Side-to-Side)","Table Slide (Side)","Wall Push (Forward)","Band Pull (Outward)","Scapular Squeezes (Downward)","Doorway Chest Stretch","Side-Lying External Rotation","Band Row (Elbows Back)","Wall Angels","Sleeper Stretch"],
        shoulderCuff: ["Arm Pendulum (Side-to-Side)","Table Slide (Side)","Doorway Push (Outward)","Doorway Push (Inward)","Scapular Squeezes (Downward)","Wall Angels","Side-Lying External Rotation","Band Pull (Outward)","Sleeper Stretch","Doorway Chest Stretch"],
        shoulderImpingement: ["Arm Pendulum (Side-to-Side)","Table Slide (Side)","Scapular Squeezes (Downward)","Doorway Chest Stretch","Wall Angels","Serratus Wall Slides","Sleeper Stretch","Across the Chest Stretch","Band Row (Elbows Back)","Shoulder Rolls (Backward)"],
        shoulderInstability: ["Wall Push (Forward)","Scapular Squeezes (Downward)","Doorway Push (Outward)","Doorway Push (Inward)","Table Slide (Forward)","Shoulder Blade Hold","Band Row (Elbows Back)","Wall Angels","Palm Press (Front)","Corner Blade Squeeze"],
        shoulderLabral: ["Arm Pendulum (Side-to-Side)","Table Slide (Forward)","Scapular Squeezes (Downward)","Wall Push (Forward)","Doorway Push (Outward)","Doorway Push (Inward)","Band Row (Elbows Back)","Shoulder Blade Hold","Wall Angels","Doorway Chest Stretch"],
        shoulderBiceps: ["Arm Pendulum (Side-to-Side)","Table Slide (Side)","Scapular Squeezes (Downward)","Elbow Bend & Straighten","Grip Towel Squeeze","Doorway Chest Stretch","Wall Angels","Band Row (Elbows Back)","Shoulder Rolls (Backward)","Across the Chest Stretch"],
        shoulderAC: ["Arm Pendulum (Side-to-Side)","Table Slide (Side)","Scapular Squeezes (Downward)","Doorway Chest Stretch","Shoulder Rolls (Backward)","Wall Angels","Band Row (Elbows Back)","Wall Push (Forward)","Shoulder Shrugs","Serratus Wall Slides"],
        thoracicOutlet: ["Seated Chin Tuck with Finger Cue","Scalene Stretch","Doorway Chest Stretch","Scapular Squeezes (Downward)","Median Nerve Slider","Brugger\u2019s Relief Position","Wall Angels","Upper Trap Stretch (Active)","Ulnar Nerve Slider","Serratus Wall Slides"],
        siJoint: ["Pelvic Tilt (Floor)","Bridge (Hold)","Clamshells","Dead Bug (Foot Taps)","Bird-Dog (Arm Only)","The Figure 4 Stretch","Seated Knee Lifts","The 'Glute Squeeze'","Knee Rolls (Side to Side)","Standing Pelvic Tilt"],
        piriformis: ["The Figure 4 Stretch","Seated Piriformis Stretch","Clamshells","Glute Bridge","Pelvic Tilt (Floor)","Side Leg Lift","Seated Figure 4","Lying Nerve Glide","Seated Knee Lifts","Bridge (Hold)"],
        elbowLat: ["Wrist Stretch (Palm Down)","Elbow Bend & Straighten","Fist Squeeze","Wrist Extensor Strengthening","Finger Extensions (Band)","Table Press (Palm Down)","The 'Slow Lowering' (Eccentric)","Towel Wring","Hammer Rotations","Grip Towel Squeeze"],
        elbowMed: ["Wrist Stretch (Palm Up)","Elbow Bend & Straighten","Squeeze a Ball","Isometric Wrist Hold","Finger Curls","Palm Press (Prayer)","Wrist Flexion (Palm Up)","Reverse Towel Wring","Forearm Side-to-Side","Grip Towel Squeeze"],
        wrist: ["Wrist Up Down (Support)","Finger Pumps (Cast Care)","Wrist Side-to-Side (Wiper)","Prayer Stretch","Grip Towel Squeeze","Tendon Glides (The Hook)","Reverse Prayer Stretch","Finger Spreads","Rice Bucket Squeeze","Wrist Circles (Weighted)"],
        cts: ["Wrist Flicks","Tendon Glides (The Hook)","Median Nerve Glides (5 Steps)","Finger Spreads","The 'Okay' Nerve Slide","Wall Nerve Stretch","Tendon Glides (Full Fist)","Grip Towel Squeeze","Wrist Up Down (Support)","Finger Spread Practice"],
        hand: ["Tendon Glide Fingers","Finger Spreads","Table Taps","Thumb Opposition","Grip Towel Squeeze","Paper Crumple","Pinch Strengthening","Marble Pick-ups","Claw Stretch","Warm Water Hand Movement"],
        hip: ["Ankle Pumps","Buttock Squeezes (Glute Sets)","Heel Slides","Clamshells","Glute Bridge","Seated Knee Lifts","Standing Side Leg Lift","Figure 4 Stretch","Sit-to-Stand","Weight Shifting (Side to Side)"],
        thr: ["Ankle Pumps","Thigh Squeezes (Quad Sets)","Buttock Squeezes (Glute Sets)","Heel Slides","Bed Side-Slides (Abduction)","Seated Knee Lifts","Standing Hip Flexion","Standing Back Leg Lift","Sit-to-Stand","Weight Shifting (Forward/Back)"],
        kneeOA: ["Thigh Squeezes","Heel Slides","Seated Leg Straightening","Ankle Pumps","Chair Squats (Sit to Stand)","Mini Squats","Glute Bridges","Calf Raises","Hamstring Stretch (Towel)","Marching in Place"],
        kneeLig: ["Thigh Squeezes","Heel Slides","Passive Extension (Propped Heel)","Straight Leg Lifts","Mini Squats","Glute Bridges","Weight Shifting","Calf Raises","Chair Squats (Sit to Stand)","Forward Step-Ups"],
        acl: ["Thigh Squeezes","Heel Slides","Passive Extension (Propped Heel)","Straight Leg Lifts","Mini Squats","Glute Bridges","Chair Squats (Sit to Stand)","Forward Step-Ups","Calf Raises","Single Leg Stance"],
        meniscus: ["Thigh Squeezes","Heel Slides","Seated Knee Bends","Straight Leg Lifts","Mini Squats","Glute Bridges","Chair Squats (Sit to Stand)","Calf Raises","Weight Shifting","Forward Step-Ups"],
        pfps: ["Thigh Squeezes","Seated Leg Straightening","Glute Bridges","Clamshells","Mini Squats","Calf Raises","Side Leg Lifts","Chair Squats (Sit to Stand)","Hamstring Stretch (Towel)","Standing Hip Side-Lifts"],
        tkr: ["Ankle Pumps","Thigh Squeezes","Heel Slides","Passive Extension (Propped Heel)","Seated Knee Bends","Straight Leg Lifts","Chair Squats (Sit to Stand)","Mini Squats","Calf Raises","Marching in Place"],
        ankle: ["Ankle Pumps","Ankle Circles","Ankle Alphabet","Towel Foot Stretch","Sitting Heel Raises","Ankle Side-Press (Isometric)","Standing Calf Raises","Toe Spreads","Weight Shifting","Single Leg Stance"],
        plantar: ["Frozen Bottle Roll","Tennis Ball Arch Roll","Toe Towel Curls","Manual Toe Stretch","Seated Calf Stretch","Toe Spreads","Wall Calf Stretch (Straight Leg)","Step Arch Stretch","Marble Pick-ups","Standing Calf Raises"],
        achilles: ["Ankle Pumps","Sitting Heel Raises","Seated Calf Stretch","Standing Calf Raises","Bent Knee Calf Raises","Toe Spreads","Wall Calf Stretch (Straight Leg)","Bridge with Heel Raise","Single Leg Calf Raise","Heel Walks"],
        foot: ["Ankle Pumps","Toe Spreads","Toe Towel Curls","Tennis Ball Arch Roll","Sitting Toe Raises","Seated Foot Circles","Standing Calf Raises","Marble Pick-ups","Big Toe Lifts","Weight Shifting"],
        hamstring: ["Heel Slides","Glute Bridge","Wall Hamstring Stretch","Bridge (Hold)","Seated Knee Straighten","Standing Hip Kickback","Single Leg Bridge","Prone Leg Curl","Step Ups","Lunges (Support)"],
        quad: ["Thigh Squeezes","Heel Slides","Seated Leg Straightening","Straight Leg Lifts","Mini Squats","Glute Bridges","Chair Squats (Sit to Stand)","Wall Squats","Forward Step-Ups","Standing Quad Stretch"],
        groin: ["Pillow Squeezes","Butterfly Stretch","Glute Bridge","Clamshells","Seated Knee Lifts","Mini Squats","Side Leg Lifts","Standing Side Kick","Sumo Squat (Wide)","Sideways Lunges"],
        calf: ["Ankle Pumps","Sitting Heel Raises","Seated Calf Stretch","Standing Calf Raises","Bent Knee Calf Raises","Bridge with Heel Raise","Wall Calf Stretch (Straight Leg)","Single Leg Calf Raise","Heel Walks","Toe Walks"],
        sports: ["Ankle Pumps","Glute Bridge","Mini Squats","Calf Raises","Marching in Place","Weight Shifting","Chair Squats (Sit to Stand)","Forward Step-Ups","Single Leg Stance","Backward Walking"],
        fractureUpper: ["Finger Pumps (Cast Care)","Shoulder Pendulum (Small)","Elbow Bend Straighten (Assisted)","Wrist Up Down (Support)","Grip Towel Squeeze","Shoulder Shrugs","Tendon Glide Fingers","Table Slide (Forward)","Stick Lift (Forward)","Wall Push (Forward)"],
        fractureLower: ["Ankle Pumps","Toe Wiggle Circulation","Knee Press Towel","Heel Slide (Bed)","Hip Squeeze (Isometric)","Seated Knee Straighten","Mini Squat (Chair Support)","Standing Hip Side Lift (Support)","Stair Step Practice (Rail)","Calf Raises"],
        fractureSpine: ["Deep Belly Breathing","Ankle Pumps","Pelvic Tilt (Floor)","Bridge (Hold)","Bird-Dog (Arm Only)","Seated Knee Lifts","Sit to Stand (Support)","Indoor Short Walk","Scapular Squeezes (Downward)","Dead Bug (Foot Taps)"],
        postOp: ["Ankle Pumps","Deep Belly Breathing","Thigh Squeezes","Heel Slides","Seated Knee Lifts","Sit to Stand (Support)","Indoor Short Walk","Glute Bridge","Mini Squats","Marching in Place"],
        neuroStroke: ["Assisted Arm Raise (Neuro)","Table Slides (Affected Side)","Grip and Release","Heel Taps (Sitting)","Seated Weight Shift","Sit to Stand (Support)","Clasped Arm Raises","Weak Side Weight Shift","Standing Weight Shift (Counter)","Hand-to-Mouth Practice"],
        sci: ["Bed Rolling Practice","Sit Edge Balance (Support)","Seated Weight Shift","Pressure Relief Lean","Seated Marching (Neuro)","Assisted Leg Slide","Seated Ankle Pumps","Table Top Arm Slide","Finger Spread Practice","Seated Trunk Turn"],
        parkinson: ["The BIG Step Forward","Big Arm Circles","High-Knee Marching","Sitting Big Twists","Fingertip Tapping (Fast)","Power Rocking","The BIG Reach (Up and Down)","Rhythmic Clapping","Standing Star Reach","Walking with Head Turns"],
        msGbs: ["Rest Break Breathing","Seated Ankle Pumps","Seated Marching (Neuro)","Table Top Arm Slide","Sit Edge Balance (Support)","Assisted Leg Slide","Energy Pacing (10-Minute Rule)","Seated Weight Shift","Finger Spread Practice","Sit to Stand (Support)"],
        neuropathy: ["Seated Ankle Pumps","Feet Together Stand","Tennis Ball Arch Roll","Toe Spread (Diabetic Foot)","Heel Toe Rocking (Chair)","Weight Shifting (Side-to-Side)","Tandem Stance (Heel-to-Toe)","One-Leg Balance","Foot Inspection Routine","Tiptoe Walking"],
        nerveInjury: ["Finger Spread Practice","Table Top Arm Slide","Grip and Release","Median Nerve Slider","Wrist Up Down (Support)","Tendon Glide Fingers","Assisted Arm Raise (Neuro)","Seated Ankle Pumps","Hand-to-Mouth Practice","Grip Towel Squeeze"],
        facial: ["The Big Smile","Pucker Up","Eyebrow Raises","Cheek Puffs","Jaw Side-to-Side","Tongue Clicks","Goldfish Exercises","Jaw Circles (Gentle)","Tongue to Roof (Jaw Rest)","Resisted Jaw Opening"],
        balance: ["Feet Together Stand","Weight Shifting (Side-to-Side)","Heel-to-Toe Stand","Rocking Horse","Head Turns while Standing","Sit to Stand (Support)","One-Leg Balance","Side Stepping","Tandem Walking (Line Walk)","Obstacle Step-Overs"],
        weakness: ["Seated Marching (Neuro)","Sit to Stand (Support)","Seated Knee Straighten","Table Top Arm Slide","Grip Towel Squeeze","Glute Bridge","Mini Squats","Calf Raises","Indoor Short Walk","Chair Sit Stand (Slow)"],
        vertigo: ["Gaze Stabilization (Side-to-Side)","Gaze Stabilization (Up and Down)","Smooth Tracking","Ear-to-Shoulder (Vestibular)","Sit Edge Balance (Support)","Brandt-Daroff Exercise","Walking with Head Turns","Ball Toss (Balance)","Feet Together Stand","Weight Shifting (Side-to-Side)"],
        tmj: ["Tongue to Roof (Jaw Rest)","Goldfish Exercises","Jaw Side-to-Side","Jaw Circles (Gentle)","Tongue Clicks","Resisted Jaw Opening","The Big Smile","Pucker Up","Seated Chin Tuck with Finger Cue","Neck Side Tilt Small"],
        headache: ["Suboccipital Self-Release","Supine Chin Tuck (The Nod)","Active Cervical Rotation","Upper Trap Stretch (Active)","Brugger’s Relief Position","Scalene Stretch","Relaxation Breathing (Pain)","Wall Angels","Temporal Pressure Release","Deep Belly Breathing"],
        peds: ["Tummy Time Play","Supported Sitting Reach","Rolling Practice (Child)","Prone Head Lift (Pillow)","Ball Sitting Balance","Hand to Mouth Play","Kneeling Play Reach","Sit to Stand (Toy)","Standing Support Play","Walking Holding Hands"],
        pedsCP: ["Supported Sitting Reach","Rolling Practice (Child)","Quadruped Rocking (Child)","Kneeling Play Reach","Sit to Stand (Toy)","Standing Support Play","Low Step Up (Child)","Ball Sitting Balance","Hand to Mouth Play","Walking Holding Hands"],
        geriatric: ["Chair Stand (Hands)","Seated Knee Lift","Heel Toe Rocking (Chair)","Standing March (Counter)","Side Step (Counter)","Sit Tall Breathing","Indoor Short Walk","Reach and Return","Counter Heel Raises","Feet Together Stand"],
        deconditioning: ["Slow Walk (Talk Test)","Chair Sit Stand (Slow)","Seated Marching (Neuro)","Counter Heel Raises","Step Touch Side","Deep Belly Breathing","Seated Arm Raise Breathing","Mini Squats","Marching in Place","Energy Pacing (10-Minute Rule)"],
        functional: ["Ankle Pumps","Seated Knee Straighten","Sit to Stand (Support)","Shoulder Rolls (Backward)","Seated Marching (Neuro)","Glute Bridge","Mini Squats","Calf Raises","Indoor Short Walk","Weight Shifting"],
        cardio: ["Deep Belly Breathing","Whistle Breathing (Pursed Lip)","Slow Walk (Talk Test)","Seated Arm Raise Breathing","Huff Cough (Pillow Support)","Chair Sit Stand (Slow)","Step Touch Side","Rib Expansion Breathing","Counter Heel Raises","Stair Slow One Step"],
        postCabg: ["Deep Belly Breathing","Huff Cough (Pillow Support)","Incentive Spirometer (Deep Fill)","Shoulder Rolls (Backward)","Slow Walk (Talk Test)","Seated Arm Raise Breathing","Ankle Pumps","Chair Sit Stand (Slow)","Step Touch Side","Stair Slow One Step"],
        pelvic: ["The Slow Squeeze (Kegel)","Fast Squeezes (Flicks)","Seated Pelvic Lift","Tummy Drawing (Lower Abs)","Squeeze and Bridge","Butterfly Opening (Relaxation)","Knee-Fall Outs","Child's Pose (Pelvic Release)","Seated Pelvic Floor Squeeze","Glute Bridge"],
        antenatal: ["Diaphragm Breathing (Baby)","Wall Pelvic Tilt (Pregnancy)","Cat Cow (Pregnancy)","Side Lying Leg Lift","Calf Stretch Wall (Pregnancy)","Seated Pelvic Floor Squeeze","Short Frequent Walk","Wall Squat Small (Pregnancy)","Butterfly Opening (Relaxation)","Ankle Pumps"],
        postnatal: ["Diaphragm Breathing (Baby)","Postnatal Tummy Draw","Heel Slide (Postnatal)","Seated Pelvic Floor Squeeze","Glute Bridge","Short Frequent Walk","Cat Cow (Pregnancy)","Side Lying Leg Lift","Knee-Fall Outs","Chair Sit Stand (Slow)"],
        inflammatory: ["Gentle Joint Circles","Warm Water Hand Movement","Deep Belly Breathing","Cat-Cow Stretch","Seated Hip March (RA)","Ankle Circles (Chair)","Shoulder Blade Squeeze Gentle","Doorway Chest Opener","Indoor Short Walk","Relaxation Breathing (Pain)"],
        fibroPain: ["Deep Belly Breathing","Cat-Cow Stretch","Child's Pose","Gentle Full-Body Reach","Progressive Tense & Release","Energy Pacing (10-Minute Rule)","Slow Walk (Talk Test)","Shoulder Rolls (Backward)","Seated Knee Lifts","Relaxation Breathing (Pain)"],
        crps: ["Mirror Hand Movement","Soft Cloth Desensitise","Gentle Joint Circles","Arm Elevation Pump","Tendon Glide Fingers","Warm Water Hand Movement","Finger Spread Practice","Relaxation Breathing (Pain)","Table Top Arm Slide","Grip Towel Squeeze"],
        amputation: ["Residual Limb Hip Stretch","Residual Limb Knee Press","Stump Desensitise Towel","Seated Trunk Turn","Balance Standing (Amputee Support)","Glute Bridge","Sit to Stand (Support)","Seated Knee Straighten","Indoor Short Walk","Mini Squat (Chair Support)"],
        diabeticFoot: ["Foot Inspection Routine","Seated Ankle Pumps","Toe Spread (Diabetic Foot)","Seated Foot Circles","Heel Toe Rocking (Chair)","Tennis Ball Arch Roll","Counter Heel Raises","Indoor Short Walk","Feet Together Stand","Weight Shifting (Side-to-Side)"],
        lymphedema: ["Deep Belly Breathing","Arm Elevation Pump","Leg Elevation Ankle Pump","Fist Squeeze & Release","Elbow Pumps","Arm Drainage Stroke","Leg Drainage Stroke","Shoulder Shrugs (Fluid)","Deep Neck Drainage","Indoor Short Walk"],
        burns: ["Scar Stretch Gentle","Finger Spread (Burns)","Arm Elevation Pump","Gentle Joint Circles","Shoulder Rolls (Backward)","Table Slide (Forward)","Ankle Pumps","Seated Knee Straighten","Deep Belly Breathing","Indoor Short Walk"],
        oncology: ["Energy Pacing (10-Minute Rule)","Deep Belly Breathing","Slow Walk (Talk Test)","Chair Sit Stand (Slow)","Shoulder Rolls (Backward)","Arm Elevation Pump","Seated Marching (Neuro)","Counter Heel Raises","Relaxation Breathing (Pain)","Mini Squats"],
        genericSimple: ["Deep Belly Breathing","Ankle Pumps","Seated Knee Lifts","Shoulder Rolls (Backward)","Sit to Stand (Support)","Indoor Short Walk","Glute Bridge","Mini Squats","Calf Raises","Marching in Place"]
    };
    const FAMILY_TO_PLAN = {
        lumbar:'lumbar', lumbarRadicular:'lumbarRad', lumbarStenosis:'stenosis', thoracic:'thoracic', cervical:'cervical', cervicalRadicular:'cervicalRad', posture:'thoracic', scoliosis:'thoracic', spineSurgery:'fractureSpine',
        shoulderGeneric:'shoulder', shoulderFrozen:'shoulderFrozen', shoulderCuff:'shoulderCuff', shoulderImpingement:'shoulderImpingement', shoulderInstability:'shoulderInstability', shoulderLabral:'shoulderLabral', shoulderBiceps:'shoulderBiceps', shoulderAC:'shoulderAC', thoracicOutlet:'thoracicOutlet', siJoint:'siJoint', piriformis:'piriformis', shoulderSurgery:'fractureUpper',
        elbowGeneric:'elbowLat', elbowLateral:'elbowLat', elbowMedial:'elbowMed', elbowStiffness:'fractureUpper', wristGeneric:'wrist', wristStiffness:'wrist', cts:'cts', dequervain:'hand', handGeneric:'hand', tendonHand:'hand',
        hipGeneric:'hip', hipOA:'hip', hipStiffness:'hip', gtps:'hip', thr:'thr',
        kneeGeneric:'kneeOA', kneeOA:'kneeOA', kneeStiffness:'tkr', kneeLigament:'kneeLig', kneeACL:'acl', kneePCL:'kneeLig', kneeCollateral:'kneeLig', kneeMeniscus:'meniscus', pfps:'pfps', itband:'pfps', patellarTendinopathy:'pfps', tkr:'tkr', aclRecon:'acl', meniscectomy:'meniscus',
        ankleGeneric:'ankle', ankleSprain:'ankle', achilles:'achilles', plantar:'plantar', footGeneric:'foot',
        muscleStrain:'sports', hamstringStrain:'hamstring', quadricepsStrain:'quad', groinStrain:'groin', calfStrain:'calf', tendonGeneric:'sports', ligamentGeneric:'sports', sportsGeneric:'sports', runningInjury:'sports', overuse:'sports', concussion:'vertigo',
        fractureGeneric:'fractureLower', fractureShoulder:'fractureUpper', fractureElbow:'fractureUpper', fractureWrist:'fractureUpper', fractureHand:'fractureUpper', fractureHip:'fractureLower', fractureKnee:'fractureLower', fractureAnkle:'fractureLower', fractureFoot:'fractureLower', fractureSpine:'fractureSpine',
        postOpGeneric:'postOp', jointReplacement:'postOp',
        neuroStroke:'neuroStroke', neuroSCI:'sci', parkinson:'parkinson', ms:'msGbs', neuroGBS:'msGbs', neuroMND:'msGbs', neuropathy:'neuropathy', nerveInjury:'nerveInjury', facialPalsy:'facial', balanceGait:'balance', muscleWeakness:'weakness', tbi:'balance', vertigo:'vertigo', tmj:'tmj', headache:'headache',
        pedsDev:'peds', pedsCP:'pedsCP', pedsNeuro:'peds', pedsMSK:'peds', pedsGait:'pedsCP',
        geriatric:'geriatric', fallRisk:'geriatric', deconditioning:'deconditioning', functionalROM:'functional', jointStiffness:'functional', mobility:'balance', functionalWeakness:'weakness', jointPain:'functional',
        cardiopulmonary:'cardio', postCABG:'postCabg', pelvicFloor:'pelvic', antenatal:'antenatal', postnatal:'postnatal',
        inflammatoryAS:'inflammatory', inflammatoryRA:'inflammatory', hypermobility:'functional', fibromyalgia:'fibroPain', chronicPain:'fibroPain', painGeneric:'fibroPain', myofascial:'fibroPain',
        crps:'crps', phantomPain:'amputation', amputation:'amputation', diabeticFoot:'diabeticFoot', lymphedema:'lymphedema', burns:'burns', oncology:'oncology'
    };
    const HINGLISH_WORDS = { ghutna:'knee', ghutne:'knee', kamar:'lumbar', peeth:'back', gardan:'cervical', kandha:'shoulder', kandhe:'shoulder', edi:'heel', kulha:'hip', kohni:'elbow', kalai:'wrist', takhna:'ankle', pair:'foot', haath:'hand', ungli:'finger', angutha:'thumb', saans:'breathing', chakkar:'vertigo', sujan:'swelling', dard:'pain', kamarband:'lumbar', baccha:'pediatric', bacche:'pediatric', mahila:'women', garbh:'pregnancy', buzurg:'buzurg', khel:'sports', computer:'desk', daud:'running', aankh:'eye', pet:'core', reedh:'spine', santulan:'balance', pindli:'calf', jaangh:'thigh', seedhi:'stair', kursi:'chair', deewar:'wall', gend:'ball', 'घुटना':'knee', 'कमर':'lumbar', 'गर्दन':'cervical', 'कंधा':'shoulder', 'बच्चा':'pediatric', 'महिला':'women', 'गर्भ':'pregnancy', 'बुजुर्ग':'buzurg', 'खेल':'sports', 'सांस':'breathing', 'संतुलन':'balance', 'सूजन':'swelling' };
    function translateHinglish(q) {
        return String(q || '').toLowerCase().split(/\s+/).map(w => HINGLISH_WORDS[w] || w).join(' ');
    }
    function difficultyOf(ex) {
        if (ex.level) return ex.level;
        const s = ((ex.category || '') + ' ' + (ex.name || '')).toLowerCase();
        if (/advanced|single leg|one-leg|hop|jump|plank|bear crawl|bulgarian|pistol|nordic|copenhagen|eyes closed|tandem walking|backward walking|mountain|hollow|superman \(full\)/.test(s)) return 'Advanced';
        if (/band|weight|bridge|step|squat|lunge|balance|strength|resist|eccentric|wall sit|dead bug|bird-dog|calf raise/.test(s)) return 'Medium';
        return 'Easy';
    }
    function simpleStepsOf(ex) {
        const lines = String(ex.steps || '').split(/\n+/).map(x => x.replace(/^\s*\d+\.\s*/, '').trim()).filter(Boolean);
        const picked = lines.slice(0, 3).map(x => x.length > 115 ? x.slice(0, 112).trim() + '...' : x);
        while (picked.length < 2) picked.push('Move slowly. Do not jerk.');
        return picked.map((x, i) => (i + 1) + '. ' + x).join('\n');
    }
    function whySimpleOf(ex) {
        const s = ((ex.category || '') + ' ' + (ex.name || '')).toLowerCase();
        if (/breath|saans|huff|spirometer/.test(s)) return 'Improves breathing and helps clear secretions.';
        if (/balance|tandem|weight shift|stance/.test(s)) return 'Improves balance and reduces fall risk.';
        if (/stretch|mobility|slide|crawl|pendulum|circle|rotation|tilt/.test(s)) return 'Improves joint mobility and reduces stiffness.';
        if (/squeeze|press|lift|raise|bridge|squat|stand|march|strength/.test(s)) return 'Strengthens the muscle and supports the joint.';
        if (/pump|drainage|elevation|swelling|sujan/.test(s)) return 'Reduces swelling and improves circulation.';
        if (/nerve|slider|floss|glide/.test(s)) return 'Reduces nerve tension and tingling.';
        return 'Reduces pain and improves movement.';
    }
    function safetyNoteFor(diagnosisText, family) {
        const d = String(diagnosisText || '').toLowerCase(); const f = family || '';
        const base = 'Stop and inform the doctor if pain increases by more than 2/10, or swelling/tingling increases.';
        if (/cabg|cardiac|heart|myocardial|copd|cardiopulmonary/.test(d) || f === 'postCabg' || f === 'cardiopulmonary')
            return 'Cardiac/Breathing: stop immediately and inform the doctor if chest pain, severe breathlessness, dizziness or sweating occurs. ' + base;
        if (/fracture|post|replacement|reconstruction|surgery|orif/.test(d) || /^fracture|^postOp|tkr|thr|aclRecon|meniscectomy|spineSurgery|shoulderSurgery/.test(f))
            return 'Fracture/Post-operative: follow the doctor\'s weight-bearing and movement restrictions first. ' + base;
        if (/stroke|spinal cord|parkinson|paraplegia|hemiplegia|multiple sclerosis|guillain|frail|fall|geriatric|cerebral|vertigo|bppv|chakkar/.test(d) || /neuro|parkinson|ms|balance|geriatric|fall|peds/.test(f))
            return 'Fall precaution: hold a support, keep someone nearby, and do not exercise alone. ' + base;
        if (/antenatal|pregnancy|postnatal/.test(d) || f === 'antenatal' || f === 'postnatal')
            return 'Pregnancy/Postnatal: stop and inform the doctor if dizziness, bleeding, abdominal pain or fluid leakage occurs. ' + base;
        if (/crps|burn|lymphedema|diabetic foot|amputation/.test(d) || /crps|burns|lymphedema|diabeticFoot|amputation/.test(f))
            return 'Check the skin/wound daily. Inform the doctor if redness or swelling increases. ' + base;
        return base;
    }
    function familyForDiagnosis(diagnosisText) {
        try {
            if (window.ClinicalAssessment && typeof window.ClinicalAssessment.resolveFamily === 'function') {
                const fam = window.ClinicalAssessment.resolveFamily(diagnosisText);
                if (fam) return fam;
            }
        } catch (e) {}
        const d = String(diagnosisText || '').toLowerCase();
        const rules = [[/frozen|adhesive capsulitis/,'shoulderFrozen'],[/cervical|neck/,'cervical'],[/sciatica|lumbar|back/,'lumbar'],[/shoulder/,'shoulderGeneric'],[/knee|acl|meniscus/,'kneeGeneric'],[/hip/,'hipGeneric'],[/ankle|foot|plantar|achilles/,'ankleGeneric'],[/elbow/,'elbowGeneric'],[/wrist|carpal|hand/,'wristGeneric'],[/stroke|hemiplegia/,'neuroStroke'],[/parkinson/,'parkinson'],[/fracture/,'fractureGeneric'],[/copd|cardiac|cabg/,'cardiopulmonary'],[/cerebral|pediatric|child/,'pedsCP'],[/vertigo|bppv|dizz/,'vertigo'],[/bell|facial/,'facialPalsy']];
        for (const [re, fam] of rules) if (re.test(d)) return fam;
        return 'functionalROM';
    }
    function enrichSuggestion(item, diagnosisText, family) {
        const libObj = resolveLibraryExercise(item.name, item.region, item.category);
        if (!libObj) return null;
        const ex = {
            name: libObj.name, region: libObj.region, category: libObj.category,
            steps: simpleStepsOf(libObj), fullSteps: libObj.steps || '', video: libObj.video || '',
            setsReps: item.setsReps || item.sets || '2 sets × 8-10 reps',
            frequency: item.frequency || item.freq || '1-2 times daily',
            rationale: item.rationale || '', whySimple: whySimpleOf(libObj),
            protocolTitle: item.protocolTitle || 'Simple Home Plan',
            safetyNote: safetyNoteFor(diagnosisText, family)
        };
        ex.difficulty = difficultyOf(libObj);
        ex.level = ex.difficulty;
        return ex;
    }
    function getAllSuggestedExercises(diagnosisText) {
        const clean = cleanDisplayString(diagnosisText);
        if (!clean || clean.length < 2) return [];
        const family = familyForDiagnosis(clean);
        const planKey = FAMILY_TO_PLAN[family] || 'genericSimple';
        const merged = []; const seen = new Set();
        const push = (item) => {
            const ex = enrichSuggestion(item, clean, family);
            if (!ex) return;
            const k = normalizeStr(ex.name);
            if (seen.has(k)) return;
            seen.add(k); merged.push(ex);
        };
        // Family simple plan pehle (easy order), phir purane protocol se extra
        (SIMPLE_PLANS[planKey] || []).forEach(name => push({ name: name, protocolTitle: 'Simple Plan — Phase 1' }));
        try { getProtocolSuggestionsRaw(clean).forEach(push); } catch (e) {}
        // Easy pehle, Advanced sabse baad me (stable)
        const rank = { Easy: 0, Medium: 1, Advanced: 2 };
        const ordered = merged.map((ex, i) => [ex, i]).sort((a, b) => (rank[a[0].difficulty] - rank[b[0].difficulty]) || (a[1] - b[1])).map(x => x[0]);
        ordered.forEach((ex, i) => { ex.phase = i < 6 ? 1 : 2; });
        const capped = ordered.slice(0, 12);
        capped.safetyNote = safetyNoteFor(clean, family);
        capped.family = family;
        return capped;
    }
    function getSuggestedExercisesForDiagnosis(diagnosisText, opts) {
        const all = getAllSuggestedExercises(diagnosisText);
        if (opts && (opts.all || opts.phase2 || opts.expanded)) return all;
        const first = all.slice(0, 6);
        first.safetyNote = all.safetyNote; first.family = all.family; first.totalAvailable = all.length;
        return first;
    }
    function searchExercises(query, limit) {
        const q = translateHinglish(query).trim();
        if (!q) return [];
        const lib = (typeof EXERCISE_LIBRARY !== 'undefined' && EXERCISE_LIBRARY) ? EXERCISE_LIBRARY : (window.EXERCISE_LIBRARY || {});
        const out = []; const seen = new Set();
        Object.keys(lib).forEach(region => Object.keys(lib[region]).forEach(cat => {
            (lib[region][cat] || []).forEach(e => {
                const head = (e.name + ' ' + region + ' ' + cat).toLowerCase();
                const ok = (typeof window !== 'undefined' && window.PrismExerciseSearch)
                    ? window.PrismExerciseSearch.matches(e, region, cat, query)
                    : q.split(/\s+/).every(w => head.includes(w));
                if (!ok) return;
                const k = normalizeStr(e.name); if (seen.has(k)) return; seen.add(k);
                const ex = enrichSuggestion({ name: e.name, region: region, category: cat }, '', '');
                if (ex) { ex._score = q.split(/\s+/).reduce((a, w) => a + (head.includes(w) ? 10 : 1), 0); out.push(ex); }
            });
        }));
        const rank = { Easy: 0, Medium: 1, Advanced: 2 };
        out.sort((a, b) => (b._score - a._score) || (rank[a.difficulty] - rank[b.difficulty])); out.forEach(e => delete e._score);
        return out.slice(0, limit || 20);
    }
    function getPositiveTestCautions(patientName) {
        const cautions = [];
        try {
            const p = (typeof patientLookup !== 'undefined' && patientLookup && patientName) ? patientLookup[patientName] : null;
            if (!p || !window.ClinicalAssessment || !window.ClinicalAssessment.structuredAssessments) return cautions;
            const list = window.ClinicalAssessment.structuredAssessments(p.id);
            if (!list.length) return cautions;
            const latest = list[list.length - 1];
            const tests = (latest.structured && latest.structured.tests) || {};
            const rules = [
                [/hawkins|neer|empty can|painful arc/i, 'Positive impingement test: avoid forceful overhead movement and stop exercise in the painful range.'],
                [/apprehension|relocation|sulcus/i, 'Positive shoulder instability test: avoid forceful movement behind the back or head.'],
                [/slr|slump|femoral/i, 'Positive nerve tension test: stop if leg tension or tingling increases. Do not stretch forcefully.'],
                [/spurling|ultt|distraction/i, 'Positive cervical nerve test: stop if arm tingling or pain increases.'],
                [/lachman|anterior drawer|pivot/i, 'Positive ACL test: do not twist the knee, jump or pivot without the doctor\'s approval.'],
                [/mcmurray|thessaly/i, 'Positive meniscus test: avoid deep squats and knee twisting.'],
                [/faber|fadir/i, 'Positive hip test: avoid forceful hip flexion and cross-leg positions.'],
                [/phalen|tinel|carpal/i, 'Positive carpal tunnel test: avoid prolonged wrist flexion. Stop if tingling increases.'],
                [/finkelstein/i, 'Positive thumb test: do not load the thumb forcefully.'],
                [/anterior drawer \(ankle\)|talar tilt/i, 'Positive ankle instability test: do not walk on uneven surfaces without support.'],
                [/dix-hallpike|roll test/i, 'Positive vestibular test: exercise only with support. Do not exercise alone.'],
                [/thompson/i, 'Positive Achilles test: do not load the heel forcefully. Consult the doctor.'],
                [/cozen|mill|maudsley/i, 'Positive tennis elbow test: avoid heavy wrist loading.'],
                [/golfer|resisted wrist flexion/i, 'Positive golfer elbow test: avoid forceful gripping and weight lifting.'],
                [/o.brien|slap|clunk|crank/i, 'Positive labral/SLAP test: avoid overhead throwing, overhead weights and forceful movement behind the back.'],
                [/speed|yergason/i, 'Positive biceps test: avoid heavy biceps curls and forward weight lifting for now.'],
                [/cross-body|scarf|ac joint/i, 'Positive AC joint test: do not pull the arm forcefully across the body.'],
                [/adson|eden|wright|roos|east|costoclavicular/i, 'Positive thoracic outlet test: avoid prolonged overhead arm positions. Stop if tingling increases.'],
                [/thigh thrust|gaenslen|sacral thrust|si compression|si distraction/i, 'Positive SI joint test: avoid deep hip stretching and forceful single-leg loading.'],
                [/piriformis|fair test/i, 'Positive piriformis test: do not stretch the buttock forcefully. Stop if tingling increases.'],
                [/homan/i, 'Positive Homan sign / calf pain: DVT is possible. Stop exercise and consult the doctor urgently.'],
                [/vertebral artery|hautant|sharp-purser/i, 'Positive cervical screening test: do not rotate the neck forcefully or manipulate it. Consult the doctor.'],
                [/capsular pattern|passive er loss/i, 'Positive frozen shoulder pattern: do not pull the shoulder forcefully. Exercise in a gentle range only.']
            ];
            Object.keys(tests).forEach(name => {
                if (String(tests[name]).toLowerCase() !== 'positive') return;
                let matched = false;
                rules.forEach(([re, msg]) => { if (re.test(name) && !cautions.includes(msg)) { cautions.push(msg); matched = true; } });
                if (!matched) cautions.push('Positive ' + name + ': progress exercise only after doctor review.');
            });
        } catch (e) {}
        return cautions.slice(0, 3);
    }
    function jsArg(s) { return "'" + String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'"; }

    // Inline video inside card (no popup/redirect, one at a time)
    window.toggleExInlineVideo = function(btn){
        var card = btn.closest('.ex-card, .glass-card') || btn.parentElement;
        var box = card ? card.querySelector('.ex-inline-video') : null;
        if(!box){
            box = document.createElement('div'); box.className='ex-inline-video hidden';
            box.style.marginTop='10px';
            (card||btn.parentElement).appendChild(box);
        }
        var isOpen = !box.classList.contains('hidden') && box.innerHTML;
        document.querySelectorAll('.ex-inline-video').forEach(function(b){
            var v=b.querySelector('video'); if(v){ try{v.pause();}catch(e){} }
            b.innerHTML=''; b.classList.add('hidden');
        });
        document.querySelectorAll('[data-video]').forEach(function(b){
            if(b!==btn && /Hide Video/.test(b.textContent)) b.innerHTML = b.innerHTML.replace('Hide Video','Watch Video');
        });
        if(isOpen){ btn.innerHTML = btn.innerHTML.replace('Hide Video','Watch Video'); return; }
        var src = btn.getAttribute('data-video') || '';
        if(!src) return;
        box.innerHTML = '<video controls controlsList="nodownload" disablepictureinpicture playsinline oncontextmenu="return false" preload="metadata" style="width:100%;aspect-ratio:16/9;border-radius:14px;background:#000" src="'+src.replace(/"/g,'&quot;')+'"></video>';
        box.classList.remove('hidden');
        btn.innerHTML = btn.innerHTML.replace('Watch Video','Hide Video').replace('▶ Watch','▶ Hide');
        var vid = box.querySelector('video'); if(vid){ vid.play().catch(function(){}); }
    };

    function simpleCardHtml(ex, isAdded, addCall, removeCall) {
        injectExCss();
        const lvlCls = ex.difficulty === 'Easy' ? 'ex-easy' : (ex.difficulty === 'Medium' ? 'ex-med' : 'ex-adv');
        return '<div class="ex-card' + (isAdded ? ' ex-added' : '') + '">' +
            '<div class="ex-meta"><span class="ex-badge ' + lvlCls + '">' + escapeHtml(ex.difficulty) + '</span>' +
            '<span class="ex-dose">' + escapeHtml(ex.setsReps) + ' \u00b7 ' + escapeHtml(ex.frequency) + '</span></div>' +
            '<h5 class="ex-name">' + escapeHtml(ex.name) + '</h5>' +
            '<p class="ex-why">Benefit: ' + escapeHtml(ex.whySimple) + '</p>' +
            '<p class="ex-steps">' + escapeHtml(ex.steps) + '</p>' +
            (ex.video ? '<button type="button" class="ex-video" data-video="' + escapeHtml(ex.video) + '" onclick="toggleExInlineVideo(this)">\u25b6 Watch Video</button><div class="ex-inline-video hidden"></div>' : '') +
            (isAdded && !removeCall
                ? '<span class="ex-assigned">\u2713 Selected</span>'
                : isAdded
                ? '<button type="button" onclick="' + removeCall + '" class="ex-add ex-on">\u2713 Added \u2014 tap to remove</button>'
                : '<button type="button" onclick="' + addCall + '" class="ex-add">+ Add</button>') + '</div>';
    }
    function safetyBannerHtml(diagnosis, patientName) {
        const family = familyForDiagnosis(diagnosis);
        injectExCss(); let html = '<div class="ex-note ex-safety">⚠️ ' + escapeHtml(safetyNoteFor(diagnosis, family)) + '</div>';
        getPositiveTestCautions(patientName).forEach(c => {
            html += '<div class="ex-note ex-caution">Special Test Caution: ' + escapeHtml(c) + '</div>';
        });
        return html;
    }
    let enrollExpanded = false, tabExpanded = false, modalExpanded = false;
    function toggleEnrollExpanded() { enrollExpanded = !enrollExpanded; renderEnrollHepSuggestions(); }
    function toggleTabExpanded(name) { tabExpanded = !tabExpanded; renderTabExSuggestions(name); }
    function toggleModalExpanded(name) { modalExpanded = !modalExpanded; renderModalPlanSuggestions(name); }


    /* =================================================================
       4. UI COMPONENT: ENROLLMENT FORM AUTO-SUGGESTIONS (STEP 04)
       ================================================================= */

    let currentEnrollPage = 1;
    const ENROLL_PAGE_SIZE = 10;
    let lastEnrollDiagnosis = '';

    function setEnrollPage(page) {
        currentEnrollPage = Math.max(1, page);
        renderEnrollHepSuggestions();
    }

    function renderEnrollHepSuggestions(optDiag) {
        const container = document.getElementById('enroll-hep-suggestions-container');
        if (!container) return;
        const diagInput = document.getElementById('en-condition');
        const diagnosis = cleanDisplayString(optDiag !== undefined ? optDiag : (diagInput ? diagInput.value : ''));
        if (diagnosis !== lastEnrollDiagnosis) { enrollExpanded = false; lastEnrollDiagnosis = diagnosis; }
        if (!diagnosis) {
            // Hidden by default: diagnosis select hone par hi exercise fetch hongi.
            injectExCss(); container.innerHTML = '<p class="ex-placeholder">Select a diagnosis to load the assessment and exercises.</p>';
            return;
        }
        const all = getAllSuggestedExercises(diagnosis);
        const suggestions = enrollExpanded ? all : all.slice(0, 6);
        const addedList = (typeof enrollHepList !== 'undefined' && Array.isArray(enrollHepList)) ? enrollHepList : [];
        const addedSet = new Set(addedList.map(i => normalizeStr(i.name)));
        const unadded = suggestions.filter(s => !addedSet.has(normalizeStr(s.name))).length;
        container.innerHTML = '<div class="ex-wrap">' +
            '<div class="ex-head"><div><h4 class="ex-title">Simple Exercises: <span class="text-indigo-600 dark:text-indigo-300">' + escapeHtml(diagnosis) + '</span></h4>' +
            '<p class="ex-sub">Showing ' + Math.min(6, all.length) + ' easy exercises first · Selected: ' + addedList.length + '</p></div>' +
            (unadded ? '<button type="button" onclick="ClinicalExerciseRecommender.addAllEnrollHepSuggestions()" class="ex-btn">Add All ' + unadded + '</button>' : '<span class="ex-btn">✓ All Added</span>') + '</div>' +
            safetyBannerHtml(diagnosis, '') +
            '<div class="ex-grid">' + suggestions.map(ex => {
                const isAdded = addedSet.has(normalizeStr(ex.name));
                const addCall = 'ClinicalExerciseRecommender.addSingleEnrollHepSuggestion(' + [ex.name, ex.steps, ex.video, ex.region, ex.category, ex.setsReps, ex.frequency].map(jsArg).join(',') + ')';
                const remCall = 'toggleEnrollHepItem(' + [ex.name, ex.steps, ex.video, ex.region, ex.category].map(jsArg).join(',') + ')';
                return simpleCardHtml(ex, isAdded, addCall, remCall);
            }).join('') + '</div>' +
            (all.length > 6 ? '<button type="button" onclick="ClinicalExerciseRecommender.toggleEnrollExpanded()" class="ex-more">' + (enrollExpanded ? 'Show Fewer Exercises' : 'Show More Exercises (' + (all.length - 6) + ' more)') + '</button>' : '') +
            '</div>';
        if (window.lucide) lucide.createIcons({ root: container });
    }

    function addCurrentPageEnrollHepSuggestions() {
        const diagInput = document.getElementById('en-condition');
        const diagnosis = cleanDisplayString(diagInput ? diagInput.value : '');
        if (!diagnosis) return;

        const suggestions = getSuggestedExercisesForDiagnosis(diagnosis);
        if (!suggestions || suggestions.length === 0) return;

        const startIndex = (currentEnrollPage - 1) * ENROLL_PAGE_SIZE;
        const pageExercises = suggestions.slice(startIndex, startIndex + ENROLL_PAGE_SIZE);

        if (typeof enrollHepList === 'undefined') window.enrollHepList = [];

        let addedCount = 0;
        pageExercises.forEach(ex => {
            const exists = enrollHepList.some(item => normalizeStr(item.name) === normalizeStr(ex.name));
            if (!exists) {
                enrollHepList.push({
                    name: ex.name,
                    setsReps: ex.setsReps || "3 sets × 10 reps",
                    frequency: ex.frequency || "Twice daily",
                    instructions: ex.steps || "",
                    videoLink: ex.video || "",
                    region: ex.region || "",
                    category: ex.category || ""
                });
                addedCount++;
            }
        });

        if (typeof renderEnrollHepList === 'function') renderEnrollHepList();
        renderEnrollHepSuggestions();

        if (typeof showToast === 'function') {
            showToast(`Added ${addedCount} page exercises to routine`, 'success');
        }
    }

    function addSingleEnrollHepSuggestion(name, steps, video, region, category, sets, freq) {
        if (typeof enrollHepList === 'undefined') window.enrollHepList = [];

        const existingIndex = enrollHepList.findIndex(item => item.name === name);
        if (existingIndex === -1) {
            enrollHepList.push({
                name: name,
                setsReps: sets || "3 sets × 10 reps",
                frequency: freq || "Twice daily",
                instructions: steps || "",
                videoLink: video || "",
                region: region || "",
                category: category || ""
            });
            if (typeof showToast === 'function') showToast(`Added "${name}" to routine`, 'success');
        }

        if (typeof renderEnrollHepList === 'function') renderEnrollHepList();
        renderEnrollHepSuggestions();
    }

    function addAllEnrollHepSuggestions() {
        const diagInput = document.getElementById('en-condition');
        const diagnosis = cleanDisplayString(diagInput ? diagInput.value : '');
        if (!diagnosis) return;

        const suggestions = getSuggestedExercisesForDiagnosis(diagnosis);
        if (!suggestions || suggestions.length === 0) return;

        if (typeof enrollHepList === 'undefined') window.enrollHepList = [];

        let addedCount = 0;
        suggestions.forEach(ex => {
            const exists = enrollHepList.some(item => normalizeStr(item.name) === normalizeStr(ex.name));
            if (!exists) {
                enrollHepList.push({
                    name: ex.name,
                    setsReps: ex.setsReps || "3 sets × 10 reps",
                    frequency: ex.frequency || "Twice daily",
                    instructions: ex.steps || "",
                    videoLink: ex.video || "",
                    region: ex.region || "",
                    category: ex.category || ""
                });
                addedCount++;
            }
        });

        if (typeof renderEnrollHepList === 'function') renderEnrollHepList();
        renderEnrollHepSuggestions();

        if (typeof showToast === 'function') {
            showToast(`Added ${addedCount} suggested exercises for ${diagnosis}`, 'success');
        }
    }

    function setEnrollDiagnosis(diagName) {
        const diagInput = document.getElementById('en-condition');
        if (diagInput) {
            diagInput.value = diagName;
            diagInput.dispatchEvent(new Event('input', { bubbles: true }));
            diagInput.dispatchEvent(new Event('change', { bubbles: true }));
        }
        renderEnrollHepSuggestions(diagName);
    }

    /* =================================================================
       5. UI COMPONENT: EXERCISES TAB RECOMMENDATIONS (tab-exercises)
       ================================================================= */

    let activeTabSuggestionsFilter = false;

    function renderTabExSuggestions(patientName) {
        const bar = document.getElementById('ex-tab-recommendations-bar');
        if (!bar) return;
        const p = (typeof patientLookup !== 'undefined' && patientLookup && patientName) ? patientLookup[patientName] : null;
        if (!p) { bar.innerHTML = ''; bar.classList.add('hidden'); activeTabSuggestionsFilter = false; return; }
        const diagnosis = cleanDisplayString(p.diag || p.condition || '');
        if (!diagnosis) { bar.innerHTML = ''; bar.classList.add('hidden'); activeTabSuggestionsFilter = false; return; }
        const all = getAllSuggestedExercises(diagnosis);
        const suggestions = tabExpanded ? all : all.slice(0, 6);
        const pid = typeof normId === 'function' ? normId(p.id) : p.id;
        const assignedPlans = (window.exercisePlans && window.exercisePlans[pid]) ? window.exercisePlans[pid] : ((typeof exercisePlans !== 'undefined' && exercisePlans[pid]) ? exercisePlans[pid] : []);
        const assignedSet = new Set(assignedPlans.map(i => normalizeStr(i.name)));
        const unassigned = suggestions.filter(s => !assignedSet.has(normalizeStr(s.name))).length;
        bar.innerHTML = '<div class="ex-wrap">' +
            '<div class="ex-head"><div><h4 class="ex-title">Simple Exercises: <span class="text-indigo-600 dark:text-indigo-300">' + escapeHtml(diagnosis) + '</span></h4>' +
            '<p class="ex-sub">' + escapeHtml(p.name || patientName) + ' · Showing ' + Math.min(6, all.length) + ' easy exercises first · Selected/Assigned: ' + assignedPlans.length + '</p></div>' +
            '<span class="flex gap-2 flex-wrap">' +
            (unassigned ? '<button type="button" onclick="ClinicalExerciseRecommender.prescribeAllTabExSuggestions(' + jsArg(p.name || patientName) + ')" class="ex-btn">Assign All ' + unassigned + '</button>' : '<span class="ex-btn">✓ All Assigned</span>') +
            '<button type="button" onclick="ClinicalExerciseRecommender.toggleTabSuggestionsGridFilter()" class="ex-btn ex-btn-ghost">' + (activeTabSuggestionsFilter ? 'Show All Exercises' : 'Show Suggested Only') + '</button></span></div>' +
            safetyBannerHtml(diagnosis, p.name || patientName) +
            '<div class="ex-grid">' + suggestions.map(ex => {
                const isAssigned = assignedSet.has(normalizeStr(ex.name));
                const addCall = 'assignLibExerciseToPatient(' + [ex.region, ex.category, ex.name].map(jsArg).join(',') + ')';
                return simpleCardHtml(ex, isAssigned, addCall, 'removeLibExerciseByName(' + jsArg(ex.name) + ')');
            }).join('') + '</div>' +
            (all.length > 6 ? '<button type="button" onclick="ClinicalExerciseRecommender.toggleTabExpanded(' + jsArg(p.name || patientName) + ')" class="ex-more">' + (tabExpanded ? 'Show Fewer Exercises' : 'Show More Exercises (' + (all.length - 6) + ' more)') + '</button>' : '') +
            '</div>';
        bar.classList.remove('hidden');
        if (window.lucide) lucide.createIcons({ root: bar });
    }

    async function prescribeAllTabExSuggestions(patientName) {
        const p = (typeof patientLookup !== 'undefined' && patientLookup && patientName) 
            ? patientLookup[patientName] 
            : null;
        if (!p) return;

        const diagnosis = cleanDisplayString(p.diag || p.condition || '');
        if (!diagnosis) return;

        const suggestions = getSuggestedExercisesForDiagnosis(diagnosis);
        if (!suggestions || suggestions.length === 0) return;

        const pid = typeof normId === 'function' ? normId(p.id) : p.id;
        const displayName = (typeof stripSalutation === 'function') ? stripSalutation(p.name || patientName) : patientName;

        let prescribedCount = 0;
        for (const ex of suggestions) {
            const currentPlans = (window.exercisePlans && window.exercisePlans[pid]) ? window.exercisePlans[pid] : [];
            const exists = currentPlans.some(item => normalizeStr(item.name) === normalizeStr(ex.name));
            if (!exists) {
                await window.assignLibExerciseToPatient(ex.region, ex.category, ex.name);
                prescribedCount++;
            }
        }

        renderTabExSuggestions(patientName);
        if (typeof showToast === 'function') {
            showToast(`Prescribed ${prescribedCount} recommended exercises for ${displayName}`, 'success');
        }
    }

    function toggleTabSuggestionsGridFilter() {
        activeTabSuggestionsFilter = !activeTabSuggestionsFilter;
        if (typeof renderExLibraryGrid === 'function') {
            renderExLibraryGrid();
        }
        const select = document.getElementById('ex-tab-patient-select');
        if (select && select.value) {
            renderTabExSuggestions(select.value);
        }
    }

    /* =================================================================
       6. UI COMPONENT: MODAL EXERCISE PLAN AUTO-SUGGESTIONS
       ================================================================= */

    function renderModalPlanSuggestions(patientName) {
        const container = document.getElementById('modal-plan-suggestions-container');
        if (!container) return;
        const p = (typeof patientLookup !== 'undefined' && patientLookup && patientName) ? patientLookup[patientName] : null;
        if (!p) { container.innerHTML = ''; container.classList.add('hidden'); return; }
        const diagnosis = cleanDisplayString(p.diag || p.condition || '');
        if (!diagnosis) { container.innerHTML = ''; container.classList.add('hidden'); return; }
        const all = getAllSuggestedExercises(diagnosis);
        const suggestions = modalExpanded ? all : all.slice(0, 6);
        const cart = (typeof exCart !== 'undefined' && Array.isArray(exCart)) ? exCart : [];
        const inCartSet = new Set(cart.map(i => normalizeStr(i.name)));
        const unadded = suggestions.filter(s => !inCartSet.has(normalizeStr(s.name))).length;
        container.innerHTML = '<div class="ex-wrap" style="margin-bottom:10px">' +
            '<div class="ex-head"><div><h5 class="ex-title">Simple Exercises: <span class="text-emerald-700 dark:text-emerald-300">' + escapeHtml(diagnosis) + '</span></h5>' +
            '<p class="ex-sub">Showing ' + Math.min(6, all.length) + ' easy exercises first · Selected: ' + cart.length + '</p></div>' +
            (unadded ? '<button type="button" onclick="ClinicalExerciseRecommender.addAllModalPlanSuggestions(' + jsArg(p.name || patientName) + ')" class="ex-btn">Add All ' + unadded + '</button>' : '<span class="ex-btn">✓ All Added</span>') + '</div>' +
            safetyBannerHtml(diagnosis, p.name || patientName) +
            '<div class="ex-grid">' + suggestions.map(ex => {
                const inCart = inCartSet.has(normalizeStr(ex.name));
                const addCall = 'ClinicalExerciseRecommender.addSingleModalPlanSuggestion(' + [ex.name, ex.steps, ex.video, ex.region, ex.category].map(jsArg).join(',') + ')';
                return simpleCardHtml(ex, inCart, addCall, 'removeFromCart(' + jsArg(ex.name) + '); ClinicalExerciseRecommender.renderModalPlanSuggestions(' + jsArg(p.name || patientName) + ')');
            }).join('') + '</div>' +
            (all.length > 6 ? '<button type="button" onclick="ClinicalExerciseRecommender.toggleModalExpanded(' + jsArg(p.name || patientName) + ')" class="ex-more">' + (modalExpanded ? 'Show Fewer Exercises' : 'Show More Exercises (' + (all.length - 6) + ' more)') + '</button>' : '') +
            '</div>';
        container.classList.remove('hidden');
        if (window.lucide) lucide.createIcons({ root: container });
    }

    function addSingleModalPlanSuggestion(name, steps, video, region, category) {
        if (typeof exCart === 'undefined') window.exCart = [];

        const exists = exCart.some(item => normalizeStr(item.name) === normalizeStr(name));
        if (!exists) {
            exCart.push({
                name: name,
                steps: steps || "",
                video: video || "",
                part: region || "",
                cat: category || ""
            });
        }

        if (typeof renderExerciseCart === 'function') renderExerciseCart();
        const patientName = window.selectedPatientName || '';
        renderModalPlanSuggestions(patientName);
    }

    function addAllModalPlanSuggestions(patientName) {
        const p = (typeof patientLookup !== 'undefined' && patientLookup && patientName) 
            ? patientLookup[patientName] 
            : null;
        if (!p) return;

        const diagnosis = cleanDisplayString(p.diag || p.condition || '');
        if (!diagnosis) return;

        const suggestions = getSuggestedExercisesForDiagnosis(diagnosis);
        if (!suggestions || suggestions.length === 0) return;

        if (typeof exCart === 'undefined') window.exCart = [];

        let addedCount = 0;
        suggestions.forEach(ex => {
            const exists = exCart.some(item => normalizeStr(item.name) === normalizeStr(ex.name));
            if (!exists) {
                exCart.push({
                    name: ex.name,
                    steps: ex.steps || "",
                    video: ex.video || "",
                    part: ex.region || "",
                    cat: ex.category || ""
                });
                addedCount++;
            }
        });

        if (typeof renderExerciseCart === 'function') renderExerciseCart();
        renderModalPlanSuggestions(patientName);

        if (typeof showToast === 'function') {
            showToast(`Added ${addedCount} exercises to cart for ${diagnosis}`, 'success');
        }
    }

    /* =================================================================
       7. HTML ESCAPE HELPER
       ================================================================= */


    /* COMPACT UI: self-contained CSS, no Tailwind dependency */
    function injectExCss() {
        if (typeof document === 'undefined' || typeof document.createElement !== 'function' || !document.getElementById || document.getElementById('ex-compact-css')) return;
        const st = document.createElement('style');
        st.id = 'ex-compact-css';
        st.textContent = [
            '.ex-wrap{border:1.5px solid #fcd34d;background:rgba(255,251,235,.7);border-radius:14px;padding:10px 12px;font-size:12px;color:#1e293b}',
            '.ex-wrap *{box-sizing:border-box}',
            '.ex-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:7px}',
            '.ex-title{font-size:13px;font-weight:900;margin:0}.ex-sub{font-size:10.5px;font-weight:700;color:#64748b;margin:1px 0 0}',
            '.ex-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}',
            '.ex-card{border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:4px}',
            '.ex-card.ex-added{border-color:#6ee7b7;background:rgba(236,253,245,.7)}',
            '.ex-meta{display:flex;align-items:center;justify-content:space-between;gap:6px}',
            '.ex-badge{font-size:9px;font-weight:900;text-transform:uppercase;padding:2px 8px;border-radius:999px;border:1px solid}',
            '.ex-easy{background:#d1fae5;color:#047857;border-color:#a7f3d0}.ex-med{background:#fef3c7;color:#b45309;border-color:#fde68a}.ex-adv{background:#ffe4e6;color:#be123c;border-color:#fecdd3}',
            '.ex-dose{font-size:10.5px;font-weight:900;color:#4f46e5;text-align:right}',
            '.ex-name{font-size:13px;font-weight:900;line-height:1.3;margin:0}',
            '.ex-why{font-size:11px;font-weight:800;color:#047857;margin:0}',
            '.ex-steps{font-size:11px;color:#475569;line-height:1.45;white-space:pre-line;margin:0}',
            '.ex-video{display:block;text-align:center;width:100%;padding:6px;border-radius:9px;background:#4f46e5;color:#fff;font-size:11px;font-weight:900;text-transform:uppercase;text-decoration:none;cursor:pointer}',
            '.ex-add{margin-top:auto;width:100%;padding:6px;border:none;border-radius:9px;background:#f59e0b;color:#fff;font-size:11px;font-weight:900;text-transform:uppercase;cursor:pointer}',
            '.ex-add.ex-on{background:#059669}.ex-assigned{display:block;text-align:center;margin-top:auto;width:100%;padding:6px;border-radius:9px;background:#059669;color:#fff;font-size:11px;font-weight:900;text-transform:uppercase}',
            '.ex-btn{padding:6px 12px;border:none;border-radius:9px;background:#059669;color:#fff;font-size:10.5px;font-weight:900;text-transform:uppercase;cursor:pointer}',
            '.ex-btn-ghost{background:#fff;color:#4338ca;border:1.5px solid #a5b4fc}',
            '.ex-more{width:100%;margin-top:8px;padding:7px;border-radius:10px;border:1.5px solid #a5b4fc;background:#fff;color:#4338ca;font-size:11px;font-weight:900;text-transform:uppercase;cursor:pointer}',
            '.ex-note{padding:7px 10px;border-radius:10px;font-size:11px;font-weight:800;margin-bottom:7px}',
            '.ex-safety{background:#fff1f2;border:1px solid #fecdd3;color:#881337}',
            '.ex-caution{background:#fffbeb;border:1px solid #fde68a;color:#78350f}',
            '.ex-placeholder{font-size:11px;font-weight:700;color:#94a3b8;padding:6px 2px;margin:0}',
            'body.dark-mode .ex-wrap,.dark .ex-wrap{background:rgba(15,23,42,.7);border-color:#92400e;color:#e2e8f0}',
            'body.dark-mode .ex-card,.dark .ex-card{background:#0f172a;border-color:#334155}',
            'body.dark-mode .ex-steps,.dark .ex-steps{color:#cbd5e1}',
            'body.dark-mode .ex-btn-ghost,.dark .ex-btn-ghost,body.dark-mode .ex-more,.dark .ex-more{background:#0f172a}',
            '@media(max-width:1024px){.ex-grid{grid-template-columns:1fr 1fr}}',
            '@media(max-width:640px){.ex-grid{grid-template-columns:1fr}}'
        ].join('');
        (document.head || document.documentElement).appendChild(st);
    }
    injectExCss();

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /* =================================================================
       8. AUTOMATIC EVENT HOOKS & SYSTEM INTEGRATION
       ================================================================= */

    function initHooks() {
        // 1. Hook into Patient Enrollment Diagnosis field
        const diagInput = document.getElementById('en-condition');
        if (diagInput) {
            diagInput.addEventListener('input', function () {
                renderEnrollHepSuggestions(this.value);
            });
            diagInput.addEventListener('change', function () {
                renderEnrollHepSuggestions(this.value);
            });
        }

        // 2. Intercept onExTabPatientChange to render suggestions in tab-exercises
        const origOnExTabChange = window.onExTabPatientChange;
        window.onExTabPatientChange = function (patientName) {
            if (typeof origOnExTabChange === 'function') {
                origOnExTabChange(patientName);
            }
            renderTabExSuggestions(patientName);
        };

        // 3. Intercept openExercisePlanModal to render suggestions in modal
        const origOpenExercisePlanModal = window.openExercisePlanModal;
        window.openExercisePlanModal = function (patientName) {
            if (typeof origOpenExercisePlanModal === 'function') {
                origOpenExercisePlanModal(patientName);
            }
            setTimeout(() => {
                renderModalPlanSuggestions(patientName);
            }, 50);
        };

        // 4. Intercept renderExLibraryGrid to filter if activeTabSuggestionsFilter is ON
        const origRenderExLibraryGrid = window.renderExLibraryGrid;
        window.renderExLibraryGrid = function () {
            if (activeTabSuggestionsFilter) {
                renderFilteredSuggestionsGrid();
            } else {
                if (typeof origRenderExLibraryGrid === 'function') {
                    origRenderExLibraryGrid();
                }
            }
        };


        // Hinglish search: ghutna/kamar/gardan/kandha -> English region words
        if (typeof window.searchEnrollHepExercises === 'function' && !window.searchEnrollHepExercises._hinglishWrapped) {
            const origSearch = window.searchEnrollHepExercises;
            window.searchEnrollHepExercises = function (q) { return origSearch(translateHinglish(q)); };
            window.searchEnrollHepExercises._hinglishWrapped = true;
        }
        if (typeof window.onExLibSearch === 'function' && !window.onExLibSearch._hinglishWrapped) {
            const origLibSearch = window.onExLibSearch;
            window.onExLibSearch = function (q) { return origLibSearch(translateHinglish(q)); };
            window.onExLibSearch._hinglishWrapped = true;
        }
        ['enroll-hep-search','ex-lib-search-input'].forEach(function (id) {
            const el = document.getElementById(id);
            if (el) el.placeholder = 'Search 833 exercises: ghutna, kamar, gardan, kandha, baccha, pregnancy, computer...';
        });

        // Initial render for current enrollment input if any
        if (diagInput && diagInput.value) {
            renderEnrollHepSuggestions(diagInput.value);
        } else {
            renderEnrollHepSuggestions('');
        }
    }

    function renderFilteredSuggestionsGrid() {
        const grid = document.getElementById('ex-lib-grid');
        const countLabel = document.getElementById('ex-lib-results-count');
        if (!grid) return;

        const select = document.getElementById('ex-tab-patient-select');
        const patientName = select ? select.value : '';
        const p = (typeof patientLookup !== 'undefined' && patientLookup && patientName) 
            ? patientLookup[patientName] 
            : null;

        if (!p) {
            activeTabSuggestionsFilter = false;
            if (typeof renderExLibraryGrid === 'function') renderExLibraryGrid();
            return;
        }

        const diagnosis = cleanDisplayString(p.diag || p.condition || '');
        const suggestions = getSuggestedExercisesForDiagnosis(diagnosis);

        const pid = typeof normId === 'function' ? normId(p.id) : p.id;
        const assignedPlans = (window.exercisePlans && window.exercisePlans[pid]) ? window.exercisePlans[pid] : [];
        const assignedNamesSet = new Set(assignedPlans.map(item => normalizeStr(item.name)));

        if (countLabel) {
            countLabel.innerHTML = `Showing ${suggestions.length} Auto-Suggested Exercises for <strong>${escapeHtml(diagnosis)}</strong>`;
        }

        if (!suggestions.length) {
            grid.innerHTML = `
                <div class="col-span-full p-8 glass-card rounded-3xl text-center">
                    <p class="text-xs text-slate-500">No specific exercises found for "${escapeHtml(diagnosis)}".</p>
                    <button onclick="ClinicalExerciseRecommender.toggleTabSuggestionsGridFilter()" class="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold">
                        Show Full Library
                    </button>
                </div>
            `;
            return;
        }

        grid.innerHTML = suggestions.map(ex => {
            const isAssigned = assignedNamesSet.has(normalizeStr(ex.name));
            const cardBorderClass = isAssigned 
                ? 'border-emerald-300 bg-emerald-50/20 shadow-sm' 
                : 'border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-indigo-200';

            return `
                <div class="glass-card p-3 rounded-2xl border ${cardBorderClass} flex flex-col justify-between transition-all group">
                    <div class="space-y-3">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                            <span class="text-[8px] font-black uppercase px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 truncate" style="max-width:170px">
                                ✨ Suggested: ${escapeHtml(ex.category)}
                            </span>
                            <span class="text-[8px] font-bold uppercase px-2 py-0.5 rounded-md bg-amber-50 text-amber-700">
                                ${escapeHtml(ex.setsReps)}
                            </span>
                        </div>

                        <div>
                            <h5 class="font-black text-slate-800 text-sm md:text-base leading-tight group-hover:text-indigo-600 transition-colors">
                                ${escapeHtml(ex.name)}
                            </h5>
                            <p class="text-[10px] text-slate-500 mt-1 font-medium italic">
                                🎯 ${escapeHtml(ex.rationale)}
                            </p>
                        </div>

                        ${ex.steps ? `
                        <div class="p-2 bg-slate-50/80 rounded-xl border border-slate-100/80 text-[10.5px] text-slate-600 leading-relaxed font-medium whitespace-pre-line max-h-24 overflow-y-auto custom-scroll">
                            ${escapeHtml(ex.steps)}
                        </div>` : ''}
                    </div>

                    <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span class="text-[9px] font-bold text-slate-400 uppercase">${escapeHtml(ex.frequency)}</span>
                        <div>
                            ${isAssigned ? `
                                <span class="px-2.5 py-1.5 bg-emerald-100 text-emerald-800 rounded-xl text-[10px] font-black uppercase flex items-center gap-1 shadow-sm">
                                    <i data-lucide="check" class="w-3 h-3 text-emerald-600"></i> Prescribed
                                </span>
                            ` : `
                                <button data-ex-region="${escapeHtml(ex.region)}" data-ex-cat="${escapeHtml(ex.category)}" data-ex-name="${escapeHtml(ex.name)}" onclick="handleAssignBtnClick(this)" class="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-all cursor-pointer">
                                    <i data-lucide="plus" class="w-3.5 h-3.5"></i> Assign
                                </button>
                            `}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (window.lucide) lucide.createIcons({ root: grid });
    }

    /* =================================================================
       9. PUBLIC GLOBAL API
       ================================================================= */

    window.ClinicalExerciseRecommender = {
        protocols: CLINICAL_PROTOCOLS,
        getSuggestedExercises: getSuggestedExercisesForDiagnosis,
        getAllSuggestedExercises: getAllSuggestedExercises,
        searchExercises: searchExercises,
        translateHinglish: translateHinglish,
        safetyNoteFor: safetyNoteFor,
        getPositiveTestCautions: getPositiveTestCautions,
        familyForDiagnosis: familyForDiagnosis,
        simplePlans: SIMPLE_PLANS,
        familyToPlan: FAMILY_TO_PLAN,
        toggleEnrollExpanded: toggleEnrollExpanded,
        toggleTabExpanded: toggleTabExpanded,
        toggleModalExpanded: toggleModalExpanded,
        resolveLibraryExercise: resolveLibraryExercise,
        renderEnrollHepSuggestions: renderEnrollHepSuggestions,
        setEnrollPage: setEnrollPage,
        addCurrentPageEnrollHepSuggestions: addCurrentPageEnrollHepSuggestions,
        addSingleEnrollHepSuggestion: addSingleEnrollHepSuggestion,
        addAllEnrollHepSuggestions: addAllEnrollHepSuggestions,
        setEnrollDiagnosis: setEnrollDiagnosis,
        renderTabExSuggestions: renderTabExSuggestions,
        prescribeAllTabExSuggestions: prescribeAllTabExSuggestions,
        toggleTabSuggestionsGridFilter: toggleTabSuggestionsGridFilter,
        renderModalPlanSuggestions: renderModalPlanSuggestions,
        addSingleModalPlanSuggestion: addSingleModalPlanSuggestion,
        addAllModalPlanSuggestions: addAllModalPlanSuggestions,
        init: initHooks
    };

    // Auto-start on load
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initHooks);
    } else {
        setTimeout(initHooks, 100);
    }

})();
