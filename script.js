/* ==========================================================================
   MusicFlow — Complete Vanilla JS Streaming Architecture & Music Database
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Bespoke Editorial Images & Procedural Sleeve Artwork Generator
// --------------------------------------------------------------------------

const EDITORIAL_IMAGES = {
  hero: "/src/assets/images/hero_soundscape_banner_1796217677697.jpg",
  nightDrive: "/src/assets/images/playlist_night_drive_1796217678103.jpg",
  chillVibes: "/src/assets/images/playlist_chill_vibes_1796217678270.jpg",
  workoutEnergy: "/src/assets/images/playlist_workout_energy_1796217679790.jpg",
  acousticAtelier: "/src/assets/images/playlist_acoustic_atelier_1796217679890.jpg",
};

const ART_PALETTES = [
  ["#8B5CF6", "#EC4899", "#1E1B4B"],
  ["#6366F1", "#A855F7", "#111827"],
  ["#EC4899", "#F43F5E", "#1F122B"],
  ["#0EA5E9", "#8B5CF6", "#0F172A"],
  ["#14B8A6", "#3B82F6", "#0D1B2A"],
  ["#F59E0B", "#EC4899", "#1E1418"],
  ["#7C3AED", "#2DD4BF", "#111622"],
  ["#E11D48", "#8B5CF6", "#160F1D"],
  ["#3B82F6", "#6366F1", "#0C1222"],
  ["#D946EF", "#6366F1", "#170F29"],
];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const artworkCache = new Map();

function escapeXml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getInitials(name) {
  const parts = String(name || "MF").trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Generates deterministic high-contrast SVG sleeve artwork as a Data URI
 * so every album, artist, playlist, and genre has unique, sharp, zero-broken-link art.
 */
function generateSleeveArtwork(seedText, subtitleText = "", variant = "album") {
  const cacheKey = `${variant}::${seedText}::${subtitleText}`;
  if (artworkCache.has(cacheKey)) return artworkCache.get(cacheKey);

  const h = hashString(seedText);
  const [c1, c2, c3] = ART_PALETTES[h % ART_PALETTES.length];
  const angle = (h % 6) * 30 + 25;
  const cx = 140 + (h % 90);
  const cy = 120 + ((h >> 3) % 90);
  const initials = escapeXml(getInitials(seedText));
  const label = escapeXml(String(seedText).slice(0, 22));
  const sub = escapeXml(String(subtitleText).slice(0, 24));

  const motif =
    variant === "artist"
      ? `<circle cx="200" cy="182" r="92" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
         <circle cx="200" cy="182" r="68" fill="rgba(255,255,255,0.08)"/>
         <text x="200" y="200" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="64" font-weight="700" fill="#FFFFFF" letter-spacing="-2">${initials}</text>`
      : `<circle cx="${cx}" cy="${cy}" r="145" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
         <circle cx="${cx}" cy="${cy}" r="102" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
         <circle cx="${cx}" cy="${cy}" r="58" fill="rgba(255,255,255,0.08)"/>
         <rect x="28" y="274" width="344" height="1" fill="rgba(255,255,255,0.18)"/>
         <text x="28" y="314" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#FFFFFF">${label}</text>
         <text x="28" y="344" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="rgba(255,255,255,0.72)">${sub}</text>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(${angle} 0.5 0.5)">
        <stop offset="0%" stop-color="${c3}"/>
        <stop offset="55%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="r" cx="75%" cy="22%" r="65%">
        <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
        <stop offset="100%" stop-color="rgba(9,11,16,0.58)"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" fill="url(#g)"/>
    <rect width="400" height="400" fill="url(#r)"/>
    ${motif}
  </svg>`;

  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  artworkCache.set(cacheKey, uri);
  return uri;
}

// --------------------------------------------------------------------------
// 2. Music Catalog — 290+ Real Songs, 60+ Artists, 14 Categories, 42 Playlists
// --------------------------------------------------------------------------

const CATEGORIES = [
  { id: "Pop", name: "Pop", color: "#8B5CF6", desc: "Global chart-toppers and radio anthems" },
  { id: "Hip-Hop", name: "Hip-Hop", color: "#EC4899", desc: "Heavy 808s, modern flows, and timeless beats" },
  { id: "Rap", name: "Rap", color: "#6366F1", desc: "Lyrical mastery and iconic verses" },
  { id: "Rock", name: "Rock", color: "#EF4444", desc: "Stadium guitars and alternative classics" },
  { id: "Electronic", name: "Electronic", color: "#06B6D4", desc: "Festival drops, house grooves, and synth energy" },
  { id: "Jazz", name: "Jazz", color: "#D97706", desc: "Warm brass, acoustic trios, and midnight standards" },
  { id: "Classical", name: "Classical", color: "#8B5CF6", desc: "Modern piano suites and cinematic orchestras" },
  { id: "R&B", name: "R&B", color: "#DB2777", desc: "Velvet vocals and late-night soul" },
  { id: "Indie", name: "Indie", color: "#10B981", desc: "Dreamy textures and alt-pop storytelling" },
  { id: "K-Pop", name: "K-Pop", color: "#F43F5E", desc: "High-precision choreography and Seoul hits" },
  { id: "Uzbek Music", name: "Uzbek Music", color: "#14B8A6", desc: "Tashkent pop, hip-hop, and beloved classics" },
  { id: "Russian Music", name: "Russian Music", color: "#3B82F6", desc: "Modern melodic rap and soulful duets" },
  { id: "Turkish Music", name: "Turkish Music", color: "#E11D48", desc: "Istanbul pop icons and timeless ballads" },
  { id: "Arabic Music", name: "Arabic Music", color: "#F59E0B", desc: "Mediterranean rhythms and Levant classics" },
];

const ARTIST_BIOS = {
  "The Weeknd": "Canadian singer-songwriter known for nocturnal synth-pop, R&B falsetto, and record-breaking global singles.",
  "Taylor Swift": "Multi-genre songwriter and storytelling powerhouse spanning country roots, stadium pop, and indie folk.",
  "Billie Eilish": "Genre-defying vocalist and producer celebrated for intimate production, whispered vocals, and dark-pop hits.",
  "Ariana Grande": "Four-octave pop and R&B vocalist blending crisp harmonies with modern trap-pop percussion.",
  "Justin Bieber": "Global pop icon whose catalog spans acoustic ballads, dancehall crossovers, and chart-topping R&B.",
  "Ed Sheeran": "British singer-songwriter pairing loop-pedal acoustic craft with massive pop melodies.",
  "Dua Lipa": "London pop star driving a modern disco revival with punchy basslines and dance-floor hooks.",
  "Bruno Mars": "Showman and producer fusing retro funk, R&B grooves, and sharp vocal hooks.",
  "Rihanna": "Barbadian cultural force spanning dancehall, synth-pop, rock-edged anthems, and soulful ballads.",
  "Adele": "Powerhouse British vocalist renowned for emotional piano ballads and classic soul phrasing.",
  "Harry Styles": "British singer blending 1970s soft-rock guitars with sunlit modern pop.",
  "Lady Gaga": "Theatrical pop auteur combining soaring vocals, electro-pop production, and cinematic songwriting.",
  "Miley Cyrus": "Versatile American vocalist moving effortlessly across pop, rock, and country traditions.",
  "Olivia Rodrigo": "Alt-pop songwriter pairing punk-tinged guitars with candid coming-of-age lyricism.",
  "Sabrina Carpenter": "Sharp-witted pop vocalist known for glossy disco-pop hooks and breezy storytelling.",
  "Drake": "Toronto rapper and singer bridging melodic R&B hooks with high-impact hip-hop anthems.",
  "Eminem": "Detroit lyricist celebrated for intricate rhyme schemes, rapid-fire cadence, and raw storytelling.",
  "Travis Scott": "Houston rapper and producer crafting psychedelic trap soundscapes and stadium-sized drops.",
  "Kendrick Lamar": "Pulitzer-winning Compton lyricist blending jazz-rap arrangements with incisive commentary.",
  "Kanye West": "Influential producer and rapper who reshaped modern hip-hop with soul sampling and electronic experimentation.",
  "Post Malone": "Genre-blending vocalist combining melodic hip-hop phrasing with acoustic and rock textures.",
  "50 Cent": "New York hip-hop heavyweight behind era-defining G-Unit street anthems.",
  "Juice WRLD": "Chicago melodic rapper known for emo-rap freestyles and heartfelt vocal hooks.",
  "XXXTentacion": "South Florida artist whose raw, genre-fluid catalog spanned lo-fi acoustic, trap, and rock.",
  "Snoop Dogg": "West Coast hip-hop pioneer famed for laid-back G-funk cadence and timeless classics.",
  "Alan Walker": "Norwegian DJ and producer crafting atmospheric, melancholic electronic anthems.",
  "David Guetta": "French DJ and hitmaker at the heart of global dance-pop collaborations.",
  "Calvin Harris": "Scottish producer known for sun-drenched house, funk-pop grooves, and festival staples.",
  "Marshmello": "Masked electronic producer blending upbeat future bass with crossover pop hooks.",
  "Avicii": "Swedish electronic visionary who fused progressive house synths with folk-inspired melodies.",
  "Martin Garrix": "Dutch DJ and producer delivering mainstage progressive house and melodic dance hits.",
  "Kygo": "Norwegian pioneer of tropical house, pairing marimba textures with warm vocal chops.",
  "Imagine Dragons": "Las Vegas alt-rock band known for percussive stadium choruses and cinematic energy.",
  "Coldplay": "British rock quartet famed for anthemic piano riffs, atmospheric guitars, and luminous choruses.",
  "Linkin Park": "Californian rock innovators blending nu-metal guitars, electronic textures, and emotive vocals.",
  "Arctic Monkeys": "Sheffield indie-rock outfit celebrated for razor-sharp lyricism and desert-noir riffs.",
  "The Neighbourhood": "California alt-rock group recognized for monochrome moods and hazy synth-guitar hooks.",
  "OneRepublic": "Colorado pop-rock band built around soaring string arrangements and kinetic percussion.",
  "BTS": "Seven-member South Korean powerhouse uniting crisp choreography, rap, and global pop anthems.",
  "BLACKPINK": "Seoul quartet blending fierce hip-hop drops with explosive stadium pop production.",
  "PSY": "South Korean entertainer whose high-energy dance tracks sparked worldwide viral moments.",
  "NewJeans": "K-pop group redefining modern pop with UK garage rhythms and effortless Y2K R&B grooves.",
  "Stromae": "Belgian auteur pairing French chanson storytelling with sharp electronic house beats.",
  "Sezen Aksu": "Legendary Turkish singer-songwriter revered as the 'Little Sparrow' of Istanbul pop.",
  "Tarkan": "Iconic Turkish pop star blending Anatolian rhythms with sleek Mediterranean dance production.",
  "Miyagi & Andy Panda": "Vladikavkaz hip-hop duo celebrated for deep reggae-infused flows and atmospheric production.",
  "JONY": "Melodic pop and R&B vocalist known for emotive ballads and soaring Eastern-tinged hooks.",
  "HammAli & Navai": "Chart-topping duo delivering heartfelt lyrical rap and late-night club ballads.",
  "Jah Khalib": "Kazakhstan-born producer and rapper fusing soulful R&B melodies with sharp hip-hop beats.",
  "Konsta": "Tashkent hip-hop artist known for socially conscious Uzbek lyricism and atmospheric beats.",
  "Shoxrux": "Uzbek pop and rap pioneer blending modern urban rhythms with memorable regional hooks.",
  "Shahzoda": "Beloved Uzbek pop vocalist celebrated for radiant melodies and cross-regional hits.",
  "Yulduz Usmonova": "Legendary Prima Donna of Uzbek music whose voice bridges classical tradition and modern pop.",
  "SZA": "Grammy-winning R&B storyteller mixing neo-soul harmonies with candid contemporary production.",
  "Frank Ocean": "Visionary R&B songwriter famed for atmospheric arrangements and poetic minimalism.",
  "Tame Impala": "Australian psychedelic project crafting kaleidoscopic synths, phaser guitars, and disco drums.",
  "Lana Del Rey": "Cinematic alt-pop songwriter steeped in orchestral strings and vintage Americana.",
  "Miles Davis": "Pioneering jazz trumpeter and bandleader behind modal jazz and cool-era masterpieces.",
  "Norah Jones": "Warm-toned jazz-pop pianist and vocalist known for intimate acoustic songwriting.",
  "Ludovico Einaudi": "Italian composer whose minimalist solo piano pieces captivate listeners worldwide.",
  "Hans Zimmer": "Academy Award-winning film composer blending sweeping orchestras with modular synthesizers.",
  "Amr Diab": "Egyptian superstar uniting Mediterranean pop arrangements with timeless Arabic percussion.",
  "Nancy Ajram": "Lebanese pop icon celebrated for joyful Levantine melodies and unmistakable charm.",
};

