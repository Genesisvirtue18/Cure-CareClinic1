exports.id=788,exports.ids=[788],exports.modules={6796:(a,b,c)=>{"use strict";c.a(a,async(a,d)=>{try{c.d(b,{db:()=>j});var e=c(22372),f=c(64939),g=a([f,e]);[f,e]=g.then?(await g)():g;let h=process.env.DATABASE_URL,i=globalThis.__arenaNextJsPostgresqlPool??new f.Pool({...h?{connectionString:h}:{}}),j=(0,e.fd)(i);d()}catch(a){d(a)}})},36232:(a,b,c)=>{"use strict";c.a(a,async(a,d)=>{try{c.d(b,{V:()=>i});var e=c(6796),f=c(91430),g=c(70580),h=a([e]);e=(h.then?(await h)():h)[0];let j=!1;async function i(){if(process.env.DATABASE_URL&&!j)try{await e.db.execute((0,f.ll)`
      CREATE TABLE IF NOT EXISTS appointments (
        id SERIAL PRIMARY KEY,
        patient_name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        email VARCHAR(255),
        age INTEGER,
        department VARCHAR(100) NOT NULL,
        doctor VARCHAR(150) NOT NULL,
        appointment_date VARCHAR(50) NOT NULL,
        time_slot VARCHAR(50) NOT NULL,
        pain_area VARCHAR(100),
        notes TEXT,
        status VARCHAR(50) DEFAULT 'confirmed' NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `),await e.db.execute((0,f.ll)`
      CREATE TABLE IF NOT EXISTS inquiries (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        service_needed VARCHAR(150),
        message TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'new' NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `),await e.db.execute((0,f.ll)`
      CREATE TABLE IF NOT EXISTS reviews (
        id SERIAL PRIMARY KEY,
        author VARCHAR(255) NOT NULL,
        rating INTEGER DEFAULT 5 NOT NULL,
        condition_treated VARCHAR(150) NOT NULL,
        review_date VARCHAR(100) NOT NULL,
        review_text TEXT NOT NULL,
        verified BOOLEAN DEFAULT TRUE NOT NULL,
        avatar_url TEXT,
        source VARCHAR(50) DEFAULT 'Google Review' NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `),await e.db.execute((0,f.ll)`
      CREATE TABLE IF NOT EXISTS health_articles (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(200) UNIQUE NOT NULL,
        title VARCHAR(300) NOT NULL,
        category VARCHAR(100) NOT NULL,
        summary TEXT NOT NULL,
        content TEXT NOT NULL,
        read_time VARCHAR(50) NOT NULL,
        published_date VARCHAR(100) NOT NULL,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      );
    `);let a=await e.db.execute((0,f.ll)`SELECT count(*)::int as count FROM reviews`),b=Number(a.rows[0]?.count??0);if(0===b)for(let a of g.rR)await e.db.execute((0,f.ll)`
          INSERT INTO reviews (author, rating, condition_treated, review_date, review_text, verified, avatar_url, source)
          VALUES (${a.author}, ${a.rating}, ${a.conditionTreated}, ${a.reviewDate}, ${a.reviewText}, ${a.verified}, ${a.avatarUrl}, ${a.source})
        `);let c=await e.db.execute((0,f.ll)`SELECT count(*)::int as count FROM health_articles`);if(Number(c.rows[0]?.count??0)<g.n0.length)for(let a of g.n0)await e.db.execute((0,f.ll)`
          INSERT INTO health_articles (slug, title, category, summary, content, read_time, published_date, image_url)
          VALUES (${a.slug}, ${a.title}, ${a.category}, ${a.summary}, ${a.content}, ${a.readTime}, ${a.publishedDate}, ${a.imageUrl})
          ON CONFLICT (slug) DO NOTHING
        `);j=!0}catch(a){console.error("Database setup error:",a)}}d()}catch(a){d(a)}})},70580:(a,b,c)=>{"use strict";c.d(b,{n0:()=>e,rR:()=>d});let d=[{author:"Pranjul Kalra",rating:5,conditionTreated:"Sciatica & Severe Back Pain",reviewDate:"September 17, 2026",reviewText:"Some doctors truly feel like a blessing from God, and Dr. Shrishti is one of them. ❤️ After meeting her and getting treated, I realized that the pain I had been suffering from was sciatica, and she helped me recover so well that the pain simply disappeared. Her treatment is amazing, but what makes her truly special is her nature. She is so kind, patient, understanding, and positive that just talking to her makes you feel better. You leave her clinic feeling lighter, calmer, and more hopeful.",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a/ACg8ocKq6FWJaFT0UG6QI51hOU81Axk-5GRw3-9Z0Zyvd9VLubaP5Q=s120-c-rp-mo-br100",source:"Google Review"},{author:"Nitin Bajoria",rating:5,conditionTreated:"Post-Stroke Paralysis Rehabilitation",reviewDate:"September 22, 2026",reviewText:"I took my mother to Cure and Care Clinic for physiotherapy after paralysis. We had a very positive experience. The physiotherapist was caring, patient, and professional, and gave my mother proper guidance and support throughout the treatment. We have noticed tremendous improvement in her movement and confidence. I am very thankful to the entire team for their care and dedication. Highly recommended for physiotherapy and neuro-rehabilitation.",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a/ACg8ocJt2r9zvehP493qcQwJYKi8Dhc0XVlQRO1PNxnMEnimN-3y4w=s120-c-rp-mo-br100",source:"Google Review"},{author:"Yash Ji",rating:5,conditionTreated:"Frozen Shoulder (Adhesive Capsulitis)",reviewDate:"September 24, 2026",reviewText:"I had been suffering from frozen shoulder for more than a month with excruciating pain whenever I raised my arm. Someone referred me to Dr. Shrishti Pundir and she personally attended my case with manual mobilization and modern modalities. Within just a single week there was lot of difference and range of motion came back! Very proud of her dedication.",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a/ACg8ocLAUQbFM4Wr_wads6P1bCTFIAW_U3JKm5JlH529nA5oIzQwaA=s120-c-rp-mo-br100",source:"Google Review"},{author:"Boniface Bara",rating:5,conditionTreated:"Spinal Manipulation & Chronic Joint Pain",reviewDate:"September 24, 2026",reviewText:"Most experienced doctor I have ever met in Saharanpur. Wonderful work with genuine care. She personally attends each and every patient without rush, properly diagnosing the root cause before starting any therapy.",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a/ACg8ocJEtuFd1tqgyOKXe13HUfwE1aTOTZSe3_slqRW1daf9MQBATA=s120-c-rp-mo-br100",source:"Google Review"},{author:"Suman Bajoria",rating:5,conditionTreated:"Cervical Spondylosis & Neck Stiffness",reviewDate:"September 17, 2026",reviewText:"One of the best Physiotherapy Centers in Saharanpur. I had a wonderful experience. The doctor listens to the problem patiently and gives personal attention. The therapy sessions were very helpful and I have recovered well. Very humble staff and positive atmosphere.",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a-/ALV-UjXK3_wXrR8C-yAwuiqfcgvrcqVCgf6iBjHrzodb2WounzYmHskp=s120-c-rp-mo-br100",source:"Google Review"},{author:"Arshit Chugh",rating:5,conditionTreated:"Plantar Fasciitis / Severe Foot Pain",reviewDate:"April 29, 2025",reviewText:"Dr. Shrishti did a fantastic job. She quickly diagnosed and relieved my foot pain with expert manual therapy and a thoughtful treatment plan. Within a few sessions I was walking completely pain-free. Highly recommended!",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a/ACg8ocIyLQDE1TetNbtcvTl0qA7SBjhAqQFXOAW5T4wTGLX8c6HlIg=s120-c-rp-mo-br100",source:"Google Review"},{author:"Lata Kulkarni",rating:5,conditionTreated:"Physiotherapy & Dental Check-up",reviewDate:"August 5, 2026",reviewText:"Truly exceptional experience at Cure & Care Clinic. Having both physiotherapy and advanced dental care under one roof is super convenient. The dental surgeon and Dr. Shrishti both provide top-notch care with total hygiene.",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a/ACg8ocK7_9rADxT2HdRBaYLyzzWEA95-chHqZ9eG0GhcPYQS37yVsw=s120-c-rp-mo-br100",source:"Google Review"},{author:"Anupam Gupta",rating:5,conditionTreated:"Lower Back Disc Bulge",reviewDate:"September 17, 2026",reviewText:"Wonderful experience! Simply step in and get cured. The chiropractic adjustment table and traction therapy worked wonders for my chronic back pain. Doctors and staff are extremely courteous.",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a/ACg8ocKVQiRL0xVhKW4tG96f3fGUbWcgUUVh86lL0MIZzcatBRcCQg=s120-c-rp-mo-br100",source:"Google Review"},{author:"Anu Birla",rating:5,conditionTreated:"Knee Osteoarthritis Rehabilitation",reviewDate:"September 17, 2026",reviewText:"Very good experience ❤️ good hospitality and genuine care \uD83E\uDD70. The strengthening exercises and ultrasound therapy helped my knee mobility so much. Highly grateful to Dr. Shrishti!",verified:!0,avatarUrl:"https://lh3.googleusercontent.com/a/ACg8ocJq8q2MGyHhAQ1eyy_SzYSCbBcQonZdzXQqUzq0T6LtQ3EiFw=s120-c-rp-mo-br100",source:"Google Review"}],e=[{slug:"physiotherapy-live-pain-free-saharanpur",title:"How Advanced Physiotherapy Can Help You Live Pain-Free",category:"Pain Management",summary:"Whether it’s chronic lower back aches, sports injuries, or joint discomfort, targeted manual therapy and modern modalities provide natural long-term healing.",content:`Many individuals accept persistent aches as an unavoidable consequence of aging or modern desk routines. At Cure And Care Clinic in Saharanpur, our clinical team focuses on identifying root structural imbalances rather than simply masking symptoms with temporary pain killers.

### 1. The Anatomy of Chronic Pain
Pain often arises when muscles overcompensate for weakened stabilizer ligaments or misaligned spinal vertebrae. By conducting thorough posture and biomechanical assessments, Dr. Shrishti Pundir creates personalized recovery pathways.

### 2. Multi-Modality Healing
Modern physical therapy is far more than simple stretches. We integrate:
- Spinal Manipulation & Chiropractic Tables for decompressive nerve relief
- Ultrasound & Interferential Therapy (IFT) to diminish deep-seated soft-tissue inflammation
- Targeted manual mobilization to unlock frozen capsular restrictions

### 3. Patient Recovery Timeline
Most acute injuries experience significant relief within 3 to 5 targeted sessions, while chronic degenerative conditions (like knee osteoarthritis or lumbar disc bulges) see lasting stabilization over 2 to 4 weeks with proper postural education.`,readTime:"4 min read",publishedDate:"August 10, 2026",imageUrl:"https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"},{slug:"debunking-pain-myths-rest-vs-movement",title:"Debunking Pain Myths: Why Complete Bed Rest Often Worsens Joint Pain",category:"Rehabilitation Science",summary:"Many believe that complete bed rest is the only solution for back pain or that joint wear is irreversible. Medical evidence proves active guided rehabilitation is key.",content:`When pain strikes, an intuitive response is to freeze all physical movement and stay in bed. However, medical research increasingly demonstrates that prolonged bed rest leads to muscular deconditioning, joint stiffness, and increased pain sensitivity.

### Myth 1: 'Bed Rest Is The Best Medicine for Sciatica'
**Fact:** Controlled, guided spinal mobilization stimulates blood flow and decreases intradiscal pressure. Prolonged lying down causes core stabilization muscles to atrophy, placing more stress on spinal nerve roots.

### Myth 2: 'Once a Joint Hurts, It Needs Surgery'
**Fact:** Over 80% of musculoskeletal issues and sports tears can be successfully rehabilitated through conservative, non-invasive physical therapy and orthopedic bracing.

### Myth 3: 'Pain Relievers Cure The Root Issue'
**Fact:** Analgesics merely blunt pain receptors in the brain while degenerative friction continues unabated. Restoring joint biomechanics at Cure And Care Clinic resolves the mechanical trigger permanently.`,readTime:"5 min read",publishedDate:"August 6, 2026",imageUrl:"https://images.pexels.com/photos/4506160/pexels-photo-4506160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"},{slug:"orthopedic-braces-mobility-recovery",title:"Orthopedic Braces & Mobility Aids: When Support Accelerates Healing",category:"Orthopedic Care",summary:"Discover how customized orthopedic braces protect vulnerable joints during early rehabilitation phases and restore patient confidence.",content:`From stabilizing post-operative knee ligaments to unloading inflamed cervical vertebrae, orthopedic braces are an essential pillar in rehabilitation.

### Why Quality Fitting Matters
Ill-fitting generic braces can restrict healthy circulation or create pressure points. At Cure And Care Clinic Saharanpur, we provide clinical assessment to match:
- Rigid lumbar supports for active disc prolapse
- Functional hinged knee braces for ACL/meniscus recovery
- Ergonomic shoulder immobilizers and clavicle supports
- Custom cervical collars for whiplash and acute cervical nerve entrapment

Bracing is not meant to replace muscle action forever, but to provide a protective window while therapeutic exercises rebuild internal muscle strength.`,readTime:"3 min read",publishedDate:"August 8, 2026",imageUrl:"https://images.pexels.com/photos/13538710/pexels-photo-13538710.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"},{slug:"dental-health-root-canal-vs-dental-implants",title:"Saving Natural Teeth vs. Dental Implants: An Expert Guide",category:"Dental Sciences",summary:"Our dental surgeons explain when a gentle Root Canal Treatment (RCT) can save your natural tooth, and when modern dental implants are the ideal choice.",content:`At Cure And Care Clinic, our dental department complements our physiotherapy wing to provide comprehensive oral and musculoskeletal health.

### Gentle Modern Root Canal Therapy (RCT)
With rotary endodontics and local anesthetics, modern root canal therapy is completely painless. If the tooth root and surrounding alveolar bone remain intact, saving your natural tooth with an aesthetic ceramic crown is always our first priority.

### When Dental Implants Are the Gold Standard
If a tooth is severely fractured or already extracted, dental implants provide permanent osseointegration with titanium fixtures. Unlike traditional bridges, implants do not require grinding down neighboring healthy teeth and they prevent jaw bone resorption over time.

Visit our clean dental operatory in Saharanpur for high-definition digital imaging and customized smile restoration plans.`,readTime:"4 min read",publishedDate:"August 9, 2026",imageUrl:"https://images.pexels.com/photos/4270093/pexels-photo-4270093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"},{slug:"three-stages-of-frozen-shoulder-recovery",title:"Understanding the 3 Stages of Frozen Shoulder & How Manual Therapy Speeds Recovery",category:"Pain Management",summary:"Struggling to lift your arm or sleep on your shoulder? Learn how Dr. Shrishti Pundir's capsular mobilization unlocks adhesive capsulitis safely.",content:`Frozen Shoulder (Adhesive Capsulitis) develops when the connective tissue capsule surrounding your shoulder joint thickens, inflames, and forms tight fibrous adhesions. Without proper clinical intervention, natural resolution can drag on for 18 to 24 months.

### Stage 1: The Freezing Phase (Pain Predominant)
Sharp, diffuse shoulder pain worsens noticeably at night and whenever reaching overhead or behind your back. Early thermal ultrasound and gentle pain-modulating electrotherapy prevent severe stiffening.

### Stage 2: The Frozen Phase (Stiffness Predominant)
Daily resting pain may ease slightly, yet rotational and overhead reach become dramatically blocked. Forceful home jerking can tear rotator cuff tendons—instead, 1-on-1 Maitland joint glides stretch the capsule safely from within.

### Stage 3: The Thawing Phase (Strength Restoration)
As capsular mobility returns, targeted scapular and rotator cuff strengthening ensures smooth overhead biomechanics so stiffness never returns.`,readTime:"5 min read",publishedDate:"September 2, 2026",imageUrl:"https://images.pexels.com/photos/20860592/pexels-photo-20860592.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"},{slug:"post-stroke-neuroplasticity-paralysis-rehab",title:"Golden Window After Stroke: How Neuro-Rehabilitation Rewires Movement",category:"Neuro Rehab",summary:"Discover how structured parallel-bar gait training, PNF facilitation, and family coaching help paralysis survivors reclaim walking confidence.",content:`After a cerebral stroke, healthy neighboring neurons have an extraordinary capacity called neuroplasticity—forming fresh synaptic pathways to take over lost motor control when guided by structured, task-specific physiotherapy.

### Why the First 90 Days Matter Most
During the initial three to six months post-stroke, brain plasticity operates at peak responsiveness. Starting supervised sitting balance, weight shifting, and assisted standing early prevents secondary joint contractures and shoulder subluxation.

### Parallel Bar Gait & Sensory Re-Education
Rather than dragging a weakened leg in a compensatory arc, our rehabilitation bay focuses on heel-strike alignment, knee control, and neuromuscular stimulation so walking patterns rebuild symmetrically.

### Empowering Families at Home
Consistent encouragement from loved ones multiplies clinical gains. Every family at Cure And Care Clinic receives clear, safe transfer techniques and daily hand/limb exercises.`,readTime:"6 min read",publishedDate:"September 12, 2026",imageUrl:"https://images.pexels.com/photos/20860616/pexels-photo-20860616.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"},{slug:"desk-ergonomics-sciatica-cervical-prevention",title:"Desk Workers & Long Drivers: 5 Daily Adjustments to Prevent Sciatica & Tech-Neck",category:"Ergonomics & Posture",summary:"Simple workstation and car-seat adjustments that take up to 40% of compressive pressure off your lower lumbar discs and cervical spine.",content:`Sitting slouched in front of a laptop or steering wheel increases pressure inside your L4-L5 and L5-S1 spinal discs by nearly 140% compared to standing upright. Over months, this backward pressure pushes disc material toward the sciatic nerve root.

### 1. Eye-Level Monitor Rule
Every inch your head juts forward adds 4.5 kg of strain to your neck muscles. Raise your laptop screen so the top third aligns with eye level.

### 2. Support Your Natural Lumbar Curve
Place a small lumbar roll at belt-line height in your office chair and car seat, keeping hips slightly higher than knees.

### 3. Empty Your Back Wallet Pocket
Sitting on a thick wallet tilts your pelvis unevenly and directly compresses the piriformis muscle over the sciatic nerve.

### 4. The 45-Minute Micro-Break
Stand up for 60 seconds every 45 minutes and perform 5 gentle standing back extensions to re-hydrate spinal discs.`,readTime:"4 min read",publishedDate:"September 18, 2026",imageUrl:"https://images.pexels.com/photos/20860610/pexels-photo-20860610.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"},{slug:"ultrasonic-dental-scaling-gum-myths-facts",title:"Does Dental Scaling Loosen Teeth? Busting Common Oral Hygiene Myths",category:"Dental Sciences",summary:"Dr. Rishi Pundir explains how gentle ultrasonic scaling protects tooth enamel, stops gum bleeding, and prevents premature tooth loss.",content:`One of the most widespread dental misconceptions in India is that professional tooth cleaning (scaling) scrapes away enamel, causes sensitivity, or makes teeth loose. Clinical dentistry proves the exact opposite.

### What Tartar Actually Does Beneath Your Gums
Hardened yellow-brown calculus harbors millions of anaerobic bacteria that dissolve the supporting jawbone around your tooth roots. Ironically, thick tartar acts like a dirty splint masking how much bone has already been lost.

### How Piezo-Ultrasonic Scaling Works
Modern ultrasonic tips do not cut or grind enamel—they vibrate gently with a cooling water spray to shatter brittle tartar deposits while leaving hard natural enamel 100% untouched.

### Why Twice-Yearly Cleaning Saves Thousands
A comfortable 30-minute scaling and fluoride polish every 6 months stops bleeding gums (gingivitis), eliminates bad breath, and catches tiny pin-point cavities long before they ever need a root canal.`,readTime:"3 min read",publishedDate:"September 22, 2026",imageUrl:"https://images.pexels.com/photos/6812452/pexels-photo-6812452.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"}]},78335:()=>{},96487:()=>{}};