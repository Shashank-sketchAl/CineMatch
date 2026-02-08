// CineMatch Logic
document.addEventListener('DOMContentLoaded', () => {








    // --- State Management ---
    let state = {
        language: 'en',
        genre: 'scifi'
    };

    // --- Wizard Elements ---
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const langCards = document.querySelectorAll('.lang-card');
    const genreOptions = document.querySelectorAll('.genre-option');
    const backBtn = document.getElementById('back-btn');
    const ideaBtn = document.getElementById('generate-idea-btn');
    const ideaOutput = document.getElementById('idea-output');
    const selectedLangDisplay = document.getElementById('selected-lang-display');

    // --- Wizard Navigation ---

    // Step 1: Language Selection
    langCards.forEach(card => {
        card.addEventListener('click', () => {
            const lang = card.getAttribute('data-lang');
            const langName = card.querySelector('h4').textContent;

            // Set state
            state.language = lang;

            // UI Update
            selectedLangDisplay.textContent = langName; // Update button text

            // Slide Animation
            step1.classList.remove('active');
            step1.classList.add('hidden-left');

            step2.classList.remove('hidden-right');
            step2.classList.add('active');
        });
    });

    // Step 2: Back Button
    backBtn.addEventListener('click', () => {
        // Slide Animation Reverse
        step2.classList.remove('active');
        step2.classList.add('hidden-right');

        step1.classList.remove('hidden-left');
        step1.classList.add('active');

        // Hide output on back to keep it clean
        ideaOutput.classList.add('hidden');
    });

    // Step 2: Genre Selection
    genreOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all
            genreOptions.forEach(opt => opt.classList.remove('selected'));
            // Add to clicked
            option.classList.add('selected');
            // Update state
            state.genre = option.getAttribute('data-value');
        });
    });

    // Generate Button
    ideaBtn.addEventListener('click', () => {
        simulateGeneration(ideaOutput, generatePlot(state.genre, state.language));
    });


    // --- Review Generator (Legacy/Separate) ---
    const reviewBtn = document.getElementById('generate-review-btn');
    const reviewOutput = document.getElementById('review-output');
    const movieInput = document.getElementById('movie-input');

    reviewBtn.addEventListener('click', () => {
        const title = movieInput.value.trim();
        if (!title) {
            alert('Please enter a movie title.');
            return;
        }
        simulateGeneration(reviewOutput, generateReview(title));
    });
});

// --- Helper Functions ---

function simulateGeneration(outputElement, content) {
    const loader = outputElement.querySelector('.loader');
    const contentDiv = outputElement.querySelector('.content');

    // Reset and show loader
    outputElement.classList.remove('hidden');
    loader.classList.remove('hidden');
    contentDiv.innerHTML = '';

    // Simulate API delay
    setTimeout(() => {
        loader.classList.add('hidden');
        contentDiv.innerHTML = content;
        // Fade in effect
        contentDiv.style.opacity = 0;
        contentDiv.style.transition = 'opacity 0.5s';
        requestAnimationFrame(() => contentDiv.style.opacity = 1);
    }, 1500);
}