// Compact tuple schema: [title, artist, album, year, durationSec, genre, popularity]
const RAW_SONGS = [
  // The Weeknd (8)
  ["Blinding Lights", "The Weeknd", "After Hours", 2020, 200, "Pop", 99],
  ["Starboy", "The Weeknd", "Starboy", 2016, 230, "Pop", 96],
  ["Save Your Tears", "The Weeknd", "After Hours", 2020, 215, "Pop", 95],
  ["The Hills", "The Weeknd", "Beauty Behind the Madness", 2015, 242, "R&B", 93],
  ["Can't Feel My Face", "The Weeknd", "Beauty Behind the Madness", 2015, 213, "Pop", 91],
  ["After Hours", "The Weeknd", "After Hours", 2020, 361, "R&B", 90],
  ["Die For You", "The Weeknd", "Starboy", 2016, 260, "R&B", 94],
  ["Call Out My Name", "The Weeknd", "My Dear Melancholy,", 2018, 228, "R&B", 91],

  // Taylor Swift (8)
  ["Cruel Summer", "Taylor Swift", "Lover", 2019, 178, "Pop", 98],
  ["Anti-Hero", "Taylor Swift", "Midnights", 2022, 200, "Pop", 96],
  ["Blank Space", "Taylor Swift", "1989", 2014, 231, "Pop", 95],
  ["Shake It Off", "Taylor Swift", "1989", 2014, 219, "Pop", 93],
  ["Love Story", "Taylor Swift", "Fearless", 2008, 235, "Pop", 92],
  ["Style", "Taylor Swift", "1989", 2014, 231, "Pop", 90],
  ["cardigan", "Taylor Swift", "folklore", 2020, 239, "Indie", 91],
  ["Lover", "Taylor Swift", "Lover", 2019, 221, "Pop", 90],

  // Billie Eilish (7)
  ["bad guy", "Billie Eilish", "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?", 2019, 194, "Pop", 96],
  ["BIRDS OF A FEATHER", "Billie Eilish", "HIT ME HARD AND SOFT", 2024, 210, "Pop", 98],
  ["lovely", "Billie Eilish", "13 Reasons Why (Season 2)", 2018, 200, "Indie", 95],
  ["Happier Than Ever", "Billie Eilish", "Happier Than Ever", 2021, 298, "Pop", 92],
  ["everything i wanted", "Billie Eilish", "everything i wanted", 2019, 245, "Indie", 91],
  ["ocean eyes", "Billie Eilish", "dont smile at me", 2017, 200, "Indie", 90],
  ["when the party's over", "Billie Eilish", "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?", 2019, 196, "Indie", 89],

  // Ariana Grande (6)
  ["7 rings", "Ariana Grande", "thank u, next", 2019, 178, "Pop", 94],
  ["thank u, next", "Ariana Grande", "thank u, next", 2019, 207, "Pop", 93],
  ["Into You", "Ariana Grande", "Dangerous Woman", 2016, 244, "Pop", 91],
  ["positions", "Ariana Grande", "Positions", 2020, 172, "R&B", 90],
  ["no tears left to cry", "Ariana Grande", "Sweetener", 2018, 205, "Pop", 91],
  ["we can't be friends (wait for your love)", "Ariana Grande", "eternal sunshine", 2024, 228, "Pop", 94],

  // Justin Bieber (6)
  ["Peaches", "Justin Bieber", "Justice", 2021, 198, "Pop", 93],
  ["Sorry", "Justin Bieber", "Purpose", 2015, 200, "Pop", 94],
  ["Love Yourself", "Justin Bieber", "Purpose", 2015, 233, "Pop", 93],
  ["Ghost", "Justin Bieber", "Justice", 2021, 153, "Pop", 91],
  ["What Do You Mean?", "Justin Bieber", "Purpose", 2015, 205, "Pop", 89],
  ["Baby", "Justin Bieber", "My World 2.0", 2010, 214, "Pop", 88],

  // Ed Sheeran (6)
  ["Shape of You", "Ed Sheeran", "Divide", 2017, 233, "Pop", 97],
  ["Perfect", "Ed Sheeran", "Divide", 2017, 263, "Pop", 96],
  ["Thinking Out Loud", "Ed Sheeran", "x", 2014, 281, "Pop", 93],
  ["Shivers", "Ed Sheeran", "=", 2021, 207, "Pop", 91],
  ["Bad Habits", "Ed Sheeran", "=", 2021, 230, "Pop", 92],
  ["Photograph", "Ed Sheeran", "x", 2014, 258, "Pop", 91],

  // Dua Lipa (6)
  ["Levitating", "Dua Lipa", "Future Nostalgia", 2020, 203, "Pop", 96],
  ["Don't Start Now", "Dua Lipa", "Future Nostalgia", 2020, 183, "Pop", 95],
  ["New Rules", "Dua Lipa", "Dua Lipa", 2017, 209, "Pop", 92],
  ["Physical", "Dua Lipa", "Future Nostalgia", 2020, 193, "Pop", 90],
  ["Houdini", "Dua Lipa", "Radical Optimism", 2024, 186, "Pop", 91],
  ["Dance The Night", "Dua Lipa", "Barbie The Album", 2023, 176, "Pop", 93],

  // Bruno Mars (6)
  ["Locked Out of Heaven", "Bruno Mars", "Unorthodox Jukebox", 2012, 233, "Pop", 94],
  ["That's What I Like", "Bruno Mars", "24K Magic", 2016, 206, "R&B", 95],
  ["Just the Way You Are", "Bruno Mars", "Doo-Wops & Hooligans", 2010, 220, "Pop", 93],
  ["24K Magic", "Bruno Mars", "24K Magic", 2016, 226, "Pop", 92],
  ["Grenade", "Bruno Mars", "Doo-Wops & Hooligans", 2010, 222, "Pop", 90],
  ["When I Was Your Man", "Bruno Mars", "Unorthodox Jukebox", 2012, 213, "Pop", 94],

  // Rihanna (6)
  ["Diamonds", "Rihanna", "Unapologetic", 2012, 225, "Pop", 94],
  ["Umbrella", "Rihanna", "Good Girl Gone Bad", 2007, 275, "Pop", 95],
  ["We Found Love", "Rihanna", "Talk That Talk", 2011, 215, "Electronic", 94],
  ["Love on the Brain", "Rihanna", "ANTI", 2016, 224, "R&B", 92],
  ["Work", "Rihanna", "ANTI", 2016, 219, "R&B", 91],
  ["Only Girl (In the World)", "Rihanna", "Loud", 2010, 235, "Pop", 89],

  // Adele (5)
  ["Rolling in the Deep", "Adele", "21", 2011, 228, "Pop", 95],
  ["Someone Like You", "Adele", "21", 2011, 285, "Pop", 94],
  ["Hello", "Adele", "25", 2015, 295, "Pop", 93],
  ["Easy On Me", "Adele", "30", 2021, 224, "Pop", 92],
  ["Skyfall", "Adele", "Skyfall", 2012, 286, "Pop", 91],

  // Harry Styles (5)
  ["As It Was", "Harry Styles", "Harry's House", 2022, 167, "Pop", 97],
  ["Watermelon Sugar", "Harry Styles", "Fine Line", 2019, 174, "Pop", 94],
  ["Adore You", "Harry Styles", "Fine Line", 2019, 207, "Pop", 91],
  ["Sign of the Times", "Harry Styles", "Harry Styles", 2017, 340, "Rock", 91],
  ["Late Night Talking", "Harry Styles", "Harry's House", 2022, 177, "Pop", 89],

  // Lady Gaga (5)
  ["Bad Romance", "Lady Gaga", "The Fame Monster", 2009, 294, "Pop", 94],
  ["Shallow", "Lady Gaga", "A Star Is Born", 2018, 215, "Pop", 95],
  ["Poker Face", "Lady Gaga", "The Fame", 2008, 237, "Pop", 93],
  ["Rain On Me", "Lady Gaga", "Chromatica", 2020, 182, "Pop", 90],
  ["Judas", "Lady Gaga", "Born This Way", 2011, 249, "Pop", 89],

  // Miley Cyrus (4)
  ["Flowers", "Miley Cyrus", "Endless Summer Vacation", 2023, 200, "Pop", 97],
  ["Wrecking Ball", "Miley Cyrus", "Bangerz", 2013, 221, "Pop", 91],
  ["Midnight Sky", "Miley Cyrus", "Plastic Hearts", 2020, 223, "Pop", 89],
  ["Angels Like You", "Miley Cyrus", "Plastic Hearts", 2020, 196, "Rock", 91],

  // Olivia Rodrigo (4)
  ["drivers license", "Olivia Rodrigo", "SOUR", 2021, 242, "Pop", 95],
  ["good 4 u", "Olivia Rodrigo", "SOUR", 2021, 178, "Rock", 94],
  ["vampire", "Olivia Rodrigo", "GUTS", 2023, 219, "Pop", 93],
  ["deja vu", "Olivia Rodrigo", "SOUR", 2021, 215, "Indie", 92],

  // Sabrina Carpenter (4)
  ["Espresso", "Sabrina Carpenter", "Short n' Sweet", 2024, 175, "Pop", 98],
  ["Please Please Please", "Sabrina Carpenter", "Short n' Sweet", 2024, 186, "Pop", 96],
  ["Nonsense", "Sabrina Carpenter", "emails i can't send", 2022, 163, "Pop", 91],
  ["Feather", "Sabrina Carpenter", "emails i can't send fwd:", 2023, 185, "Pop", 92],

  // Drake (7)
  ["God's Plan", "Drake", "Scorpion", 2018, 198, "Hip-Hop", 96],
  ["One Dance", "Drake", "Views", 2016, 173, "Hip-Hop", 97],
  ["Hotline Bling", "Drake", "Views", 2016, 267, "R&B", 93],
  ["Passionfruit", "Drake", "More Life", 2017, 298, "R&B", 92],
  ["In My Feelings", "Drake", "Scorpion", 2018, 217, "Hip-Hop", 91],
  ["Jimmy Cooks", "Drake", "Honestly, Nevermind", 2022, 218, "Rap", 92],
  ["Laugh Now Cry Later", "Drake", "Laugh Now Cry Later", 2020, 261, "Hip-Hop", 90],

  // Eminem (7)
  ["Lose Yourself", "Eminem", "8 Mile", 2002, 326, "Rap", 97],
  ["Without Me", "Eminem", "The Eminem Show", 2002, 290, "Rap", 95],
  ["Mockingbird", "Eminem", "Encore", 2004, 250, "Rap", 96],
  ["Rap God", "Eminem", "The Marshall Mathers LP 2", 2013, 363, "Rap", 93],
  ["The Real Slim Shady", "Eminem", "The Marshall Mathers LP", 2000, 284, "Rap", 94],
  ["Love The Way You Lie", "Eminem", "Recovery", 2010, 263, "Hip-Hop", 94],
  ["Till I Collapse", "Eminem", "The Eminem Show", 2002, 297, "Rap", 95],

  // Travis Scott (6)
  ["SICKO MODE", "Travis Scott", "ASTROWORLD", 2018, 312, "Hip-Hop", 96],
  ["goosebumps", "Travis Scott", "Birds in the Trap Sing McKnight", 2016, 243, "Hip-Hop", 95],
  ["FE!N", "Travis Scott", "UTOPIA", 2023, 191, "Rap", 97],
  ["HIGHEST IN THE ROOM", "Travis Scott", "JACKBOYS", 2019, 175, "Hip-Hop", 93],
  ["BUTTERFLY EFFECT", "Travis Scott", "ASTROWORLD", 2018, 190, "Hip-Hop", 92],
  ["Antidote", "Travis Scott", "Rodeo", 2015, 262, "Rap", 90],

  // Kendrick Lamar (6)
  ["HUMBLE.", "Kendrick Lamar", "DAMN.", 2017, 177, "Rap", 96],
  ["Not Like Us", "Kendrick Lamar", "Not Like Us", 2024, 274, "Rap", 98],
  ["Money Trees", "Kendrick Lamar", "good kid, m.A.A.d city", 2012, 386, "Rap", 95],
  ["DNA.", "Kendrick Lamar", "DAMN.", 2017, 185, "Rap", 93],
  ["Alright", "Kendrick Lamar", "To Pimp a Butterfly", 2015, 219, "Rap", 91],
  ["Swimming Pools (Drank)", "Kendrick Lamar", "good kid, m.A.A.d city", 2012, 313, "Hip-Hop", 92],

  // Kanye West (6)
  ["Stronger", "Kanye West", "Graduation", 2007, 311, "Hip-Hop", 95],
  ["Heartless", "Kanye West", "808s & Heartbreak", 2008, 211, "Hip-Hop", 94],
  ["Flashing Lights", "Kanye West", "Graduation", 2007, 237, "Hip-Hop", 94],
  ["Gold Digger", "Kanye West", "Late Registration", 2005, 207, "Hip-Hop", 93],
  ["Runaway", "Kanye West", "My Beautiful Dark Twisted Fantasy", 2010, 547, "Rap", 93],
  ["Bound 2", "Kanye West", "Yeezus", 2013, 229, "Hip-Hop", 91],

  // Post Malone (6)
  ["Circles", "Post Malone", "Hollywood's Bleeding", 2019, 215, "Pop", 96],
  ["Sunflower", "Post Malone", "Spider-Man: Into the Spider-Verse", 2018, 158, "Hip-Hop", 97],
  ["rockstar", "Post Malone", "beerbongs & bentleys", 2018, 218, "Hip-Hop", 95],
  ["Congratulations", "Post Malone", "Stoney", 2016, 220, "Hip-Hop", 93],
  ["Better Now", "Post Malone", "beerbongs & bentleys", 2018, 231, "Pop", 92],
  ["Chemical", "Post Malone", "AUSTIN", 2023, 184, "Pop", 89],

  // 50 Cent (4)
  ["In Da Club", "50 Cent", "Get Rich or Die Tryin'", 2003, 193, "Rap", 95],
  ["Candy Shop", "50 Cent", "The Massacre", 2005, 209, "Hip-Hop", 92],
  ["Many Men (Wish Death)", "50 Cent", "Get Rich or Die Tryin'", 2003, 256, "Rap", 91],
  ["P.I.M.P.", "50 Cent", "Get Rich or Die Tryin'", 2003, 249, "Rap", 90],

  // Juice WRLD (4)
  ["Lucid Dreams", "Juice WRLD", "Goodbye & Good Riddance", 2018, 239, "Hip-Hop", 95],
  ["Robbery", "Juice WRLD", "Death Race for Love", 2019, 240, "Hip-Hop", 92],
  ["Wishing Well", "Juice WRLD", "Legends Never Die", 2020, 194, "Hip-Hop", 90],
  ["All Girls Are The Same", "Juice WRLD", "Goodbye & Good Riddance", 2018, 165, "Rap", 92],

  // XXXTentacion (4)
  ["SAD!", "XXXTentacion", "?", 2018, 166, "Hip-Hop", 94],
  ["Jocelyn Flores", "XXXTentacion", "17", 2017, 119, "Hip-Hop", 93],
  ["Moonlight", "XXXTentacion", "?", 2018, 135, "Hip-Hop", 93],
  ["Everybody Dies in Their Nightmares", "XXXTentacion", "17", 2017, 95, "Rap", 90],

  // Snoop Dogg (4)
  ["Gin and Juice", "Snoop Dogg", "Doggystyle", 1993, 211, "Rap", 91],
  ["Drop It Like It's Hot", "Snoop Dogg", "R&G (Rhythm & Gangsta)", 2004, 266, "Hip-Hop", 92],
  ["Young, Wild & Free", "Snoop Dogg", "Mac & Devin Go to High School", 2011, 207, "Hip-Hop", 93],
  ["Who Am I (What's My Name)?", "Snoop Dogg", "Doggystyle", 1993, 246, "Rap", 89],

  // Alan Walker (5)
  ["Faded", "Alan Walker", "Different World", 2015, 212, "Electronic", 96],
  ["Alone", "Alan Walker", "Different World", 2016, 161, "Electronic", 91],
  ["Darkside", "Alan Walker", "Different World", 2018, 211, "Electronic", 90],
  ["The Spectre", "Alan Walker", "World of Walker", 2017, 193, "Electronic", 89],
  ["On My Way", "Alan Walker", "Live Fast", 2019, 193, "Electronic", 90],

  // David Guetta (5)
  ["Titanium", "David Guetta", "Nothing but the Beat", 2011, 245, "Electronic", 95],
  ["I'm Good (Blue)", "David Guetta", "I'm Good (Blue)", 2022, 175, "Electronic", 94],
  ["Hey Mama", "David Guetta", "Listen", 2014, 192, "Electronic", 91],
  ["Memories", "David Guetta", "One Love", 2009, 210, "Electronic", 92],
  ["When Love Takes Over", "David Guetta", "One Love", 2009, 191, "Electronic", 89],

  // Calvin Harris (5)
  ["Summer", "Calvin Harris", "Motion", 2014, 222, "Electronic", 94],
  ["Feel So Close", "Calvin Harris", "18 Months", 2011, 206, "Electronic", 92],
  ["One Kiss", "Calvin Harris", "One Kiss", 2018, 214, "Electronic", 95],
  ["This Is What You Came For", "Calvin Harris", "This Is What You Came For", 2016, 222, "Electronic", 93],
  ["Slide", "Calvin Harris", "Funk Wav Bounces Vol. 1", 2017, 230, "Electronic", 90],

  // Marshmello (4)
  ["Happier", "Marshmello", "Happier", 2018, 214, "Electronic", 94],
  ["Alone", "Marshmello", "Joytime", 2016, 273, "Electronic", 91],
  ["Silence", "Marshmello", "Silence", 2017, 180, "Electronic", 92],
  ["FRIENDS", "Marshmello", "Speak Your Mind", 2018, 202, "Pop", 91],

  // Avicii (5)
  ["Wake Me Up", "Avicii", "True", 2013, 247, "Electronic", 97],
  ["Levels", "Avicii", "Levels", 2011, 198, "Electronic", 94],
  ["Waiting For Love", "Avicii", "Stories", 2015, 230, "Electronic", 93],
  ["The Nights", "Avicii", "The Days / Nights", 2014, 176, "Electronic", 95],
  ["Hey Brother", "Avicii", "True", 2013, 255, "Electronic", 91],

  // Martin Garrix (4)
  ["Animals", "Martin Garrix", "Animals", 2013, 304, "Electronic", 93],
  ["Scared to Be Lonely", "Martin Garrix", "Scared to Be Lonely", 2017, 220, "Electronic", 92],
  ["In the Name of Love", "Martin Garrix", "In the Name of Love", 2016, 195, "Electronic", 92],
  ["High On Life", "Martin Garrix", "High On Life", 2018, 230, "Electronic", 89],

  // Kygo (4)
  ["Firestone", "Kygo", "Cloud Nine", 2014, 273, "Electronic", 92],
  ["Stole the Show", "Kygo", "Cloud Nine", 2015, 222, "Electronic", 91],
  ["It Ain't Me", "Kygo", "Stargazing", 2017, 220, "Electronic", 93],
  ["Higher Love", "Kygo", "Golden Hour", 2019, 228, "Electronic", 90],

  // Imagine Dragons (6)
  ["Believer", "Imagine Dragons", "Evolve", 2017, 204, "Rock", 97],
  ["Thunder", "Imagine Dragons", "Evolve", 2017, 187, "Rock", 95],
  ["Radioactive", "Imagine Dragons", "Night Visions", 2012, 186, "Rock", 94],
  ["Demons", "Imagine Dragons", "Night Visions", 2012, 177, "Rock", 94],
  ["Enemy", "Imagine Dragons", "Mercury - Act 1", 2021, 173, "Rock", 93],
  ["Bones", "Imagine Dragons", "Mercury - Acts 1 & 2", 2022, 165, "Rock", 92],

  // Coldplay (6)
  ["Viva La Vida", "Coldplay", "Viva la Vida or Death and All His Friends", 2008, 242, "Rock", 96],
  ["Yellow", "Coldplay", "Parachutes", 2000, 266, "Rock", 96],
  ["Fix You", "Coldplay", "X&Y", 2005, 295, "Rock", 94],
  ["The Scientist", "Coldplay", "A Rush of Blood to the Head", 2002, 309, "Rock", 94],
  ["A Sky Full of Stars", "Coldplay", "Ghost Stories", 2014, 267, "Pop", 93],
  ["Clocks", "Coldplay", "A Rush of Blood to the Head", 2002, 307, "Rock", 92],

  // Linkin Park (6)
  ["In the End", "Linkin Park", "Hybrid Theory", 2000, 216, "Rock", 97],
  ["Numb", "Linkin Park", "Meteora", 2003, 187, "Rock", 96],
  ["Crawling", "Linkin Park", "Hybrid Theory", 2000, 209, "Rock", 91],
  ["Faint", "Linkin Park", "Meteora", 2003, 162, "Rock", 92],
  ["What I've Done", "Linkin Park", "Minutes to Midnight", 2007, 205, "Rock", 93],
  ["Breaking the Habit", "Linkin Park", "Meteora", 2003, 196, "Rock", 90],

  // Arctic Monkeys (5)
  ["Do I Wanna Know?", "Arctic Monkeys", "AM", 2013, 272, "Rock", 96],
  ["505", "Arctic Monkeys", "Favourite Worst Nightmare", 2007, 253, "Indie", 95],
  ["R U Mine?", "Arctic Monkeys", "AM", 2013, 201, "Rock", 92],
  ["Why'd You Only Call Me When You're High?", "Arctic Monkeys", "AM", 2013, 161, "Indie", 93],
  ["I Wanna Be Yours", "Arctic Monkeys", "AM", 2013, 183, "Indie", 96],

  // The Neighbourhood (4)
  ["Sweater Weather", "The Neighbourhood", "I Love You.", 2013, 240, "Indie", 97],
  ["Daddy Issues", "The Neighbourhood", "Wiped Out!", 2015, 260, "Indie", 94],
  ["Softcore", "The Neighbourhood", "Hard to Imagine the Neighbourhood Ever Changing", 2018, 206, "Indie", 92],
  ["Afraid", "The Neighbourhood", "I Love You.", 2013, 251, "Rock", 89],

  // OneRepublic (4)
  ["Counting Stars", "OneRepublic", "Native", 2013, 257, "Pop", 96],
  ["Apologize", "OneRepublic", "Dreaming Out Loud", 2007, 208, "Rock", 91],
  ["Secrets", "OneRepublic", "Waking Up", 2009, 224, "Rock", 89],
  ["I Ain't Worried", "OneRepublic", "Top Gun: Maverick", 2022, 148, "Pop", 93],

  // BTS (5)
  ["Dynamite", "BTS", "BE", 2020, 199, "K-Pop", 96],
  ["Butter", "BTS", "Butter", 2021, 164, "K-Pop", 94],
  ["Boy With Luv", "BTS", "Map of the Soul: Persona", 2019, 229, "K-Pop", 93],
  ["Spring Day", "BTS", "You Never Walk Alone", 2017, 274, "K-Pop", 91],
  ["FAKE LOVE", "BTS", "Love Yourself: Tear", 2018, 242, "K-Pop", 92],

  // BLACKPINK (5)
  ["DDU-DU DDU-DU", "BLACKPINK", "SQUARE UP", 2018, 209, "K-Pop", 94],
  ["Kill This Love", "BLACKPINK", "KILL THIS LOVE", 2019, 189, "K-Pop", 93],
  ["How You Like That", "BLACKPINK", "THE ALBUM", 2020, 181, "K-Pop", 95],
  ["Pink Venom", "BLACKPINK", "BORN PINK", 2022, 186, "K-Pop", 92],
  ["Shut Down", "BLACKPINK", "BORN PINK", 2022, 175, "K-Pop", 91],

  // PSY & NewJeans (5)
  ["Gangnam Style", "PSY", "Psy 6 (Six Rules), Pt. 1", 2012, 219, "K-Pop", 95],
  ["Gentleman", "PSY", "Gentleman", 2013, 194, "K-Pop", 88],
  ["Super Shy", "NewJeans", "Get Up", 2023, 154, "K-Pop", 93],
  ["Hype Boy", "NewJeans", "New Jeans", 2022, 179, "K-Pop", 92],
  ["OMG", "NewJeans", "OMG", 2023, 212, "K-Pop", 93],

  // Stromae (4)
  ["Alors on danse", "Stromae", "Cheese", 2009, 206, "Electronic", 94],
  ["Papaoutai", "Stromae", "Racine carrée", 2013, 232, "Electronic", 93],
  ["Formidable", "Stromae", "Racine carrée", 2013, 213, "Indie", 90],
  ["Tous les mêmes", "Stromae", "Racine carrée", 2013, 213, "Pop", 89],

  // Turkish Music: Sezen Aksu & Tarkan (8)
  ["Tükeneceğiz", "Sezen Aksu", "Sen Ağlama", 1984, 258, "Turkish Music", 89],
  ["Gülümse", "Sezen Aksu", "Gülümse", 1991, 304, "Turkish Music", 91],
  ["Keskin Bıçak", "Sezen Aksu", "Deliveren", 2000, 294, "Turkish Music", 88],
  ["Farkındayım", "Sezen Aksu", "Bahane", 2005, 251, "Turkish Music", 87],
  ["Şımarık", "Tarkan", "Ölürüm Sana", 1997, 234, "Turkish Music", 93],
  ["Dudu", "Tarkan", "Dudu", 2003, 274, "Turkish Music", 92],
  ["Kuzu Kuzu", "Tarkan", "Karma", 2001, 233, "Turkish Music", 91],
  ["Yolla", "Tarkan", "10", 2017, 261, "Turkish Music", 89],

  // Russian Music: Miyagi & Andy Panda, JONY, HammAli & Navai, Jah Khalib (17)
  ["Kosandra", "Miyagi & Andy Panda", "YAMAKASI", 2020, 222, "Russian Music", 94],
  ["Minor", "Miyagi & Andy Panda", "YAMAKASI", 2020, 175, "Russian Music", 95],
  ["Tamada", "Miyagi & Andy Panda", "Hajime, Pt. 3", 2018, 224, "Russian Music", 91],
  ["Captain", "Miyagi & Andy Panda", "Captain", 2018, 218, "Russian Music", 90],
  ["Patron", "Miyagi & Andy Panda", "Hattori", 2022, 189, "Russian Music", 92],
  ["Kometa", "JONY", "Spisok tvoikh mysley", 2019, 160, "Russian Music", 94],
  ["Love Your Voice", "JONY", "Spisok tvoikh mysley", 2019, 149, "Russian Music", 92],
  ["Alleya", "JONY", "Spisok tvoikh mysley", 2019, 146, "Russian Music", 90],
  ["Titry", "JONY", "Nebesnye rozy", 2021, 184, "Russian Music", 89],
  ["Ptichka", "HammAli & Navai", "Kogda khoroshomu cheloveku plokho", 2021, 168, "Russian Music", 93],
  ["Pryatki", "HammAli & Navai", "JANAVI", 2018, 171, "Russian Music", 91],
  ["Pustite menya na tancpol", "HammAli & Navai", "JANAVI", 2018, 241, "Russian Music", 92],
  ["Devochka - voyna", "HammAli & Navai", "JANAVI", 2018, 173, "Russian Music", 90],
  ["Medina", "Jah Khalib", "E.G.O", 2018, 244, "Russian Music", 93],
  ["Leyla", "Jah Khalib", "Esli che, ya Baha", 2016, 229, "Russian Music", 92],
  ["Sozvezdie Angela", "Jah Khalib", "Esli che, ya Baha", 2016, 232, "Russian Music", 90],
  ["Mamacita", "Jah Khalib", "Esli che, ya Baha", 2016, 207, "Russian Music", 88],

  // Uzbek Music: Konsta, Shoxrux, Shahzoda, Yulduz Usmonova (16)
  ["Odamlar nima deydi", "Konsta", "Odamlar nima deydi", 2023, 214, "Uzbek Music", 93],
  ["Havo", "Konsta", "Insonlar", 2022, 196, "Uzbek Music", 91],
  ["Gulim", "Konsta", "Insonlar", 2022, 205, "Uzbek Music", 90],
  ["Qahramonlar", "Konsta", "Qahramonlar", 2023, 220, "Uzbek Music", 89],
  ["Balandda", "Shoxrux", "Balandda", 2006, 236, "Uzbek Music", 91],
  ["Yoroney", "Shoxrux", "Bolaligim", 2007, 224, "Uzbek Music", 90],
  ["Hayolimda", "Shoxrux", "Bolaligim", 2007, 218, "Uzbek Music", 88],
  ["Ketma", "Shoxrux", "Ketma", 2010, 230, "Uzbek Music", 87],
  ["Kerak emas", "Shahzoda", "Kerak emas", 2004, 228, "Uzbek Music", 92],
  ["Chicco", "Shahzoda", "Sevgi", 2012, 214, "Uzbek Music", 91],
  ["Hayot ayt", "Shahzoda", "Hayot ayt", 2011, 239, "Uzbek Music", 90],
  ["Qaynona", "Shahzoda", "Baxt bo'ladi", 2009, 206, "Uzbek Music", 88],
  ["Dunyo", "Yulduz Usmonova", "Dunyo", 2000, 265, "Uzbek Music", 93],
  ["Xasta bo'lma", "Yulduz Usmonova", "Yulduz", 2015, 252, "Uzbek Music", 91],
  ["Sevgi", "Yulduz Usmonova", "Men seni sevaman", 2018, 244, "Uzbek Music", 89],
  ["Muhabbat", "Yulduz Usmonova", "Muhabbat", 2016, 260, "Uzbek Music", 90],

  // R&B & Indie: SZA, Frank Ocean, Tame Impala, Lana Del Rey (16)
  ["Kill Bill", "SZA", "SOS", 2022, 153, "R&B", 96],
  ["Snooze", "SZA", "SOS", 2022, 201, "R&B", 95],
  ["Good Days", "SZA", "SOS", 2020, 279, "R&B", 92],
  ["The Weekend", "SZA", "Ctrl", 2017, 272, "R&B", 91],
  ["Pink + White", "Frank Ocean", "Blonde", 2016, 184, "R&B", 94],
  ["Thinkin Bout You", "Frank Ocean", "channel ORANGE", 2012, 200, "R&B", 93],
  ["Nights", "Frank Ocean", "Blonde", 2016, 307, "R&B", 92],
  ["Chanel", "Frank Ocean", "Chanel", 2017, 210, "R&B", 91],
  ["The Less I Know The Better", "Tame Impala", "Currents", 2015, 216, "Indie", 96],
  ["Borderline", "Tame Impala", "The Slow Rush", 2020, 237, "Indie", 93],
  ["Let It Happen", "Tame Impala", "Currents", 2015, 467, "Indie", 92],
  ["Elephant", "Tame Impala", "Lonerism", 2012, 211, "Rock", 89],
  ["Summertime Sadness", "Lana Del Rey", "Born to Die", 2012, 265, "Indie", 96],
  ["Young and Beautiful", "Lana Del Rey", "The Great Gatsby", 2013, 236, "Indie", 94],
  ["Video Games", "Lana Del Rey", "Born to Die", 2012, 282, "Indie", 92],
  ["West Coast", "Lana Del Rey", "Ultraviolence", 2014, 256, "Indie", 91],

  // Jazz & Classical: Miles Davis, Norah Jones, Ludovico Einaudi, Hans Zimmer (15)
  ["So What", "Miles Davis", "Kind of Blue", 1959, 562, "Jazz", 90],
  ["Blue in Green", "Miles Davis", "Kind of Blue", 1959, 327, "Jazz", 88],
  ["Freddie Freeloader", "Miles Davis", "Kind of Blue", 1959, 586, "Jazz", 87],
  ["All Blues", "Miles Davis", "Kind of Blue", 1959, 693, "Jazz", 86],
  ["Don't Know Why", "Norah Jones", "Come Away With Me", 2002, 186, "Jazz", 91],
  ["Come Away With Me", "Norah Jones", "Come Away With Me", 2002, 198, "Jazz", 90],
  ["Sunrise", "Norah Jones", "Feels Like Home", 2004, 200, "Jazz", 88],
  ["Nuvole Bianche", "Ludovico Einaudi", "Una Mattina", 2004, 357, "Classical", 93],
  ["Experience", "Ludovico Einaudi", "In a Time Lapse", 2013, 315, "Classical", 94],
  ["Una Mattina", "Ludovico Einaudi", "Una Mattina", 2004, 204, "Classical", 90],
  ["Divenire", "Ludovico Einaudi", "Divenire", 2006, 402, "Classical", 89],
  ["Time", "Hans Zimmer", "Inception", 2010, 275, "Classical", 94],
  ["Cornfield Chase", "Hans Zimmer", "Interstellar", 2014, 126, "Classical", 95],
  ["Day One", "Hans Zimmer", "Interstellar", 2014, 199, "Classical", 91],
  ["Now We Are Free", "Hans Zimmer", "Gladiator", 2000, 254, "Classical", 92],

  // Arabic Music: Amr Diab & Nancy Ajram (7)
  ["Tamally Maak", "Amr Diab", "Tamally Maak", 2000, 268, "Arabic Music", 93],
  ["Nour El Ein", "Amr Diab", "Nour El Ein", 1996, 305, "Arabic Music", 92],
  ["El Alem Allah", "Amr Diab", "Tamally Maak", 2000, 242, "Arabic Music", 89],
  ["Amarain", "Amr Diab", "Amarain", 1999, 258, "Arabic Music", 88],
  ["Ya Tabtab Wa Dalla", "Nancy Ajram", "Ya Tabtab... Wa Dalla", 2006, 259, "Arabic Music", 91],
  ["Ah W Noss", "Nancy Ajram", "Ah W Noss", 2004, 232, "Arabic Music", 90],
  ["Enta Eih", "Nancy Ajram", "Ah W Noss", 2004, 298, "Arabic Music", 92],
];

