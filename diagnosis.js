/* =========================================================
   CLINIOSPHERE - PHYSIOTHERAPY DIAGNOSIS AUTOCOMPLETE
   ---------------------------------------------------------
   Features:
   • Large physiotherapy diagnosis database
   • Synonym / keyword matching
   • Typo tolerance: "paun" → pain, "bak" → back
   • Smart ranking
   • Keyboard navigation
   • Mouse / touch selection
   • Works with existing diagnosis inputs
   • No backend changes required
   ========================================================= */

(function () {
    "use strict";

    /* =====================================================
       1. DIAGNOSIS DATABASE
       ===================================================== */

    const PHYSIO_DIAGNOSES = [

        /* ================= ORTHOPAEDIC ================= */

        {
            name: "Low Back Pain",
            category: "Spine",
            keywords: ["back pain", "lumbar pain", "lower back pain", "lbp"]
        },
        {
            name: "Mechanical Low Back Pain",
            category: "Spine",
            keywords: ["mechanical back pain", "lumbar mechanical pain"]
        },
        {
            name: "Lumbar Radiculopathy",
            category: "Spine",
            keywords: ["lumbar nerve pain", "nerve root", "radiating leg pain"]
        },
        {
            name: "Sciatica",
            category: "Spine",
            keywords: ["sciatic pain", "sciatic nerve", "leg pain"]
        },
        {
            name: "Lumbar Spondylosis",
            category: "Spine",
            keywords: ["lumbar degeneration", "lumbar arthritis"]
        },
        {
            name: "Lumbar Disc Prolapse",
            category: "Spine",
            keywords: ["slipped disc", "disc bulge", "disc herniation", "lumbar disc"]
        },
        {
            name: "Lumbar Disc Herniation",
            category: "Spine",
            keywords: ["herniated disc", "slipped disc", "lumbar disc"]
        },
        {
            name: "Spinal Stenosis",
            category: "Spine",
            keywords: ["lumbar stenosis", "spinal canal narrowing"]
        },
        {
            name: "Thoracic Back Pain",
            category: "Spine",
            keywords: ["mid back pain", "middle back pain", "thoracic pain"]
        },
        {
            name: "Cervical Pain",
            category: "Spine",
            keywords: ["neck pain", "cervical pain"]
        },
        {
            name: "Cervical Spondylosis",
            category: "Spine",
            keywords: ["cervical degeneration", "neck arthritis"]
        },
        {
            name: "Cervical Radiculopathy",
            category: "Spine",
            keywords: ["cervical nerve pain", "neck nerve pain", "arm radiating pain"]
        },
        {
            name: "Cervical Disc Prolapse",
            category: "Spine",
            keywords: ["cervical disc", "slipped neck disc", "disc herniation"]
        },
        {
            name: "Postural Dysfunction",
            category: "Spine",
            keywords: ["poor posture", "posture problem", "postural pain"]
        },

        /* ================= SHOULDER ================= */

        {
            name: "Shoulder Pain",
            category: "Shoulder",
            keywords: ["shoulder problem", "shoulder ache"]
        },
        {
            name: "Adhesive Capsulitis",
            category: "Shoulder",
            keywords: ["frozen shoulder", "frozen", "capsulitis"]
        },
        {
            name: "Rotator Cuff Injury",
            category: "Shoulder",
            keywords: ["rotator cuff", "shoulder tendon injury"]
        },
        {
            name: "Rotator Cuff Tendinopathy",
            category: "Shoulder",
            keywords: ["rotator cuff pain", "rotator cuff tendon"]
        },
        {
            name: "Shoulder Impingement Syndrome",
            category: "Shoulder",
            keywords: ["shoulder impingement", "impingement"]
        },
        {
            name: "Shoulder Instability",
            category: "Shoulder",
            keywords: ["unstable shoulder", "shoulder instability"]
        },
        {
            name: "Shoulder Dislocation Rehabilitation",
            category: "Shoulder",
            keywords: ["shoulder dislocation", "dislocated shoulder"]
        },

        /* ================= KNEE ================= */

        {
            name: "Knee Pain",
            category: "Knee",
            keywords: ["knee problem", "knee ache"]
        },
        {
            name: "Knee Osteoarthritis",
            category: "Knee",
            keywords: ["knee oa", "knee arthritis", "osteoarthritis knee"]
        },
        {
            name: "Runner's Knee",
            category: "Knee",
            keywords: ["runners knee", "runner's knee", "runners nknee", "runner nknee", "runner knee", "pfps", "patellofemoral pain", "anterior knee pain"]
        },
        {
            name: "Knee Ligament Injury",
            category: "Knee",
            keywords: ["ligament injury", "ligament tear", "knee ligament", "ligament sprain", "cruciate ligament", "collateral ligament", "sprained knee"]
        },
        {
            name: "IT Band Syndrome",
            category: "Knee",
            keywords: ["it band", "itb syndrome", "iliotibial band", "itbfs", "lateral knee pain", "runner's lateral knee pain"]
        },
        {
            name: "Total Knee Replacement",
            category: "Knee",
            keywords: ["tkr", "knee replacement", "knee arthroplasty", "post tkr"]
        },
        {
            name: "Patellofemoral Pain Syndrome",
            category: "Knee",
            keywords: ["pfps", "patellofemoral pain", "runner's knee"]
        },
        {
            name: "Meniscus Injury",
            category: "Knee",
            keywords: ["meniscal injury", "meniscus tear", "knee meniscus"]
        },
        {
            name: "ACL Injury",
            category: "Knee",
            keywords: ["acl", "anterior cruciate ligament", "acl tear"]
        },
        {
            name: "ACL Reconstruction Rehabilitation",
            category: "Knee",
            keywords: ["acl rehab", "acl reconstruction", "post acl surgery"]
        },
        {
            name: "PCL Injury",
            category: "Knee",
            keywords: ["pcl", "posterior cruciate ligament", "pcl tear"]
        },
        {
            name: "MCL Injury",
            category: "Knee",
            keywords: ["mcl", "medial collateral ligament"]
        },
        {
            name: "LCL Injury",
            category: "Knee",
            keywords: ["lcl", "lateral collateral ligament"]
        },
        {
            name: "Patellar Tendinopathy",
            category: "Knee",
            keywords: ["jumper's knee", "patellar tendon", "patellar tendinitis"]
        },
        {
            name: "Knee Joint Stiffness",
            category: "Knee",
            keywords: ["stiff knee", "knee stiffness"]
        },

        /* ================= HIP ================= */

        {
            name: "Hip Pain",
            category: "Hip",
            keywords: ["hip problem", "hip ache"]
        },
        {
            name: "Hip Osteoarthritis",
            category: "Hip",
            keywords: ["hip oa", "hip arthritis"]
        },
        {
            name: "Hip Joint Stiffness",
            category: "Hip",
            keywords: ["stiff hip", "hip stiffness"]
        },
        {
            name: "Greater Trochanteric Pain Syndrome",
            category: "Hip",
            keywords: ["gtps", "trochanteric pain", "lateral hip pain"]
        },

        /* ================= FOOT / ANKLE ================= */

        {
            name: "Ankle Pain",
            category: "Ankle",
            keywords: ["ankle problem", "ankle ache"]
        },
        {
            name: "Ankle Sprain",
            category: "Ankle",
            keywords: ["ankle ligament injury", "twisted ankle"]
        },

        {
            name: "Achilles Tendinopathy",
            category: "Foot & Ankle",
            keywords: ["achilles pain", "achilles tendon", "achilles tendinitis"]
        },
        {
            name: "Plantar Fasciitis",
            category: "Foot & Ankle",
            keywords: ["heel pain", "plantar fascia", "heel problem"]
        },
        {
            name: "Foot Pain",
            category: "Foot & Ankle",
            keywords: ["foot problem", "foot ache"]
        },

        /* ================= ELBOW / WRIST / HAND ================= */

        {
            name: "Tennis Elbow",
            category: "Elbow",
            keywords: ["lateral epicondylitis", "lateral elbow pain"]
        },
        {
            name: "Golfer's Elbow",
            category: "Elbow",
            keywords: ["medial epicondylitis", "medial elbow pain"]
        },
        {
            name: "Elbow Pain",
            category: "Elbow",
            keywords: ["elbow problem", "elbow ache"]
        },
        {
            name: "Wrist Pain",
            category: "Wrist",
            keywords: ["wrist problem", "wrist ache"]
        },
        {
            name: "Carpal Tunnel Syndrome",
            category: "Wrist",
            keywords: ["cts", "median nerve", "wrist nerve"]
        },
        {
            name: "Hand Pain",
            category: "Hand",
            keywords: ["hand problem", "hand ache"]
        },
        {
            name: "De Quervain's Tenosynovitis",
            category: "Wrist",
            keywords: ["de quervain", "thumb pain", "wrist tendon"]
        },

        /* ================= GENERAL PAIN ================= */

        {
            name: "Neck Pain",
            category: "Pain",
            keywords: ["neck ache", "cervical pain"]
        },
        {
            name: "Back Pain",
            category: "Pain",
            keywords: ["back ache", "spine pain"]
        },
        {
            name: "Joint Pain",
            category: "Pain",
            keywords: ["joint ache", "joint problem", "arthralgia"]
        },
        {
            name: "Musculoskeletal Pain",
            category: "Pain",
            keywords: ["msk pain", "musculoskeletal problem"]
        },
        {
            name: "Chronic Pain",
            category: "Pain",
            keywords: ["long term pain", "persistent pain"]
        },
        {
            name: "Acute Pain",
            category: "Pain",
            keywords: ["recent pain", "acute injury pain"]
        },
        {
            name: "Myofascial Pain Syndrome",
            category: "Pain",
            keywords: ["myofascial pain", "muscle pain"]
        },
        {
            name: "Trigger Point Pain",
            category: "Pain",
            keywords: ["trigger point", "muscle knot"]
        },

        /* ================= MUSCLE / SOFT TISSUE ================= */

        {
            name: "Muscle Strain",
            category: "Soft Tissue",
            keywords: ["muscle injury", "muscle tear", "muscle strain"]
        },
        {
            name: "Hamstring Strain",
            category: "Sports",
            keywords: ["hamstring injury", "hamstring tear"]
        },
        {
            name: "Quadriceps Strain",
            category: "Sports",
            keywords: ["quad strain", "quadriceps injury"]
        },
        {
            name: "Groin Strain",
            category: "Sports",
            keywords: ["groin injury", "adductor strain"]
        },
        {
            name: "Tendon Injury",
            category: "Soft Tissue",
            keywords: ["tendon injury", "tendon pain"]
        },
        {
            name: "Ligament Injury",
            category: "Soft Tissue",
            keywords: ["ligament tear", "ligament sprain"]
        },

        /* ================= SPORTS ================= */

        {
            name: "Sports Injury Rehabilitation",
            category: "Sports",
            keywords: ["sports injury", "athletic injury", "sports rehab"]
        },
        {
            name: "Sports Rehabilitation",
            category: "Sports",
            keywords: ["sports rehab", "athlete rehabilitation"]
        },
        {
            name: "Running Injury",
            category: "Sports",
            keywords: ["running injury", "runner injury"]
        },
        {
            name: "Overuse Injury",
            category: "Sports",
            keywords: ["overuse", "repetitive injury"]
        },

        /* ================= NEUROLOGICAL ================= */

        {
            name: "Stroke Rehabilitation",
            category: "Neurology",
            keywords: ["stroke", "cva", "post stroke", "stroke rehab"]
        },
        {
            name: "Hemiplegia",
            category: "Neurology",
            keywords: ["hemiplegia", "one sided paralysis"]
        },
        {
            name: "Hemiparesis",
            category: "Neurology",
            keywords: ["hemiparesis", "one sided weakness"]
        },
        {
            name: "Paraplegia",
            category: "Neurology",
            keywords: ["paraplegia", "lower limb paralysis"]
        },
        {
            name: "Spinal Cord Injury Rehabilitation",
            category: "Neurology",
            keywords: ["sci", "spinal cord injury", "spinal cord rehab"]
        },
        {
            name: "Parkinson's Disease Rehabilitation",
            category: "Neurology",
            keywords: ["parkinson", "parkinson disease", "parkinson rehab"]
        },
        {
            name: "Multiple Sclerosis Rehabilitation",
            category: "Neurology",
            keywords: ["multiple sclerosis", "ms rehabilitation", "ms rehab"]
        },
        {
            name: "Peripheral Neuropathy",
            category: "Neurology",
            keywords: ["neuropathy", "nerve damage", "peripheral nerve"]
        },
        {
            name: "Facial Palsy",
            category: "Neurology",
            keywords: ["facial weakness", "facial paralysis"]
        },
        {
            name: "Bell's Palsy",
            category: "Neurology",
            keywords: ["bells palsy", "bell palsy", "facial palsy"]
        },
        {
            name: "Balance Dysfunction",
            category: "Neurology",
            keywords: ["balance problem", "poor balance", "imbalance"]
        },
        {
            name: "Gait Dysfunction",
            category: "Neurology",
            keywords: ["walking problem", "gait problem", "abnormal gait"]
        },
        {
            name: "Muscle Weakness",
            category: "Neurology",
            keywords: ["weakness", "general weakness", "muscle power"]
        },

        /* ================= POST OPERATIVE ================= */

        {
            name: "Post Operative Rehabilitation",
            category: "Post Operative",
            keywords: ["post op", "postoperative", "post surgery", "surgery rehab"]
        },
        {
            name: "Total Knee Replacement Rehabilitation",
            category: "Post Operative",
            keywords: ["tkr", "tk replacement", "knee replacement"]
        },
        {
            name: "Total Hip Replacement Rehabilitation",
            category: "Post Operative",
            keywords: ["thr", "hip replacement"]
        },
        {
            name: "Post ACL Surgery Rehabilitation",
            category: "Post Operative",
            keywords: ["acl surgery", "acl post op", "acl rehab"]
        },
        {
            name: "Post Fracture Rehabilitation",
            category: "Post Operative",
            keywords: ["fracture rehab", "after fracture"]
        },
        {
            name: "Post Joint Replacement Rehabilitation",
            category: "Post Operative",
            keywords: ["joint replacement", "joint replacement rehab"]
        },

        /* ================= FRACTURES ================= */

        {
            name: "Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["fracture", "broken bone", "fracture rehab"]
        },
        {
            name: "Shoulder Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["shoulder fracture", "proximal humerus fracture"]
        },
        {
            name: "Wrist Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["wrist fracture", "distal radius fracture"]
        },
        {
            name: "Hip Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["hip fracture", "femur fracture"]
        },
        {
            name: "Ankle Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["ankle fracture"]
        },

        /* ================= PEDIATRIC ================= */

        {
            name: "Developmental Delay",
            category: "Pediatrics",
            keywords: ["developmental delay", "delayed development"]
        },
        {
            name: "Cerebral Palsy",
            category: "Pediatrics",
            keywords: ["cp", "cerebral palsy"]
        },
        {
            name: "Pediatric Neurological Rehabilitation",
            category: "Pediatrics",
            keywords: ["pediatric neuro", "child neuro rehab"]
        },
        {
            name: "Pediatric Musculoskeletal Condition",
            category: "Pediatrics",
            keywords: ["pediatric ortho", "child musculoskeletal"]
        },
        {
            name: "Pediatric Gait Dysfunction",
            category: "Pediatrics",
            keywords: ["child walking problem", "pediatric gait"]
        },

        /* ================= GERIATRIC ================= */

        {
            name: "Geriatric Rehabilitation",
            category: "Geriatrics",
            keywords: ["geriatric", "elderly rehabilitation", "older adult rehab"]
        },
        {
            name: "Fall Risk / Mobility Dysfunction",
            category: "Geriatrics",
            keywords: ["fall risk", "falls", "mobility problem"]
        },
        {
            name: "Deconditioning",
            category: "General Rehabilitation",
            keywords: ["general weakness", "deconditioned", "physical deconditioning"]
        },

        /* ================= FUNCTIONAL ================= */

        {
            name: "Reduced Range of Motion",
            category: "Functional",
            keywords: ["rom restriction", "limited rom", "reduced movement"]
        },
        {
            name: "Joint Stiffness",
            category: "Functional",
            keywords: ["stiff joint", "joint restriction"]
        },
        {
            name: "Mobility Dysfunction",
            category: "Functional",
            keywords: ["mobility problem", "difficulty walking", "movement problem"]
        },
        {
            name: "Functional Weakness",
            category: "Functional",
            keywords: ["functional weakness", "weakness"]
        }
,

        /* ================= EMRASSESS-20261213 EXPANSION ================= */

        {
            name: "Frozen Shoulder",
            category: "Shoulder",
            keywords: ["frozen shoulder", "adhesive capsulitis", "stiff shoulder"]
        },
        {
            name: "Biceps Tendinopathy",
            category: "Shoulder",
            keywords: ["biceps tendon pain", "long head biceps"]
        },
        {
            name: "AC Joint Pain",
            category: "Shoulder",
            keywords: ["acromioclavicular joint", "ac joint arthritis"]
        },
        {
            name: "Rotator Cuff Repair Rehabilitation",
            category: "Post Operative",
            keywords: ["rotator cuff surgery", "cuff repair rehab"]
        },
        {
            name: "Total Shoulder Replacement Rehabilitation",
            category: "Post Operative",
            keywords: ["tsr", "shoulder replacement", "reverse shoulder"]
        },
        {
            name: "Scoliosis",
            category: "Spine",
            keywords: ["scoliosis", "spinal curve", "cobb angle"]
        },
        {
            name: "Kyphosis",
            category: "Spine",
            keywords: ["kyphosis", "hunchback", "rounded back"]
        },
        {
            name: "Ankylosing Spondylitis",
            category: "Spine",
            keywords: ["ankylosing spondylitis", "as", "inflammatory back pain"]
        },
        {
            name: "Spondylolisthesis",
            category: "Spine",
            keywords: ["spondylolisthesis", "vertebral slip"]
        },
        {
            name: "Sacroiliac Joint Dysfunction",
            category: "Spine",
            keywords: ["si joint pain", "sacroiliac pain"]
        },
        {
            name: "Coccydynia",
            category: "Spine",
            keywords: ["tailbone pain", "coccyx pain"]
        },
        {
            name: "Whiplash Injury",
            category: "Spine",
            keywords: ["whiplash", "neck sprain accident"]
        },
        {
            name: "Torticollis",
            category: "Spine",
            keywords: ["torticollis", "wry neck", "neck tilt"]
        },
        {
            name: "Cervicogenic Headache",
            category: "Pain",
            keywords: ["cervicogenic headache", "neck headache"]
        },
        {
            name: "Elbow Stiffness",
            category: "Elbow",
            keywords: ["stiff elbow", "elbow rom restriction"]
        },
        {
            name: "Wrist Stiffness",
            category: "Wrist",
            keywords: ["stiff wrist", "wrist rom restriction"]
        },
        {
            name: "Trigger Finger",
            category: "Hand",
            keywords: ["trigger finger", "finger locking"]
        },
        {
            name: "Thumb Osteoarthritis",
            category: "Hand",
            keywords: ["thumb oa", "cmc arthritis", "basal joint"]
        },
        {
            name: "Hand Tendon Repair Rehabilitation",
            category: "Post Operative",
            keywords: ["tendon repair hand", "flexor tendon rehab"]
        },
        {
            name: "Piriformis Syndrome",
            category: "Hip",
            keywords: ["piriformis", "deep buttock pain", "pseudo sciatica"]
        },
        {
            name: "Meniscectomy Rehabilitation",
            category: "Post Operative",
            keywords: ["meniscectomy", "meniscus surgery rehab"]
        },
        {
            name: "Shin Splints",
            category: "Sports",
            keywords: ["shin splints", "medial tibial stress"]
        },
        {
            name: "Calf Strain",
            category: "Sports",
            keywords: ["calf strain", "gastrocnemius tear", "tennis leg"]
        },
        {
            name: "Ankle Instability",
            category: "Ankle",
            keywords: ["chronic ankle instability", "ankle giving way"]
        },
        {
            name: "Flat Foot / Pes Planus",
            category: "Foot & Ankle",
            keywords: ["flat foot", "pes planus", "fallen arch"]
        },
        {
            name: "Hallux Valgus",
            category: "Foot & Ankle",
            keywords: ["bunion", "hallux valgus"]
        },
        {
            name: "Metatarsalgia",
            category: "Foot & Ankle",
            keywords: ["metatarsalgia", "forefoot pain", "ball of foot pain"]
        },
        {
            name: "Morton's Neuroma",
            category: "Foot & Ankle",
            keywords: ["mortons neuroma", "forefoot burning"]
        },
        {
            name: "Elbow Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["elbow fracture", "olecranon fracture", "radial head fracture"]
        },
        {
            name: "Humerus Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["humerus fracture", "arm fracture", "shaft humerus"]
        },
        {
            name: "Clavicle Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["clavicle fracture", "collar bone fracture"]
        },
        {
            name: "Colles Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["colles fracture", "distal radius fracture"]
        },
        {
            name: "Radius Ulna Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["forearm fracture", "radius ulna fracture"]
        },
        {
            name: "Hand Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["hand fracture", "metacarpal fracture", "finger fracture"]
        },
        {
            name: "Femur Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["femur fracture", "thigh bone fracture", "femoral shaft"]
        },
        {
            name: "Patella Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["patella fracture", "kneecap fracture"]
        },
        {
            name: "Tibia Fibula Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["tibia fracture", "fibula fracture", "leg fracture"]
        },
        {
            name: "Foot Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["foot fracture", "metatarsal fracture", "calcaneum fracture"]
        },
        {
            name: "Vertebral Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["vertebral fracture", "compression fracture", "spine fracture"]
        },
        {
            name: "Pelvic Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["pelvic fracture", "pelvis fracture"]
        },
        {
            name: "Post Cast Removal Stiffness",
            category: "Fracture",
            keywords: ["cast removal stiffness", "post plaster stiffness"]
        },
        {
            name: "Stress Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["stress fracture", "march fracture"]
        },
        {
            name: "Guillain-Barre Syndrome Rehabilitation",
            category: "Neurology",
            keywords: ["gbs", "guillain barre", "ascending weakness"]
        },
        {
            name: "Motor Neuron Disease Rehabilitation",
            category: "Neurology",
            keywords: ["mnd", "als", "motor neuron"]
        },
        {
            name: "Cerebellar Ataxia",
            category: "Neurology",
            keywords: ["ataxia", "cerebellar", "coordination problem"]
        },
        {
            name: "Foot Drop",
            category: "Neurology",
            keywords: ["foot drop", "peroneal nerve palsy", "drop foot"]
        },
        {
            name: "Spasticity",
            category: "Neurology",
            keywords: ["spasticity", "increased tone", "tight muscles neuro"]
        },
        {
            name: "Vertigo / BPPV",
            category: "Neurology",
            keywords: ["bppv", "vertigo", "positional vertigo", "dizziness"]
        },
        {
            name: "Vestibular Dysfunction",
            category: "Neurology",
            keywords: ["vestibular rehab", "dizziness balance", "labyrinthitis"]
        },
        {
            name: "TMJ Dysfunction",
            category: "Pain",
            keywords: ["tmj", "jaw pain", "temporomandibular"]
        },
        {
            name: "Rheumatoid Arthritis",
            category: "Pain",
            keywords: ["rheumatoid arthritis", "ra", "inflammatory arthritis"]
        },
        {
            name: "Fibromyalgia",
            category: "Pain",
            keywords: ["fibromyalgia", "widespread pain", "fibro"]
        },
        {
            name: "Complex Regional Pain Syndrome",
            category: "Pain",
            keywords: ["crps", "rsd", "complex regional pain"]
        },
        {
            name: "Amputation Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["amputation", "prosthetic rehab", "below knee amputation", "above knee amputation"]
        },
        {
            name: "Diabetic Foot Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["diabetic foot", "diabetic ulcer", "foot ulcer diabetes"]
        },
        {
            name: "Lymphedema",
            category: "General Rehabilitation",
            keywords: ["lymphedema", "lymphoedema", "limb swelling"]
        },
        {
            name: "Burns Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["burns rehab", "burn contracture", "scar management"]
        },
        {
            name: "Cardiopulmonary Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["cardiopulmonary rehab", "cardiac rehab", "pulmonary rehab"]
        },
        {
            name: "COPD Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["copd", "chronic bronchitis", "emphysema rehab"]
        },
        {
            name: "Post CABG Rehabilitation",
            category: "Post Operative",
            keywords: ["cabg", "bypass surgery rehab", "post cardiac surgery"]
        },
        {
            name: "Pelvic Floor Dysfunction",
            category: "General Rehabilitation",
            keywords: ["pelvic floor", "urinary incontinence", "pelvic pain"]
        },
        {
            name: "Antenatal Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["antenatal", "pregnancy exercise", "prenatal physio"]
        },
        {
            name: "Postnatal Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["postnatal", "postpartum", "diastasis recti"]
        },
        {
            name: "Post Spine Surgery Rehabilitation",
            category: "Post Operative",
            keywords: ["spine surgery rehab", "post spinal surgery"]
        },
        {
            name: "Post Discectomy Rehabilitation",
            category: "Post Operative",
            keywords: ["discectomy", "microdiscectomy rehab"]
        },
        {
            name: "Post Laminectomy Rehabilitation",
            category: "Post Operative",
            keywords: ["laminectomy", "spinal decompression rehab"]
        },
        {
            name: "Post Spinal Fusion Rehabilitation",
            category: "Post Operative",
            keywords: ["spinal fusion", "tlif", "plif rehab"]
        },
        {
            name: "Pediatric Flat Foot",
            category: "Pediatrics",
            keywords: ["child flat foot", "pediatric pes planus"]
        },
        {
            name: "Toe Walking",
            category: "Pediatrics",
            keywords: ["toe walking", "child toe walk"]
        },
        {
            name: "Down Syndrome Rehabilitation",
            category: "Pediatrics",
            keywords: ["down syndrome", "trisomy 21 rehab"]
        },
        {
            name: "Muscular Dystrophy Rehabilitation",
            category: "Pediatrics",
            keywords: ["muscular dystrophy", "duchenne", "dmd"]
        },
        {
            name: "Osteoporosis Rehabilitation",
            category: "Geriatrics",
            keywords: ["osteoporosis", "low bone density", "fragility"]
        },
        {
            name: "Sarcopenia",
            category: "Geriatrics",
            keywords: ["sarcopenia", "age related weakness", "muscle loss elderly"]
        },
        {
            name: "Facet Joint Pain",
            category: "Spine",
            keywords: ["facet joint", "facet arthropathy"]
        },
        {
            name: "Thoracic Disc Prolapse",
            category: "Spine",
            keywords: ["thoracic disc", "mid back disc"]
        },
        {
            name: "Cervical Myelopathy",
            category: "Spine",
            keywords: ["cervical myelopathy", "cord compression neck"]
        },
        {
            name: "Lumbar Canal Stenosis with Claudication",
            category: "Spine",
            keywords: ["neurogenic claudication", "canal stenosis walking"]
        },
        {
            name: "Degenerative Disc Disease",
            category: "Spine",
            keywords: ["ddd", "degenerative disc"]
        },
        {
            name: "Spondylolysis",
            category: "Spine",
            keywords: ["spondylolysis", "pars defect"]
        },
        {
            name: "Scheuermann Kyphosis",
            category: "Spine",
            keywords: ["scheuermann", "adolescent kyphosis"]
        },
        {
            name: "Cervical Facet Pain",
            category: "Spine",
            keywords: ["cervical facet", "neck facet joint"]
        },
        {
            name: "Rib Dysfunction / Costochondritis",
            category: "Spine",
            keywords: ["costochondritis", "rib pain", "chest wall pain"]
        },
        {
            name: "Cervical Instability",
            category: "Spine",
            keywords: ["cervical instability", "neck instability"]
        },
        {
            name: "Shoulder Labral Tear",
            category: "Shoulder",
            keywords: ["labral tear", "slap tear", "shoulder labrum"]
        },
        {
            name: "Subacromial Bursitis",
            category: "Shoulder",
            keywords: ["subacromial bursitis", "shoulder bursitis"]
        },
        {
            name: "Calcific Tendinitis Shoulder",
            category: "Shoulder",
            keywords: ["calcific tendinitis", "calcium shoulder"]
        },
        {
            name: "Biceps Tendon Rupture Rehabilitation",
            category: "Shoulder",
            keywords: ["biceps rupture", "popeye deformity"]
        },
        {
            name: "Shoulder Arthritis",
            category: "Shoulder",
            keywords: ["glenohumeral arthritis", "shoulder oa"]
        },
        {
            name: "Winged Scapula",
            category: "Shoulder",
            keywords: ["winged scapula", "serratus anterior weakness", "long thoracic nerve"]
        },
        {
            name: "Thoracic Outlet Syndrome",
            category: "Shoulder",
            keywords: ["thoracic outlet", "tos", "arm numbness overhead"]
        },
        {
            name: "Suprascapular Nerve Entrapment",
            category: "Shoulder",
            keywords: ["suprascapular nerve"]
        },
        {
            name: "Elbow Arthritis",
            category: "Elbow",
            keywords: ["elbow oa", "elbow arthritis"]
        },
        {
            name: "Olecranon Bursitis",
            category: "Elbow",
            keywords: ["olecranon bursitis", "elbow swelling back"]
        },
        {
            name: "Cubital Tunnel Syndrome",
            category: "Elbow",
            keywords: ["cubital tunnel", "ulnar nerve elbow"]
        },
        {
            name: "Radial Tunnel Syndrome",
            category: "Elbow",
            keywords: ["radial tunnel", "posterior interosseous"]
        },
        {
            name: "Ulnar Nerve Entrapment Wrist",
            category: "Wrist",
            keywords: ["guyon canal", "ulnar nerve wrist"]
        },
        {
            name: "Wrist Arthritis",
            category: "Wrist",
            keywords: ["wrist oa", "wrist arthritis"]
        },
        {
            name: "TFCC Injury",
            category: "Wrist",
            keywords: ["tfcc", "triangular fibrocartilage", "ulnar wrist pain"]
        },
        {
            name: "Scaphoid Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["scaphoid fracture", "navicular wrist"]
        },
        {
            name: "Dupuytren Contracture",
            category: "Hand",
            keywords: ["dupuytren", "palmar fascia contracture"]
        },
        {
            name: "Mallet Finger Rehabilitation",
            category: "Hand",
            keywords: ["mallet finger", "extensor tendon finger"]
        },
        {
            name: "Boutonniere Deformity Rehabilitation",
            category: "Hand",
            keywords: ["boutonniere", "central slip"]
        },
        {
            name: "Finger Joint Stiffness",
            category: "Hand",
            keywords: ["stiff finger", "pip stiffness"]
        },
        {
            name: "Hand Arthritis",
            category: "Hand",
            keywords: ["hand oa", "finger arthritis", "heberden"]
        },
        {
            name: "Flexor Tendon Injury Rehabilitation",
            category: "Hand",
            keywords: ["flexor tendon injury", "tendon cut hand"]
        },
        {
            name: "Extensor Tendon Injury Rehabilitation",
            category: "Hand",
            keywords: ["extensor tendon injury"]
        },
        {
            name: "Hip Labral Tear",
            category: "Hip",
            keywords: ["hip labral tear", "femoroacetabular impingement", "fai"]
        },
        {
            name: "Hip Bursitis",
            category: "Hip",
            keywords: ["hip bursitis", "trochanteric bursitis"]
        },
        {
            name: "Adductor Strain",
            category: "Hip",
            keywords: ["adductor strain", "groin pull"]
        },
        {
            name: "Hip Flexor Strain",
            category: "Hip",
            keywords: ["hip flexor strain", "iliopsoas strain"]
        },
        {
            name: "Snapping Hip Syndrome",
            category: "Hip",
            keywords: ["snapping hip", "coxa saltans"]
        },
        {
            name: "Avascular Necrosis Hip Rehabilitation",
            category: "Hip",
            keywords: ["avn hip", "avascular necrosis", "osteonecrosis hip"]
        },
        {
            name: "Leg Length Discrepancy",
            category: "Hip",
            keywords: ["leg length difference", "limb length discrepancy", "lld"]
        },
        {
            name: "Sacroiliac Joint Pain",
            category: "Hip",
            keywords: ["si joint pain hip", "sij dysfunction"]
        },
        {
            name: "Knee Bursitis",
            category: "Knee",
            keywords: ["knee bursitis", "prepatellar bursitis", "housemaid knee"]
        },
        {
            name: "Baker Cyst",
            category: "Knee",
            keywords: ["baker cyst", "popliteal cyst"]
        },
        {
            name: "Patellar Dislocation Rehabilitation",
            category: "Knee",
            keywords: ["patella dislocation", "kneecap dislocation", "mpfl"]
        },
        {
            name: "Patellar Instability",
            category: "Knee",
            keywords: ["patellar instability", "kneecap subluxation"]
        },
        {
            name: "Osgood Schlatter Disease",
            category: "Knee",
            keywords: ["osgood schlatter", "tibial tubercle pain adolescent"]
        },
        {
            name: "Quadriceps Tendinopathy",
            category: "Knee",
            keywords: ["quadriceps tendon pain", "quad tendinopathy"]
        },
        {
            name: "Hamstring Tendinopathy",
            category: "Knee",
            keywords: ["hamstring tendinopathy", "proximal hamstring"]
        },
        {
            name: "Knee Synovitis / Effusion",
            category: "Knee",
            keywords: ["knee effusion", "knee swelling synovitis"]
        },
        {
            name: "Genu Varum / Bow Legs",
            category: "Knee",
            keywords: ["bow legs", "genu varum", "varus knee"]
        },
        {
            name: "Genu Valgum / Knock Knees",
            category: "Knee",
            keywords: ["knock knees", "genu valgum", "valgus knee"]
        },
        {
            name: "Chondromalacia Patella",
            category: "Knee",
            keywords: ["chondromalacia", "patellar cartilage softening"]
        },
        {
            name: "Plica Syndrome",
            category: "Knee",
            keywords: ["plica syndrome", "medial plica"]
        },
        {
            name: "Ankle Arthritis",
            category: "Ankle",
            keywords: ["ankle oa", "ankle arthritis"]
        },
        {
            name: "Peroneal Tendinopathy",
            category: "Ankle",
            keywords: ["peroneal tendon", "lateral ankle tendon"]
        },
        {
            name: "Posterior Tibial Tendon Dysfunction",
            category: "Foot & Ankle",
            keywords: ["pttd", "posterior tibial tendon", "adult flat foot"]
        },
        {
            name: "Tarsal Tunnel Syndrome",
            category: "Foot & Ankle",
            keywords: ["tarsal tunnel", "tibial nerve ankle"]
        },
        {
            name: "Sever Disease",
            category: "Foot & Ankle",
            keywords: ["sever disease", "calcaneal apophysitis", "heel pain child"]
        },
        {
            name: "Sesamoiditis",
            category: "Foot & Ankle",
            keywords: ["sesamoiditis", "big toe ball pain"]
        },
        {
            name: "Hammer Toe",
            category: "Foot & Ankle",
            keywords: ["hammer toe", "claw toe"]
        },
        {
            name: "Achilles Rupture Rehabilitation",
            category: "Foot & Ankle",
            keywords: ["achilles rupture", "achilles tear rehab"]
        },
        {
            name: "Ankle Impingement",
            category: "Ankle",
            keywords: ["ankle impingement", "anterior ankle pain"]
        },
        {
            name: "Syndesmosis Injury",
            category: "Ankle",
            keywords: ["high ankle sprain", "syndesmosis"]
        },
        {
            name: "Neck of Femur Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["neck femur fracture", "nof", "hip fracture neck"]
        },
        {
            name: "Intertrochanteric Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["intertrochanteric fracture", "it fracture"]
        },
        {
            name: "Calcaneum Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["calcaneum fracture", "heel bone fracture"]
        },
        {
            name: "Metatarsal Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["metatarsal fracture", "foot bone fracture"]
        },
        {
            name: "Metacarpal Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["metacarpal fracture", "boxer fracture"]
        },
        {
            name: "Phalangeal Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["finger fracture", "toe fracture", "phalanx fracture"]
        },
        {
            name: "Distal Radius Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["distal radius fracture", "wrist fracture radius"]
        },
        {
            name: "Proximal Humerus Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["proximal humerus fracture", "shoulder fracture humerus"]
        },
        {
            name: "Olecranon Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["olecranon fracture", "elbow fracture olecranon"]
        },
        {
            name: "Radial Head Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["radial head fracture"]
        },
        {
            name: "Tibial Plateau Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["tibial plateau fracture", "knee fracture plateau"]
        },
        {
            name: "Supracondylar Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["supracondylar fracture", "child elbow fracture"]
        },
        {
            name: "Multiple Fracture Rehabilitation",
            category: "Fracture",
            keywords: ["multiple fractures", "polytrauma fracture"]
        },
        {
            name: "Non Union / Delayed Union Fracture",
            category: "Fracture",
            keywords: ["non union", "delayed union", "fracture not healing"]
        },
        {
            name: "Labral Repair Rehabilitation",
            category: "Post Operative",
            keywords: ["labral repair", "slap repair rehab", "bankart repair"]
        },
        {
            name: "MPFL Reconstruction Rehabilitation",
            category: "Post Operative",
            keywords: ["mpfl reconstruction", "patella stabilization surgery"]
        },
        {
            name: "PCL Reconstruction Rehabilitation",
            category: "Post Operative",
            keywords: ["pcl reconstruction", "pcl surgery rehab"]
        },
        {
            name: "Cartilage Repair Rehabilitation",
            category: "Post Operative",
            keywords: ["microfracture rehab", "cartilage repair knee", "oats"]
        },
        {
            name: "ORIF Rehabilitation",
            category: "Post Operative",
            keywords: ["orif rehab", "plate fixation rehab", "internal fixation"]
        },
        {
            name: "External Fixator Rehabilitation",
            category: "Post Operative",
            keywords: ["external fixator", "ilizarov rehab"]
        },
        {
            name: "Hip Arthroscopy Rehabilitation",
            category: "Post Operative",
            keywords: ["hip arthroscopy rehab"]
        },
        {
            name: "Ankle Ligament Reconstruction Rehabilitation",
            category: "Post Operative",
            keywords: ["brostrom", "ankle ligament surgery"]
        },
        {
            name: "Achilles Repair Rehabilitation",
            category: "Post Operative",
            keywords: ["achilles repair surgery rehab"]
        },
        {
            name: "Carpal Tunnel Release Rehabilitation",
            category: "Post Operative",
            keywords: ["carpal tunnel surgery rehab", "ctr rehab"]
        },
        {
            name: "Trigger Finger Release Rehabilitation",
            category: "Post Operative",
            keywords: ["trigger finger surgery rehab"]
        },
        {
            name: "Amputation Stump Rehabilitation",
            category: "Post Operative",
            keywords: ["stump rehab", "residual limb"]
        },
        {
            name: "Skin Graft Rehabilitation",
            category: "Post Operative",
            keywords: ["skin graft rehab", "graft donor site"]
        },
        {
            name: "Abdominal Surgery Rehabilitation",
            category: "Post Operative",
            keywords: ["post laparotomy rehab", "abdominal surgery physio"]
        },
        {
            name: "Thoracic Surgery Rehabilitation",
            category: "Post Operative",
            keywords: ["thoracotomy rehab", "lung surgery rehab"]
        },
        {
            name: "Breast Surgery Rehabilitation",
            category: "Post Operative",
            keywords: ["mastectomy rehab", "post breast surgery", "axillary clearance"]
        },
        {
            name: "Prostate Surgery Rehabilitation",
            category: "Post Operative",
            keywords: ["prostatectomy rehab", "post prostate surgery pelvic floor"]
        },
        {
            name: "Hysterectomy Rehabilitation",
            category: "Post Operative",
            keywords: ["hysterectomy rehab", "post hysterectomy physio"]
        },
        {
            name: "Traumatic Brain Injury Rehabilitation",
            category: "Neurology",
            keywords: ["tbi", "head injury rehab", "brain injury"]
        },
        {
            name: "Radial Nerve Palsy",
            category: "Neurology",
            keywords: ["radial nerve palsy", "wrist drop", "saturday night palsy"]
        },
        {
            name: "Ulnar Nerve Injury Rehabilitation",
            category: "Neurology",
            keywords: ["ulnar nerve injury", "claw hand nerve"]
        },
        {
            name: "Median Nerve Injury Rehabilitation",
            category: "Neurology",
            keywords: ["median nerve injury"]
        },
        {
            name: "Peroneal Nerve Injury Rehabilitation",
            category: "Neurology",
            keywords: ["peroneal nerve injury", "common peroneal palsy"]
        },
        {
            name: "Erb Palsy Rehabilitation",
            category: "Neurology",
            keywords: ["erb palsy", "brachial plexus birth injury"]
        },
        {
            name: "Brachial Plexus Injury Rehabilitation",
            category: "Neurology",
            keywords: ["brachial plexus injury", "bpi rehab"]
        },
        {
            name: "Diabetic Peripheral Neuropathy",
            category: "Neurology",
            keywords: ["diabetic neuropathy", "dpn", "burning feet diabetes"]
        },
        {
            name: "Charcot Marie Tooth Rehabilitation",
            category: "Neurology",
            keywords: ["cmt", "charcot marie tooth"]
        },
        {
            name: "Myasthenia Gravis Rehabilitation",
            category: "Neurology",
            keywords: ["myasthenia gravis", "mg rehab"]
        },
        {
            name: "Post Polio Syndrome Rehabilitation",
            category: "Neurology",
            keywords: ["post polio", "polio residual paralysis"]
        },
        {
            name: "Transverse Myelitis Rehabilitation",
            category: "Neurology",
            keywords: ["transverse myelitis"]
        },
        {
            name: "Functional Neurological Disorder",
            category: "Neurology",
            keywords: ["fnd", "functional weakness neuro", "conversion disorder"]
        },
        {
            name: "Dystonia Rehabilitation",
            category: "Neurology",
            keywords: ["dystonia", "cervical dystonia", "spasmodic torticollis"]
        },
        {
            name: "Essential Tremor Rehabilitation",
            category: "Neurology",
            keywords: ["essential tremor"]
        },
        {
            name: "Huntington Disease Rehabilitation",
            category: "Neurology",
            keywords: ["huntington disease rehab"]
        },
        {
            name: "Cerebral Palsy Adult Rehabilitation",
            category: "Neurology",
            keywords: ["adult cerebral palsy"]
        },
        {
            name: "Quadriplegia / Tetraplegia",
            category: "Neurology",
            keywords: ["quadriplegia", "tetraplegia", "cervical sci"]
        },
        {
            name: "Cauda Equina Syndrome Rehabilitation",
            category: "Neurology",
            keywords: ["cauda equina", "saddle anaesthesia rehab"]
        },
        {
            name: "Meningitis Sequelae Rehabilitation",
            category: "Neurology",
            keywords: ["post meningitis rehab"]
        },
        {
            name: "Encephalitis Sequelae Rehabilitation",
            category: "Neurology",
            keywords: ["post encephalitis rehab"]
        },
        {
            name: "COPD Exacerbation Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["copd exacerbation", "acute copd rehab"]
        },
        {
            name: "Asthma Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["asthma physio", "breathing exercises asthma"]
        },
        {
            name: "Bronchiectasis Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["bronchiectasis", "airway clearance"]
        },
        {
            name: "Post Pneumonia Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["post pneumonia", "pneumonia recovery physio"]
        },
        {
            name: "Post Myocardial Infarction Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["post mi", "heart attack rehab", "cardiac rehab mi"]
        },
        {
            name: "Heart Failure Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["heart failure rehab", "chf exercise"]
        },
        {
            name: "Post COVID Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["post covid", "long covid rehab", "covid recovery"]
        },
        {
            name: "Post ICU Weakness Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["icu acquired weakness", "post icu rehab", "critical illness myopathy"]
        },
        {
            name: "Interstitial Lung Disease Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["ild", "pulmonary fibrosis rehab"]
        },
        {
            name: "Post Valve Replacement Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["valve replacement rehab", "mvr avr rehab"]
        },
        {
            name: "Peripheral Arterial Disease Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["pad", "claudication leg", "peripheral vascular disease"]
        },
        {
            name: "Deep Vein Thrombosis Rehabilitation",
            category: "Cardiorespiratory",
            keywords: ["dvt rehab", "deep vein thrombosis physio"]
        },
        {
            name: "Clubfoot / CTEV Rehabilitation",
            category: "Pediatrics",
            keywords: ["clubfoot", "ctev", "ponseti rehab"]
        },
        {
            name: "Developmental Dysplasia of Hip",
            category: "Pediatrics",
            keywords: ["ddh", "hip dysplasia baby", "cdh"]
        },
        {
            name: "Adolescent Idiopathic Scoliosis",
            category: "Pediatrics",
            keywords: ["adolescent scoliosis", "ais"]
        },
        {
            name: "Pediatric Torticollis",
            category: "Pediatrics",
            keywords: ["baby torticollis", "congenital muscular torticollis", "cmt baby"]
        },
        {
            name: "Hypotonia Rehabilitation",
            category: "Pediatrics",
            keywords: ["hypotonia", "floppy baby", "low tone child"]
        },
        {
            name: "Autism Motor Rehabilitation",
            category: "Pediatrics",
            keywords: ["autism physio", "asd motor skills"]
        },
        {
            name: "Perthes Disease Rehabilitation",
            category: "Pediatrics",
            keywords: ["perthes disease", "legg calve perthes"]
        },
        {
            name: "Slipped Capital Femoral Epiphysis",
            category: "Pediatrics",
            keywords: ["scfe", "slipped capital femoral epiphysis"]
        },
        {
            name: "Growing Pains / Pediatric Knee Pain",
            category: "Pediatrics",
            keywords: ["growing pains", "child knee pain"]
        },
        {
            name: "Brachial Plexus Birth Injury",
            category: "Pediatrics",
            keywords: ["birth brachial plexus", "obpp"]
        },
        {
            name: "Spina Bifida Rehabilitation",
            category: "Pediatrics",
            keywords: ["spina bifida", "myelomeningocele rehab"]
        },
        {
            name: "Pediatric Fracture Rehabilitation",
            category: "Pediatrics",
            keywords: ["child fracture rehab", "pediatric fracture"]
        },
        {
            name: "Diastasis Recti Rehabilitation",
            category: "Women's Health",
            keywords: ["diastasis recti", "abdominal separation postnatal"]
        },
        {
            name: "Urinary Incontinence Rehabilitation",
            category: "Women's Health",
            keywords: ["urinary incontinence", "stress incontinence", "leakage urine"]
        },
        {
            name: "Pelvic Organ Prolapse Rehabilitation",
            category: "Women's Health",
            keywords: ["pelvic organ prolapse", "uterine prolapse physio"]
        },
        {
            name: "Chronic Pelvic Pain",
            category: "Women's Health",
            keywords: ["chronic pelvic pain", "pelvic pain physio"]
        },
        {
            name: "Pregnancy Related Back Pain",
            category: "Women's Health",
            keywords: ["pregnancy back pain", "antenatal back pain"]
        },
        {
            name: "Post Caesarean Rehabilitation",
            category: "Women's Health",
            keywords: ["post caesarean", "c section rehab", "lscs rehab"]
        },
        {
            name: "Vaginismus / Dyspareunia Rehabilitation",
            category: "Women's Health",
            keywords: ["vaginismus", "dyspareunia physio"]
        },
        {
            name: "Mastitis / Breast Engorgement Physio",
            category: "Women's Health",
            keywords: ["mastitis physio", "breast engorgement"]
        },
        {
            name: "Frailty Rehabilitation",
            category: "Geriatrics",
            keywords: ["frailty", "frail elderly rehab"]
        },
        {
            name: "Dementia Mobility Rehabilitation",
            category: "Geriatrics",
            keywords: ["dementia mobility", "alzheimer physio"]
        },
        {
            name: "Recurrent Falls Rehabilitation",
            category: "Geriatrics",
            keywords: ["recurrent falls", "repeated falling elderly"]
        },
        {
            name: "Post Hip Fracture Geriatric Rehabilitation",
            category: "Geriatrics",
            keywords: ["elderly hip fracture rehab", "geriatric hip fracture"]
        },
        {
            name: "Balance Disorder Elderly",
            category: "Geriatrics",
            keywords: ["elderly balance problem", "unsteadiness elderly"]
        },
        {
            name: "Psoriatic Arthritis Rehabilitation",
            category: "Rheumatology",
            keywords: ["psoriatic arthritis", "psa rehab"]
        },
        {
            name: "Gout Rehabilitation",
            category: "Rheumatology",
            keywords: ["gout", "gouty arthritis physio"]
        },
        {
            name: "Systemic Lupus Erythematosus Rehabilitation",
            category: "Rheumatology",
            keywords: ["sle", "lupus rehab"]
        },
        {
            name: "Hypermobility Syndrome",
            category: "Rheumatology",
            keywords: ["hypermobility", "ehlers danlos", "hypermobile joints", "eds"]
        },
        {
            name: "Polymyalgia Rheumatica Rehabilitation",
            category: "Rheumatology",
            keywords: ["polymyalgia rheumatica", "pmr rehab"]
        },
        {
            name: "Juvenile Idiopathic Arthritis",
            category: "Rheumatology",
            keywords: ["jia", "juvenile arthritis"]
        },
        {
            name: "Reactive Arthritis Rehabilitation",
            category: "Rheumatology",
            keywords: ["reactive arthritis", "reiter syndrome"]
        },
        {
            name: "Osteoarthritis Multiple Joints",
            category: "Rheumatology",
            keywords: ["multiple joint oa", "polyarticular oa"]
        },
        {
            name: "Concussion Return to Sport Rehabilitation",
            category: "Sports",
            keywords: ["concussion", "return to play", "sports head injury"]
        },
        {
            name: "Compartment Syndrome Rehabilitation",
            category: "Sports",
            keywords: ["compartment syndrome", "exertional leg pain"]
        },
        {
            name: "Muscle Contusion Rehabilitation",
            category: "Sports",
            keywords: ["muscle contusion", "dead leg", "charley horse"]
        },
        {
            name: "Adductor Tendinopathy",
            category: "Sports",
            keywords: ["adductor tendinopathy", "groin tendon pain"]
        },
        {
            name: "Osteitis Pubis",
            category: "Sports",
            keywords: ["osteitis pubis", "pubic bone pain athlete"]
        },
        {
            name: "Throwing Shoulder Rehabilitation",
            category: "Sports",
            keywords: ["throwers shoulder", "overhead athlete shoulder"]
        },
        {
            name: "Swimmer Shoulder",
            category: "Sports",
            keywords: ["swimmers shoulder"]
        },
        {
            name: "Tennis Leg / Medial Gastrocnemius Tear",
            category: "Sports",
            keywords: ["tennis leg", "medial gastroc tear"]
        },
        {
            name: "Soleus Strain",
            category: "Sports",
            keywords: ["soleus strain", "deep calf strain"]
        },
        {
            name: "Biceps Femoris Injury",
            category: "Sports",
            keywords: ["biceps femoris tear", "lateral hamstring injury"]
        },
        {
            name: "Rectus Femoris Injury",
            category: "Sports",
            keywords: ["rectus femoris tear", "kicking muscle injury"]
        },
        {
            name: "Sports Hernia / Athletic Pubalgia",
            category: "Sports",
            keywords: ["sports hernia", "athletic pubalgia", "gilmore groin"]
        },
        {
            name: "Phantom Limb Pain",
            category: "Pain",
            keywords: ["phantom limb pain", "phantom pain amputation"]
        },
        {
            name: "Chronic Widespread Pain",
            category: "Pain",
            keywords: ["chronic widespread pain", "cwp"]
        },
        {
            name: "Migraine Physiotherapy",
            category: "Pain",
            keywords: ["migraine physio", "migraine neck"]
        },
        {
            name: "Tension Type Headache",
            category: "Pain",
            keywords: ["tension headache", "stress headache"]
        },
        {
            name: "Post Herpetic Neuralgia Rehabilitation",
            category: "Pain",
            keywords: ["post herpetic neuralgia", "shingles pain", "phn"]
        },
        {
            name: "Trigeminal Neuralgia Rehabilitation",
            category: "Pain",
            keywords: ["trigeminal neuralgia", "facial nerve pain"]
        },
        {
            name: "Neuropathic Pain Rehabilitation",
            category: "Pain",
            keywords: ["neuropathic pain", "nerve pain rehab"]
        },
        {
            name: "Central Pain Syndrome",
            category: "Pain",
            keywords: ["central pain", "thalamic pain", "post stroke pain"]
        },
        {
            name: "Below Knee Amputation Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["below knee amputation", "bka transtibial"]
        },
        {
            name: "Above Knee Amputation Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["above knee amputation", "aka transfemoral"]
        },
        {
            name: "Upper Limb Amputation Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["upper limb amputation", "arm amputation rehab"]
        },
        {
            name: "Oncology Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["cancer rehab", "oncology physio", "chemotherapy weakness"]
        },
        {
            name: "Post Chemotherapy Weakness Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["chemotherapy induced weakness", "chemo neuropathy rehab"]
        },
        {
            name: "Head Neck Cancer Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["head neck cancer rehab", "post radiotherapy neck"]
        },
        {
            name: "Cellulitis Recovery Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["cellulitis recovery", "leg infection swelling rehab"]
        },
        {
            name: "Varicose Veins Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["varicose veins physio", "venous insufficiency"]
        },
        {
            name: "Obesity Rehabilitation / Weight Management Exercise",
            category: "General Rehabilitation",
            keywords: ["obesity exercise rehab", "weight management physio"]
        },
        {
            name: "Diabetes Exercise Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["diabetes exercise", "diabetic rehab exercise"]
        },
        {
            name: "Hypertension Exercise Rehabilitation",
            category: "General Rehabilitation",
            keywords: ["hypertension exercise rehab", "bp exercise"]
        }

    ];


    /* =====================================================
       2. NORMALIZATION
       ===================================================== */

    function normalize(value) {
        return String(value || "")
            .toLowerCase()
            .trim()
            .replace(/[’']/g, "")
            .replace(/[^a-z0-9\s]/g, " ")
            .replace(/\s+/g, " ");
    }


    /* =====================================================
       3. COMMON TYPING CORRECTIONS
       ===================================================== */

    const TYPO_MAP = {
        "paun": "pain",
        "pian": "pain",
        "pian": "pain",
        "paim": "pain",
        "bak": "back",
        "bck": "back",
        "bac": "back",
        "nek": "neck",
        "neak": "neck",
        "sholder": "shoulder",
        "shulder": "shoulder",
        "knee": "knee",
        "knne": "knee",
        "nknee": "knee",
        "ligment": "ligament",
        "ligaments": "ligament",
        "injry": "injury",
        "shoudler": "shoulder",
        "ankel": "ankle",
        "ankl": "ankle",
        "elbo": "elbow",
        "wirst": "wrist",
        "wrst": "wrist",
        "hipp": "hip",
        "stroek": "stroke",
        "strke": "stroke",
        "acl": "acl",
        "frozen": "frozen",
        "sciatca": "sciatica",
        "sciatic": "sciatica",
        "radiculopthy": "radiculopathy",
        "radiculopathy": "radiculopathy",
        "spondylsis": "spondylosis",
        "fractur": "fracture",
        "frcture": "fracture",
        "parkinsons": "parkinson",
        "parkinson": "parkinson"
    };


    function correctToken(token) {
        const clean = normalize(token);

        if (TYPO_MAP[clean]) {
            return TYPO_MAP[clean];
        }

        return clean;
    }


    function correctedQuery(query) {
        return normalize(query)
            .split(" ")
            .map(correctToken)
            .join(" ");
    }


    /* =====================================================
       4. SIMPLE FUZZY MATCH
       ===================================================== */

    function levenshtein(a, b) {

        if (a === b) return 0;

        if (!a.length) return b.length;
        if (!b.length) return a.length;

        const matrix = [];

        for (let i = 0; i <= b.length; i++) {
            matrix[i] = [i];
        }

        for (let j = 0; j <= a.length; j++) {
            matrix[0][j] = j;
        }

        for (let i = 1; i <= b.length; i++) {

            for (let j = 1; j <= a.length; j++) {

                if (b.charAt(i - 1) === a.charAt(j - 1)) {

                    matrix[i][j] = matrix[i - 1][j - 1];

                } else {

                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );

                }
            }
        }

        return matrix[b.length][a.length];
    }


    function fuzzyWordMatch(queryWord, targetWord) {

        if (!queryWord || !targetWord) return false;

        if (targetWord.includes(queryWord)) return true;

        if (queryWord.length < 4) return false;

        const distance = levenshtein(queryWord, targetWord);

        if (queryWord.length <= 5) {
            return distance <= 1;
        }

        return distance <= 2;
    }


    /* =====================================================
       5. SMART SEARCH
       ===================================================== */

    function searchDiagnoses(query) {

        const original = normalize(query);

        if (!original) return [];

        const corrected = correctedQuery(original);

        const queryWords = corrected.split(" ").filter(Boolean);

        const results = [];

        PHYSIO_DIAGNOSES.forEach((item, index) => {

            const name = normalize(item.name);
            const category = normalize(item.category);
            const keywords = (item.keywords || []).map(normalize);

            let score = 0;

            /* Exact diagnosis */
            if (name === corrected) {
                score += 1000;
            }

            /* Diagnosis starts with query */
            if (name.startsWith(corrected)) {
                score += 500;
            }

            /* Diagnosis contains query */
            if (name.includes(corrected)) {
                score += 350;
            }

            /* Category match */
            if (category.includes(corrected)) {
                score += 180;
            }

            /* Keyword matching */
            keywords.forEach(keyword => {

                if (keyword === corrected) {
                    score += 450;
                }

                if (keyword.startsWith(corrected)) {
                    score += 300;
                }

                if (keyword.includes(corrected)) {
                    score += 220;
                }

                queryWords.forEach(word => {

                    keyword.split(" ").forEach(targetWord => {

                        if (fuzzyWordMatch(word, targetWord)) {
                            score += 100;
                        }

                    });

                });

            });


            /* Individual diagnosis words */
            const nameWords = name.split(" ");

            queryWords.forEach(word => {

                nameWords.forEach(nameWord => {

                    if (nameWord === word) {
                        score += 160;
                    }

                    if (nameWord.startsWith(word)) {
                        score += 110;
                    }

                    if (fuzzyWordMatch(word, nameWord)) {
                        score += 80;
                    }

                });

            });


            /* Small bonus for shorter, more precise matches */
            if (score > 0) {
                score += Math.max(0, 40 - name.length);
            }


            if (score > 0) {

                results.push({
                    ...item,
                    score,
                    originalIndex: index
                });

            }

        });


        return results
            .sort((a, b) => {

                if (b.score !== a.score) {
                    return b.score - a.score;
                }

                return a.originalIndex - b.originalIndex;

            })
            .slice(0, 10);

    }


    /* =====================================================
       6. CSS
       ===================================================== */

    function injectStyles() {

        if (document.getElementById("clinio-diagnosis-style")) {
            return;
        }

        const style = document.createElement("style");

        style.id = "clinio-diagnosis-style";

        style.textContent = `

            .clinio-diagnosis-wrapper {
                position: relative;
                width: 100%;
            }

            .clinio-diagnosis-dropdown {
                position: fixed;
                z-index: 999999;

                background: #ffffff;
                border: 1px solid #e2e8f0;
                border-radius: 16px;

                box-shadow:
                    0 20px 45px rgba(15, 23, 42, 0.20),
                    0 4px 16px rgba(15, 23, 42, 0.12);

                overflow: hidden;
                overflow-y: auto;

                max-height: 280px;
                padding: 6px;
                box-sizing: border-box;
            }

            .dark .clinio-diagnosis-dropdown {
                background: #0f172a;
                border-color: #1e293b;
                box-shadow:
                    0 20px 45px rgba(0, 0, 0, 0.60),
                    0 4px 16px rgba(0, 0, 0, 0.40);
            }

            .clinio-diagnosis-item {
                display: flex;
                align-items: center;
                gap: 12px;

                width: 100%;
                padding: 11px 12px;

                border-radius: 12px;

                cursor: pointer;

                transition:
                    background 0.15s ease,
                    transform 0.10s ease;
            }

            .clinio-diagnosis-item:hover,
            .clinio-diagnosis-item.active {
                background: #f1f5f9;
            }

            .dark .clinio-diagnosis-item:hover,
            .dark .clinio-diagnosis-item.active {
                background: #1e293b;
            }

            .clinio-diagnosis-icon {
                width: 34px;
                height: 34px;

                flex: 0 0 34px;

                display: flex;
                align-items: center;
                justify-content: center;

                border-radius: 10px;

                background: #eef2ff;
                color: #4f46e5;

                font-size: 14px;
                font-weight: 900;
            }

            .dark .clinio-diagnosis-icon {
                background: #312e81;
                color: #c7d2fe;
            }

            .clinio-diagnosis-main {
                min-width: 0;
                flex: 1;
            }

            .clinio-diagnosis-name {
                font-size: 13px;
                font-weight: 800;
                color: #0f172a;
                line-height: 1.35;
            }

            .dark .clinio-diagnosis-name {
                color: #f8fafc;
            }

            .clinio-diagnosis-category {
                margin-top: 2px;

                font-size: 9px;
                font-weight: 800;

                text-transform: uppercase;
                letter-spacing: 0.08em;

                color: #94a3b8;
            }

            .clinio-diagnosis-arrow {
                color: #6366f1;
                font-size: 13px;
                font-weight: 800;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 24px;
                height: 24px;
                border-radius: 8px;
                background: #f1f5f9;
                transition: all 0.15s ease;
            }

            .dark .clinio-diagnosis-arrow {
                color: #a5b4fc;
                background: #1e293b;
            }

            .clinio-diagnosis-item:hover .clinio-diagnosis-arrow,
            .clinio-diagnosis-item.active .clinio-diagnosis-arrow {
                background: #6366f1;
                color: #ffffff;
            }

            .clinio-diagnosis-empty {
                padding: 18px 14px;
                text-align: center;

                font-size: 12px;
                font-weight: 700;

                color: #64748b;
            }

        `;

        document.head.appendChild(style);
    }


    /* =====================================================
       7. HTML ESCAPE
       ===================================================== */

    function escapeHTML(value) {

        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* =====================================================
       8. ICON BY CATEGORY
       ===================================================== */

    function categoryIcon(category) {

        const c = normalize(category);

        if (c.includes("spine")) return "🦴";
        if (c.includes("shoulder")) return "💪";
        if (c.includes("knee")) return "🦵";
        if (c.includes("hip")) return "🦴";
        if (c.includes("ankle")) return "🦶";
        if (c.includes("foot")) return "🦶";
        if (c.includes("neurology")) return "🧠";
        if (c.includes("sports")) return "🏃";
        if (c.includes("pediatric")) return "👶";
        if (c.includes("geriatric")) return "👴";
        if (c.includes("fracture")) return "🦴";
        if (c.includes("pain")) return "⚡";
        if (c.includes("post operative")) return "🏥";
        if (c.includes("cardiorespiratory")) return "🫁";
        if (c.includes("women")) return "🌸";
        if (c.includes("rheumatology")) return "🦴";
        if (c.includes("hand")) return "✋";
        if (c.includes("elbow")) return "💪";
        if (c.includes("wrist")) return "✋";
        if (c.includes("functional")) return "🏃";
        if (c.includes("general")) return "➕";

        return "➕";
    }


    /* =====================================================
       9. AUTOCOMPLETE CREATION (Multi-Select & Fixed Dropdown)
       ===================================================== */

    function getExistingDiagnoses(text) {
        if (!text) return [];
        return text
            .split(",")
            .map(s => normalize(s))
            .filter(Boolean);
    }

    function getFilteredSuggestions(query, fullText) {
        const existing = getExistingDiagnoses(fullText);
        let results = [];

        if (!query || !query.trim()) {
            results = PHYSIO_DIAGNOSES.filter(item => !existing.includes(normalize(item.name))).slice(0, 8);
        } else {
            const raw = searchDiagnoses(query);
            results = raw.filter(item => !existing.includes(normalize(item.name)));
            if (!results.length && raw.length) {
                results = raw;
            }
        }
        return results;
    }

    function createAutocomplete(input) {

        if (!input || input.dataset.clinioDiagnosisReady === "true") {
            return;
        }

        input.dataset.clinioDiagnosisReady = "true";

        /* Clean up any old dropdown attached to body for this input */
        if (input._clinioDropdown && input._clinioDropdown.parentNode) {
            input._clinioDropdown.parentNode.removeChild(input._clinioDropdown);
        }

        /* Wrapper */
        const wrapper = document.createElement("div");
        wrapper.className = "clinio-diagnosis-wrapper";
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);

        /* Dropdown attached to document.body to avoid modal/container clipping */
        const dropdown = document.createElement("div");
        dropdown.className = "clinio-diagnosis-dropdown";
        dropdown.style.display = "none";
        document.body.appendChild(dropdown);
        input._clinioDropdown = dropdown;

        let activeIndex = -1;
        let currentResults = [];
        let isProgrammatic = false;
        let searchDebounceTimer = null;

        /* =================================================
           SMART FIXED POSITIONING (Dropup / Dropdown)
           ================================================= */

        function positionDropdown() {
            if (dropdown.style.display === "none") return;

            if (!input.isConnected || input.offsetParent === null) {
                hideDropdown();
                return;
            }

            const rect = input.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0 || rect.bottom < 0 || rect.top > window.innerHeight) {
                hideDropdown();
                return;
            }

            dropdown.style.position = "fixed";
            const leftPos = Math.max(10, Math.min(rect.left, window.innerWidth - rect.width - 10));
            dropdown.style.left = leftPos + "px";
            dropdown.style.width = Math.min(rect.width, window.innerWidth - 20) + "px";
            dropdown.style.zIndex = "999999";

            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;

            // Flip upwards if below space is cramped (< 220px) and above has more room
            if (spaceBelow < 220 && spaceAbove > spaceBelow) {
                dropdown.style.top = "auto";
                dropdown.style.bottom = (window.innerHeight - rect.top + 6) + "px";
                dropdown.style.maxHeight = Math.min(260, Math.max(140, spaceAbove - 20)) + "px";
            } else {
                dropdown.style.top = (rect.bottom + 6) + "px";
                dropdown.style.bottom = "auto";
                dropdown.style.maxHeight = Math.min(260, Math.max(140, spaceBelow - 20)) + "px";
            }
        }

        window.addEventListener("scroll", positionDropdown, { capture: true, passive: true });
        window.addEventListener("resize", positionDropdown, { passive: true });

        /* =================================================
           TOKEN PARSING FOR MULTI-SELECT
           ================================================= */

        function getTokenAtCursor() {
            const text = input.value || "";
            const cursorPos = (input.selectionStart !== null && input.selectionStart !== undefined) ? input.selectionStart : text.length;

            const lastComma = text.lastIndexOf(",", cursorPos - 1);
            const nextComma = text.indexOf(",", cursorPos);

            const start = lastComma === -1 ? 0 : lastComma + 1;
            const end = nextComma === -1 ? text.length : nextComma;

            const raw = text.substring(start, end);
            const query = raw.trim();

            return {
                start: start,
                end: end,
                raw: raw,
                query: query,
                cursorPos: cursorPos
            };
        }

        /* =================================================
           SHOW RESULTS
           ================================================= */

        function showResults(results) {
            currentResults = results;
            activeIndex = -1;
            dropdown.innerHTML = "";

            if (!results.length) {
                dropdown.innerHTML = `
                    <div class="clinio-diagnosis-empty">
                        No matching diagnosis found
                    </div>
                `;
                dropdown.style.display = "block";
                positionDropdown();
                return;
            }

            results.forEach((item, index) => {
                const row = document.createElement("div");
                row.className = "clinio-diagnosis-item";
                row.dataset.index = index;

                row.innerHTML = `
                    <div class="clinio-diagnosis-icon">
                        ${categoryIcon(item.category)}
                    </div>
                    <div class="clinio-diagnosis-main">
                        <div class="clinio-diagnosis-name">
                            ${escapeHTML(item.name)}
                        </div>
                        <div class="clinio-diagnosis-category">
                            ${escapeHTML(item.category)}
                        </div>
                    </div>
                    <div class="clinio-diagnosis-arrow">
                        +
                    </div>
                `;

                row.addEventListener("mousedown", function (event) {
                    event.preventDefault();
                    selectDiagnosis(index);
                });

                row.addEventListener("touchstart", function (event) {
                    event.preventDefault();
                    selectDiagnosis(index);
                }, { passive: false });

                dropdown.appendChild(row);
            });

            dropdown.style.display = "block";
            positionDropdown();
        }

        /* =================================================
           SELECT DIAGNOSIS (MULTI-SELECT SUPPORT)
           ================================================= */

        function selectDiagnosis(index) {
            const selected = currentResults[index];
            if (!selected) return;

            const text = input.value || "";
            const token = getTokenAtCursor();

            const before = text.substring(0, token.start);
            const after = text.substring(token.end);

            const combined = before + selected.name + after;
            const parts = combined.split(",").map(s => s.trim()).filter(Boolean);

            const unique = [];
            parts.forEach(p => {
                if (!unique.includes(p)) unique.push(p);
            });

            const isAtEnd = token.end >= text.trimEnd().length;
            if (isAtEnd) {
                input.value = unique.join(", ") + ", ";
            } else {
                input.value = unique.join(", ");
            }

            isProgrammatic = true;
            input.dispatchEvent(new Event("input", { bubbles: true }));
            input.dispatchEvent(new Event("change", { bubbles: true }));
            setTimeout(() => { isProgrammatic = false; }, 150);

            hideDropdown();
            input.focus();

            const newPos = input.value.length;
            input.setSelectionRange(newPos, newPos);
        }

        /* =================================================
           HIGHLIGHT
           ================================================= */

        function highlight(index) {
            const rows = dropdown.querySelectorAll(".clinio-diagnosis-item");
            rows.forEach(row => {
                row.classList.remove("active");
            });

            if (index < 0 || index >= rows.length) {
                return;
            }

            rows[index].classList.add("active");
            rows[index].scrollIntoView({
                block: "nearest"
            });
        }

        /* =================================================
           HIDE
           ================================================= */

        function hideDropdown() {
            dropdown.style.display = "none";
            activeIndex = -1;
        }

        /* =================================================
           INPUT EVENT (Debounced with multi-select support)
           ================================================= */

        input.addEventListener("input", function () {
            if (isProgrammatic) return;

            clearTimeout(searchDebounceTimer);
            searchDebounceTimer = setTimeout(function () {
                if (!input.value.trim()) {
                    hideDropdown();
                    return;
                }
                const token = getTokenAtCursor();
                const results = getFilteredSuggestions(token.query, input.value);
                showResults(results);
            }, 70);
        });

        /* =================================================
           FOCUS
           ================================================= */

        input.addEventListener("focus", function () {
            if (isProgrammatic) return;

            if (input.value.trim()) {
                const token = getTokenAtCursor();
                const results = getFilteredSuggestions(token.query, input.value);
                if (results.length) {
                    showResults(results);
                }
            }
        });

        /* =================================================
           BLUR (Clean trailing commas on field exit)
           ================================================= */

        input.addEventListener("blur", function () {
            setTimeout(function () {
                hideDropdown();
                if (input.value) {
                    const cleaned = input.value
                        .split(",")
                        .map(s => s.trim())
                        .filter(Boolean)
                        .join(", ");
                    if (input.value !== cleaned) {
                        input.value = cleaned;
                        input.dispatchEvent(new Event("change", { bubbles: true }));
                    }
                }
            }, 220);
        });

        /* =================================================
           KEYBOARD NAVIGATION
           ================================================= */

        input.addEventListener("keydown", function (event) {
            if (dropdown.style.display === "none" || !currentResults.length) {
                if (event.key === "ArrowDown") {
                    const token = getTokenAtCursor();
                    const results = getFilteredSuggestions(token.query, input.value);
                    if (results.length) {
                        event.preventDefault();
                        showResults(results);
                    }
                }
                return;
            }

            /* DOWN */
            if (event.key === "ArrowDown") {
                event.preventDefault();
                activeIndex++;
                if (activeIndex >= currentResults.length) {
                    activeIndex = 0;
                }
                highlight(activeIndex);
            }

            /* UP */
            else if (event.key === "ArrowUp") {
                event.preventDefault();
                activeIndex--;
                if (activeIndex < 0) {
                    activeIndex = currentResults.length - 1;
                }
                highlight(activeIndex);
            }

            /* ENTER */
            else if (event.key === "Enter") {
                if (activeIndex >= 0 && activeIndex < currentResults.length) {
                    event.preventDefault();
                    selectDiagnosis(activeIndex);
                }
            }

            /* TAB */
            else if (event.key === "Tab") {
                if (activeIndex >= 0 && activeIndex < currentResults.length) {
                    selectDiagnosis(activeIndex);
                } else {
                    hideDropdown();
                }
            }

            /* ESC */
            else if (event.key === "Escape") {
                event.preventDefault();
                hideDropdown();
            }
        });

        /* =================================================
           OUTSIDE INTERACTION CLICK
           ================================================= */

        function handleOutsideInteraction(event) {
            if (!wrapper.contains(event.target) && !dropdown.contains(event.target)) {
                hideDropdown();
            }
        }

        document.addEventListener("mousedown", handleOutsideInteraction);
        document.addEventListener("touchstart", handleOutsideInteraction, { passive: true });

    }


    /* =====================================================
       10. INITIALIZE ALL DIAGNOSIS FIELDS
       ===================================================== */

    function initDiagnosisAutocomplete() {

        injectStyles();

        const inputIds = [
            "en-condition",
            "iq-diagnosis",
            "ep-condition"
        ];

        inputIds.forEach(id => {

            const input = document.getElementById(id);

            if (input) {
                createAutocomplete(input);
            }

        });

    }


    /* =====================================================
       11. OBSERVE DYNAMIC MODALS (Throttled & Non-Blocking)
       ===================================================== */

    function observeDynamicInputs() {

        let observerDebounce = null;
        const observer = new MutationObserver(function () {

            if (observerDebounce) return;
            observerDebounce = setTimeout(function () {
                observerDebounce = null;
                initDiagnosisAutocomplete();
            }, 300);

        });

        // Only observe if document.body exists
        if (document.body) {
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        }

    }


    /* =====================================================
       12. PUBLIC API
       ===================================================== */

    window.ClinioSphereDiagnosis = {

        list: PHYSIO_DIAGNOSES,

        search: searchDiagnoses,

        init: initDiagnosisAutocomplete

    };


    /* =====================================================
       13. START
       ===================================================== */

    function start() {

        initDiagnosisAutocomplete();

        observeDynamicInputs();

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            start
        );

    } else {

        start();

    }

})();