function setupVoiceControl() {
    const voiceBtn = document.getElementById('voice-btn');
    const voiceStatus = document.getElementById('voice-status');

    // Check browser support
    if (!('webkitSpeechRecognition' in window)) {
        if (voiceBtn) voiceBtn.style.display = 'none';
        console.log("Web Speech API not supported");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    let isListening = false;

    voiceBtn.addEventListener('click', () => {
        if (isListening) {
            recognition.stop();
        } else {
            recognition.start();
        }
    });

    recognition.onstart = () => {
        isListening = true;
        voiceBtn.classList.add('listening');
        voiceStatus.textContent = "Listening...";
        voiceStatus.classList.remove('hidden');
    };

    recognition.onend = () => {
        isListening = false;
        voiceBtn.classList.remove('listening');
        setTimeout(() => {
            if (!isListening) voiceStatus.classList.add('hidden');
        }, 2000);
    };

    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase().trim();
        voiceStatus.textContent = `"${command}"`;
        console.log("Voice Command:", command);
        processCommand(command);
    };

    function processCommand(command) {
        // Language Selection
        if (command.includes('select') && (command.includes('language') || command.includes('wood') || command.includes('film'))) {
            const langs = {
                'hollywood': 'en',
                'bollywood': 'hi',
                'tollywood': 'te',
                'kollywood': 'ta',
                'sandalwood': 'kn',
                'mollywood': 'ta',
                'gujarati': 'gu',
                'marathi': 'mr'
            };

            for (const [key, code] of Object.entries(langs)) {
                if (command.includes(key)) {
                    const card = document.querySelector(`.lang-card[data-lang="${code}"]`);
                    if (card) card.click();
                    return;
                }
            }
        }

        // Genre Selection
        if (command.includes('select') || command.includes('genre')) {
            const genres = ['scifi', 'noir', 'horror', 'romance', 'action'];
            for (const genre of genres) {
                if (command.includes(genre)) {
                    const option = document.querySelector(`.genre-option[data-value="${genre}"]`);
                    if (option) option.click();
                    return;
                }
            }
        }

        // Navigation & Actions
        if (command.includes('back') || command.includes('go back')) {
            document.getElementById('back-btn').click();
        } else if (command.includes('generate') || command.includes('create') || command.includes('idea')) {
            document.getElementById('generate-idea-btn').click();
        } else if (command.includes('reset') || command.includes('start over')) {
            location.reload();
        } else if (command.includes('reviewer') || command.includes('review')) {
            document.querySelector('a[href="#review"]').click();
        } else if (command.includes('generator')) {
            document.querySelector('a[href="#generator"]').click();
        }
    }
}