const VERIFIED_ARTIST_PORTRAITS = {
  "The Weeknd": "https://cdn-images.dzcdn.net/images/artist/581693b4724a7fcfa754455101e13a44/500x500-000000-80-0-0.jpg",
  "Taylor Swift": "https://cdn-images.dzcdn.net/images/artist/cc2495870fe1a792ad0cdb05501ad5ec/500x500-000000-80-0-0.jpg",
  "Billie Eilish": "https://cdn-images.dzcdn.net/images/artist/8eab1a9a644889aabaca1e193e05f984/500x500-000000-80-0-0.jpg",
  "Ariana Grande": "https://cdn-images.dzcdn.net/images/artist/721d8fab84b315502de422b8d0901509/500x500-000000-80-0-0.jpg",
  "Justin Bieber": "https://cdn-images.dzcdn.net/images/artist/fe097f693cebf1f882e3da79e99e3bf9/500x500-000000-80-0-0.jpg",
  "Ed Sheeran": "https://cdn-images.dzcdn.net/images/artist/d6bb84390641d8ae9118228d9544e53d/500x500-000000-80-0-0.jpg",
  "Dua Lipa": "https://cdn-images.dzcdn.net/images/artist/877872aaf75694f11d53c318700ab2b5/500x500-000000-80-0-0.jpg",
  "Bruno Mars": "https://cdn-images.dzcdn.net/images/artist/90f0b5b11df4f87ee878f38569b5995b/500x500-000000-80-0-0.jpg",
  "Rihanna": "https://cdn-images.dzcdn.net/images/artist/f1e0faccaa97f65a505dc42d33236c99/500x500-000000-80-0-0.jpg",
  "Adele": "https://cdn-images.dzcdn.net/images/artist/36375832e640b98193b6df6519f7e13f/500x500-000000-80-0-0.jpg",
  "Harry Styles": "https://cdn-images.dzcdn.net/images/artist/1151dba9b3edc0633adf35b64c21713f/500x500-000000-80-0-0.jpg",
  "Lady Gaga": "https://cdn-images.dzcdn.net/images/artist/7565262f7661b0d762621a8d69ba6f49/500x500-000000-80-0-0.jpg",
  "Miley Cyrus": "https://cdn-images.dzcdn.net/images/artist/fbf2cc06f54eb5d925983be756289836/500x500-000000-80-0-0.jpg",
  "Olivia Rodrigo": "https://cdn-images.dzcdn.net/images/artist/2c9e480317183c037eaebcd7ba96daf4/500x500-000000-80-0-0.jpg",
  "Sabrina Carpenter": "https://cdn-images.dzcdn.net/images/artist/4a9cdc7737e2a0e59b4917b47884b859/500x500-000000-80-0-0.jpg",
  "Drake": "https://cdn-images.dzcdn.net/images/artist/2d61cfa7e8f4352e953e56aea1937879/500x500-000000-80-0-0.jpg",
  "Eminem": "https://cdn-images.dzcdn.net/images/artist/7fa738468c9a73ff98c1e1b78d622b81/500x500-000000-80-0-0.jpg",
  "Travis Scott": "https://cdn-images.dzcdn.net/images/artist/8d8316146026d7e6ce377e314536df62/500x500-000000-80-0-0.jpg",
  "Kendrick Lamar": "https://cdn-images.dzcdn.net/images/artist/be0a7c550567f4af0ed202d7235b74d6/500x500-000000-80-0-0.jpg",
  "Kanye West": "https://cdn-images.dzcdn.net/images/artist/bb76c2ee3b068726ab4c37b0aabdb57a/500x500-000000-80-0-0.jpg",
  "Post Malone": "https://cdn-images.dzcdn.net/images/artist/632bc6132e6ed8368afd6a053075cb13/500x500-000000-80-0-0.jpg",
  "50 Cent": "https://cdn-images.dzcdn.net/images/artist/58da3cca2d598e43c7a7823cf75277e5/500x500-000000-80-0-0.jpg",
  "Juice WRLD": "https://cdn-images.dzcdn.net/images/artist/2ecf2968fbbc8eb042b241b8e60e5d7e/500x500-000000-80-0-0.jpg",
  "XXXTentacion": "https://cdn-images.dzcdn.net/images/artist/62e6edfaf5461eeb5b7310903229607a/500x500-000000-80-0-0.jpg",
  "Snoop Dogg": "https://cdn-images.dzcdn.net/images/artist/4f433a19c91f8d4e5cb8f5906f093d15/500x500-000000-80-0-0.jpg",
  "Alan Walker": "https://cdn-images.dzcdn.net/images/artist/3117e89ee2aa2b06585a84d10a172728/500x500-000000-80-0-0.jpg",
  "David Guetta": "https://cdn-images.dzcdn.net/images/artist/2d527fa03e106ed82a28f161694278d3/500x500-000000-80-0-0.jpg",
  "Calvin Harris": "https://cdn-images.dzcdn.net/images/artist/a53031d02dc2f8a8eb15d117c015d5eb/500x500-000000-80-0-0.jpg",
  "Marshmello": "https://cdn-images.dzcdn.net/images/artist/31daf06aa7034f829e2e1e7f855f2e60/500x500-000000-80-0-0.jpg",
  "Avicii": "https://cdn-images.dzcdn.net/images/artist/82e214b0cb39316f4a12a082fded54f6/500x500-000000-80-0-0.jpg",
  "Martin Garrix": "https://cdn-images.dzcdn.net/images/artist/4cab1c0cbe0edc1b3d2234873abc485e/500x500-000000-80-0-0.jpg",
  "Kygo": "https://cdn-images.dzcdn.net/images/artist/c3e15399350755674d0462ddf51e0008/500x500-000000-80-0-0.jpg",
  "Imagine Dragons": "https://cdn-images.dzcdn.net/images/artist/1ba025c23cae3dee14b51152990285fc/500x500-000000-80-0-0.jpg",
  "Coldplay": "https://cdn-images.dzcdn.net/images/artist/3087954bca22f306324912e5ac8375c3/500x500-000000-80-0-0.jpg",
  "Linkin Park": "https://cdn-images.dzcdn.net/images/artist/4886905210739af3438990897bad3a98/500x500-000000-80-0-0.jpg",
  "Arctic Monkeys": "https://cdn-images.dzcdn.net/images/artist/6c03e4c7c36800897fd468633286db24/500x500-000000-80-0-0.jpg",
  "The Neighbourhood": "https://cdn-images.dzcdn.net/images/artist/8fdcc9f74aa9f930c28f5b9ea0da0fd4/500x500-000000-80-0-0.jpg",
  "OneRepublic": "https://cdn-images.dzcdn.net/images/artist/36556d769dc4052d915eb78c8daf98fb/500x500-000000-80-0-0.jpg",
  "BTS": "https://cdn-images.dzcdn.net/images/artist/f1bf2ce34f250455dd1a5220fbc80e61/500x500-000000-80-0-0.jpg",
  "BLACKPINK": "https://cdn-images.dzcdn.net/images/artist/89675729453893a91be35bde691050ff/500x500-000000-80-0-0.jpg",
  "PSY": "https://cdn-images.dzcdn.net/images/artist/ea7d298626f6f597e4aff0f439fef731/500x500-000000-80-0-0.jpg",
  "NewJeans": "https://cdn-images.dzcdn.net/images/artist/0866c2c1d7d00879f5db46ddc1250db8/500x500-000000-80-0-0.jpg",
  "Stromae": "https://cdn-images.dzcdn.net/images/artist/3634186855460543a9476870a912a31a/500x500-000000-80-0-0.jpg",
  "Sezen Aksu": "https://cdn-images.dzcdn.net/images/artist/9c62f746db8e41bb49eb13a3c254f597/500x500-000000-80-0-0.jpg",
  "Tarkan": "https://cdn-images.dzcdn.net/images/artist/28634a4ad808e5b6bbb6714f06bd5fe8/500x500-000000-80-0-0.jpg",
  "Miyagi & Andy Panda": "https://cdn-images.dzcdn.net/images/artist/aef3a16adbd173133db8f9a29ab7b693/500x500-000000-80-0-0.jpg",
  "JONY": "https://cdn-images.dzcdn.net/images/artist/786055f73e521f248064281fd088b6d1/500x500-000000-80-0-0.jpg",
  "HammAli & Navai": "https://cdn-images.dzcdn.net/images/artist/f8c9dcfa83ce0969ee18fdb6f3395b7d/500x500-000000-80-0-0.jpg",
  "Jah Khalib": "https://cdn-images.dzcdn.net/images/artist/1dfa586c17271e30b9acbb10c0996d65/500x500-000000-80-0-0.jpg",
  "Konsta": "https://cdn-images.dzcdn.net/images/artist/013c581dec92e5808baff22b07ce8f26/500x500-000000-80-0-0.jpg",
  "Shoxrux": "https://cdn-images.dzcdn.net/images/artist/336ac7917067dcd902c1a9291911df47/500x500-000000-80-0-0.jpg",
  "Shahzoda": "https://cdn-images.dzcdn.net/images/artist/1196650ea9122441c5f53a13493fd6d2/500x500-000000-80-0-0.jpg",
  "Yulduz Usmonova": "https://cdn-images.dzcdn.net/images/artist/4b6a34a0ffa1a969295001f907d542fe/500x500-000000-80-0-0.jpg",
  "SZA": "https://cdn-images.dzcdn.net/images/artist/8ced041da2bed70d5715f0860956169b/500x500-000000-80-0-0.jpg",
  "Frank Ocean": "https://cdn-images.dzcdn.net/images/artist/d57b0431d7d794302e1782dfd7a3800d/500x500-000000-80-0-0.jpg",
  "Tame Impala": "https://cdn-images.dzcdn.net/images/artist/879015e713cc6ad6ffaeec154c027505/500x500-000000-80-0-0.jpg",
  "Lana Del Rey": "https://cdn-images.dzcdn.net/images/artist/97e28385d9155382fe71793e3d91d436/500x500-000000-80-0-0.jpg",
  "Miles Davis": "https://cdn-images.dzcdn.net/images/artist/3a7973349c1b56f5764abb7507078f22/500x500-000000-80-0-0.jpg",
  "Norah Jones": "https://cdn-images.dzcdn.net/images/artist/ca3059d9acc9b4db8f8000f35d56687c/500x500-000000-80-0-0.jpg",
  "Ludovico Einaudi": "https://cdn-images.dzcdn.net/images/artist/5aa391abaca4189309ca0087a2fed4e2/500x500-000000-80-0-0.jpg",
  "Hans Zimmer": "https://cdn-images.dzcdn.net/images/artist/1bd0b9f7a3cf12e01bdcc26fa69673f7/500x500-000000-80-0-0.jpg",
  "Amr Diab": "https://cdn-images.dzcdn.net/images/artist/04381e254ff4ad4c43ac62d7483fea0f/500x500-000000-80-0-0.jpg",
  "Nancy Ajram": "https://cdn-images.dzcdn.net/images/artist/bf5875dc299803458f0d7743c42f9693/500x500-000000-80-0-0.jpg"
};

const VERIFIED_TRACK_ARTWORK = {
  "Blinding Lights::The Weeknd": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/61/e7/3f/61e73f94-018d-5f50-50ec-8521952bc72e/20UM1IM11629.rgb.jpg/400x400bb.jpg",
  "Shake It Off::Taylor Swift": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a7/98/d8/a798d867-344d-2bf2-fbfe-d2d1412dcef8/14UMDIM03793.rgb.jpg/400x400bb.jpg",
  "when the party's over::Billie Eilish": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1a/37/d1/1a37d1b1-8508-54f2-f541-bf4e437dda76/19UMGIM05028.rgb.jpg/400x400bb.jpg",
  "Into You::Ariana Grande": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/59/66/c1/5966c16f-e06b-3e12-3eec-271479609f61/16UMGIM59808.rgb.jpg/400x400bb.jpg",
  "Shape of You::Ed Sheeran": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/400x400bb.jpg",
  "Perfect::Ed Sheeran": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/400x400bb.jpg",
  "Physical::Dua Lipa": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6c/11/d6/6c11d681-aa3a-d59e-4c2e-f77e181026ab/190295092665.jpg/400x400bb.jpg",
  "24K Magic::Bruno Mars": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e3/47/a0/e347a0cc-87ce-5d05-d560-176c7d48f66e/075679904119.jpg/400x400bb.jpg",
  "Someone Like You::Adele": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/eb/ca/25/ebca2596-cd1e-b295-91a3-771c868d0a79/191404113868.png/400x400bb.jpg",
  "As It Was::Harry Styles": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/2a/19/fb/2a19fb85-2f70-9e44-f2a9-82abe679b88e/886449990061.jpg/400x400bb.jpg",
  "Judas::Lady Gaga": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/56/93/89/56938950-da09-e3fe-6696-6aea0820e39e/11UMGIM12476.rgb.jpg/400x400bb.jpg",
  "drivers license::Olivia Rodrigo": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/02/ed/8c/02ed8cab-c089-2fdd-7ce6-ab334a9a4e19/21UMGIM26093.rgb.jpg/400x400bb.jpg",
  "God's Plan::Drake": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/6d/8f/bb6d8f67-6d04-10b5-dd62-eb5809ac54fc/00602567879152.rgb.jpg/400x400bb.jpg",
  "In My Feelings::Drake": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/6d/8f/bb6d8f67-6d04-10b5-dd62-eb5809ac54fc/00602567879152.rgb.jpg/400x400bb.jpg",
  "Mockingbird::Eminem": "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/49/2c/16/492c1618-544d-2587-094c-009b059ba96f/00602567850359.rgb.jpg/400x400bb.jpg",
  "HIGHEST IN THE ROOM::Travis Scott": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d2/2d/6b/d22d6b0f-68dd-0eeb-92b4-9b6f4a43e85f/886448047452.jpg/400x400bb.jpg",
  "DNA.::Kendrick Lamar": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ab/16/ef/ab16efe9-e7f1-66ec-021c-5592a23f0f9e/17UMGIM88793.rgb.jpg/400x400bb.jpg",
  "Runaway::Kanye West": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d1/74/da/d174dacf-5782-dfe2-19f7-ce037dcd0237/00602527584935.rgb.jpg/400x400bb.jpg",
  "Candy Shop::50 Cent": "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b6/50/07/b650079b-15db-74fb-5395-ff7ef7c5a45e/17UMGIM93593.rgb.jpg/400x400bb.jpg",
  "SAD!::XXXTentacion": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/93/49/bb/9349bb3b-317d-57c3-966a-71fa25247dc2/19UMGIM41705.rgb.jpg/400x400bb.jpg",
  "Who Am I (What's My Name)?::Snoop Dogg": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/59/5c/49/595c49ca-20af-1a27-3716-fe1fe481c45e/617513535860_cover.jpg/400x400bb.jpg",
  "Summer::Calvin Harris": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/da/50/cc/da50cc80-3515-a38d-369b-0d700ffd249d/886444820448.jpg/400x400bb.jpg",
  "Alone::Marshmello": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7e/be/33/7ebe3370-959a-94f7-77e2-c9e7fea9a4ed/859716988917_cover.jpg/400x400bb.jpg",
  "Animals::Martin Garrix": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6e/1e/f0/6e1ef055-195a-bb73-d5a8-5926058366a5/8712944577525.png/400x400bb.jpg",
  "Believer::Imagine Dragons": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/11/7a/b8/117ab805-6811-8929-18b9-0fad7baf0c25/17UMGIM98210.rgb.jpg/400x400bb.jpg",
  "Viva La Vida::Coldplay": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/52/aa/85/52aa851f-15b7-6322-f91f-df84b15b7b19/190295978044.jpg/400x400bb.jpg",
  "Clocks::Coldplay": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b9/b4/2a/b9b42ad1-1e25-5096-da43-497a247e69a3/190295978051.jpg/400x400bb.jpg",
  "What I've Done::Linkin Park": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/73/03/56/730356d5-a510-3d3f-d3c6-171f64700d35/093624948971.jpg/400x400bb.jpg",
  "Afraid::The Neighbourhood": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/fc/d0/89/fcd0899c-2236-a726-9ce2-ebb110e2204d/886447414545.jpg/400x400bb.jpg",
  "Dynamite::BTS": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ff/f0/c1/fff0c13f-20a9-aa27-db6b-87cc059db07e/195497762934_Cover.jpg/400x400bb.jpg",
  "Kill This Love::BLACKPINK": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d6/2a/db/d62adbe1-6994-581c-b3b2-aeacafa35c1d/19UMGIM30819.rgb.jpg/400x400bb.jpg",
  "Formidable::Stromae": "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/1e/6f/9f/1e6f9f57-e66d-3e22-0629-49e855eb3000/3700551753987_cover.jpg/400x400bb.jpg",
  "Qaynona::Shahzoda": "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/28/87/2e/28872e4f-ebc3-9b8c-3b33-3a9a5c97a0db/190295813147.jpg/400x400bb.jpg",
  "The Weekend::SZA": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/75/73/39/75733929-5ce0-234e-6861-0e3932fa342a/886446852157.jpg/400x400bb.jpg"
};

const VERIFIED_TRACK_PREVIEWS = {
  "Blinding Lights::The Weeknd": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/12/73/ca/1273ca46-233a-5331-189b-25ac1d656533/mzaf_976341070785891411.plus.aac.p.m4a",
  "Shake It Off::Taylor Swift": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/11/d5/6d/11d56d4a-ce23-e793-8681-70dc4d35d931/mzaf_5886436202259848624.plus.aac.p.m4a",
  "when the party's over::Billie Eilish": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1d/8b/6e/1d8b6e95-d71a-e542-e43b-e820fdbd0504/mzaf_10441316218194274283.plus.aac.p.m4a",
  "Into You::Ariana Grande": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f2/7c/2a/f27c2ab0-6444-bcc7-4427-7b26cb9a9702/mzaf_4792198378212475357.plus.aac.p.m4a",
  "Shape of You::Ed Sheeran": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/c7/4f/44c74f0d-72dc-6143-d4d0-ba14d661ca0d/mzaf_9566898362556366703.plus.aac.p.m4a",
  "Perfect::Ed Sheeran": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/ba/bc/c7babc66-f598-aaa6-bcf6-307281795817/mzaf_16337361235117168274.plus.aac.p.m4a",
  "Physical::Dua Lipa": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/87/45/78/874578c1-d683-d1e6-00e4-08848279fa3a/mzaf_17519393520049027931.plus.aac.p.m4a",
  "24K Magic::Bruno Mars": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/45/c4/cb/45c4cb28-670f-f1fe-9678-7fa1601bbb5a/mzaf_2006385778979520718.plus.aac.p.m4a",
  "Someone Like You::Adele": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/08/22/2e/08222e25-43f5-20e6-a442-b8127ac83368/mzaf_1689070223363740216.plus.aac.p.m4a",
  "As It Was::Harry Styles": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/67/10/16/67101606-3869-ca44-6c03-e13d6322cb51/mzaf_1135399237022217274.plus.aac.p.m4a",
  "Judas::Lady Gaga": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/81/24/e8/8124e8e7-de27-653a-c480-9f9716d64c7d/mzaf_17545522228483478691.plus.aac.p.m4a",
  "drivers license::Olivia Rodrigo": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/36/62/61/366261be-0996-d73d-de6f-03417867c800/mzaf_8201528327761821135.plus.aac.p.m4a",
  "God's Plan::Drake": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c6/4a/be/c64abe74-adb4-cff5-005d-0fab3d72a806/mzaf_10276154697254415719.plus.aac.p.m4a",
  "In My Feelings::Drake": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/e8/e2/dfe8e281-f90d-a00e-141e-aab9f5b0b0b1/mzaf_8379698669799841165.plus.aac.p.m4a",
  "Mockingbird::Eminem": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/01/02/04/010204d9-0ec4-9f71-586c-4776a579b1cb/mzaf_6978124395926668013.plus.aac.p.m4a",
  "HIGHEST IN THE ROOM::Travis Scott": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/e0/66/f5e066f4-3b33-e5a0-6328-ca1ae6742f83/mzaf_5397637265841153345.plus.aac.p.m4a",
  "DNA.::Kendrick Lamar": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2f/9e/3f/2f9e3fae-1e5f-18df-c762-039e3cc13028/mzaf_8715454916909593560.plus.aac.p.m4a",
  "Runaway::Kanye West": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/bc/dc/95/bcdc957a-6823-082c-0a9b-2be3ef754972/mzaf_11124816692667140659.plus.aac.p.m4a",
  "Candy Shop::50 Cent": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/c6/62/6ec6622b-cd59-d3e4-3f48-ff11e4aee789/mzaf_2854815072779968788.plus.aac.p.m4a",
  "SAD!::XXXTentacion": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/51/9a/f1/519af1f2-0c4b-c91c-ffca-c01b04b3b891/mzaf_12227570221781810766.plus.aac.p.m4a",
  "Who Am I (What's My Name)?::Snoop Dogg": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/76/6a/e1/766ae182-0d66-b421-d809-a07d15e874d2/mzaf_6437760214089931451.plus.aac.p.m4a",
  "Summer::Calvin Harris": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/32/f1/c332f138-aa3c-52b8-c414-e85111b58bf5/mzaf_12226515580236242706.plus.aac.p.m4a",
  "Alone::Marshmello": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9d/48/a7/9d48a72f-98da-4bd6-961b-b4ce7d231bfe/mzaf_3256157696428180951.plus.aac.p.m4a",
  "Animals::Martin Garrix": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/8f/ca/53/8fca53bf-328f-4006-fb9c-eef2feee7790/mzaf_17242236602085711440.plus.aac.p.m4a",
  "Believer::Imagine Dragons": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c0/3f/36/c03f367a-b66b-fd0a-a54c-30f8250c4410/mzaf_12768434238801682952.plus.aac.p.m4a",
  "Viva La Vida::Coldplay": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a3/30/8e/a3308eed-d8b7-e0b3-f09d-5e1b0f4d660a/mzaf_8517946447501075134.plus.aac.p.m4a",
  "Clocks::Coldplay": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d2/9b/17/d29b173f-546a-606b-378f-8f3c333e81f1/mzaf_3952108508633208951.plus.aac.p.m4a",
  "What I've Done::Linkin Park": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/95/90/94/959094df-bf3e-6204-5b97-5cbc4c6242b2/mzaf_7071906531654724628.plus.aac.p.m4a",
  "Afraid::The Neighbourhood": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1b/08/9e/1b089e17-1084-d825-d576-66d46ae1e243/mzaf_11823295334220528749.plus.aac.p.m4a",
  "Dynamite::BTS": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/44/6b/5c/446b5c08-61d1-f0ef-c287-f82923e4abf3/mzaf_8550686671163147922.plus.aac.p.m4a",
  "Kill This Love::BLACKPINK": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/d1/92/22d1925f-3638-4cba-c638-7195b2778d5e/mzaf_15469869816076925795.plus.aac.p.m4a",
  "Formidable::Stromae": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview71/v4/a7/ae/de/a7aedeb0-cf93-0938-9758-9257e4d71dba/mzaf_2813364098433259371.plus.aac.p.m4a",
  "Qaynona::Shahzoda": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d9/2a/40/d92a404b-4c06-5329-0bb0-a4ad4c2866b8/mzaf_12914704776894529336.plus.aac.p.m4a",
  "The Weekend::SZA": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/2b/a4/c4/2ba4c41a-c4a7-67d8-83b7-b18feaf079c1/mzaf_16909626329990256040.plus.aac.p.m4a"
};

const STORAGE_KEYS = {
  favorites: "mf_favorites_v1",
  userPlaylists: "mf_user_playlists_v1",
  savedPlaylists: "mf_saved_playlists_v1",
  savedAlbums: "mf_saved_albums_v1",
  followedArtists: "mf_followed_artists_v1",
  recentTracks: "mf_recent_tracks_v1",
  searchHistory: "mf_search_history_v1",
  preferences: "mf_preferences_v1",
  stats: "mf_listening_stats_v1",
  artworkCache: "mf_artwork_cache_v1",
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues cleanly
  }
}

const persistedArtCacheRaw = readStorage(STORAGE_KEYS.artworkCache, {});
const persistedArtCache = {
  trackArt: persistedArtCacheRaw && typeof persistedArtCacheRaw.trackArt === "object" && persistedArtCacheRaw.trackArt ? persistedArtCacheRaw.trackArt : {},
  previewUrls: persistedArtCacheRaw && typeof persistedArtCacheRaw.previewUrls === "object" && persistedArtCacheRaw.previewUrls ? persistedArtCacheRaw.previewUrls : {},
  enrichedArtists: Array.isArray(persistedArtCacheRaw?.enrichedArtists) ? persistedArtCacheRaw.enrichedArtists : [],
};
const enrichedArtistSet = new Set(persistedArtCache.enrichedArtists);

function getTrackCompositeKey(title, artist) {
  return `${title}::${artist}`;
}

function normalizeMatchStr(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/\([^)]*\)|\[[^\]]*\]/g, " ")
    .replace(/[^a-z0-9\u0400-\u04ff\u0600-\u06ff]+/g, " ")
    .trim();
}

// Deduplicate strictly by title + artist and construct structured objects
const seenTrackKeys = new Set();
const TRACKS = [];
RAW_SONGS.forEach((row, index) => {
  const [title, artist, album, year, duration, genre, popularity] = row;
  const key = `${title.toLowerCase()}::${artist.toLowerCase()}`;
  if (seenTrackKeys.has(key)) return;
  seenTrackKeys.add(key);
  const exactKey = getTrackCompositeKey(title, artist);
  const officialArt = VERIFIED_TRACK_ARTWORK[exactKey] || persistedArtCache.trackArt[exactKey] || null;
  const artistPortrait = VERIFIED_ARTIST_PORTRAITS[artist] || null;
  TRACKS.push({
    id: `trk_${index + 1}`,
    title,
    artist,
    album,
    year,
    duration,
    genre,
    popularity,
    officialArtApplied: Boolean(officialArt),
    artwork: officialArt || artistPortrait || generateSleeveArtwork(album, artist, "album"),
  });
});

// Build Albums index (prefer any verified official album cover over artist portrait fallback)
const ALBUMS_MAP = new Map();
TRACKS.forEach((track) => {
  const albumKey = `${track.album}::${track.artist}`;
  if (!ALBUMS_MAP.has(albumKey)) {
    ALBUMS_MAP.set(albumKey, {
      id: `alb_${ALBUMS_MAP.size + 1}`,
      title: track.album,
      artist: track.artist,
      year: track.year,
      genre: track.genre,
      officialArtApplied: track.officialArtApplied,
      artwork: track.artwork,
      trackIds: [],
    });
  } else {
    const albEntry = ALBUMS_MAP.get(albumKey);
    if (!albEntry.officialArtApplied && track.officialArtApplied) {
      albEntry.artwork = track.artwork;
      albEntry.officialArtApplied = true;
    }
  }
  ALBUMS_MAP.get(albumKey).trackIds.push(track.id);
});
const ALBUMS = Array.from(ALBUMS_MAP.values());

// Build Artists index
const ARTISTS_MAP = new Map();
TRACKS.forEach((track) => {
  if (!ARTISTS_MAP.has(track.artist)) {
    const h = hashString(track.artist);
    const demoListeners = (12 + (h % 82)) * 1000000 + ((h % 900) * 1000);
    ARTISTS_MAP.set(track.artist, {
      id: `art_${ARTISTS_MAP.size + 1}`,
      name: track.artist,
      genre: track.genre,
      bio:
        ARTIST_BIOS[track.artist] ||
        `${track.artist} is an acclaimed artist featured across MusicFlow's ${track.genre} catalog.`,
      monthlyListenersDemo: demoListeners,
      artwork: VERIFIED_ARTIST_PORTRAITS[track.artist] || generateSleeveArtwork(track.artist, track.genre, "artist"),
      trackIds: [],
      albumIds: new Set(),
    });
  }
  const artistObj = ARTISTS_MAP.get(track.artist);
  artistObj.trackIds.push(track.id);
  const alb = ALBUMS.find((a) => a.title === track.album && a.artist === track.artist);
  if (alb) artistObj.albumIds.add(alb.id);
});

const ARTISTS = Array.from(ARTISTS_MAP.values()).map((a) => ({
  ...a,
  albumIds: Array.from(a.albumIds),
}));

// Helper selectors for building 42 distinct curated playlists
function pickTracks(predicate, limit = 18) {
  return TRACKS.filter(predicate)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit)
    .map((t) => t.id);
}

const PLAYLIST_BLUEPRINTS = [
  ["Today's Top Hits", "The biggest global anthems dominating right now.", (t) => t.year >= 2022 && t.popularity >= 91, 20, null],
  ["Global Top 50", "Fifty essential tracks across pop, rap, and dance.", (t) => t.popularity >= 93, 50, null],
  ["Viral Hits", "Fast-rising tracks breaking across social feeds worldwide.", (t) => t.year >= 2021 && t.popularity >= 92, 18, null],
  ["Chill Vibes", "Warm acoustic grooves, mellow indie, and twilight synth.", (t) => ["Indie", "R&B", "Jazz"].includes(t.genre), 20, EDITORIAL_IMAGES.chillVibes],
  ["Night Drive", "Nocturnal synths, basslines, and late-highway atmosphere.", (t) => t.artist === "The Weeknd" || t.artist === "The Neighbourhood" || t.genre === "R&B", 18, EDITORIAL_IMAGES.nightDrive],
  ["Workout Energy", "High-BPM drops, stadium rock, and relentless rap.", (t) => ["Electronic", "Rock", "Rap"].includes(t.genre) && t.popularity >= 92, 20, EDITORIAL_IMAGES.workoutEnergy],
  ["Love Songs", "Timeless romantic ballads and heartfelt duets.", (t) => ["Adele", "Ed Sheeran", "Bruno Mars", "Lana Del Rey", "Norah Jones", "JONY"].includes(t.artist), 18, null],
  ["Best of Pop", "Pure pop hooks from global icons and modern stars.", (t) => t.genre === "Pop", 24, null],
  ["Hip-Hop Essentials", "Defining hip-hop cuts from 90s pioneers to today.", (t) => t.genre === "Hip-Hop", 22, null],
  ["Electronic Beats", "Mainstage drops, tropical house, and club anthems.", (t) => t.genre === "Electronic", 22, null],
  ["Uzbek Hits", "Essential Tashkent pop, rap, and legendary Uzbek voices.", (t) => t.genre === "Uzbek Music", 16, null],
  ["Russian Hits", "Chart-leading melodic rap and emotive Eastern duets.", (t) => t.genre === "Russian Music", 17, null],
  ["Turkish Hits", "Istanbul pop classics and Anatolian dance anthems.", (t) => t.genre === "Turkish Music", 8, null],
  ["K-Pop Favorites", "Seoul's sharpest choreography anthems and chart smashes.", (t) => t.genre === "K-Pop", 15, null],
  ["Throwback Classics", "Unforgettable hits from the 1990s and 2000s.", (t) => t.year <= 2009, 20, null],
  ["Acoustic Atelier", "Intimate piano suites, acoustic guitars, and film scores.", (t) => t.genre === "Classical" || t.genre === "Jazz", 15, EDITORIAL_IMAGES.acousticAtelier],
  ["Arabic Nights", "Levantine pop gems and Mediterranean percussion.", (t) => t.genre === "Arabic Music", 7, null],
  ["Rap Caviar", "Hard-hitting bars from Kendrick, Eminem, Travis, and 50 Cent.", (t) => t.genre === "Rap", 20, null],
  ["Rock Anthems", "Arena riffs from Imagine Dragons, Coldplay, and Linkin Park.", (t) => t.genre === "Rock", 20, null],
  ["Late Night R&B", "Velvet vocals from SZA, Frank Ocean, The Weeknd, and Rihanna.", (t) => t.genre === "R&B", 18, null],
  ["Indie Dreamscape", "Hazy guitars and alt-pop gems for quiet afternoons.", (t) => t.genre === "Indie", 18, null],
  ["Classical Focus", "Minimalist piano and orchestral clarity for deep work.", (t) => t.genre === "Classical", 8, null],
  ["Jazz Lounge", "Modal classics and smoky vocal jazz standards.", (t) => t.genre === "Jazz", 7, null],
  ["2010s Gold", "The defining songs of the 2010–2019 streaming era.", (t) => t.year >= 2010 && t.year <= 2019 && t.popularity >= 93, 24, null],
  ["2020s Pulse", "Modern chart leaders from 2020 to today.", (t) => t.year >= 2020 && t.popularity >= 92, 22, null],
  ["Silk Road Melodies", "Regional favorites spanning Uzbekistan, Russia, and Turkey.", (t) => ["Uzbek Music", "Russian Music", "Turkish Music"].includes(t.genre), 22, null],
  ["Pop Queens", "Powerhouse anthems by Taylor, Ariana, Dua, Billie, and Sabrina.", (t) => ["Taylor Swift", "Ariana Grande", "Dua Lipa", "Billie Eilish", "Sabrina Carpenter", "Olivia Rodrigo", "Miley Cyrus"].includes(t.artist), 22, null],
  ["Dance Floor 2010s", "Festival nostalgia from Avicii, Calvin Harris, and David Guetta.", (t) => t.genre === "Electronic" && t.year >= 2010 && t.year <= 2018, 18, null],
  ["Road Trip Classics", "Sing-along choruses built for open highways.", (t) => ["Coldplay", "OneRepublic", "Ed Sheeran", "Harry Styles", "Avicii"].includes(t.artist), 18, null],
  ["Gym & Sprint", "High-adrenaline tracks to push past every PR.", (t) => ["Eminem", "Travis Scott", "Imagine Dragons", "Linkin Park", "Martin Garrix"].includes(t.artist), 18, null],
  ["Midnight Synth", "Atmospheric electronics from The Weeknd, Alan Walker, and Stromae.", (t) => ["The Weeknd", "Alan Walker", "Stromae", "Tame Impala"].includes(t.artist), 16, null],
  ["Heartbreak Ballads", "Emotional piano and soul songs for late-night reflection.", (t) => ["Adele", "Billie Eilish", "Olivia Rodrigo", "Lana Del Rey", "Juice WRLD"].includes(t.artist), 16, null],
  ["Summer Rooftop", "Sunlit pop and tropical house for golden hour.", (t) => ["Kygo", "Calvin Harris", "Dua Lipa", "Harry Styles", "Sabrina Carpenter"].includes(t.artist), 18, null],
  ["Tashkent Evening", "Modern Uzbek hip-hop and melodic pop favorites.", (t) => ["Konsta", "Shoxrux", "Shahzoda"].includes(t.artist), 12, null],
  ["Eastern Soul", "Emotional vocal collaborations from JONY, Jah Khalib, and Miyagi.", (t) => ["Miyagi & Andy Panda", "JONY", "HammAli & Navai", "Jah Khalib"].includes(t.artist), 16, null],
  ["90s & Early 2000s", "Golden-era hip-hop, rock, and pop essentials.", (t) => t.year <= 2005, 16, null],
  ["Stadium Rock", "Massive hooks from Linkin Park, Coldplay, and Arctic Monkeys.", (t) => ["Linkin Park", "Coldplay", "Arctic Monkeys", "Imagine Dragons"].includes(t.artist), 18, null],
  ["Seoul Spotlight", "Charting K-Pop releases from BTS, BLACKPINK, and NewJeans.", (t) => ["BTS", "BLACKPINK", "NewJeans"].includes(t.artist), 13, null],
  ["Cinema Scores", "Orchestral drama and iconic film themes.", (t) => t.artist === "Hans Zimmer" || t.artist === "Ludovico Einaudi" || t.title === "Skyfall", 9, null],
  ["Morning Coffee", "Gentle acoustic, jazz, and soft pop to ease into the day.", (t) => ["Norah Jones", "Ed Sheeran", "Taylor Swift", "Frank Ocean"].includes(t.artist), 14, null],
  ["Global Icons", "Record-breaking legends across five decades of sound.", (t) => t.popularity >= 95, 24, null],
  ["Deep Focus Instrumentals", "Zero-distraction piano and ambient scores.", (t) => ["Ludovico Einaudi", "Hans Zimmer", "Miles Davis"].includes(t.artist), 12, null],
];

const CURATED_PLAYLISTS = PLAYLIST_BLUEPRINTS.map(([name, description, filterFn, limit, customArt], idx) => {
  const trackIds = pickTracks(filterFn, limit);
  const leadTrack = TRACKS.find((t) => t.officialArtApplied && trackIds.includes(t.id)) || TRACKS.find((t) => t.id === trackIds[0]);
  return {
    id: `pl_${idx + 1}`,
    name,
    description,
    isUser: false,
    derivedFromTrackId: customArt ? null : leadTrack?.id || null,
    artwork: customArt || leadTrack?.artwork || generateSleeveArtwork(name, "MusicFlow Curated", "playlist"),
    trackIds,
  };
});

// --------------------------------------------------------------------------
// 3. Persistent State (LocalStorage) & Audio Engine State
// --------------------------------------------------------------------------

const state = {
  route: { view: "home", param: null },
  historyStack: [{ view: "home", param: null }],
  historyIndex: 0,
  favorites: new Set(readStorage(STORAGE_KEYS.favorites, [])),
  userPlaylists: readStorage(STORAGE_KEYS.userPlaylists, []),
  savedPlaylists: new Set(readStorage(STORAGE_KEYS.savedPlaylists, ["pl_1", "pl_4", "pl_5"])),
  savedAlbums: new Set(readStorage(STORAGE_KEYS.savedAlbums, [])),
  followedArtists: new Set(readStorage(STORAGE_KEYS.followedArtists, ["The Weeknd", "Taylor Swift"])),
  recentTracks: readStorage(STORAGE_KEYS.recentTracks, []),
  searchHistory: readStorage(STORAGE_KEYS.searchHistory, ["Blinding Lights", "The Weeknd", "Uzbek Hits"]),
  preferences: readStorage(STORAGE_KEYS.preferences, {
    volume: 0.8,
    muted: false,
    shuffle: false,
    repeat: "off", // "off" | "all" | "one"
    libraryTab: "liked",
    searchFilter: "all",
    exploreCategory: "Pop",
  }),
  stats: readStorage(STORAGE_KEYS.stats, {
    totalPlays: 0,
    totalSecondsListened: 0,
    genreCounts: {},
    artistCounts: {},
  }),
  localTracks: [], // Session local audio files uploaded by user
  attachedAudioUrls: new Map(), // trackId -> { url, fileName }
  previewCache: new Map(), // trackId -> { previewUrl, artworkUrl } | { unavailable: true }
  queue: [],
  queueIndex: -1,
  currentTrackId: null,
  isPlaying: false,
  isLoadingAudio: false,
  playbackStatus: "idle", // "idle" | "loading" | "preview" | "local" | "unavailable"
  searchQuery: "",
};

// Pre-seed verified and cached 30s official preview URLs
TRACKS.forEach((track) => {
  const exactKey = getTrackCompositeKey(track.title, track.artist);
  const previewUrl = VERIFIED_TRACK_PREVIEWS[exactKey] || persistedArtCache.previewUrls[exactKey] || null;
  if (previewUrl) {
    state.previewCache.set(track.id, {
      previewUrl,
      artworkUrl: track.officialArtApplied ? track.artwork : null,
    });
  }
});

// Track Lookup Helper (Catalog + Local Audio)
function getTrackById(id) {
  return TRACKS.find((t) => t.id === id) || state.localTracks.find((t) => t.id === id) || null;
}

function getAllPlaylists() {
  return [...state.userPlaylists, ...CURATED_PLAYLISTS];
}

function getPlaylistById(id) {
  return getAllPlaylists().find((p) => p.id === id) || null;
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? "0" : ""}${rem}`;
}

function formatListeners(num) {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${Math.round(num / 1000)}K`;
  return String(num);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// --------------------------------------------------------------------------
// 4. HTML5 Audio Engine + Real iTunes 30s Preview Lookup + Web Audio Visualizer
// --------------------------------------------------------------------------

const previewAudio = new Audio();
previewAudio.preload = "metadata";

const localAudio = new Audio();
localAudio.preload = "metadata";

let activeAudioMode = "preview"; // "preview" | "local"
let audioCtx = null;
let analyserNode = null;
let mediaSourceNode = null;
let visualizerRafId = null;
let activePlayToken = 0;

function getActiveAudio() {
  return activeAudioMode === "local" ? localAudio : previewAudio;
}

function ensureLocalAudioContext() {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
      analyserNode = audioCtx.createAnalyser();
      analyserNode.fftSize = 64;
      mediaSourceNode = audioCtx.createMediaElementSource(localAudio);
      mediaSourceNode.connect(analyserNode);
      analyserNode.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  } catch {
    // Graceful fallback if Web Audio initialization fails
  }
}

function applyVolumeToAudio() {
  const vol = state.preferences.muted ? 0 : state.preferences.volume;
  previewAudio.volume = vol;
  localAudio.volume = vol;
}

applyVolumeToAudio();

function stopAllAudio() {
  previewAudio.pause();
  previewAudio.removeAttribute("src");
  previewAudio.load();
  localAudio.pause();
  localAudio.removeAttribute("src");
  localAudio.load();
}

function savePersistedArtCache() {
  writeStorage(STORAGE_KEYS.artworkCache, {
    trackArt: persistedArtCache.trackArt,
    previewUrls: persistedArtCache.previewUrls,
    enrichedArtists: Array.from(enrichedArtistSet),
  });
}

function upgradeTrackMedia(track, artworkUrl, previewUrl) {
  if (!track) return false;
  const exactKey = getTrackCompositeKey(track.title, track.artist);
  let changed = false;

  if (artworkUrl && (!track.officialArtApplied || track.artwork !== artworkUrl)) {
    track.artwork = artworkUrl;
    track.officialArtApplied = true;
    persistedArtCache.trackArt[exactKey] = artworkUrl;
    changed = true;

    const alb = ALBUMS.find((a) => a.title === track.album && a.artist === track.artist);
    if (alb && !alb.officialArtApplied) {
      alb.artwork = artworkUrl;
      alb.officialArtApplied = true;
    }

    CURATED_PLAYLISTS.forEach((pl) => {
      if (pl.derivedFromTrackId === track.id) {
        pl.artwork = artworkUrl;
      }
    });
  }

  if (previewUrl) {
    persistedArtCache.previewUrls[exactKey] = previewUrl;
    state.previewCache.set(track.id, {
      previewUrl,
      artworkUrl: artworkUrl || (track.officialArtApplied ? track.artwork : null),
    });
  }

  return changed;
}

function syncArtworkDomImages() {
  document.querySelectorAll("img[data-track-art]").forEach((img) => {
    const tr = getTrackById(img.dataset.trackArt);
    if (tr && img.src !== tr.artwork) {
      delete img.dataset.fallbackApplied;
      img.src = tr.artwork;
    }
  });

  document.querySelectorAll("img[data-album-art]").forEach((img) => {
    const alb = ALBUMS.find((a) => a.id === img.dataset.albumArt);
    if (alb && img.src !== alb.artwork) {
      delete img.dataset.fallbackApplied;
      img.src = alb.artwork;
    }
  });

  document.querySelectorAll("img[data-playlist-art]").forEach((img) => {
    const pl = getPlaylistById(img.dataset.playlistArt);
    if (pl && img.src !== pl.artwork) {
      delete img.dataset.fallbackApplied;
      img.src = pl.artwork;
    }
  });

  document.querySelectorAll("img[data-genre-art]").forEach((img) => {
    const genreId = img.dataset.genreArt;
    const topTrack =
      TRACKS.find((t) => t.genre === genreId && t.officialArtApplied) ||
      TRACKS.filter((t) => t.genre === genreId).sort((a, b) => b.popularity - a.popularity)[0];
    if (topTrack && img.src !== topTrack.artwork) {
      delete img.dataset.fallbackApplied;
      img.src = topTrack.artwork;
    }
  });

  const curTrack = getTrackById(state.currentTrackId);
  const playerArt = document.getElementById("player-art");
  if (curTrack && playerArt && playerArt.src !== curTrack.artwork) {
    delete playerArt.dataset.fallbackApplied;
    playerArt.src = curTrack.artwork;
  }
}

const artworkEnrichment = {
  timer: null,
  running: false,
  backoffUntil: 0,
};