function generatePlot(genre, lang) {
    const plots = {
        en: {
            scifi: {
                title: "The Last Echo",
                plot: "In a world where memories can be traded as currency, a memory thief stumbles upon a forgotten recollection that predates humanity itself. Now hunted by the 'Silencers', they must decipher the echo before reality collapses.",
                cast: "Timothée Chalamet, Florence Pugh",
                year: "2027",
                rating: "8.9/10",
                languages: "English, French, Spanish",
                ott: "Netflix, Apple TV+",
                trivia: [
                    "The distinctive 'memory shimmer' effect was created using analog tape distortion.",
                    "Florence Pugh performed all her zero-G stunts without wires in a specialized aircraft."
                ]
            },
            noir: {
                title: "Neon Rain",
                plot: "A private eye in 2088 Los Angeles is hired to find a missing android who claims to have a soul. The trail leads to the upper canopy, where the elite play god, and the rain never stops washing away the sins of the city.",
                cast: "Oscar Isaac, Ana de Armas",
                year: "2026",
                rating: "8.4/10",
                languages: "English, Japanese",
                ott: "HBO Max",
                trivia: [
                    "The cityscape is a 1:1 scale digital recreation of LA projected to 2088.",
                    "The jazz soundtrack was composed by an AI trained on Miles Davis records."
                ]
            },
            horror: {
                title: "The Void Between Stars",
                plot: "A deep-space salvage crew discovers a derelict ship floating in a nebular dead zone. As they board, they realize the ship isn't empty, and the geometry of the vessel is shifting in impossible ways.",
                cast: "Mia Goth, Daniel Kaluuya",
                year: "2027",
                rating: "9.1/10",
                languages: "English",
                ott: "Shudder, Prime Video",
                trivia: [
                    "Filmed on a closed set with no natural light for 3 months to induce real isolation.",
                    "The ship's design is based on non-Euclidean mathematical models."
                ]
            },
            romance: {
                title: "Synaptic Heart",
                plot: "Two rival hackers fall in love inside a virtual reality construct, but their physical bodies act as soldiers on opposite sides of a corporate war. They must find a way to meet in the real world before the server wipe.",
                cast: "Zendaya, Tom Holland",
                year: "2026",
                rating: "8.2/10",
                languages: "English, Korean",
                ott: "Disney+",
                trivia: [
                    "The VR sequences feature cameos from real-world pro gamers.",
                    "Zendaya learned to code in Python for the hacking scenes."
                ]
            },
            action: {
                title: "Velocity Red",
                plot: "An ex-driver for the syndicate is forced back behind the wheel for one last job: transporting a prototype AI core across a continent ravaged by drone warfare.",
                cast: "Jason Statham, Charlize Theron",
                year: "2025",
                rating: "7.8/10",
                languages: "English, German, Russian",
                ott: "Netflix",
                trivia: [
                    "Features the largest practical explosion ever filmed for a streaming movie.",
                    "Over 50 custom cars were built and destroyed during production."
                ]
            }
        },
        hi: { // Hindi
            scifi: {
                title: "Kal Ka Ateet",
                plot: "Mumbai 2050. A scientist invents a device to send messages to the past, but every message changes the present Mumbai into a more dystopian version. He must send one last message to stop himself from inventing it.",
                cast: "Hrithik Roshan, Deepika Padukone",
                year: "2028",
                rating: "9.0/10",
                languages: "Hindi, Tamil, Telugu",
                ott: "Prime Video",
                trivia: [
                    "VFX work was done by the same team that worked on 'Kalki 2898 AD'.",
                    "Hrithik Roshan plays three different versions of himself from different timelines."
                ]
            },
            noir: {
                title: "Raat Ke Saaye",
                plot: "A disgraced inspector investigates a murder in the foggy alleys of Old Delhi, only to find that the killer leaves clues in the form of old Urdu poetry that predicts future crimes.",
                cast: "Nawazuddin Siddiqui, Radhika Apte",
                year: "2026",
                rating: "8.7/10",
                languages: "Hindi, Urdu",
                ott: "Netflix",
                trivia: [
                    "Shot entirely at night using only available street lighting.",
                    "The poetry used in the film was written specifically by Gulzar."
                ]
            },
            horror: {
                title: "Haveli No. 13",
                plot: "A group of influencers stays a night in an abandoned Rajasthan palace for a challenge. They realize the followers watching their live stream represent the spirits trapping them inside.",
                cast: "Rajkummar Rao, Tripti Dimri",
                year: "2025",
                rating: "8.1/10",
                languages: "Hindi",
                ott: "Hotstar",
                trivia: [
                    "The palace used for filming is rumored to be actually haunted.",
                    "The live stream comments seen in the movie were generated by real fans during a promo event."
                ]
            },
            romance: {
                title: "Dil-e-Dastan",
                plot: "A classic love story across two eras: 1947 partition and 2026 modern London. Two souls find each other again, but this time, technology is the barrier, not borders.",
                cast: "Ranbir Kapoor, Alia Bhatt",
                year: "2027",
                rating: "8.5/10",
                languages: "Hindi, English",
                ott: "JioCinema",
                trivia: [
                    "Features a digitally recreated Lahore from 1947.",
                    "The soundtrack blends classic Sufi music with modern synth-pop."
                ]
            },
            action: {
                title: "Barood",
                plot: "A retired RAW agent comes out of hiding when his daughter is kidnapped by a syndicate that controls the water supply of India. One man, one mission, unlimited destruction.",
                cast: "Shah Rukh Khan, John Abraham",
                year: "2026",
                rating: "9.3/10",
                languages: "Hindi, Tamil, Telugu, Malayalam",
                ott: "Prime Video",
                trivia: [
                    "SRK performed the underwater fight sequence himself.",
                    "The climax involves a 20-minute single-take action sequence."
                ]
            }
        },
        ta: { // Tamil
            scifi: {
                title: "Kala Payanam",
                plot: "A Chennai techie accidentally creates a time loop centered around Central Station. He lives the same rainy Tuesday repeatedly, trying to save a stranger who holds the key to breaking the cycle.",
                cast: "Suriya, Sai Pallavi",
                year: "2027",
                rating: "9.2/10",
                languages: "Tamil, Telugu, Hindi",
                ott: "Prime Video",
                trivia: [
                    "The script was in development for 5 years.",
                    "Central Station was recreated on a set for the explosion scenes."
                ]
            },
            noir: {
                title: "Irul (Darkness)",
                plot: "A gritty investigative thriller set in North Chennai. A series of thefts are linked to a masked vigilante who claims to be correcting the karma of the corrupt politicians.",
                cast: "Dhanush, Fahadh Faasil",
                year: "2026",
                rating: "9.5/10",
                languages: "Tamil, Malayalam",
                ott: "Netflix",
                trivia: [
                    "Dhanush wrote the lyrics for the main theme song.",
                    "The film has no dialogue for the first 15 minutes."
                ]
            },
            horror: {
                title: "Maya Vanam",
                plot: "A film crew goes to shoot in a reserved forest in the Western Ghats. The local tribals warn them of the 'Vanadevata', but as cameras roll, the actors start reciting lines that weren't in the script.",
                cast: "Vijay Sethupathi, Nayanthara",
                year: "2025",
                rating: "8.8/10",
                languages: "Tamil",
                ott: "Hotstar",
                trivia: [
                    "Sound recorded using binaural audio for a 3D sound experience.",
                    "Vijay Sethupathi plays a dual role as the director and the spirit."
                ]
            },
            romance: {
                title: "Kadhal Computer",
                plot: "A boy falls in love with an advanced AI customer support bot. As he tries to upload her consciousness into a robot body, society rebels against their union.",
                cast: "Sivakarthikeyan, Priyanka Mohan",
                year: "2026",
                rating: "7.9/10",
                languages: "Tamil, Telugu",
                ott: "SunNXT",
                trivia: [
                    "The AI voice was generated using a custom neural network.",
                    "Features a cameo by a famous humanoid robot."
                ]
            },
            action: {
                title: "Vettai (The Hunt)",
                plot: "A honest cop is framed by the mafia. He escapes prison and uses traditional martial arts (Adimurai) to dismantle the modern criminal empire one by one.",
                cast: "Vikram, Jayam Ravi",
                year: "2026",
                rating: "9.0/10",
                languages: "Tamil, Hindi",
                ott: "Prime Video",
                trivia: [
                    "Vikram underwent 6 months of training in Adimurai.",
                    "Shot in 7 different countries."
                ]
            }
        },
        kn: { // Kannada
            scifi: {
                title: "Antariksha",
                plot: "Bengaluru becomes the hub for the first interstellar launch. But the launch codes are encrypted in an ancient Halmidi inscription. An archaeologist and an astronaut must team up.",
                cast: "Rakshit Shetty, Srinidhi Shetty",
                year: "2027",
                rating: "9.1/10",
                languages: "Kannada, English",
                ott: "Prime Video",
                trivia: [
                    "Consulted with ISRO scientists for technical accuracy.",
                    "The inscription props were made by authentic stone carvers."
                ]
            },
            noir: {
                title: "Kote (The Fort)",
                plot: "Set against the backdrop of a rainy Madikeri, a coffee estate owner is found dead. The detective uncovers a secret society dating back to the Kings who used to rule the hills.",
                cast: "Rishab Shetty, Achyuth Kumar",
                year: "2026",
                rating: "9.4/10",
                languages: "Kannada, Tamil",
                ott: "Netflix",
                trivia: [
                    "Rishab Shetty directed and acted in the film.",
                    "The entire movie was shot in natural mist without VFX."
                ]
            },
            horror: {
                title: "Raatri",
                plot: "Bangalore's traffic jams are legendary, but one night, a bus enters a flyover and never comes out the other side. They are trapped in a loop where the spirits of road accident victims roam.",
                cast: "Sudeep, Upendra",
                year: "2025",
                rating: "8.6/10",
                languages: "Kannada, Hindi",
                ott: "Zee5",
                trivia: [
                    "The flyover set was built on a 5-acre land.",
                    "Sudeep's first horror movie in a decade."
                ]
            },
            romance: {
                title: "Mungaru Love 2.0",
                plot: "He loves rain; she loves the sun. They meet in a simulation designed to test compatibility for arranged marriages. The system says 0%, but their hearts say 100%.",
                cast: "Ganesh, Rashmika Mandanna",
                year: "2026",
                rating: "8.3/10",
                languages: "Kannada, Telugu",
                ott: "JioCinema",
                trivia: [
                    "A spiritual sequel to the classic Mungaru Male.",
                    "Features a rain song that lasts 8 minutes."
                ]
            },
            action: {
                title: "Garuda",
                plot: "A vigilante rides a modified superbike through the streets of Bangalore, protecting the women of the city from a gang of traffickers. High octane chases on the Electronic City flyover.",
                cast: "Yash, Darshan",
                year: "2028",
                rating: "9.8/10",
                languages: "Kannada, Hindi, Tamil, Telugu, Malayalam",
                ott: "Netflix",
                trivia: [
                    "Yash's bike was custom designed by a German engineering firm.",
                    "The flyover chase holds the record for most vehicles destroyed in a Kannada film."
                ]
            }
        },
        te: { // Telugu
            scifi: {
                title: "Yantra",
                plot: "In a futuristic Hyderabad, cyborgs are the labor force. One cyborg starts worshipping an ancient deity, triggering a revolution that questions the definition of a soul.",
                cast: "Prabhas, Keerthy Suresh",
                year: "2027",
                rating: "9.5/10",
                languages: "Telugu, Hindi, Tamil, Kannada, Malayalam",
                ott: "Netflix",
                trivia: [
                    "The most expensive Indian film ever made.",
                    "Prabhas wears a 20kg suit for the cyborg role."
                ]
            },
            noir: {
                title: "Cheekati Rajyam",
                plot: "A suspense thriller set in the underbelly of Vijayawada. A journalist finds a diary that predicts the stock market crashes, but every entry demands a blood sacrifice.",
                cast: "Nani, Mrunal Thakur",
                year: "2026",
                rating: "8.9/10",
                languages: "Telugu, Tamil",
                ott: "Prime Video",
                trivia: [
                    "Nani plays a character with grey shades for the first time.",
                    "The plot twists were kept secret even from the cast."
                ]
            },
            horror: {
                title: "Deyyam Kota",
                plot: "A grand wedding in a remote Rayalaseema fort turns into a nightmare when the ancestors' portraits start bleeding. The bride is possessed by a spirit seeking vengeance for a 200-year-old betrayal.",
                cast: "Anushka Shetty, Rana Daggubati",
                year: "2025",
                rating: "8.4/10",
                languages: "Telugu, Tamil, Hindi",
                ott: "Aha",
                trivia: [
                    "Anushka Shetty gained 15kg for the role of the ancestor spirit.",
                    "Features real localized folklore from the region."
                ]
            },
            romance: {
                title: "Prema Infinity",
                plot: "A boy from Vizag and a girl from a parallel universe Hyderabad communicate through a ham radio. They try to bridge the dimensional gap to meet for just one hour.",
                cast: "Vijay Deverakonda, Samantha Ruth Prabhu",
                year: "2026",
                rating: "8.7/10",
                languages: "Telugu, Hindi",
                ott: "Prime Video",
                trivia: [
                    "The parallel universe scenes were shot with a different color palette.",
                    "Vijay Deverakonda learned morse code for the film."
                ]
            },
            action: {
                title: "Simha Garjana",
                plot: "A faction leader's son returns from abroad to find his village under tyranny. He trades his suit for a khadi shirt and a machete. Mass action with high-voltage elevations.",
                cast: "Jr NTR, Ram Charan",
                year: "2027",
                rating: "9.9/10",
                languages: "Telugu, Hindi, Tamil, Kannada",
                ott: "Netflix",
                trivia: [
                    "Jr NTR and Ram Charan reunite after RRR.",
                    "The village set spans over 100 acres."
                ]
            }
        },
        gu: { // Gujarati
            scifi: {
                title: "Ahmedabad 3000",
                plot: "The Sabarmati river is now a floating energy stream. A kite flyer discovers a secret code on a kite that reveals the government is controlling the weather.",
                cast: "Malhar Thakar, Deeksha Joshi",
                year: "2028",
                rating: "8.5/10",
                languages: "Gujarati",
                ott: "Prime Video",
                trivia: [
                    "First Gujarati film to use full CGI environments.",
                    "The kites were designed by aerodynamics students from IIT."
                ]
            },
            noir: {
                title: "Raat No Raja",
                plot: "A diamond merchant in Surat is robbed. The detective suspects the thief used black magic, but the truth reveals a high-tech heist using nanobots disguised as diamond dust.",
                cast: "Pratik Gandhi, Niilam Paanchal",
                year: "2026",
                rating: "8.9/10",
                languages: "Gujarati, Hindi",
                ott: "Netflix",
                trivia: [
                    "Pratik Gandhi researched diamond cutting for 2 months.",
                    "Features a cameo by a famous real-life detective."
                ]
            },
            horror: {
                title: "Bhutiya Pol",
                plot: "A young couple buys a heritage house in an Ahmedabad Pol. They realize the house is built over a stepwell where a witch was drowned centuries ago.",
                cast: "Siddharth Randeria, Yash Soni",
                year: "2025",
                rating: "8.2/10",
                languages: "Gujarati",
                ott: "ShemarooMe",
                trivia: [
                    "Shot in a real 300-year-old Pol house.",
                    "Siddharth Randeria's first serious horror role."
                ]
            },
            romance: {
                title: "Garba & Glitch",
                plot: "During Navratri, a boy sees a girl who dances perfectly but has no digital footprint. Is she a ghost or a hologram from the future?",
                cast: "Mitra Gadhvi, Kinjal Rajpriya",
                year: "2026",
                rating: "8.0/10",
                languages: "Gujarati",
                ott: "JioCinema",
                trivia: [
                    "The Garba songs were composed using AI generated beats mixed with Dhol.",
                    "The lead actress is a trained classical dancer."
                ]
            },
            action: {
                title: "Singham Gujarat",
                plot: "A fearless cop in Kutch takes on cross-border drone smugglers. The desert becomes the battlefield for a high-stakes chase involving camels and ATVs.",
                cast: "Chetan Daiya, Janki Bodiwala",
                year: "2026",
                rating: "8.6/10",
                languages: "Gujarati, Hindi",
                ott: "Prime Video",
                trivia: [
                    "Shot in the White Desert during a heatwave.",
                    "Features authentic Kutchi martial arts."
                ]
            }
        },
        mr: { // Marathi
            scifi: {
                title: "Pune Protocol",
                plot: "Set in 2080 Pune (still the Oxford of the East). A student discovers that the educational implants given to everyone are suppressing creativity. He starts a rebellion using old books.",
                cast: "Amey Wagh, Mithila Palkar",
                year: "2027",
                rating: "9.0/10",
                languages: "Marathi, Hindi",
                ott: "Netflix",
                trivia: [
                    "Filmed at the actual Pune University campus.",
                    "Looks at the dark side of hyper-education."
                ]
            },
            noir: {
                title: "Mumbai Confidential",
                plot: "A grim tale set in the chawls of Mumbai during the monsoon. A mill worker's disappearance links back to a builder mafia and a corrupt politician.",
                cast: "Nawazuddin Siddiqui, Radhika Apte",
                year: "2026",
                rating: "9.3/10",
                languages: "Marathi, Hindi",
                ott: "Zee5",
                trivia: [
                    "The chawl set was built to withstand real rain machines.",
                    "Nawazuddin dubbed his own lines in Marathi."
                ]
            },
            horror: {
                title: "Kokan cha Bhoot",
                plot: "A family trip to a coastal village in Konkan goes wrong. The coconut trees whisper at night, and the 'Vetal' guarding the village boundary has been disturbed.",
                cast: "Subodh Bhave, Sai Tamhankar",
                year: "2025",
                rating: "8.8/10",
                languages: "Marathi",
                ott: "Prime Video",
                trivia: [
                    "The 'Vetal' makeup took 4 hours to apply.",
                    "Based on a popular Konkani folk tale."
                ]
            },
            romance: {
                title: "Sairat 2099",
                plot: "A love story between a genetically modified 'Perfect' human and a slum-dwelling 'Natural'. They flee to the ruins of the Shaniwar Wada to escape the gene-police.",
                cast: "Akash Thosar, Rinku Rajguru",
                year: "2028",
                rating: "9.6/10",
                languages: "Marathi, Hindi, Telugu",
                ott: "Netflix",
                trivia: [
                    "The Sairat pair returns for this sci-fi adaptation.",
                    "Music composed by Ajay-Atul with a cyberpunk twist."
                ]
            },
            action: {
                title: "Mard",
                plot: "A Maratha warrior reincarnates as a taxi driver in modern Mumbai to stop a terrorist plot. He fights using localized weapons like dand-patta in a modern setting.",
                cast: "Riteish Deshmukh, Sharad Kelkar",
                year: "2027",
                rating: "8.9/10",
                languages: "Marathi, Hindi",
                ott: "Prime Video",
                trivia: [
                    "Dand-patta experts were hired to train the actors.",
                    "Riteish Deshmukh performed 90% of his stunts."
                ]
            }
        }
    };

    // Fallback if specific combo doesn't exist
    const selectedLang = plots[lang] || plots['en'];
    const movieData = selectedLang[genre] || selectedLang['action'] || {
        title: "Unknown",
        plot: "A mysterious story unfolds...",
        cast: "Various Artists",
        year: "2026",
        rating: "N/A",
        languages: "N/A",
        ott: "N/A",
        trivia: ["No facts available."]
    };

    // Construct HTML
    const triviaHtml = movieData.trivia.map(point => `<li>${point}</li>`).join('');

    return `
        <h3 class="movie-title">${movieData.title}</h3>
        <p class="movie-plot">${movieData.plot}</p>
        <div class="movie-meta">
            <div class="meta-item">
                <span class="label">Cast</span>
                <span class="value">${movieData.cast}</span>
            </div>
            <div class="meta-item">
                <span class="label">Release</span>
                <span class="value">${movieData.year}</span>
            </div>
            <div class="meta-item">
                <span class="label">Rating</span>
                <span class="value highlight">${movieData.rating}</span>
            </div>
             <div class="meta-item">
                <span class="label">Available On</span>
                <span class="valueott">${movieData.ott}</span>
            </div>
            <div class="meta-item full">
                <span class="label">Languages</span>
                <span class="value">${movieData.languages}</span>
            </div>
            <div class="meta-item full trivia-section">
                <span class="label">Did You Know?</span>
                <ul class="trivia-list">
                    ${triviaHtml}
                </ul>
            </div>
        </div>
    `;
}

function generateReview(title) {
    const reviews = [
        `<strong>Analysis: ${title}</strong><br>A visually stunning masterpiece that challenges the viewer's perception of time. The cinematography is breathtaking, though the third act feels slightly rushed. <strong>Rating: 8.5/10</strong> - <em>Highly Recommended for cerebral audiences.</em>`,
        `<strong>Analysis: ${title}</strong><br>An emotional rollercoaster anchored by a powerhouse performance. The sound design creates an immersive atmosphere that lingers long after the credits roll. <strong>Rating: 9.2/10</strong> - <em>A modern classic.</em>`,
        `<strong>Analysis: ${title}</strong><br>While ambitious, the narrative struggles to keep pace with its visual grandeur. Interesting concepts are introduced but left unexplored. <strong>Rating: 6.5/10</strong> - <em>Worth a watch for the visuals alone.</em>`
    ];
    // Return a random review for demo purposes
    return reviews[Math.floor(Math.random() * reviews.length)];
}