async function enrichArtistCatalog(artistName) {
  const artistTracks = TRACKS.filter((t) => t.artist === artistName && !t.officialArtApplied);
  if (artistTracks.length === 0) {
    enrichedArtistSet.add(artistName);
    savePersistedArtCache();
    return "skipped";
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(artistName)}&media=music&entity=song&limit=50`,
      { signal: controller.signal }
    );
    clearTimeout(timer);
    if (res.status === 403 || res.status === 429) {
      artworkEnrichment.backoffUntil = Date.now() + 30000;
      return "rate_limited";
    }
    if (!res.ok) return "error";

    const data = await res.json();
    const results = Array.isArray(data.results) ? data.results : [];
    const primaryArtistToken = normalizeMatchStr(artistName).split(" ")[0] || "";
    let anyChanged = false;

    artistTracks.forEach((track) => {
      const normTitle = normalizeMatchStr(track.title);
      if (!normTitle) return;
      const match =
        results.find((r) => {
          const rTrack = normalizeMatchStr(r.trackName);
          const rArtist = normalizeMatchStr(r.artistName);
          const artistOk = !primaryArtistToken || rArtist.includes(primaryArtistToken) || rTrack.includes(primaryArtistToken);
          return artistOk && (rTrack === normTitle || rTrack.includes(normTitle) || normTitle.includes(rTrack));
        }) ||
        results.find((r) => {
          const rTrack = normalizeMatchStr(r.trackName);
          return rTrack === normTitle || rTrack.includes(normTitle);
        });

      if (match && match.artworkUrl100) {
        const artUrl = match.artworkUrl100.replace("100x100bb", "400x400bb");
        if (upgradeTrackMedia(track, artUrl, match.previewUrl || null)) {
          anyChanged = true;
        }
      }
    });

    enrichedArtistSet.add(artistName);
    savePersistedArtCache();
    if (anyChanged) {
      syncArtworkDomImages();
    }
    return "ok";
  } catch {
    clearTimeout(timer);
    return "error";
  }
}

function collectPendingVisibleArtists() {
  const candidates = new Set();
  document.querySelectorAll("img[data-track-art]").forEach((el) => {
    const tr = getTrackById(el.dataset.trackArt);
    if (tr && !tr.officialArtApplied && !enrichedArtistSet.has(tr.artist)) {
      candidates.add(tr.artist);
    }
  });
  document.querySelectorAll("img[data-album-art]").forEach((el) => {
    const alb = ALBUMS.find((a) => a.id === el.dataset.albumArt);
    if (alb && !alb.officialArtApplied && !enrichedArtistSet.has(alb.artist)) {
      candidates.add(alb.artist);
    }
  });
  document.querySelectorAll("img[data-playlist-art]").forEach((el) => {
    const pl = getPlaylistById(el.dataset.playlistArt);
    if (pl && pl.derivedFromTrackId) {
      const tr = getTrackById(pl.derivedFromTrackId);
      if (tr && !tr.officialArtApplied && !enrichedArtistSet.has(tr.artist)) {
        candidates.add(tr.artist);
      }
    }
  });
  if (state.currentTrackId) {
    const cur = getTrackById(state.currentTrackId);
    if (cur && !cur.officialArtApplied && !enrichedArtistSet.has(cur.artist)) {
      candidates.add(cur.artist);
    }
  }
  return Array.from(candidates);
}

function scheduleVisibleArtworkEnrichment() {
  if (artworkEnrichment.running) return;
  if (Date.now() < artworkEnrichment.backoffUntil) return;
  if (artworkEnrichment.timer) clearTimeout(artworkEnrichment.timer);

  artworkEnrichment.timer = setTimeout(async () => {
    artworkEnrichment.timer = null;
    if (artworkEnrichment.running || Date.now() < artworkEnrichment.backoffUntil) return;

    const queue = collectPendingVisibleArtists();
    if (queue.length === 0) return;

    artworkEnrichment.running = true;
    try {
      for (const artistName of queue.slice(0, 12)) {
        if (Date.now() < artworkEnrichment.backoffUntil) break;
        const status = await enrichArtistCatalog(artistName);
        if (status === "rate_limited") break;
        await new Promise((resolve) => setTimeout(resolve, 750));
      }
    } finally {
      artworkEnrichment.running = false;
      if (Date.now() >= artworkEnrichment.backoffUntil && collectPendingVisibleArtists().length > 0) {
        scheduleVisibleArtworkEnrichment();
      }
    }
  }, 300);
}

async function lookupOfficialPreview(track) {
  if (state.previewCache.has(track.id)) {
    return state.previewCache.get(track.id);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const query = encodeURIComponent(`${track.title} ${track.artist}`);
    const res = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=5`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error("Lookup failed");
    const data = await res.json();
    const normTitle = normalizeMatchStr(track.title);
    const match =
      (data.results || []).find((r) => {
        if (!r.previewUrl || !r.trackName) return false;
        const rTrack = normalizeMatchStr(r.trackName);
        return rTrack === normTitle || rTrack.includes(normTitle) || normTitle.includes(rTrack);
      }) || (data.results || []).find((r) => r.previewUrl);

    if (match && match.previewUrl) {
      const artworkUrl = match.artworkUrl100 ? match.artworkUrl100.replace("100x100bb", "400x400bb") : null;
      const changed = upgradeTrackMedia(track, artworkUrl, match.previewUrl);
      savePersistedArtCache();
      if (changed) syncArtworkDomImages();
      return state.previewCache.get(track.id);
    }
  } catch {
    clearTimeout(timer);
  }
  const unavailable = { unavailable: true };
  state.previewCache.set(track.id, unavailable);
  return unavailable;
}

function recordTrackPlayStats(track) {
  state.recentTracks = [track.id, ...state.recentTracks.filter((id) => id !== track.id)].slice(0, 50);
  writeStorage(STORAGE_KEYS.recentTracks, state.recentTracks);

  state.stats.totalPlays += 1;
  state.stats.genreCounts[track.genre] = (state.stats.genreCounts[track.genre] || 0) + 1;
  state.stats.artistCounts[track.artist] = (state.stats.artistCounts[track.artist] || 0) + 1;
  writeStorage(STORAGE_KEYS.stats, state.stats);
}

async function playTrack(trackId, contextTrackIds = null) {
  const track = getTrackById(trackId);
  if (!track) return;

  if (Array.isArray(contextTrackIds) && contextTrackIds.length > 0) {
    state.queue = [...contextTrackIds];
    state.queueIndex = state.queue.indexOf(trackId);
    if (state.queueIndex === -1) {
      state.queue.unshift(trackId);
      state.queueIndex = 0;
    }
  } else if (state.queue.includes(trackId)) {
    state.queueIndex = state.queue.indexOf(trackId);
  } else {
    state.queue = [trackId];
    state.queueIndex = 0;
  }

  state.currentTrackId = track.id;
  state.isPlaying = false;
  state.isLoadingAudio = true;
  state.playbackStatus = "loading";
  stopAllAudio();

  updatePlayerUI();
  highlightPlayingTrackRows();
  renderQueueDrawer();

  const token = ++activePlayToken;

  // 1. Check for user-provided local audio file first
  const localAttached = state.attachedAudioUrls.get(track.id);
  if (localAttached || track.localUrl) {
    const srcUrl = localAttached ? localAttached.url : track.localUrl;
    activeAudioMode = "local";
    localAudio.src = srcUrl;
    ensureLocalAudioContext();
    try {
      await localAudio.play();
      if (token !== activePlayToken) return;
      state.isLoadingAudio = false;
      state.isPlaying = true;
      state.playbackStatus = "local";
      recordTrackPlayStats(track);
      updatePlayerUI();
      startVisualizerLoop();
      return;
    } catch {
      if (token !== activePlayToken) return;
    }
  }

  // 2. Otherwise query official iTunes 30-second preview (isolated from AudioContext so CORS never mutes it)
  const lookup = await lookupOfficialPreview(track);
  if (token !== activePlayToken) return;

  if (lookup && lookup.previewUrl) {
    if (lookup.artworkUrl && !track.officialArtApplied) {
      if (upgradeTrackMedia(track, lookup.artworkUrl, lookup.previewUrl)) {
        savePersistedArtCache();
        syncArtworkDomImages();
      }
    }
    activeAudioMode = "preview";
    previewAudio.src = lookup.previewUrl;
    try {
      await previewAudio.play();
      if (token !== activePlayToken) return;
      state.isLoadingAudio = false;
      state.isPlaying = true;
      state.playbackStatus = "preview";
      recordTrackPlayStats(track);
      updatePlayerUI();
      startVisualizerLoop();
      return;
    } catch {
      if (token !== activePlayToken) return;
    }
  }

  // 3. Honest Preview Unavailable state (never fake playback)
  state.isLoadingAudio = false;
  state.isPlaying = false;
  state.playbackStatus = "unavailable";
  updatePlayerUI();
  stopVisualizerLoop();
  showToast(`Preview unavailable for "${track.title}". Attach a local audio file to play.`);
}

function togglePlayPause() {
  if (!state.currentTrackId) {
    const first = TRACKS.slice().sort((a, b) => b.popularity - a.popularity)[0];
    if (first) playTrack(first.id, TRACKS.slice(0, 20).map((t) => t.id));
    return;
  }

  if (state.playbackStatus === "unavailable") {
    openAttachAudioPicker(state.currentTrackId);
    return;
  }

  const active = getActiveAudio();
  if (state.isPlaying) {
    active.pause();
    state.isPlaying = false;
    stopVisualizerLoop();
  } else if (active.src) {
    active
      .play()
      .then(() => {
        state.isPlaying = true;
        updatePlayerUI();
        startVisualizerLoop();
      })
      .catch(() => {
        state.playbackStatus = "unavailable";
        state.isPlaying = false;
        updatePlayerUI();
      });
  }
  updatePlayerUI();
}

function playNextTrack(fromAutoEnd = false) {
  if (state.queue.length === 0) return;
  const active = getActiveAudio();

  if (fromAutoEnd && state.preferences.repeat === "one" && active.src) {
    active.currentTime = 0;
    active.play().catch(() => {});
    return;
  }

  if (state.preferences.shuffle && state.queue.length > 1) {
    let nextIdx = state.queueIndex;
    while (nextIdx === state.queueIndex) {
      nextIdx = Math.floor(Math.random() * state.queue.length);
    }
    playTrack(state.queue[nextIdx]);
    return;
  }

  const nextIndex = state.queueIndex + 1;
  if (nextIndex < state.queue.length) {
    playTrack(state.queue[nextIndex]);
  } else if (state.preferences.repeat === "all") {
    playTrack(state.queue[0]);
  } else {
    state.isPlaying = false;
    stopVisualizerLoop();
    updatePlayerUI();
  }
}

function playPrevTrack() {
  const active = getActiveAudio();
  if (active.currentTime > 3 && active.src) {
    active.currentTime = 0;
    return;
  }
  if (state.queue.length === 0) return;
  const prevIndex = state.queueIndex - 1;
  if (prevIndex >= 0) {
    playTrack(state.queue[prevIndex]);
  } else if (state.preferences.repeat === "all") {
    playTrack(state.queue[state.queue.length - 1]);
  }
}

// Audio event bindings for both audio pathways
let lastTimeTracker = 0;
function bindAudioElementEvents(el, mode) {
  el.addEventListener("timeupdate", () => {
    if (activeAudioMode !== mode) return;
    const seekEl = document.getElementById("player-seek");
    const curEl = document.getElementById("player-current-time");
    const durEl = document.getElementById("player-duration");
    if (!seekEl || !curEl || !durEl) return;

    const duration = Number.isFinite(el.duration) ? el.duration : 0;
    const current = el.currentTime || 0;
    curEl.textContent = formatDuration(current);
    durEl.textContent = formatDuration(duration);
    seekEl.max = duration > 0 ? String(duration) : "100";
    seekEl.value = duration > 0 ? String(current) : "0";

    const now = Date.now();
    if (state.isPlaying && lastTimeTracker > 0) {
      const deltaSec = (now - lastTimeTracker) / 1000;
      if (deltaSec > 0 && deltaSec < 5) {
        state.stats.totalSecondsListened += deltaSec;
        writeStorage(STORAGE_KEYS.stats, state.stats);
      }
    }
    lastTimeTracker = now;
  });

  el.addEventListener("pause", () => {
    if (activeAudioMode === mode) lastTimeTracker = 0;
  });

  el.addEventListener("ended", () => {
    if (activeAudioMode === mode) {
      lastTimeTracker = 0;
      playNextTrack(true);
    }
  });

  el.addEventListener("error", () => {
    if (activeAudioMode === mode && state.currentTrackId && state.playbackStatus !== "idle") {
      state.isLoadingAudio = false;
      state.isPlaying = false;
      state.playbackStatus = "unavailable";
      stopVisualizerLoop();
      updatePlayerUI();
    }
  });
}

bindAudioElementEvents(previewAudio, "preview");
bindAudioElementEvents(localAudio, "local");

// Visualizer Canvas (Real AnalyserNode when available; quiet paused state when stopped)
function drawVisualizerFrame() {
  const canvas = document.getElementById("audio-visualizer");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const barCount = 16;
  const gap = 2;
  const barWidth = (w - gap * (barCount - 1)) / barCount;

  let freqData = null;
  if (analyserNode && state.playbackStatus === "local") {
    freqData = new Uint8Array(analyserNode.frequencyBinCount);
    analyserNode.getByteFrequencyData(freqData);
  }

  const grad = ctx.createLinearGradient(0, h, 0, 0);
  grad.addColorStop(0, "#8B5CF6");
  grad.addColorStop(1, "#EC4899");
  ctx.fillStyle = grad;

  const t = performance.now() * 0.004;
  for (let i = 0; i < barCount; i++) {
    let norm = 0.08;
    if (state.isPlaying) {
      if (freqData && freqData[i] !== undefined) {
        norm = Math.max(0.12, freqData[i] / 255);
      } else {
        // Gentle visual meter synced strictly to active audio.paused === false
        norm = 0.25 + 0.55 * Math.abs(Math.sin(t + i * 0.65) * Math.cos(t * 0.6 + i * 0.3));
      }
    }
    const barH = Math.max(3, Math.round(norm * (h - 4)));
    const x = i * (barWidth + gap);
    const y = h - barH - 2;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, barWidth, barH, 2) : ctx.rect(x, y, barWidth, barH);
    ctx.fill();
  }

  if (state.isPlaying) {
    visualizerRafId = requestAnimationFrame(drawVisualizerFrame);
  }
}

function startVisualizerLoop() {
  stopVisualizerLoop();
  drawVisualizerFrame();
}

function stopVisualizerLoop() {
  if (visualizerRafId) {
    cancelAnimationFrame(visualizerRafId);
    visualizerRafId = null;
  }
  drawVisualizerFrame();
}

// --------------------------------------------------------------------------
// 5. Local Audio Import & Track Attachment
// --------------------------------------------------------------------------

let pendingAttachTrackId = null;

function openAttachAudioPicker(trackId) {
  pendingAttachTrackId = trackId;
  const input = document.getElementById("track-audio-attach-input");
  if (input) {
    input.value = "";
    input.click();
  }
}

function handleLocalFilesImported(files) {
  if (!files || files.length === 0) return;
  const newIds = [];
  Array.from(files).forEach((file) => {
    if (!file.type.startsWith("audio/") && !/\.(mp3|wav|m4a|ogg|flac|aac)$/i.test(file.name)) return;
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, "");
    const id = `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    const tempAudio = new Audio(url);
    const localTrack = {
      id,
      title: cleanName,
      artist: "Local Audio File",
      album: "My Computer",
      year: new Date().getFullYear(),
      duration: 0,
      genre: "Local",
      popularity: 100,
      localUrl: url,
      artwork: generateSleeveArtwork(cleanName, "Local Audio", "album"),
    };
    tempAudio.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(tempAudio.duration)) {
        localTrack.duration = Math.round(tempAudio.duration);
        if (state.route.view === "library") renderCurrentView();
      }
    });
    state.localTracks.unshift(localTrack);
    newIds.push(id);
  });

  if (newIds.length > 0) {
    showToast(`Imported ${newIds.length} local audio file${newIds.length > 1 ? "s" : ""}.`);
    if (state.route.view === "library") {
      state.preferences.libraryTab = "local";
      renderCurrentView();
    } else {
      playTrack(newIds[0], newIds);
    }
  }
}

// --------------------------------------------------------------------------
// 6. Player UI Synchronization
// --------------------------------------------------------------------------

function updatePlayerUI() {
  const track = getTrackById(state.currentTrackId);
  const artEl = document.getElementById("player-art");
  const titleEl = document.getElementById("player-title");
  const artistBtn = document.getElementById("player-artist-btn");
  const likeBtn = document.getElementById("player-like-btn");
  const sourceBadge = document.getElementById("player-source-state");
  const attachBtn = document.getElementById("player-attach-btn");
  const playIcon = document.getElementById("icon-play");
  const pauseIcon = document.getElementById("icon-pause");
  const shuffleBtn = document.getElementById("btn-shuffle");
  const repeatBtn = document.getElementById("btn-repeat");
  const repeatOneBadge = document.getElementById("repeat-one-badge");
  const volOn = document.getElementById("icon-vol-on");
  const volOff = document.getElementById("icon-vol-off");
  const volSlider = document.getElementById("player-volume");

  if (track) {
    artEl.src = track.artwork;
    artEl.alt = `${track.title} artwork`;
    titleEl.textContent = track.title;
    artistBtn.textContent = track.artist;
    likeBtn.disabled = false;
    const isLiked = state.favorites.has(track.id);
    likeBtn.classList.toggle("is-liked", isLiked);
    likeBtn.querySelector("svg").setAttribute("fill", isLiked ? "currentColor" : "none");
  } else {
    artEl.src = generateSleeveArtwork("MusicFlow", "Ready to Play", "album");
    artEl.alt = "MusicFlow default sleeve";
    titleEl.textContent = "Select a track";
    artistBtn.textContent = "MusicFlow Library";
    likeBtn.disabled = true;
  }

  // Honest source / availability indicator
  sourceBadge.className = "player-source-state";
  attachBtn.classList.add("hidden");
  if (state.playbackStatus === "loading") {
    sourceBadge.textContent = "Loading preview…";
  } else if (state.playbackStatus === "preview") {
    sourceBadge.textContent = "30s Official Preview";
    sourceBadge.classList.add("is-ready");
  } else if (state.playbackStatus === "local") {
    sourceBadge.textContent = "Local Audio";
    sourceBadge.classList.add("is-ready");
  } else if (state.playbackStatus === "unavailable") {
    sourceBadge.textContent = "Preview Unavailable";
    sourceBadge.classList.add("is-unavailable");
    if (track) attachBtn.classList.remove("hidden");
  } else {
    sourceBadge.classList.add("hidden");
  }

  playIcon.classList.toggle("hidden", state.isPlaying);
  pauseIcon.classList.toggle("hidden", !state.isPlaying);

  shuffleBtn.classList.toggle("is-active", state.preferences.shuffle);
  shuffleBtn.setAttribute("aria-pressed", String(state.preferences.shuffle));

  const rep = state.preferences.repeat;
  repeatBtn.classList.toggle("is-active", rep !== "off");
  repeatBtn.setAttribute("aria-label", `Repeat mode: ${rep}`);
  repeatOneBadge.classList.toggle("hidden", rep !== "one");

  const muted = state.preferences.muted || state.preferences.volume === 0;
  volOn.classList.toggle("hidden", muted);
  volOff.classList.toggle("hidden", !muted);
  volSlider.value = String(state.preferences.muted ? 0 : state.preferences.volume);
}

function highlightPlayingTrackRows() {
  document.querySelectorAll(".track-row").forEach((row) => {
    row.classList.toggle("is-playing", row.dataset.trackId === state.currentTrackId);
  });
}

// --------------------------------------------------------------------------
// 7. User Mutations (Favorites, Playlists, Follow, Save, Search History)
// --------------------------------------------------------------------------

function toggleFavorite(trackId) {
  if (state.favorites.has(trackId)) {
    state.favorites.delete(trackId);
    showToast("Removed from Favorite Songs.");
  } else {
    state.favorites.add(trackId);
    showToast("Added to Favorite Songs.");
  }
  writeStorage(STORAGE_KEYS.favorites, Array.from(state.favorites));
  updateSidebarCounts();
  updatePlayerUI();

  document.querySelectorAll(`[data-like-track="${trackId}"]`).forEach((btn) => {
    const liked = state.favorites.has(trackId);
    btn.classList.toggle("is-liked", liked);
    btn.querySelector("svg").setAttribute("fill", liked ? "currentColor" : "none");
  });

  if (state.route.view === "favorites" || state.route.view === "library") {
    renderCurrentView();
  }
}

function toggleFollowArtist(artistName) {
  if (state.followedArtists.has(artistName)) {
    state.followedArtists.delete(artistName);
    showToast(`Unfollowed ${artistName}.`);
  } else {
    state.followedArtists.add(artistName);
    showToast(`Following ${artistName}.`);
  }
  writeStorage(STORAGE_KEYS.followedArtists, Array.from(state.followedArtists));
  renderCurrentView();
}

function toggleSaveAlbum(albumId) {
  if (state.savedAlbums.has(albumId)) {
    state.savedAlbums.delete(albumId);
    showToast("Removed album from Library.");
  } else {
    state.savedAlbums.add(albumId);
    showToast("Saved album to Library.");
  }
  writeStorage(STORAGE_KEYS.savedAlbums, Array.from(state.savedAlbums));
  renderCurrentView();
}

function toggleSavePlaylist(playlistId) {
  if (state.savedPlaylists.has(playlistId)) {
    state.savedPlaylists.delete(playlistId);
    showToast("Removed playlist from Library.");
  } else {
    state.savedPlaylists.add(playlistId);
    showToast("Saved playlist to Library.");
  }
  writeStorage(STORAGE_KEYS.savedPlaylists, Array.from(state.savedPlaylists));
  renderCurrentView();
}

function createUserPlaylist(name, initialTrackId = null) {
  const trimmed = String(name || "").trim();
  if (!trimmed) return null;
  const pl = {
    id: `upl_${Date.now()}`,
    name: trimmed,
    description: "Custom playlist created in MusicFlow.",
    isUser: true,
    artwork: generateSleeveArtwork(trimmed, "Your Playlist", "playlist"),
    trackIds: initialTrackId ? [initialTrackId] : [],
  };
  state.userPlaylists.unshift(pl);
  writeStorage(STORAGE_KEYS.userPlaylists, state.userPlaylists);
  renderSidebarUserPlaylists();
  showToast(`Created playlist "${trimmed}".`);
  return pl;
}

function renameUserPlaylist(playlistId, newName) {
  const pl = state.userPlaylists.find((p) => p.id === playlistId);
  const trimmed = String(newName || "").trim();
  if (!pl || !trimmed) return;
  pl.name = trimmed;
  pl.artwork = generateSleeveArtwork(trimmed, "Your Playlist", "playlist");
  writeStorage(STORAGE_KEYS.userPlaylists, state.userPlaylists);
  renderSidebarUserPlaylists();
  renderCurrentView();
  showToast(`Renamed playlist to "${trimmed}".`);
}

function deleteUserPlaylist(playlistId) {
  state.userPlaylists = state.userPlaylists.filter((p) => p.id !== playlistId);
  writeStorage(STORAGE_KEYS.userPlaylists, state.userPlaylists);
  renderSidebarUserPlaylists();
  showToast("Playlist deleted.");
  navigate("playlists");
}

function addTrackToUserPlaylist(playlistId, trackId) {
  const pl = state.userPlaylists.find((p) => p.id === playlistId);
  if (!pl) return;
  if (!pl.trackIds.includes(trackId)) {
    pl.trackIds.push(trackId);
    writeStorage(STORAGE_KEYS.userPlaylists, state.userPlaylists);
    showToast(`Added to "${pl.name}".`);
    if (state.route.view === "playlist" && state.route.param === playlistId) {
      renderCurrentView();
    }
  } else {
    showToast(`Already in "${pl.name}".`);
  }
}

function removeTrackFromUserPlaylist(playlistId, trackId) {
  const pl = state.userPlaylists.find((p) => p.id === playlistId);
  if (!pl) return;
  pl.trackIds = pl.trackIds.filter((id) => id !== trackId);
  writeStorage(STORAGE_KEYS.userPlaylists, state.userPlaylists);
  showToast(`Removed from "${pl.name}".`);
  renderCurrentView();
}

function addToQueue(trackId) {
  const track = getTrackById(trackId);
  if (!track) return;
  if (!state.queue.includes(trackId)) {
    state.queue.push(trackId);
  }
  renderQueueDrawer();
  showToast(`Added "${track.title}" to queue.`);
}

function recordSearchQuery(term) {
  const q = String(term || "").trim();
  if (!q) return;
  state.searchHistory = [q, ...state.searchHistory.filter((item) => item.toLowerCase() !== q.toLowerCase())].slice(0, 8);
  writeStorage(STORAGE_KEYS.searchHistory, state.searchHistory);
}

// --------------------------------------------------------------------------
// 8. Navigation & Router
// --------------------------------------------------------------------------

const VIEW_TITLES = {
  home: "Home",
  explore: "Explore",
  discover: "Discover",
  trending: "Trending Charts",
  "new-releases": "New Releases",
  artists: "Popular Artists",
  albums: "Albums",
  playlists: "Playlists",
  favorites: "Favorite Songs",
  recent: "Recently Played",
  library: "My Library",
  search: "Search",
  artist: "Artist Profile",
  album: "Album",
  playlist: "Playlist",
};

function navigate(view, param = null, pushHistory = true) {
  state.route = { view, param };
  if (pushHistory) {
    state.historyStack = state.historyStack.slice(0, state.historyIndex + 1);
    state.historyStack.push({ view, param });
    state.historyIndex = state.historyStack.length - 1;
  }
  closeMobileSidebar();
  updateNavIndicators();
  renderCurrentView();
  document.getElementById("app-main").scrollTop = 0;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateNavIndicators() {
  const { view } = state.route;
  document.querySelectorAll(".nav-item[data-nav]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.nav === view);
  });
  document.querySelectorAll(".mobile-nav-btn[data-nav]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.nav === view);
  });

  const backBtn = document.getElementById("nav-back-btn");
  const fwdBtn = document.getElementById("nav-forward-btn");
  if (backBtn) backBtn.disabled = state.historyIndex <= 0;
  if (fwdBtn) fwdBtn.disabled = state.historyIndex >= state.historyStack.length - 1;

  const crumb = document.getElementById("topbar-breadcrumb");
  if (crumb) {
    if (view === "artist" && state.route.param) crumb.textContent = state.route.param;
    else if (view === "album" && state.route.param) {
      const alb = ALBUMS.find((a) => a.id === state.route.param);
      crumb.textContent = alb ? alb.title : "Album";
    } else if (view === "playlist" && state.route.param) {
      const pl = getPlaylistById(state.route.param);
      crumb.textContent = pl ? pl.name : "Playlist";
    } else {
      crumb.textContent = VIEW_TITLES[view] || "MusicFlow";
    }
  }
}

function updateSidebarCounts() {
  const favBadge = document.getElementById("nav-fav-count");
  if (favBadge) favBadge.textContent = String(state.favorites.size);
}

function renderSidebarUserPlaylists() {
  const container = document.getElementById("group-user-playlists");
  if (!container) return;
  if (state.userPlaylists.length === 0) {
    container.innerHTML = `<li class="nav-empty-note" style="padding:6px 12px;font-size:0.8rem;color:var(--text-muted);">No custom playlists yet</li>`;
    return;
  }
  container.innerHTML = state.userPlaylists
    .map(
      (pl) => `
      <li>
        <button type="button" class="nav-item ${state.route.view === "playlist" && state.route.param === pl.id ? "is-active" : ""}" data-open-playlist="${escapeHtml(pl.id)}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
          <span>${escapeHtml(pl.name)}</span>
          <span class="nav-count">${pl.trackIds.length}</span>
        </button>
      </li>`
    )
    .join("");
}

// --------------------------------------------------------------------------
// 9. Reusable HTML Component Builders
// --------------------------------------------------------------------------

function renderTrackRow(track, index, contextIds, options = {}) {
  const isPlaying = state.currentTrackId === track.id;
  const isLiked = state.favorites.has(track.id);
  const albumObj = ALBUMS.find((a) => a.title === track.album && a.artist === track.artist);

  return `
    <div class="track-row ${isPlaying ? "is-playing" : ""}" data-track-id="${escapeHtml(track.id)}">
      <div class="track-index-cell">
        <span class="track-num">${index + 1}</span>
        <button type="button" class="track-play-inline" data-play-track="${escapeHtml(track.id)}" data-context-list="${escapeHtml(contextIds.join(","))}" aria-label="Play ${escapeHtml(track.title)}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
      <div class="track-main-cell">
        <img class="track-art-sm" data-track-art="${escapeHtml(track.id)}" src="${escapeHtml(track.artwork)}" alt="${escapeHtml(track.title)}" loading="lazy" referrerpolicy="no-referrer" />
        <div class="track-info-col">
          <button type="button" class="track-title-link" data-play-track="${escapeHtml(track.id)}" data-context-list="${escapeHtml(contextIds.join(","))}">${escapeHtml(track.title)}</button>
          <div class="track-artist-sub">
            ${
              track.genre === "Local"
                ? `<span>${escapeHtml(track.artist)}</span>`
                : `<button type="button" class="inline-link" data-open-artist="${escapeHtml(track.artist)}">${escapeHtml(track.artist)}</button>`
            }
          </div>
        </div>
      </div>
      <div class="track-album-cell">
        ${
          albumObj
            ? `<button type="button" class="inline-link" data-open-album="${escapeHtml(albumObj.id)}">${escapeHtml(track.album)}</button>`
            : `<span>${escapeHtml(track.album)}</span>`
        }
      </div>
      <div class="track-genre-cell">${escapeHtml(track.genre)} · ${track.year}</div>
      <div class="track-actions-cell">
        <button type="button" class="icon-btn-sm ${isLiked ? "is-liked" : ""}" data-like-track="${escapeHtml(track.id)}" title="Like song" aria-label="Like ${escapeHtml(track.title)}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="${isLiked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M12 20.5l-1.4-1.3C5.4 14.5 2 11.4 2 7.5 2 4.5 4.4 2 7.5 2c1.8 0 3.5.9 4.5 2.2C13 2.9 14.7 2 16.5 2 19.6 2 22 4.5 22 7.5c0 3.9-3.4 7-8.6 11.7L12 20.5z" stroke-linejoin="round"/></svg>
        </button>
        <button type="button" class="icon-btn-sm" data-add-playlist="${escapeHtml(track.id)}" title="Add to playlist" aria-label="Add ${escapeHtml(track.title)} to playlist">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>
        </button>
        <button type="button" class="icon-btn-sm" data-add-queue="${escapeHtml(track.id)}" title="Add to queue" aria-label="Add ${escapeHtml(track.title)} to queue">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h10M4 18h10M18 15v6M15 18h6" stroke-linecap="round"/></svg>
        </button>
        ${
          options.removeFromPlaylistId
            ? `<button type="button" class="icon-btn-sm" data-remove-from-playlist="${escapeHtml(options.removeFromPlaylistId)}" data-track-id="${escapeHtml(track.id)}" title="Remove from playlist" aria-label="Remove from playlist">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/></svg>
              </button>`
            : ""
        }
        <span class="track-duration">${formatDuration(track.duration)}</span>
      </div>
    </div>
  `;
}

function renderTrackTable(tracks, options = {}) {
  if (!tracks || tracks.length === 0) {
    return `
      <div class="empty-state">
        <h3 class="empty-title">${escapeHtml(options.emptyTitle || "No tracks found")}</h3>
        <p class="empty-desc">${escapeHtml(options.emptyDesc || "Try a different filter or explore MusicFlow's 290+ song library.")}</p>
      </div>
    `;
  }
  const contextIds = tracks.map((t) => t.id);
  return `
    <div class="track-table-wrap">
      <div class="track-table-head">
        <span style="text-align:center;">#</span>
        <span>Title</span>
        <span class="col-album">Album</span>
        <span class="col-genre">Genre · Year</span>
        <span style="text-align:right;">Actions · Time</span>
      </div>
      ${tracks.map((t, idx) => renderTrackRow(t, idx, contextIds, options)).join("")}
    </div>
  `;
}

function renderPlaylistCard(pl) {
  const firstTrack = pl.trackIds[0];
  return `
    <div class="media-card" data-open-playlist="${escapeHtml(pl.id)}" role="button" tabindex="0">
      <div class="media-thumb-wrap">
        <img class="media-thumb" data-playlist-art="${escapeHtml(pl.id)}" src="${escapeHtml(pl.artwork)}" alt="${escapeHtml(pl.name)}" loading="lazy" referrerpolicy="no-referrer" />
        ${
          firstTrack
            ? `<button type="button" class="card-play-fab" data-play-collection="playlist" data-collection-id="${escapeHtml(pl.id)}" aria-label="Play ${escapeHtml(pl.name)}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </button>`
            : ""
        }
      </div>
      <div>
        <div class="media-title">${escapeHtml(pl.name)}</div>
        <div class="media-meta">${pl.trackIds.length} tracks · ${pl.isUser ? "Custom" : "Curated"}</div>
      </div>
    </div>
  `;
}

function renderAlbumCard(alb) {
  return `
    <div class="media-card" data-open-album="${escapeHtml(alb.id)}" role="button" tabindex="0">
      <div class="media-thumb-wrap">
        <img class="media-thumb" data-album-art="${escapeHtml(alb.id)}" src="${escapeHtml(alb.artwork)}" alt="${escapeHtml(alb.title)}" loading="lazy" referrerpolicy="no-referrer" />
        <button type="button" class="card-play-fab" data-play-collection="album" data-collection-id="${escapeHtml(alb.id)}" aria-label="Play ${escapeHtml(alb.title)}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
      <div>
        <div class="media-title">${escapeHtml(alb.title)}</div>
        <div class="media-meta">${escapeHtml(alb.artist)} · ${alb.year}</div>
      </div>
    </div>
  `;
}

function renderArtistCard(art) {
  return `
    <div class="media-card" data-open-artist="${escapeHtml(art.name)}" role="button" tabindex="0">
      <div class="media-thumb-wrap is-round">
        <img class="media-thumb" src="${escapeHtml(art.artwork)}" alt="${escapeHtml(art.name)}" loading="lazy" referrerpolicy="no-referrer" />
        <button type="button" class="card-play-fab" data-play-collection="artist" data-collection-id="${escapeHtml(art.name)}" aria-label="Play ${escapeHtml(art.name)}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
      <div style="text-align:center;">
        <div class="media-title">${escapeHtml(art.name)}</div>
        <div class="media-meta">${escapeHtml(art.genre)} · ${art.trackIds.length} tracks</div>
      </div>
    </div>
  `;
}

// --------------------------------------------------------------------------
// 10. Page Views
// --------------------------------------------------------------------------

function renderHomeView() {
  const featuredArtist = ARTISTS.find((a) => a.name === "The Weeknd") || ARTISTS[0];
  const trendingTracks = TRACKS.slice().sort((a, b) => b.popularity - a.popularity).slice(0, 8);
  const popularPlaylists = CURATED_PLAYLISTS.slice(0, 10);
  const newReleases = ALBUMS.filter((a) => a.year >= 2022).slice(0, 10);
  const recentObjs = state.recentTracks.map(getTrackById).filter(Boolean).slice(0, 6);
  const recommended = TRACKS.filter((t) => !state.recentTracks.includes(t.id))
    .sort((a, b) => ((hashString(a.title) % 100) + a.popularity) - ((hashString(b.title) % 100) + b.popularity))
    .reverse()
    .slice(0, 8);

  return `
    <div class="view-fade-in">
      <section class="hero-grid" aria-label="Featured Hero">
        <div class="hero-card">
          <img class="hero-bg-img" src="${EDITORIAL_IMAGES.hero}" alt="MusicFlow listening studio turntable" referrerpolicy="no-referrer" />
          <div class="hero-scrim"></div>
          <div class="hero-content">
            <p class="hero-kicker">MusicFlow · ${TRACKS.length} Songs · ${CURATED_PLAYLISTS.length} Curated Playlists</p>
            <h1 class="hero-headline">Your Music. Your World.</h1>
            <p class="hero-sub">Discover millions of sounds, explore legendary artists, and enjoy music without limits.</p>
            <div class="hero-actions">
              <button type="button" class="btn-primary" data-play-collection="playlist" data-collection-id="pl_1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                <span>Play Today's Top Hits</span>
              </button>
              <button type="button" class="btn-secondary" data-nav="explore">Explore 14 Genres</button>
            </div>
          </div>
        </div>

        <div class="hero-spotlight">
          <div class="spotlight-top">
            <img class="spotlight-art" src="${escapeHtml(featuredArtist.artwork)}" alt="${escapeHtml(featuredArtist.name)}" referrerpolicy="no-referrer" />
            <div>
              <p class="spotlight-kicker">Featured Artist Spotlight</p>
              <h2 class="spotlight-name">${escapeHtml(featuredArtist.name)}</h2>
              <p class="spotlight-meta">${escapeHtml(featuredArtist.genre)} · ${formatListeners(featuredArtist.monthlyListenersDemo)} monthly listeners (Demo metric)</p>
            </div>
          </div>
          <p class="spotlight-bio">${escapeHtml(featuredArtist.bio)}</p>
          <div class="spotlight-actions">
            <button type="button" class="btn-primary" data-play-collection="artist" data-collection-id="${escapeHtml(featuredArtist.name)}">Play Top Tracks</button>
            <button type="button" class="btn-secondary" data-open-artist="${escapeHtml(featuredArtist.name)}">View Artist</button>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title">Popular Playlists</h2>
            <p class="section-subtitle">Handcrafted mixes across global charts, moods, and regions</p>
          </div>
          <button type="button" class="btn-text" data-nav="playlists">View all ${getAllPlaylists().length} playlists</button>
        </div>
        <div class="card-grid">
          ${popularPlaylists.map(renderPlaylistCard).join("")}
        </div>
      </section>

      <section class="section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title">Trending Now</h2>
            <p class="section-subtitle">Most played tracks across Pop, Hip-Hop, Rock, and Global charts</p>
          </div>
          <button type="button" class="btn-text" data-nav="trending">Full Top Charts</button>
        </div>
        ${renderTrackTable(trendingTracks)}
      </section>

      <section class="section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title">New Releases</h2>
            <p class="section-subtitle">Recent albums and standout records from 2022–2024</p>
          </div>
          <button type="button" class="btn-text" data-nav="new-releases">Browse all releases</button>
        </div>
        <div class="card-grid">
          ${newReleases.map(renderAlbumCard).join("")}
        </div>
      </section>

      ${
        recentObjs.length > 0
          ? `<section class="section-block">
              <div class="section-header">
                <div>
                  <h2 class="section-title">Recently Played</h2>
                  <p class="section-subtitle">Jump right back into your latest listening session</p>
                </div>
                <button type="button" class="btn-text" data-nav="recent">View history</button>
              </div>
              ${renderTrackTable(recentObjs)}
            </section>`
          : ""
      }

      <section class="section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title">Recommended For You</h2>
            <p class="section-subtitle">Personalized selections from our 290+ track international catalog</p>
          </div>
          <button type="button" class="btn-text" data-nav="discover">Discover more</button>
        </div>
        ${renderTrackTable(recommended)}
      </section>
    </div>
  `;
}

function renderExploreView(mode = "explore") {
  const activeCat = state.preferences.exploreCategory || "Pop";
  const catObj = CATEGORIES.find((c) => c.id === activeCat) || CATEGORIES[0];
  const catTracks = TRACKS.filter((t) => t.genre === catObj.id);
  const catArtists = ARTISTS.filter((a) => a.genre === catObj.id);
  const catPlaylists = CURATED_PLAYLISTS.filter((pl) =>
    pl.trackIds.some((id) => {
      const tr = getTrackById(id);
      return tr && tr.genre === catObj.id;
    })
  ).slice(0, 6);

  return `
    <div class="view-fade-in">
      <div class="section-header" style="margin-top:0;">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">${mode === "discover" ? "Discover Your Sound" : "Explore Genres & Regions"}</h1>
          <p class="section-subtitle">14 curated musical worlds spanning global pop, electronic, jazz, classical, and regional scenes</p>
        </div>
      </div>

      <div class="genre-grid">
        ${CATEGORIES.map((cat) => {
          const catGenreTracks = TRACKS.filter((t) => t.genre === cat.id);
          const count = catGenreTracks.length;
          const leadTrack =
            catGenreTracks.find((t) => t.officialArtApplied) ||
            catGenreTracks.slice().sort((a, b) => b.popularity - a.popularity)[0];
          const art = leadTrack ? leadTrack.artwork : generateSleeveArtwork(cat.name, `${count} tracks`, "playlist");
          const isSelected = cat.id === catObj.id;
          return `
            <button type="button" class="genre-card" data-select-category="${escapeHtml(cat.id)}" style="background: linear-gradient(135deg, ${cat.color}33 0%, var(--bg-card) 85%); ${isSelected ? `border-color:${cat.color};box-shadow:inset 0 0 0 1px ${cat.color};` : ""}">
              <img class="genre-card-art" data-genre-art="${escapeHtml(cat.id)}" src="${escapeHtml(art)}" alt="${escapeHtml(cat.name)}" referrerpolicy="no-referrer" />
              <div class="genre-card-title">${escapeHtml(cat.name)}</div>
              <div class="genre-card-meta">${count} tracks · ${escapeHtml(cat.desc)}</div>
            </button>
          `;
        }).join("")}
      </div>

      <section class="section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title">${escapeHtml(catObj.name)} — ${catTracks.length} Tracks</h2>
            <p class="section-subtitle">${escapeHtml(catObj.desc)}</p>
          </div>
          <button type="button" class="btn-primary" data-play-genre="${escapeHtml(catObj.id)}">Play ${escapeHtml(catObj.name)}</button>
        </div>
        ${renderTrackTable(catTracks)}
      </section>

      ${
        catArtists.length > 0
          ? `<section class="section-block">
              <div class="section-header">
                <h2 class="section-title">Featured ${escapeHtml(catObj.name)} Artists</h2>
              </div>
              <div class="card-grid">${catArtists.map(renderArtistCard).join("")}</div>
            </section>`
          : ""
      }

      ${
        catPlaylists.length > 0
          ? `<section class="section-block">
              <div class="section-header">
                <h2 class="section-title">Popular ${escapeHtml(catObj.name)} Playlists</h2>
              </div>
              <div class="card-grid">${catPlaylists.map(renderPlaylistCard).join("")}</div>
            </section>`
          : ""
      }
    </div>
  `;
}

function renderTrendingView() {
  const ranked = TRACKS.slice().sort((a, b) => b.popularity - a.popularity).slice(0, 50);
  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">Trending Charts — Top 50</h1>
          <p class="section-subtitle">MusicFlow's highest-momentum global and regional tracks</p>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn-primary" data-play-collection="trending">Play All</button>
          <button type="button" class="btn-secondary" data-shuffle-collection="trending">Shuffle</button>
        </div>
      </div>
      ${renderTrackTable(ranked)}
    </div>
  `;
}

function renderNewReleasesView() {
  const recentAlbums = ALBUMS.filter((a) => a.year >= 2021).sort((a, b) => b.year - a.year);
  const recentTracks = TRACKS.filter((t) => t.year >= 2022).sort((a, b) => b.year - a.year || b.popularity - a.popularity);
  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">New Releases</h1>
          <p class="section-subtitle">Latest albums, EPs, and standout singles</p>
        </div>
      </div>
      <div class="card-grid">
        ${recentAlbums.map(renderAlbumCard).join("")}
      </div>
      <section class="section-block">
        <div class="section-header">
          <h2 class="section-title">Recent Singles & Highlights</h2>
        </div>
        ${renderTrackTable(recentTracks)}
      </section>
    </div>
  `;
}

function renderArtistsDirectoryView() {
  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">Popular Artists (${ARTISTS.length})</h1>
          <p class="section-subtitle">Select any artist to explore their biography, top songs, albums, and related artists</p>
        </div>
      </div>
      <div class="card-grid">
        ${ARTISTS.map(renderArtistCard).join("")}
      </div>
    </div>
  `;
}

function renderAlbumsDirectoryView() {
  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">Albums (${ALBUMS.length})</h1>
          <p class="section-subtitle">Complete album catalog across international pop, hip-hop, rock, and regional classics</p>
        </div>
      </div>
      <div class="card-grid">
        ${ALBUMS.map(renderAlbumCard).join("")}
      </div>
    </div>
  `;
}

function renderPlaylistsDirectoryView() {
  const all = getAllPlaylists();
  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">Playlists (${all.length})</h1>
          <p class="section-subtitle">${state.userPlaylists.length} custom playlists · ${CURATED_PLAYLISTS.length} curated editorial collections</p>
        </div>
        <button type="button" class="btn-primary" id="view-create-playlist-btn">+ Create Playlist</button>
      </div>
      <div class="card-grid">
        ${all.map(renderPlaylistCard).join("")}
      </div>
    </div>
  `;
}

function renderArtistProfileView(artistName) {
  const artist = ARTISTS.find((a) => a.name === artistName);
  if (!artist) return `<div class="empty-state"><h3 class="empty-title">Artist not found</h3></div>`;

  const artistTracks = artist.trackIds.map(getTrackById).filter(Boolean).sort((a, b) => b.popularity - a.popularity);
  const artistAlbums = ALBUMS.filter((alb) => alb.artist === artist.name && alb.trackIds.length > 1);
  const singles = ALBUMS.filter((alb) => alb.artist === artist.name && alb.trackIds.length === 1);
  const related = ARTISTS.filter((a) => a.name !== artist.name && a.genre === artist.genre).slice(0, 6);
  const isFollowed = state.followedArtists.has(artist.name);

  return `
    <div class="view-fade-in">
      <div class="detail-banner">
        <img class="detail-cover is-round" src="${escapeHtml(artist.artwork)}" alt="${escapeHtml(artist.name)}" referrerpolicy="no-referrer" />
        <div class="detail-info">
          <p class="detail-kicker">Verified Artist · ${escapeHtml(artist.genre)}</p>
          <h1 class="detail-title">${escapeHtml(artist.name)}</h1>
          <p class="detail-meta">${formatListeners(artist.monthlyListenersDemo)} monthly listeners (Demo data) · ${artistTracks.length} songs</p>
          <p class="detail-bio">${escapeHtml(artist.bio)}</p>
          <div class="detail-actions">
            <button type="button" class="btn-primary" data-play-collection="artist" data-collection-id="${escapeHtml(artist.name)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              <span>Play All</span>
            </button>
            <button type="button" class="btn-secondary" data-toggle-follow="${escapeHtml(artist.name)}">
              ${isFollowed ? "Following" : "Follow"}
            </button>
          </div>
        </div>
      </div>

      <section class="section-block" style="margin-top:0;">
        <div class="section-header">
          <h2 class="section-title">Popular Songs</h2>
        </div>
        ${renderTrackTable(artistTracks)}
      </section>

      ${
        artistAlbums.length > 0
          ? `<section class="section-block">
              <div class="section-header"><h2 class="section-title">Albums</h2></div>
              <div class="card-grid">${artistAlbums.map(renderAlbumCard).join("")}</div>
            </section>`
          : ""
      }

      ${
        singles.length > 0
          ? `<section class="section-block">
              <div class="section-header"><h2 class="section-title">Singles & Appearances</h2></div>
              <div class="card-grid">${singles.map(renderAlbumCard).join("")}</div>
            </section>`
          : ""
      }

      ${
        related.length > 0
          ? `<section class="section-block">
              <div class="section-header"><h2 class="section-title">Related Artists</h2></div>
              <div class="card-grid">${related.map(renderArtistCard).join("")}</div>
            </section>`
          : ""
      }
    </div>
  `;
}

function renderAlbumDetailView(albumId) {
  const album = ALBUMS.find((a) => a.id === albumId);
  if (!album) return `<div class="empty-state"><h3 class="empty-title">Album not found</h3></div>`;
  const tracks = album.trackIds.map(getTrackById).filter(Boolean);
  const totalSec = tracks.reduce((sum, t) => sum + t.duration, 0);
  const isSaved = state.savedAlbums.has(album.id);

  return `
    <div class="view-fade-in">
      <div class="detail-banner">
        <img class="detail-cover" data-album-art="${escapeHtml(album.id)}" src="${escapeHtml(album.artwork)}" alt="${escapeHtml(album.title)}" referrerpolicy="no-referrer" />
        <div class="detail-info">
          <p class="detail-kicker">Album · ${escapeHtml(album.genre)}</p>
          <h1 class="detail-title">${escapeHtml(album.title)}</h1>
          <p class="detail-meta">
            <button type="button" class="inline-link" data-open-artist="${escapeHtml(album.artist)}" style="font-weight:600;color:var(--text-primary);">${escapeHtml(album.artist)}</button>
            · ${album.year} · ${tracks.length} tracks · ${formatDuration(totalSec)}
          </p>
          <div class="detail-actions">
            <button type="button" class="btn-primary" data-play-collection="album" data-collection-id="${escapeHtml(album.id)}">Play Album</button>
            <button type="button" class="btn-secondary" data-shuffle-collection="album" data-collection-id="${escapeHtml(album.id)}">Shuffle</button>
            <button type="button" class="btn-secondary" data-toggle-save-album="${escapeHtml(album.id)}">${isSaved ? "Saved in Library" : "Save Album"}</button>
          </div>
        </div>
      </div>
      ${renderTrackTable(tracks)}
    </div>
  `;
}

function renderPlaylistDetailView(playlistId) {
  const pl = getPlaylistById(playlistId);
  if (!pl) return `<div class="empty-state"><h3 class="empty-title">Playlist not found</h3></div>`;
  const tracks = pl.trackIds.map(getTrackById).filter(Boolean);
  const totalSec = tracks.reduce((sum, t) => sum + t.duration, 0);
  const isSaved = state.savedPlaylists.has(pl.id);

  return `
    <div class="view-fade-in">
      <div class="detail-banner">
        <img class="detail-cover" data-playlist-art="${escapeHtml(pl.id)}" src="${escapeHtml(pl.artwork)}" alt="${escapeHtml(pl.name)}" referrerpolicy="no-referrer" />
        <div class="detail-info">
          <p class="detail-kicker">${pl.isUser ? "Custom Playlist" : "Curated Playlist"}</p>
          <h1 class="detail-title">${escapeHtml(pl.name)}</h1>
          <p class="detail-bio">${escapeHtml(pl.description)}</p>
          <p class="detail-meta">${tracks.length} songs · ${formatDuration(totalSec)}</p>
          <div class="detail-actions">
            ${
              tracks.length > 0
                ? `<button type="button" class="btn-primary" data-play-collection="playlist" data-collection-id="${escapeHtml(pl.id)}">Play All</button>
                   <button type="button" class="btn-secondary" data-shuffle-collection="playlist" data-collection-id="${escapeHtml(pl.id)}">Shuffle</button>`
                : ""
            }
            ${
              pl.isUser
                ? `<button type="button" class="btn-secondary" data-open-add-songs="${escapeHtml(pl.id)}">+ Add Songs</button>
                   <button type="button" class="btn-secondary" data-rename-playlist="${escapeHtml(pl.id)}">Rename</button>
                   <button type="button" class="btn-danger" data-delete-playlist="${escapeHtml(pl.id)}">Delete</button>`
                : `<button type="button" class="btn-secondary" data-toggle-save-playlist="${escapeHtml(pl.id)}">${isSaved ? "Saved in Library" : "Save Playlist"}</button>`
            }
          </div>
        </div>
      </div>
      ${renderTrackTable(tracks, {
        removeFromPlaylistId: pl.isUser ? pl.id : null,
        emptyTitle: "This playlist is empty",
        emptyDesc: pl.isUser
          ? "Click '+ Add Songs' above or the '+' icon on any song across MusicFlow to build this playlist."
          : "No tracks available in this playlist.",
      })}
    </div>
  `;
}

function renderFavoritesView() {
  const tracks = Array.from(state.favorites).map(getTrackById).filter(Boolean);
  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">Favorite Songs (${tracks.length})</h1>
          <p class="section-subtitle">Tracks you've liked across the MusicFlow catalog</p>
        </div>
        ${
          tracks.length > 0
            ? `<button type="button" class="btn-primary" data-play-collection="favorites">Play Favorites</button>`
            : ""
        }
      </div>
      ${renderTrackTable(tracks, {
        emptyTitle: "No favorite songs yet",
        emptyDesc: "Tap the heart button on any song or inside the bottom player to save tracks here.",
      })}
    </div>
  `;
}

function renderRecentView() {
  const tracks = state.recentTracks.map(getTrackById).filter(Boolean);
  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">Recently Played (${tracks.length})</h1>
          <p class="section-subtitle">Your listening history persisted locally on this device</p>
        </div>
        ${
          tracks.length > 0
            ? `<button type="button" class="btn-secondary" id="clear-recent-btn">Clear History</button>`
            : ""
        }
      </div>
      ${renderTrackTable(tracks, {
        emptyTitle: "No listening history yet",
        emptyDesc: "Play any song or import a local audio track to start building your listening timeline.",
      })}
    </div>
  `;
}

function renderLibraryView() {
  const tab = state.preferences.libraryTab || "liked";
  const likedTracks = Array.from(state.favorites).map(getTrackById).filter(Boolean);
  const savedAlbs = Array.from(state.savedAlbums)
    .map((id) => ALBUMS.find((a) => a.id === id))
    .filter(Boolean);
  const followedArts = Array.from(state.followedArtists)
    .map((name) => ARTISTS.find((a) => a.name === name))
    .filter(Boolean);
  const savedPls = [
    ...state.userPlaylists,
    ...Array.from(state.savedPlaylists)
      .map((id) => CURATED_PLAYLISTS.find((p) => p.id === id))
      .filter(Boolean),
  ];

  // Compute Listening Stats
  const topGenreEntry = Object.entries(state.stats.genreCounts || {}).sort((a, b) => b[1] - a[1])[0];
  const topArtistEntry = Object.entries(state.stats.artistCounts || {}).sort((a, b) => b[1] - a[1])[0];
  const minsListened = Math.round((state.stats.totalSecondsListened || 0) / 60);

  let tabBody = "";
  if (tab === "liked") {
    tabBody = renderTrackTable(likedTracks, {
      emptyTitle: "No liked songs yet",
      emptyDesc: "Heart tracks anywhere in MusicFlow to collect them here.",
    });
  } else if (tab === "albums") {
    tabBody = savedAlbs.length
      ? `<div class="card-grid">${savedAlbs.map(renderAlbumCard).join("")}</div>`
      : `<div class="empty-state"><h3 class="empty-title">No saved albums</h3><p class="empty-desc">Open any album and click Save Album to keep it in your library.</p></div>`;
  } else if (tab === "artists") {
    tabBody = followedArts.length
      ? `<div class="card-grid">${followedArts.map(renderArtistCard).join("")}</div>`
      : `<div class="empty-state"><h3 class="empty-title">No followed artists</h3><p class="empty-desc">Follow artists from their profile pages to track them here.</p></div>`;
  } else if (tab === "playlists") {
    tabBody = savedPls.length
      ? `<div class="card-grid">${savedPls.map(renderPlaylistCard).join("")}</div>`
      : `<div class="empty-state"><h3 class="empty-title">No playlists saved</h3><p class="empty-desc">Create a custom playlist or save a curated mix.</p></div>`;
  } else if (tab === "local") {
    tabBody = `
      <div id="local-dropzone" class="dropzone">
        <h3 style="font-family:var(--font-display);font-size:1.1rem;margin-bottom:6px;">Drag & Drop Local Audio Files</h3>
        <p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:14px;">Supports MP3, WAV, M4A, OGG, and FLAC with real HTML5 playback and live Web Audio spectrum visualization.</p>
        <label class="btn-primary" for="global-audio-upload" style="cursor:pointer;">Choose Audio Files</label>
      </div>
      ${renderTrackTable(state.localTracks, {
        emptyTitle: "No local audio files imported yet",
        emptyDesc: "Drop audio files above or use 'Import Local Audio' in the sidebar.",
      })}
    `;
  }

  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.85rem;">My Library & Listening Stats</h1>
          <p class="section-subtitle">Your saved collection, local audio files, and real-time listening analytics</p>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Tracks Played</div>
          <div class="stat-value">${state.stats.totalPlays}</div>
          <div class="stat-sub">${state.recentTracks.length} unique recent tracks</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Listening Time</div>
          <div class="stat-value">${minsListened} min</div>
          <div class="stat-sub">${Math.round(state.stats.totalSecondsListened)}s logged in audio engine</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Top Genre</div>
          <div class="stat-value" style="font-size:1.35rem;">${topGenreEntry ? escapeHtml(topGenreEntry[0]) : "—"}</div>
          <div class="stat-sub">${topGenreEntry ? `${topGenreEntry[1]} plays` : "Play tracks to populate"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Top Artist</div>
          <div class="stat-value" style="font-size:1.35rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${topArtistEntry ? escapeHtml(topArtistEntry[0]) : "—"}</div>
          <div class="stat-sub">${topArtistEntry ? `${topArtistEntry[1]} plays` : "Play tracks to populate"}</div>
        </div>
      </div>

      <div class="filter-bar" role="tablist" aria-label="Library sections">
        <button type="button" class="filter-tab ${tab === "liked" ? "is-active" : ""}" data-library-tab="liked">Liked Songs (${likedTracks.length})</button>
        <button type="button" class="filter-tab ${tab === "playlists" ? "is-active" : ""}" data-library-tab="playlists">Playlists (${savedPls.length})</button>
        <button type="button" class="filter-tab ${tab === "albums" ? "is-active" : ""}" data-library-tab="albums">Saved Albums (${savedAlbs.length})</button>
        <button type="button" class="filter-tab ${tab === "artists" ? "is-active" : ""}" data-library-tab="artists">Followed Artists (${followedArts.length})</button>
        <button type="button" class="filter-tab ${tab === "local" ? "is-active" : ""}" data-library-tab="local">Local Audio (${state.localTracks.length})</button>
      </div>

      ${tabBody}
    </div>
  `;
}

function runSearch(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) {
    return { songs: [], artists: [], albums: [], playlists: [], genres: [] };
  }
  return {
    songs: TRACKS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q) ||
        t.genre.toLowerCase().includes(q)
    ),
    artists: ARTISTS.filter((a) => a.name.toLowerCase().includes(q) || a.genre.toLowerCase().includes(q)),
    albums: ALBUMS.filter((a) => a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q)),
    playlists: getAllPlaylists().filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    ),
    genres: CATEGORIES.filter((c) => c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)),
  };
}

function renderSearchView() {
  const q = state.searchQuery.trim();
  const filter = state.preferences.searchFilter || "all";
  const popularSearches = ["Blinding Lights", "Taylor Swift", "Eminem", "Uzbek Music", "Night Drive", "Coldplay", "BLACKPINK", "Ludovico Einaudi"];

  if (!q) {
    return `
      <div class="view-fade-in">
        <div class="section-header">
          <div>
            <h1 class="section-title" style="font-size:1.85rem;">Search MusicFlow</h1>
            <p class="section-subtitle">Search across ${TRACKS.length} songs, ${ARTISTS.length} artists, ${ALBUMS.length} albums, and ${getAllPlaylists().length} playlists</p>
          </div>
        </div>

        ${
          state.searchHistory.length > 0
            ? `<section class="section-block" style="margin-top:12px;">
                <div class="section-header">
                  <h2 class="section-title" style="font-size:1.15rem;">Recent Searches</h2>
                  <button type="button" class="btn-text" id="clear-search-history-btn">Clear search history</button>
                </div>
                <div class="filter-bar">
                  ${state.searchHistory
                    .map(
                      (term) =>
                        `<button type="button" class="filter-tab" data-quick-search="${escapeHtml(term)}">${escapeHtml(term)}</button>`
                    )
                    .join("")}
                </div>
              </section>`
            : ""
        }

        <section class="section-block" style="margin-top:24px;">
          <div class="section-header">
            <h2 class="section-title" style="font-size:1.15rem;">Popular Searches</h2>
          </div>
          <div class="filter-bar">
            ${popularSearches
              .map(
                (term) =>
                  `<button type="button" class="filter-tab" data-quick-search="${escapeHtml(term)}">${escapeHtml(term)}</button>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  const results = runSearch(q);
  const totalMatches =
    results.songs.length +
    results.artists.length +
    results.albums.length +
    results.playlists.length +
    results.genres.length;

  return `
    <div class="view-fade-in">
      <div class="section-header">
        <div>
          <h1 class="section-title" style="font-size:1.75rem;">Results for "${escapeHtml(q)}"</h1>
          <p class="section-subtitle">${totalMatches} matches found</p>
        </div>
      </div>

      <div class="filter-bar">
        <button type="button" class="filter-tab ${filter === "all" ? "is-active" : ""}" data-search-filter="all">All (${totalMatches})</button>
        <button type="button" class="filter-tab ${filter === "songs" ? "is-active" : ""}" data-search-filter="songs">Songs (${results.songs.length})</button>
        <button type="button" class="filter-tab ${filter === "artists" ? "is-active" : ""}" data-search-filter="artists">Artists (${results.artists.length})</button>
        <button type="button" class="filter-tab ${filter === "albums" ? "is-active" : ""}" data-search-filter="albums">Albums (${results.albums.length})</button>
        <button type="button" class="filter-tab ${filter === "playlists" ? "is-active" : ""}" data-search-filter="playlists">Playlists (${results.playlists.length})</button>
        <button type="button" class="filter-tab ${filter === "genres" ? "is-active" : ""}" data-search-filter="genres">Genres (${results.genres.length})</button>
      </div>

      ${
        totalMatches === 0
          ? `<div class="empty-state">
              <h3 class="empty-title">No matches for "${escapeHtml(q)}"</h3>
              <p class="empty-desc">Check your spelling or try searching by artist name, album, or genre like Pop, Hip-Hop, Uzbek Music, or Classical.</p>
              <button type="button" class="btn-secondary" id="reset-search-btn">Clear Search</button>
            </div>`
          : `
            ${
              (filter === "all" || filter === "songs") && results.songs.length > 0
                ? `<section class="section-block" style="margin-top:16px;"><div class="section-header"><h2 class="section-title">Songs</h2></div>${renderTrackTable(results.songs.slice(0, 40))}</section>`
                : ""
            }
            ${
              (filter === "all" || filter === "artists") && results.artists.length > 0
                ? `<section class="section-block"><div class="section-header"><h2 class="section-title">Artists</h2></div><div class="card-grid">${results.artists.map(renderArtistCard).join("")}</div></section>`
                : ""
            }
            ${
              (filter === "all" || filter === "albums") && results.albums.length > 0
                ? `<section class="section-block"><div class="section-header"><h2 class="section-title">Albums</h2></div><div class="card-grid">${results.albums.map(renderAlbumCard).join("")}</div></section>`
                : ""
            }
            ${
              (filter === "all" || filter === "playlists") && results.playlists.length > 0
                ? `<section class="section-block"><div class="section-header"><h2 class="section-title">Playlists</h2></div><div class="card-grid">${results.playlists.map(renderPlaylistCard).join("")}</div></section>`
                : ""
            }
            ${
              (filter === "all" || filter === "genres") && results.genres.length > 0
                ? `<section class="section-block"><div class="section-header"><h2 class="section-title">Genres</h2></div><div class="genre-grid">${results.genres
                    .map(
                      (c) => `<button type="button" class="genre-card" data-open-genre="${escapeHtml(c.id)}" style="background:linear-gradient(135deg, ${c.color}44 0%, var(--bg-card) 85%);"><div class="genre-card-title">${escapeHtml(c.name)}</div><div class="genre-card-meta">${escapeHtml(c.desc)}</div></button>`
                    )
                    .join("")}</div></section>`
                : ""
            }
          `
      }
    </div>
  `;
}

function renderCurrentView() {
  const main = document.getElementById("app-main");
  if (!main) return;
  const { view, param } = state.route;

  let html = "";
  switch (view) {
    case "home":
      html = renderHomeView();
      break;
    case "explore":
      html = renderExploreView("explore");
      break;
    case "discover":
      html = renderExploreView("discover");
      break;
    case "trending":
      html = renderTrendingView();
      break;
    case "new-releases":
      html = renderNewReleasesView();
      break;
    case "artists":
      html = renderArtistsDirectoryView();
      break;
    case "albums":
      html = renderAlbumsDirectoryView();
      break;
    case "playlists":
      html = renderPlaylistsDirectoryView();
      break;
    case "favorites":
      html = renderFavoritesView();
      break;
    case "recent":
      html = renderRecentView();
      break;
    case "library":
      html = renderLibraryView();
      break;
    case "search":
      html = renderSearchView();
      break;
    case "artist":
      html = renderArtistProfileView(param);
      break;
    case "album":
      html = renderAlbumDetailView(param);
      break;
    case "playlist":
      html = renderPlaylistDetailView(param);
      break;
    default:
      html = renderHomeView();
  }

  main.innerHTML = html;
  bindViewSpecificHandlers();
  highlightPlayingTrackRows();
  scheduleVisibleArtworkEnrichment();
}

function bindViewSpecificHandlers() {
  const dropzone = document.getElementById("local-dropzone");
  if (dropzone) {
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    });
    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("is-dragover");
    });
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
      handleLocalFilesImported(e.dataTransfer.files);
    });
  }
}

// --------------------------------------------------------------------------
// 11. Live Search Dropdown Suggestions
// --------------------------------------------------------------------------

function renderSearchDropdown() {
  const dropdown = document.getElementById("search-dropdown");
  if (!dropdown) return;
  const q = state.searchQuery.trim();

  if (!q) {
    const historyItems = state.searchHistory.slice(0, 5);
    if (historyItems.length === 0) {
      dropdown.classList.add("hidden");
      return;
    }
    dropdown.innerHTML = `
      <div class="search-section-label">
        <span>Recent Searches</span>
        <button type="button" class="btn-text" id="dropdown-clear-history">Clear</button>
      </div>
      ${historyItems
        .map(
          (term) => `
          <button type="button" class="search-suggestion-item" data-quick-search="${escapeHtml(term)}">
            <div class="search-suggestion-meta">
              <div class="search-suggestion-title">${escapeHtml(term)}</div>
              <div class="search-suggestion-sub">Search history</div>
            </div>
          </button>`
        )
        .join("")}
    `;
    dropdown.classList.remove("hidden");
    return;
  }

  const res = runSearch(q);
  const items = [];
  res.artists.slice(0, 2).forEach((a) =>
    items.push({
      type: "Artist",
      title: a.name,
      sub: `${a.genre} · ${a.trackIds.length} songs`,
      img: a.artwork,
      action: `data-open-artist="${escapeHtml(a.name)}"`,
    })
  );
  res.songs.slice(0, 5).forEach((t) =>
    items.push({
      type: "Song",
      title: t.title,
      sub: `${t.artist} · ${t.album}`,
      img: t.artwork,
      action: `data-play-track="${escapeHtml(t.id)}"`,
    })
  );
  res.playlists.slice(0, 2).forEach((p) =>
    items.push({
      type: "Playlist",
      title: p.name,
      sub: `${p.trackIds.length} tracks`,
      img: p.artwork,
      action: `data-open-playlist="${escapeHtml(p.id)}"`,
    })
  );

  if (items.length === 0) {
    dropdown.innerHTML = `<div style="padding:14px;text-align:center;color:var(--text-secondary);font-size:0.86rem;">No instant matches for "${escapeHtml(q)}"</div>`;
  } else {
    dropdown.innerHTML = `
      <div class="search-section-label"><span>Instant Suggestions</span><button type="button" class="btn-text" data-nav="search">See all</button></div>
      ${items
        .map(
          (it) => `
          <button type="button" class="search-suggestion-item" ${it.action}>
            <img class="search-suggestion-thumb" src="${escapeHtml(it.img)}" alt="" referrerpolicy="no-referrer" />
            <div class="search-suggestion-meta">
              <div class="search-suggestion-title">${escapeHtml(it.title)}</div>
              <div class="search-suggestion-sub">${it.type} · ${escapeHtml(it.sub)}</div>
            </div>
          </button>`
        )
        .join("")}
    `;
  }
  dropdown.classList.remove("hidden");
}

// --------------------------------------------------------------------------
// 12. Playback Queue Drawer
// --------------------------------------------------------------------------

function renderQueueDrawer() {
  const list = document.getElementById("queue-list");
  const sub = document.getElementById("queue-subtitle");
  if (!list || !sub) return;
  sub.textContent = `${state.queue.length} track${state.queue.length === 1 ? "" : "s"} queued`;

  if (state.queue.length === 0) {
    list.innerHTML = `<div style="padding:32px 16px;text-align:center;color:var(--text-secondary);font-size:0.88rem;">Your queue is empty. Play any track or add songs to build your queue.</div>`;
    return;
  }

  list.innerHTML = state.queue
    .map((id, idx) => {
      const tr = getTrackById(id);
      if (!tr) return "";
      const isCur = idx === state.queueIndex && state.currentTrackId === id;
      return `
        <div class="queue-item ${isCur ? "is-current" : ""}">
          <img class="queue-item-art" src="${escapeHtml(tr.artwork)}" alt="" referrerpolicy="no-referrer" />
          <button type="button" class="queue-item-meta" data-jump-queue="${idx}">
            <div class="queue-item-title">${escapeHtml(tr.title)}</div>
            <div class="queue-item-artist">${escapeHtml(tr.artist)}</div>
          </button>
          <button type="button" class="icon-btn-sm" data-remove-queue="${idx}" aria-label="Remove from queue">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/></svg>
          </button>
        </div>
      `;
    })
    .join("");
}

function toggleQueueDrawer(forceOpen = null) {
  const drawer = document.getElementById("queue-drawer");
  const btn = document.getElementById("btn-queue");
  if (!drawer || !btn) return;
  const open = forceOpen !== null ? forceOpen : !drawer.classList.contains("is-open");
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  btn.setAttribute("aria-expanded", String(open));
  btn.classList.toggle("is-active", open);
}

// --------------------------------------------------------------------------
// 13. Modals & Toast Notifications
// --------------------------------------------------------------------------

function openModal(title, bodyHtml) {
  const root = document.getElementById("modal-root");
  const dialog = document.getElementById("modal-dialog");
  if (!root || !dialog) return;
  dialog.innerHTML = `
    <div class="modal-header">
      <h2 class="modal-title">${escapeHtml(title)}</h2>
      <button type="button" class="icon-btn" id="modal-close-btn" aria-label="Close modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/></svg>
      </button>
    </div>
    ${bodyHtml}
  `;
  root.classList.remove("hidden");
  const firstInput = dialog.querySelector("input");
  if (firstInput) setTimeout(() => firstInput.focus(), 30);
}

function closeModal() {
  const root = document.getElementById("modal-root");
  if (root) root.classList.add("hidden");
}

function showCreatePlaylistModal(initialTrackId = null) {
  openModal(
    "Create Playlist",
    `
    <form id="create-playlist-form">
      <div class="form-field">
        <label class="form-label" for="new-playlist-name">Playlist Name</label>
        <input id="new-playlist-name" class="form-input" type="text" placeholder="e.g., Late Night Focus" required maxlength="60" />
      </div>
      <div class="modal-footer">
        <button type="button" class="btn-secondary" id="modal-cancel-btn">Cancel</button>
        <button type="submit" class="btn-primary">Create Playlist</button>
      </div>
    </form>
  `
  );

  document.getElementById("create-playlist-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("new-playlist-name").value;
    const pl = createUserPlaylist(name, initialTrackId);
    closeModal();
    if (pl && !initialTrackId) navigate("playlist", pl.id);
  });
}

function showRenamePlaylistModal(playlistId) {
  const pl = state.userPlaylists.find((p) => p.id === playlistId);
  if (!pl) return;
  openModal(
    "Rename Playlist",
    `
    <form id="rename-playlist-form">
      <div class="form-field">
        <label class="form-label" for="rename-playlist-input">New Name</label>
        <input id="rename-playlist-input" class="form-input" type="text" value="${escapeHtml(pl.name)}" required maxlength="60" />
      </div>
      <div class="modal-footer">
        <button type="button" class="btn-secondary" id="modal-cancel-btn">Cancel</button>
        <button type="submit" class="btn-primary">Save Name</button>
      </div>
    </form>
  `
  );

  document.getElementById("rename-playlist-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("rename-playlist-input").value;
    renameUserPlaylist(playlistId, val);
    closeModal();
  });
}

function showAddTrackToPlaylistModal(trackId) {
  const track = getTrackById(trackId);
  if (!track) return;
  openModal(
    `Add "${track.title}" to Playlist`,
    `
    <div style="margin-bottom:14px;">
      <button type="button" class="btn-primary" style="width:100%;" id="modal-quick-new-pl">+ Create New Playlist with This Song</button>
    </div>
    <div class="modal-playlist-list">
      ${
        state.userPlaylists.length === 0
          ? `<p style="text-align:center;color:var(--text-secondary);font-size:0.88rem;padding:16px 0;">You haven't created any playlists yet.</p>`
          : state.userPlaylists
              .map(
                (pl) => `
              <div class="modal-playlist-row">
                <div>
                  <div style="font-weight:600;font-size:0.92rem;">${escapeHtml(pl.name)}</div>
                  <div style="font-size:0.78rem;color:var(--text-secondary);">${pl.trackIds.length} songs</div>
                </div>
                <button type="button" class="btn-secondary" data-confirm-add-pl="${escapeHtml(pl.id)}" data-track-id="${escapeHtml(trackId)}">
                  ${pl.trackIds.includes(trackId) ? "Added" : "Add"}
                </button>
              </div>`
              )
              .join("")
      }
    </div>
  `
  );

  document.getElementById("modal-quick-new-pl").addEventListener("click", () => {
    showCreatePlaylistModal(trackId);
  });
}

function showAddSongsToPlaylistModal(playlistId) {
  const pl = state.userPlaylists.find((p) => p.id === playlistId);
  if (!pl) return;
  openModal(
    `Add Songs to "${pl.name}"`,
    `
    <div class="form-field">
      <input id="modal-song-filter" class="form-input" type="search" placeholder="Filter songs by title or artist..." />
    </div>
    <div id="modal-song-results" class="modal-playlist-list"></div>
  `
  );

  const renderList = (term = "") => {
    const q = term.trim().toLowerCase();
    const matches = TRACKS.filter(
      (t) => !q || t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)
    ).slice(0, 25);
    document.getElementById("modal-song-results").innerHTML = matches
      .map(
        (t) => `
        <div class="modal-playlist-row">
          <div style="min-width:0;">
            <div style="font-weight:600;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(t.title)}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">${escapeHtml(t.artist)}</div>
          </div>
          <button type="button" class="btn-secondary" data-confirm-add-pl="${escapeHtml(playlistId)}" data-track-id="${escapeHtml(t.id)}">
            ${pl.trackIds.includes(t.id) ? "Added" : "Add"}
          </button>
        </div>`
      )
      .join("");
  };
  renderList();
  document.getElementById("modal-song-filter").addEventListener("input", (e) => renderList(e.target.value));
}

function showShortcutsModal() {
  openModal(
    "Keyboard Media Controls",
    `
    <div>
      <div class="shortcut-row"><span>Play / Pause</span><kbd class="shortcut-key">Space</kbd></div>
      <div class="shortcut-row"><span>Seek Backward / Forward 5s</span><kbd class="shortcut-key">← / →</kbd></div>
      <div class="shortcut-row"><span>Volume Up / Down</span><kbd class="shortcut-key">↑ / ↓</kbd></div>
      <div class="shortcut-row"><span>Mute / Unmute</span><kbd class="shortcut-key">M</kbd></div>
      <div class="shortcut-row"><span>Toggle Shuffle</span><kbd class="shortcut-key">S</kbd></div>
      <div class="shortcut-row"><span>Cycle Repeat Mode</span><kbd class="shortcut-key">R</kbd></div>
      <div class="shortcut-row"><span>Focus Global Search</span><kbd class="shortcut-key">/</kbd></div>
    </div>
  `
  );
}

function showNowPlayingModal() {
  const track = getTrackById(state.currentTrackId);
  if (!track) {
    showToast("Select a track to view Now Playing details.");
    return;
  }
  const statusText =
    state.playbackStatus === "preview"
      ? "Playing 30s Official Preview"
      : state.playbackStatus === "local"
        ? "Playing Local Audio File"
        : state.playbackStatus === "unavailable"
          ? "Preview Unavailable — Attach Local Audio"
          : "Ready";

  openModal(
    "Now Playing",
    `
    <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;">
      <img data-track-art="${escapeHtml(track.id)}" src="${escapeHtml(track.artwork)}" alt="${escapeHtml(track.title)}" style="width:210px;height:210px;border-radius:14px;object-fit:cover;border:1px solid var(--border-color);" referrerpolicy="no-referrer" />
      <div>
        <h3 style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;">${escapeHtml(track.title)}</h3>
        <p style="color:var(--text-secondary);font-size:0.92rem;margin-top:2px;">${escapeHtml(track.artist)} · ${escapeHtml(track.album)} (${track.year})</p>
        <p style="font-size:0.8rem;color:var(--accent-primary);margin-top:6px;">${statusText}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:6px;">
        <button type="button" class="btn-secondary" data-like-track="${escapeHtml(track.id)}">${state.favorites.has(track.id) ? "Liked" : "Like Song"}</button>
        <button type="button" class="btn-secondary" data-add-playlist="${escapeHtml(track.id)}">Add to Playlist</button>
        <button type="button" class="btn-primary" id="now-playing-attach-btn">Attach Audio File</button>
      </div>
    </div>
  `
  );

  document.getElementById("now-playing-attach-btn")?.addEventListener("click", () => {
    closeModal();
    openAttachAudioPicker(track.id);
  });
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.2s";
    setTimeout(() => el.remove(), 220);
  }, 2800);
}

// --------------------------------------------------------------------------
// 14. Mobile Sidebar Helpers
// --------------------------------------------------------------------------

function openMobileSidebar() {
  document.getElementById("sidebar")?.classList.add("is-open");
  document.getElementById("sidebar-backdrop")?.classList.add("is-open");
}

function closeMobileSidebar() {
  document.getElementById("sidebar")?.classList.remove("is-open");
  document.getElementById("sidebar-backdrop")?.classList.remove("is-open");
}

// --------------------------------------------------------------------------
// 15. Global Event Delegation & Bootstrap
// --------------------------------------------------------------------------

function initEventListeners() {
  // Delegated click handlers across the document
  document.addEventListener("click", (e) => {
    const target = e.target;

    // Modal backdrop / close
    if (target.id === "modal-backdrop" || target.closest("#modal-close-btn") || target.closest("#modal-cancel-btn")) {
      closeModal();
      return;
    }

    // Play collection button (Playlist / Album / Artist / Trending / Favorites)
    const playColBtn = target.closest("[data-play-collection]");
    if (playColBtn) {
      e.stopPropagation();
      const kind = playColBtn.dataset.playCollection;
      const cid = playColBtn.dataset.collectionId;
      let ids = [];
      if (kind === "playlist") ids = getPlaylistById(cid)?.trackIds || [];
      else if (kind === "album") ids = ALBUMS.find((a) => a.id === cid)?.trackIds || [];
      else if (kind === "artist") ids = ARTISTS.find((a) => a.name === cid)?.trackIds || [];
      else if (kind === "trending") ids = TRACKS.slice().sort((a, b) => b.popularity - a.popularity).slice(0, 50).map((t) => t.id);
      else if (kind === "favorites") ids = Array.from(state.favorites);
      if (ids.length > 0) {
        state.preferences.shuffle = false;
        writeStorage(STORAGE_KEYS.preferences, state.preferences);
        playTrack(ids[0], ids);
      }
      return;
    }

    // Shuffle collection
    const shufColBtn = target.closest("[data-shuffle-collection]");
    if (shufColBtn) {
      e.stopPropagation();
      const kind = shufColBtn.dataset.shuffleCollection;
      const cid = shufColBtn.dataset.collectionId;
      let ids = [];
      if (kind === "playlist") ids = getPlaylistById(cid)?.trackIds || [];
      else if (kind === "album") ids = ALBUMS.find((a) => a.id === cid)?.trackIds || [];
      else if (kind === "trending") ids = TRACKS.slice().sort((a, b) => b.popularity - a.popularity).slice(0, 50).map((t) => t.id);
      if (ids.length > 0) {
        state.preferences.shuffle = true;
        writeStorage(STORAGE_KEYS.preferences, state.preferences);
        const randId = ids[Math.floor(Math.random() * ids.length)];
        playTrack(randId, ids);
      }
      return;
    }

    // Play genre button
    const playGenreBtn = target.closest("[data-play-genre]");
    if (playGenreBtn) {
      const gid = playGenreBtn.dataset.playGenre;
      const ids = TRACKS.filter((t) => t.genre === gid).map((t) => t.id);
      if (ids.length > 0) playTrack(ids[0], ids);
      return;
    }

    // Play single track
    const playTrackBtn = target.closest("[data-play-track]");
    if (playTrackBtn) {
      const tid = playTrackBtn.dataset.playTrack;
      const ctxRaw = playTrackBtn.dataset.contextList;
      const ctx = ctxRaw ? ctxRaw.split(",").filter(Boolean) : null;
      playTrack(tid, ctx);
      document.getElementById("search-dropdown")?.classList.add("hidden");
      return;
    }

    // Navigation items
    const navBtn = target.closest("[data-nav]");
    if (navBtn) {
      navigate(navBtn.dataset.nav);
      return;
    }

    // Sidebar collapsible groups
    const collapseBtn = target.closest("[data-collapse]");
    if (collapseBtn) {
      const list = document.getElementById(collapseBtn.dataset.collapse);
      if (list) {
        const expanded = collapseBtn.getAttribute("aria-expanded") === "true";
        collapseBtn.setAttribute("aria-expanded", String(!expanded));
        list.classList.toggle("is-collapsed", expanded);
      }
      return;
    }

    // Open Artist / Album / Playlist / Genre
    const openArtist = target.closest("[data-open-artist]");
    if (openArtist) {
      document.getElementById("search-dropdown")?.classList.add("hidden");
      navigate("artist", openArtist.dataset.openArtist);
      return;
    }

    const openAlbum = target.closest("[data-open-album]");
    if (openAlbum) {
      navigate("album", openAlbum.dataset.openAlbum);
      return;
    }

    const openPlaylist = target.closest("[data-open-playlist]");
    if (openPlaylist) {
      document.getElementById("search-dropdown")?.classList.add("hidden");
      navigate("playlist", openPlaylist.dataset.openPlaylist);
      return;
    }

    const openGenre = target.closest("[data-open-genre]");
    if (openGenre) {
      state.preferences.exploreCategory = openGenre.dataset.openGenre;
      writeStorage(STORAGE_KEYS.preferences, state.preferences);
      navigate("explore");
      return;
    }

    const selectCat = target.closest("[data-select-category]");
    if (selectCat) {
      state.preferences.exploreCategory = selectCat.dataset.selectCategory;
      writeStorage(STORAGE_KEYS.preferences, state.preferences);
      renderCurrentView();
      return;
    }

    // Like / Follow / Save / Queue / Playlist actions
    const likeBtn = target.closest("[data-like-track]");
    if (likeBtn) {
      toggleFavorite(likeBtn.dataset.likeTrack);
      return;
    }

    const addPlBtn = target.closest("[data-add-playlist]");
    if (addPlBtn) {
      showAddTrackToPlaylistModal(addPlBtn.dataset.addPlaylist);
      return;
    }

    const confirmAddPl = target.closest("[data-confirm-add-pl]");
    if (confirmAddPl) {
      addTrackToUserPlaylist(confirmAddPl.dataset.confirmAddPl, confirmAddPl.dataset.trackId);
      confirmAddPl.textContent = "Added";
      return;
    }

    const removeFromPl = target.closest("[data-remove-from-playlist]");
    if (removeFromPl) {
      removeTrackFromUserPlaylist(removeFromPl.dataset.removeFromPlaylist, removeFromPl.dataset.trackId);
      return;
    }

    const addQBtn = target.closest("[data-add-queue]");
    if (addQBtn) {
      addToQueue(addQBtn.dataset.addQueue);
      return;
    }

    const jumpQBtn = target.closest("[data-jump-queue]");
    if (jumpQBtn) {
      const idx = Number(jumpQBtn.dataset.jumpQueue);
      if (state.queue[idx]) playTrack(state.queue[idx]);
      return;
    }

    const removeQBtn = target.closest("[data-remove-queue]");
    if (removeQBtn) {
      const idx = Number(removeQBtn.dataset.removeQueue);
      state.queue.splice(idx, 1);
      if (idx < state.queueIndex) state.queueIndex -= 1;
      else if (idx === state.queueIndex) state.queueIndex = Math.min(state.queueIndex, state.queue.length - 1);
      renderQueueDrawer();
      return;
    }

    const followBtn = target.closest("[data-toggle-follow]");
    if (followBtn) {
      toggleFollowArtist(followBtn.dataset.toggleFollow);
      return;
    }

    const saveAlbBtn = target.closest("[data-toggle-save-album]");
    if (saveAlbBtn) {
      toggleSaveAlbum(saveAlbBtn.dataset.toggleSaveAlbum);
      return;
    }

    const savePlBtn = target.closest("[data-toggle-save-playlist]");
    if (savePlBtn) {
      toggleSavePlaylist(savePlBtn.dataset.toggleSavePlaylist);
      return;
    }

    const openAddSongsBtn = target.closest("[data-open-add-songs]");
    if (openAddSongsBtn) {
      showAddSongsToPlaylistModal(openAddSongsBtn.dataset.openAddSongs);
      return;
    }

    const renamePlBtn = target.closest("[data-rename-playlist]");
    if (renamePlBtn) {
      showRenamePlaylistModal(renamePlBtn.dataset.renamePlaylist);
      return;
    }

    const deletePlBtn = target.closest("[data-delete-playlist]");
    if (deletePlBtn) {
      deleteUserPlaylist(deletePlBtn.dataset.deletePlaylist);
      return;
    }

    const libTabBtn = target.closest("[data-library-tab]");
    if (libTabBtn) {
      state.preferences.libraryTab = libTabBtn.dataset.libraryTab;
      writeStorage(STORAGE_KEYS.preferences, state.preferences);
      renderCurrentView();
      return;
    }

    const searchFilterBtn = target.closest("[data-search-filter]");
    if (searchFilterBtn) {
      state.preferences.searchFilter = searchFilterBtn.dataset.searchFilter;
      writeStorage(STORAGE_KEYS.preferences, state.preferences);
      renderCurrentView();
      return;
    }

    const quickSearchBtn = target.closest("[data-quick-search]");
    if (quickSearchBtn) {
      const term = quickSearchBtn.dataset.quickSearch;
      const input = document.getElementById("global-search-input");
      state.searchQuery = term;
      if (input) input.value = term;
      document.getElementById("search-clear-btn")?.classList.remove("hidden");
      document.getElementById("search-dropdown")?.classList.add("hidden");
      recordSearchQuery(term);
      navigate("search");
      return;
    }

    if (target.id === "clear-recent-btn") {
      state.recentTracks = [];
      writeStorage(STORAGE_KEYS.recentTracks, []);
      renderCurrentView();
      showToast("Recently played history cleared.");
      return;
    }

    if (target.id === "clear-search-history-btn" || target.id === "dropdown-clear-history") {
      state.searchHistory = [];
      writeStorage(STORAGE_KEYS.searchHistory, []);
      renderSearchDropdown();
      if (state.route.view === "search") renderCurrentView();
      showToast("Search history cleared.");
      return;
    }

    if (target.id === "reset-search-btn") {
      state.searchQuery = "";
      const input = document.getElementById("global-search-input");
      if (input) input.value = "";
      document.getElementById("search-clear-btn")?.classList.add("hidden");
      renderCurrentView();
      return;
    }

    if (target.closest("#view-create-playlist-btn")) {
      showCreatePlaylistModal();
      return;
    }

    // Close search dropdown when clicking outside
    if (!target.closest("#search-wrapper")) {
      document.getElementById("search-dropdown")?.classList.add("hidden");
    }
  });

  // Topbar & Sidebar static controls
  document.getElementById("mobile-menu-btn")?.addEventListener("click", openMobileSidebar);
  document.getElementById("sidebar-close-btn")?.addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebar-backdrop")?.addEventListener("click", closeMobileSidebar);

  document.getElementById("nav-back-btn")?.addEventListener("click", () => {
    if (state.historyIndex > 0) {
      state.historyIndex -= 1;
      const prev = state.historyStack[state.historyIndex];
      navigate(prev.view, prev.param, false);
    }
  });

  document.getElementById("nav-forward-btn")?.addEventListener("click", () => {
    if (state.historyIndex < state.historyStack.length - 1) {
      state.historyIndex += 1;
      const next = state.historyStack[state.historyIndex];
      navigate(next.view, next.param, false);
    }
  });

  document.getElementById("sidebar-create-playlist-btn")?.addEventListener("click", () => showCreatePlaylistModal());
  document.getElementById("topbar-new-playlist-btn")?.addEventListener("click", () => showCreatePlaylistModal());
  document.getElementById("topbar-stats-btn")?.addEventListener("click", () => {
    state.preferences.libraryTab = "liked";
    navigate("library");
  });

  // Global search input
  const searchInput = document.getElementById("global-search-input");
  const searchClear = document.getElementById("search-clear-btn");

  searchInput?.addEventListener("focus", () => {
    renderSearchDropdown();
  });

  searchInput?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    searchClear?.classList.toggle("hidden", !state.searchQuery);
    renderSearchDropdown();
    if (state.route.view !== "search") {
      navigate("search");
    } else {
      renderCurrentView();
    }
  });

  searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && state.searchQuery.trim()) {
      recordSearchQuery(state.searchQuery);
      document.getElementById("search-dropdown")?.classList.add("hidden");
      navigate("search");
    }
  });

  searchClear?.addEventListener("click", () => {
    state.searchQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    searchClear.classList.add("hidden");
    renderSearchDropdown();
    if (state.route.view === "search") renderCurrentView();
  });

  // File Inputs for Local Audio & Track Audio Attachment
  document.getElementById("global-audio-upload")?.addEventListener("change", (e) => {
    handleLocalFilesImported(e.target.files);
    e.target.value = "";
  });

  document.getElementById("track-audio-attach-input")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file && pendingAttachTrackId) {
      const url = URL.createObjectURL(file);
      state.attachedAudioUrls.set(pendingAttachTrackId, { url, fileName: file.name });
      showToast(`Attached "${file.name}" for playback.`);
      playTrack(pendingAttachTrackId);
      pendingAttachTrackId = null;
    }
  });

  // Bottom Player Controls
  document.getElementById("btn-play-pause")?.addEventListener("click", togglePlayPause);
  document.getElementById("btn-next")?.addEventListener("click", () => playNextTrack(false));
  document.getElementById("btn-prev")?.addEventListener("click", playPrevTrack);

  document.getElementById("btn-shuffle")?.addEventListener("click", () => {
    state.preferences.shuffle = !state.preferences.shuffle;
    writeStorage(STORAGE_KEYS.preferences, state.preferences);
    updatePlayerUI();
    showToast(state.preferences.shuffle ? "Shuffle enabled." : "Shuffle disabled.");
  });

  document.getElementById("btn-repeat")?.addEventListener("click", () => {
    const modes = ["off", "all", "one"];
    const next = modes[(modes.indexOf(state.preferences.repeat) + 1) % modes.length];
    state.preferences.repeat = next;
    writeStorage(STORAGE_KEYS.preferences, state.preferences);
    updatePlayerUI();
    showToast(`Repeat mode: ${next === "off" ? "Off" : next === "all" ? "All" : "One track"}.`);
  });

  document.getElementById("player-like-btn")?.addEventListener("click", () => {
    if (state.currentTrackId) toggleFavorite(state.currentTrackId);
  });

  document.getElementById("player-art-btn")?.addEventListener("click", showNowPlayingModal);

  document.getElementById("player-artist-btn")?.addEventListener("click", () => {
    const tr = getTrackById(state.currentTrackId);
    if (tr && tr.genre !== "Local") navigate("artist", tr.artist);
  });

  document.getElementById("player-attach-btn")?.addEventListener("click", () => {
    if (state.currentTrackId) openAttachAudioPicker(state.currentTrackId);
  });

  document.getElementById("player-seek")?.addEventListener("input", (e) => {
    const active = getActiveAudio();
    if (active.src && Number.isFinite(active.duration)) {
      active.currentTime = Number(e.target.value);
    }
  });

  document.getElementById("player-volume")?.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    state.preferences.volume = val;
    state.preferences.muted = val === 0;
    writeStorage(STORAGE_KEYS.preferences, state.preferences);
    applyVolumeToAudio();
    updatePlayerUI();
  });

  document.getElementById("btn-mute")?.addEventListener("click", () => {
    state.preferences.muted = !state.preferences.muted;
    writeStorage(STORAGE_KEYS.preferences, state.preferences);
    applyVolumeToAudio();
    updatePlayerUI();
  });

  document.getElementById("btn-queue")?.addEventListener("click", () => toggleQueueDrawer());
  document.getElementById("queue-close-btn")?.addEventListener("click", () => toggleQueueDrawer(false));
  document.getElementById("queue-clear-btn")?.addEventListener("click", () => {
    state.queue = state.currentTrackId ? [state.currentTrackId] : [];
    state.queueIndex = state.currentTrackId ? 0 : -1;
    renderQueueDrawer();
    showToast("Queue cleared.");
  });

  document.getElementById("btn-shortcuts")?.addEventListener("click", showShortcutsModal);

  // Graceful global fallback if any remote image fails to load
  document.addEventListener(
    "error",
    (e) => {
      const el = e.target;
      if (el && el.tagName === "IMG" && !el.dataset.fallbackApplied) {
        el.dataset.fallbackApplied = "true";
        el.src = generateSleeveArtwork(el.alt || "MusicFlow", "Audio Sleeve", "album");
      }
    },
    true
  );

  // Keyboard support for accessible card roles & media controls
  document.addEventListener("keydown", (e) => {
    const activeCard = document.activeElement?.closest('.media-card[role="button"]');
    if (activeCard && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      activeCard.click();
      return;
    }

    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      if (e.key === "Escape") document.activeElement.blur();
      return;
    }

    if (e.key === "Escape") {
      closeModal();
      toggleQueueDrawer(false);
      return;
    }

    const active = getActiveAudio();
    if (e.key === "/") {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.code === "Space") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.key === "ArrowRight") {
      if (active.src && Number.isFinite(active.duration)) {
        active.currentTime = Math.min(active.duration, active.currentTime + 5);
      }
    } else if (e.key === "ArrowLeft") {
      if (active.src) {
        active.currentTime = Math.max(0, active.currentTime - 5);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      state.preferences.volume = Math.min(1, Number((state.preferences.volume + 0.08).toFixed(2)));
      state.preferences.muted = false;
      applyVolumeToAudio();
      updatePlayerUI();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      state.preferences.volume = Math.max(0, Number((state.preferences.volume - 0.08).toFixed(2)));
      applyVolumeToAudio();
      updatePlayerUI();
    } else if (e.key.toLowerCase() === "m") {
      document.getElementById("btn-mute")?.click();
    } else if (e.key.toLowerCase() === "s") {
      document.getElementById("btn-shuffle")?.click();
    } else if (e.key.toLowerCase() === "r") {
      document.getElementById("btn-repeat")?.click();
    }
  });
}

// --------------------------------------------------------------------------
// 16. Application Initialization
// --------------------------------------------------------------------------

function initApp() {
  updateSidebarCounts();
  renderSidebarUserPlaylists();
  updateNavIndicators();
  updatePlayerUI();
  renderQueueDrawer();
  renderCurrentView();
  drawVisualizerFrame();
  initEventListeners();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
