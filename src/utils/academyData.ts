import { Course } from '../types';

export const COURSES: Course[] = [
  {
    id: 'unit-01-home-row-foundations',
    code: '01',
    title: 'Home Row Foundations',
    subtitle: 'Core Anchor Words',
    description: 'Build instant muscle memory on A, S, D, F, G, H, J, K, L using real everyday English words from your very first drill.',
    targetKeysSummary: 'A S D F G · H J K L',
    lessons: [
      {
        id: 'u01-l01-home-anchors',
        title: 'Home Row Core Words',
        targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l'],
        explanation: 'Keep your left index on F and right index on J. Type real words formed entirely from the primary home row keys.',
        fingerTips: 'Feel the tactile bumps on F and J. Keep wrists floating lightly above the desk.',
        text: 'sad dad lad had ask all fall lass salad glass flask falls lads dads asks',
        minAccuracy: 90,
        minWpm: 14
      },
      {
        id: 'u01-l02-center-reaches',
        title: 'Center Index Reaches (G & H)',
        targetKeys: ['g', 'h', 'f', 'j'],
        explanation: 'Reach inward with your left index for G and right index for H, then immediately return to F and J.',
        fingerTips: 'Move only your index fingers laterally while keeping other fingers poised over home keys.',
        text: 'glad half flag hall dash hash flash slash gala saga shag lags flags halls',
        minAccuracy: 90,
        minWpm: 15
      },
      {
        id: 'u01-l03-home-row-vocabulary',
        title: 'Home Row Action & Object Words',
        targetKeys: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
        explanation: 'Combine all nine home row letters into longer words to develop balanced left-to-right hand rhythm.',
        fingerTips: 'Maintain equal finger pressure across both hands and tap the spacebar with your thumb.',
        text: 'shall glass salad flask flash slash flags halls salads flasks dashes flashes',
        minAccuracy: 92,
        minWpm: 16
      },
      {
        id: 'u01-l04-home-row-phrases',
        title: 'Complete Home Row Phrases',
        targetKeys: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
        explanation: 'Type full, meaningful phrases constructed exclusively from home row keys without glancing down.',
        fingerTips: 'Keep your eyes on the screen and trust your tactile home row anchors.',
        text: 'a glad lad had a small salad and a tall glass flask in the grand hall',
        minAccuracy: 92,
        minWpm: 18
      }
    ]
  },
  {
    id: 'unit-02-top-row-vowels',
    code: '02',
    title: 'Essential Top Vowels (E & I)',
    subtitle: 'Middle Finger Reaches',
    description: 'Add the two most common top-row vowels—E and I—to unlock hundreds of natural English words.',
    targetKeysSummary: 'E · I + Home Row',
    lessons: [
      {
        id: 'u02-l01-vowel-e-words',
        title: 'Everyday Words with E',
        targetKeys: ['e', 'd', 's', 'f'],
        explanation: 'Reach upward from D to E with your left middle finger and snap back to the home row.',
        fingerTips: 'Left middle finger extends straight up from D to E while left index stays near F.',
        text: 'see feed feel seed seek deed desk shed sled leaf deal heal seal lead',
        minAccuracy: 90,
        minWpm: 16
      },
      {
        id: 'u02-l02-vowel-i-words',
        title: 'Everyday Words with I',
        targetKeys: ['i', 'k', 'j', 'l'],
        explanation: 'Reach upward from K to I with your right middle finger to form crisp, common short words.',
        fingerTips: 'Right middle finger reaches up from K to I while right index stays anchored near J.',
        text: 'kid lid did hid silk fill hill dish fish kiss list sail fail hail',
        minAccuracy: 90,
        minWpm: 16
      },
      {
        id: 'u02-l03-combined-e-i-words',
        title: 'Combined E & I Vocabulary',
        targetKeys: ['e', 'i', 'd', 'k'],
        explanation: 'Coordinate both middle fingers reaching to E and I across high-frequency English words.',
        fingerTips: 'Keep palms level and let middle fingers perform quick, vertical reaches.',
        text: 'like life side file slide field shield skill smile',
        minAccuracy: 92,
        minWpm: 18
      },
      {
        id: 'u02-l04-vowel-flow-phrases',
        title: 'E & I Natural Phrases',
        targetKeys: ['e', 'i', 'a', 's', 'd', 'f', 'j', 'k', 'l'],
        explanation: 'Practice smooth, continuous phrases blending home row consonants with top row vowels.',
        fingerTips: 'Read one word ahead so your fingers prepare for the next reach automatically.',
        text: 'he likes a safe life beside the wide field and high hills in the dale',
        minAccuracy: 92,
        minWpm: 20
      }
    ]
  },
  {
    id: 'unit-03-top-row-index',
    code: '03',
    title: 'Top Row Index Reaches',
    subtitle: 'R, T, Y, U Mastery',
    description: 'Extend your left index finger to R and T, and your right index finger to Y and U using real everyday words.',
    targetKeysSummary: 'R T · Y U',
    lessons: [
      {
        id: 'u03-l01-left-index-r-t',
        title: 'Left Index Words (R & T)',
        targetKeys: ['r', 't', 'f'],
        explanation: 'Your left index reaches up from F to R and diagonally up to T, returning cleanly to F.',
        fingerTips: 'Do not lift your left pinky off A when reaching for T with your index finger.',
        text: 'art far star start tree rest rate late gate date free street first shirt',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u03-l02-right-index-y-u',
        title: 'Right Index Words (Y & U)',
        targetKeys: ['y', 'u', 'j'],
        explanation: 'Your right index reaches up from J to U and diagonally up to Y to build strong top-center control.',
        fingerTips: 'Extend from the knuckle while keeping your right ring and pinky fingers relaxed.',
        text: 'try sky dry fly day stay full rule true duty jury study fruit',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u03-l03-combined-index-reaches',
        title: 'Combined R, T, Y, U Vocabulary',
        targetKeys: ['r', 't', 'y', 'u'],
        explanation: 'Weave R, T, Y, and U together into essential nouns, verbs, and descriptive words.',
        fingerTips: 'Keep both thumbs hovering over the spacebar to maintain center hand alignment.',
        text: 'truth fruit study hurry thirty future rust turf truly early thirsty',
        minAccuracy: 92,
        minWpm: 20
      },
      {
        id: 'u03-l04-index-reach-sentences',
        title: 'Top Index Flow Sentences',
        targetKeys: ['r', 't', 'y', 'u', 'e', 'i'],
        explanation: 'Type complete sentences combining home row keys with R, T, Y, U, E, and I.',
        fingerTips: 'Focus on a steady cadence rather than rushing individual words.',
        text: 'trust your true study habits and try your best every single Thursday',
        minAccuracy: 92,
        minWpm: 21
      }
    ]
  },
  {
    id: 'unit-04-top-row-outer',
    code: '04',
    title: 'Top Row Outer Reaches',
    subtitle: 'W, O, Q, P Fluency',
    description: 'Complete the entire top row by training ring fingers on W and O and pinky fingers on Q and P.',
    targetKeysSummary: 'W O · Q P',
    lessons: [
      {
        id: 'u04-l01-ring-w-o-words',
        title: 'Ring Finger Words (W & O)',
        targetKeys: ['w', 'o', 's', 'l'],
        explanation: 'Left ring reaches up from S to W; right ring reaches up from L to O.',
        fingerTips: 'Avoid rotating your wrists outward when lifting ring fingers to W and O.',
        text: 'low slow flow glow wood wool word work world follow yellow window shadow',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u04-l02-pinky-q-p-words',
        title: 'Pinky Finger Words (Q & P)',
        targetKeys: ['q', 'p', 'a', ';'],
        explanation: 'Left pinky reaches up to Q; right pinky reaches up to P. Strengthen outer finger control with real words.',
        fingerTips: 'Slide the pinky forward slightly from the knuckle without losing your F and J anchors.',
        text: 'peak keep deep leap paper power quiet quote equal equip apple simple',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u04-l03-full-top-row-words',
        title: 'Full Top Row Word Mastery',
        targetKeys: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        explanation: 'Practice words written almost entirely on the top QWERTY row.',
        fingerTips: 'Keep fingers curved so upper reaches require minimal hand movement.',
        text: 'power water quiet write player poetry output report typewriter proper Europe',
        minAccuracy: 92,
        minWpm: 20
      },
      {
        id: 'u04-l04-top-row-sentences',
        title: 'Top & Home Row Sentences',
        targetKeys: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        explanation: 'Combine the full top and home rows into fluid descriptive sentences.',
        fingerTips: 'Let your fingers glide smoothly between upper and middle rows.',
        text: 'quiet water flows past the old wooden tower toward the open meadow',
        minAccuracy: 92,
        minWpm: 22
      }
    ]
  },
  {
    id: 'unit-05-bottom-row-index',
    code: '05',
    title: 'Bottom Row Index Reaches',
    subtitle: 'V, B, N, M Control',
    description: 'Curl your index fingers downward to V, B, N, and M to type essential everyday words.',
    targetKeysSummary: 'V B · N M',
    lessons: [
      {
        id: 'u05-l01-right-index-n-m',
        title: 'Right Index Words (N & M)',
        targetKeys: ['n', 'm', 'j'],
        explanation: 'Right index curls down from J to N and M—two of the most common consonants in English.',
        fingerTips: 'Curl the right index finger cleanly without dropping your wrist onto the desk.',
        text: 'man main name mine moon many mind morning moment summer autumn mountain',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u05-l02-left-index-v-b',
        title: 'Left Index Words (V & B)',
        targetKeys: ['v', 'b', 'f'],
        explanation: 'Left index curls down from F to V and reaches slightly inward to B.',
        fingerTips: 'Keep your right hand steady on J-K-L while your left index reaches B and V.',
        text: 'brave river value seven bright bridge better before above travel silver',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u05-l03-combined-v-b-n-m',
        title: 'Combined V, B, N, M Vocabulary',
        targetKeys: ['v', 'b', 'n', 'm'],
        explanation: 'Blend V, B, N, and M across balanced multi-syllable English words.',
        fingerTips: 'Snap your index fingers back to F and J immediately after each downward tap.',
        text: 'number member vibrant banner moving evening combine november remember',
        minAccuracy: 92,
        minWpm: 20
      },
      {
        id: 'u05-l04-bottom-index-sentences',
        title: 'Bottom Index Flow Sentences',
        targetKeys: ['v', 'b', 'n', 'm'],
        explanation: 'Type expressive sentences featuring frequent downward index reaches.',
        fingerTips: 'Maintain a calm, rhythmic pace across all three keyboard rows.',
        text: 'seven brave men built a vibrant wooden bridge over the mountain river',
        minAccuracy: 92,
        minWpm: 22
      }
    ]
  },
  {
    id: 'unit-06-bottom-row-outer',
    code: '06',
    title: 'Bottom Row Outer Reaches',
    subtitle: 'C, X, Z Completion',
    description: 'Complete the entire 26-letter alphabet by mastering downward curls to C, X, and Z.',
    targetKeysSummary: 'C · X · Z',
    lessons: [
      {
        id: 'u06-l01-middle-c-words',
        title: 'Middle Finger C Vocabulary',
        targetKeys: ['c', 'd'],
        explanation: 'Left middle finger curls down from D to C. Practice high-usage C vocabulary.',
        fingerTips: 'Curl the left middle finger down while keeping the left index lightly on F.',
        text: 'clear clean cloud circle center choice chance voice music space science',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u06-l02-ring-x-words',
        title: 'Ring Finger X Vocabulary',
        targetKeys: ['x', 's'],
        explanation: 'Left ring finger curls down from S to X for words with ex-, -xt, and -x endings.',
        fingerTips: 'Use a quick downward tap with the left ring finger and return to S.',
        text: 'next text exact extra index expert example express relax matrix oxygen',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u06-l03-pinky-z-words',
        title: 'Pinky Finger Z Vocabulary',
        targetKeys: ['z', 'a'],
        explanation: 'Left pinky curls down from A to Z to complete your full alphabet reach.',
        fingerTips: 'Keep your left elbow relaxed so your pinky reaches Z without wrist strain.',
        text: 'zero zone size prize breeze frozen puzzle horizon dozen citizen amaze',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u06-l04-full-alphabet-sentences',
        title: 'Full Alphabet Pangram Sentences',
        targetKeys: ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
        explanation: 'Practice complete all-letter sentences that exercise every finger across the keyboard.',
        fingerTips: 'Aim for smooth transitions from top reaches to bottom curls.',
        text: 'the quick brown fox jumps over the lazy dog near a calm frozen river',
        minAccuracy: 92,
        minWpm: 22
      }
    ]
  },
  {
    id: 'unit-07-high-frequency-words',
    code: '07',
    title: 'High-Frequency Sight Words',
    subtitle: 'Top 100 English Words',
    description: 'Automate the most common words in the English language so you type whole words as single mental chunks.',
    targetKeysSummary: 'Top Everyday Vocabulary',
    lessons: [
      {
        id: 'u07-l01-core-connectors',
        title: 'Core Connectors & Pronouns',
        targetKeys: ['all'],
        explanation: 'These twelve words make up nearly a quarter of all everyday English text.',
        fingerTips: 'Type each word as a single fluid burst rather than letter by letter.',
        text: 'the and for that with this from have they would there their which about',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u07-l02-everyday-verbs',
        title: 'Everyday Action Verbs',
        targetKeys: ['all'],
        explanation: 'Build rapid muscle memory for the most frequently used verbs in writing.',
        fingerTips: 'Keep your gaze fixed two words ahead of your active cursor.',
        text: 'make take come know think look want give find tell work call seem feel',
        minAccuracy: 92,
        minWpm: 23
      },
      {
        id: 'u07-l03-time-place-nouns',
        title: 'Common Time & Place Nouns',
        targetKeys: ['all'],
        explanation: 'Practice foundational nouns that appear constantly in articles, emails, and stories.',
        fingerTips: 'Maintain consistent spacing with a crisp thumb tap after each word.',
        text: 'time year week world house place point group state family school country',
        minAccuracy: 93,
        minWpm: 24
      },
      {
        id: 'u07-l04-sight-word-flow',
        title: 'Rapid Sight Word Sentences',
        targetKeys: ['all'],
        explanation: 'Combine high-frequency sight words into natural, fast-flowing sentences.',
        fingerTips: 'Relax your shoulders and let your fingers flow at an even tempo.',
        text: 'people always find time to make great work when they focus together every day',
        minAccuracy: 94,
        minWpm: 25
      }
    ]
  },
  {
    id: 'unit-08-common-digraphs',
    code: '08',
    title: 'Common Digraphs & Bigrams',
    subtitle: 'TH, HE, IN, ER, AN, RE',
    description: 'Master the fastest two-letter combinations in English to dramatically increase your word-per-minute velocity.',
    targetKeysSummary: 'TH · HE · IN · ER · AN · RE',
    lessons: [
      {
        id: 'u08-l01-th-he-digraphs',
        title: 'TH & HE Word Families',
        targetKeys: ['t', 'h', 'e'],
        explanation: 'TH and HE are the #1 and #2 most common letter pairs in English. Train smooth cross-hand rolls.',
        fingerTips: 'Roll smoothly from left index (T) to right index (H) and left middle (E).',
        text: 'there these their other mother father weather brother gather healthy feather',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u08-l02-in-an-digraphs',
        title: 'IN & AN Word Families',
        targetKeys: ['i', 'n', 'a'],
        explanation: 'Develop snappy right-hand and cross-hand transitions on IN and AN words.',
        fingerTips: 'Keep right middle (I) and right index (N) crisp and independent.',
        text: 'inside winter window spring morning planet balance canvas branch human',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u08-l03-er-re-digraphs',
        title: 'ER & RE Word Families',
        targetKeys: ['e', 'r'],
        explanation: 'Master the adjacent left-middle (E) and left-index (R) roll in both directions.',
        fingerTips: 'Avoid pressing E and R simultaneously; keep each keystroke distinct.',
        text: 'water river winter summer center reason record recent energy create',
        minAccuracy: 92,
        minWpm: 23
      },
      {
        id: 'u08-l04-bigram-sentences',
        title: 'High-Velocity Bigram Sentences',
        targetKeys: ['t', 'h', 'e', 'i', 'n', 'r', 'a'],
        explanation: 'Chain the top English bigrams together in rhythmic, natural sentences.',
        fingerTips: 'Feel the roll between letters inside each word as a continuous motion.',
        text: 'another warm summer breeze drifted gently through the open garden window',
        minAccuracy: 93,
        minWpm: 25
      }
    ]
  },
  {
    id: 'unit-09-prefixes-suffixes',
    code: '09',
    title: 'Prefixes, Suffixes & Roots',
    subtitle: 'ING, TION, MENT, NESS',
    description: 'Train common word beginnings and endings so long 8-to-12 letter words feel effortless to type.',
    targetKeysSummary: '-ING · -TION · -MENT · PRE- · CON-',
    lessons: [
      {
        id: 'u09-l01-suffix-ing',
        title: 'Words Ending in -ING',
        targetKeys: ['i', 'n', 'g'],
        explanation: 'Execute the right-hand I-N to left-hand G sequence as a single lightning-fast reflex.',
        fingerTips: 'Tap I (right middle), N (right index), then G (left index) in one smooth wave.',
        text: 'making taking working thinking learning building creating reading morning',
        minAccuracy: 92,
        minWpm: 23
      },
      {
        id: 'u09-l02-suffix-tion',
        title: 'Words Ending in -TION & -SION',
        targetKeys: ['t', 'i', 'o', 'n'],
        explanation: 'Master the T-I-O-N suffix found in thousands of academic and professional words.',
        fingerTips: 'Left index strikes T, then right hand rolls smoothly across I, O, and N.',
        text: 'action nation station motion direction education solution creation vision',
        minAccuracy: 92,
        minWpm: 23
      },
      {
        id: 'u09-l03-suffix-ment-ness',
        title: 'Words Ending in -MENT & -NESS',
        targetKeys: ['m', 'e', 'n', 't', 's'],
        explanation: 'Build automaticity on -ment and -ness suffixes for long noun fluency.',
        fingerTips: 'Keep your rhythm steady all the way through the end of longer words.',
        text: 'moment movement element agreement kindness brightness fitness awareness',
        minAccuracy: 93,
        minWpm: 24
      },
      {
        id: 'u09-l04-prefix-root-sentences',
        title: 'Multi-Syllable Word Flow',
        targetKeys: ['all'],
        explanation: 'Combine prefixes like pre-, con-, and pro- with common suffixes in full sentences.',
        fingerTips: 'Break long words mentally into prefix, root, and suffix chunks.',
        text: 'continuous education and mindful preparation create lasting improvement',
        minAccuracy: 93,
        minWpm: 25
      }
    ]
  },
  {
    id: 'unit-10-double-letters-alternation',
    code: '10',
    title: 'Double Letters & Hand Alternation',
    subtitle: 'Rhythm & Recovery',
    description: 'Eliminate stutters on double-letter words and build peak speed with left-right alternating hand patterns.',
    targetKeysSummary: 'EE · OO · LL · SS · TT · Alternation',
    lessons: [
      {
        id: 'u10-l01-double-vowels',
        title: 'Double Vowel Words (EE & OO)',
        targetKeys: ['e', 'o'],
        explanation: 'Practice crisp double taps with your left middle finger (EE) and right ring finger (OO).',
        fingerTips: 'Rebound cleanly off the key cap so the second tap is just as light as the first.',
        text: 'green speed wheel breeze smooth school choose brook bloom freedom',
        minAccuracy: 92,
        minWpm: 23
      },
      {
        id: 'u10-l02-double-consonants',
        title: 'Double Consonant Words (LL, SS, TT, RR)',
        targetKeys: ['l', 's', 't', 'r'],
        explanation: 'Build precision on double consonants without accidentally adding a third keystroke.',
        fingerTips: 'Use a quick double-bounce motion from the finger knuckle.',
        text: 'little letter better lesson mirror yellow follow classic pattern success',
        minAccuracy: 92,
        minWpm: 23
      },
      {
        id: 'u10-l03-alternating-hands',
        title: 'Left-Right Hand Alternation',
        targetKeys: ['all'],
        explanation: 'Words that alternate between left and right hands allow one hand to prepare while the other strikes.',
        fingerTips: 'Prepare the opposite hand one keystroke early for rapid, effortless speed.',
        text: 'island handle visual formal element problem signal ornament authentic',
        minAccuracy: 93,
        minWpm: 24
      },
      {
        id: 'u10-l04-double-letter-sentences',
        title: 'Double Letter Sentence Cadence',
        targetKeys: ['all'],
        explanation: 'Maintain an unbroken rhythm across sentences packed with double vowels and consonants.',
        fingerTips: 'Do not rush double letters; keep your overall tempo smooth.',
        text: 'yellow blossoms fill the narrow valley while cool breezes ripple the brook',
        minAccuracy: 93,
        minWpm: 25
      }
    ]
  },
  {
    id: 'unit-11-hand-balance-strength',
    code: '11',
    title: 'Left & Right Hand Balance',
    subtitle: 'Outer Finger Strength',
    description: 'Eliminate weak-finger bottlenecks by training left-hand words, right-hand words, and pinky/ring agility.',
    targetKeysSummary: 'Left Hand · Right Hand · Ring & Pinky',
    lessons: [
      {
        id: 'u11-l01-left-hand-words',
        title: 'Left-Hand Dominant Vocabulary',
        targetKeys: ['q', 'w', 'e', 'r', 't', 'a', 's', 'd', 'f', 'g', 'z', 'x', 'c', 'v', 'b'],
        explanation: 'Strengthen finger independence when several consecutive letters belong to the left hand.',
        fingerTips: 'Keep your left wrist steady and let each finger articulate independently.',
        text: 'water after great craft trade create desert street award breeze steward',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u11-l02-right-hand-words',
        title: 'Right-Hand Dominant Vocabulary',
        targetKeys: ['y', 'u', 'i', 'o', 'p', 'h', 'j', 'k', 'l', 'n', 'm'],
        explanation: 'Build dexterity across right-hand vowel and consonant clusters.',
        fingerTips: 'Anchor lightly on J so your right hand never drifts out of position.',
        text: 'million opinion minimum nylon joyful hilltop union onion monument',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u11-l03-pinky-ring-agility',
        title: 'Pinky & Ring Finger Agility',
        targetKeys: ['q', 'w', 'a', 's', 'z', 'x', 'o', 'p', 'l'],
        explanation: 'Target the outer ring and pinky fingers with rich real-word drills.',
        fingerTips: 'Keep outer fingers curved so they strike vertically with minimal effort.',
        text: 'quality puzzle oxygen plaza slowly window shadow quote paper equal',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u11-l04-bilateral-sentences',
        title: 'Balanced Bilateral Sentences',
        targetKeys: ['all'],
        explanation: 'Bring both hands together in balanced harmony after isolated hand conditioning.',
        fingerTips: 'Notice how much lighter and more balanced both hands feel across the keyboard.',
        text: 'equal strength across both hands allows rapid typing without fatigue',
        minAccuracy: 93,
        minWpm: 25
      }
    ]
  },
  {
    id: 'unit-12-capitalization-proper-nouns',
    code: '12',
    title: 'Capitalization & Proper Nouns',
    subtitle: 'Opposite-Hand Shift Mastery',
    description: 'Master Left and Right Shift using real names, cities, countries, days, and capitalized sentences.',
    targetKeysSummary: 'Left Shift · Right Shift · Capitals',
    lessons: [
      {
        id: 'u12-l01-world-cities',
        title: 'World Cities & Countries',
        targetKeys: ['Shift'],
        explanation: 'Use Right Shift for left-hand capital letters and Left Shift for right-hand capital letters.',
        fingerTips: 'Hold Shift with the opposite pinky, tap the letter, then release Shift immediately.',
        text: 'London Paris Tokyo Berlin Sydney Madrid Vienna Oslo Dublin Canada Brazil',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u12-l02-days-months-seasons',
        title: 'Days, Months & Seasons',
        targetKeys: ['Shift'],
        explanation: 'Practice fluid capitalization on calendar words that appear in everyday scheduling and messages.',
        fingerTips: 'Never use Caps Lock for single capital letters; always use the opposite Shift key.',
        text: 'Monday Tuesday Wednesday Thursday Friday January April August October Autumn',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u12-l03-landmarks-names',
        title: 'People, Oceans & Landmarks',
        targetKeys: ['Shift'],
        explanation: 'Practice multi-word proper nouns where two consecutive words begin with capital letters.',
        fingerTips: 'Recover your pinky smoothly from Shift back to A or Semicolon.',
        text: 'Albert Einstein Marie Curie Pacific Ocean Atlantic Everest Amazon Sahara',
        minAccuracy: 93,
        minWpm: 23
      },
      {
        id: 'u12-l04-capitalized-sentences',
        title: 'Proper Noun Sentence Flow',
        targetKeys: ['Shift', '.'],
        explanation: 'Combine sentence-opening capitals and proper nouns at natural writing speed.',
        fingerTips: 'Keep your rhythm steady when transitioning from a period into a capital letter.',
        text: 'Every Tuesday in October we travel from London to Paris by express train.',
        minAccuracy: 93,
        minWpm: 24
      }
    ]
  },
  {
    id: 'unit-13-punctuation-dialogue',
    code: '13',
    title: 'Punctuation & Dialogue Flow',
    subtitle: 'Commas, Apostrophes & Quotes',
    description: 'Type polished sentences with commas, periods, contractions, question marks, and quotation marks.',
    targetKeysSummary: ', . \' " ? ! ; :',
    lessons: [
      {
        id: 'u13-l01-commas-periods',
        title: 'Commas & Periods in Lists',
        targetKeys: [',', '.'],
        explanation: 'Right middle finger taps Comma (,); right ring finger taps Period (.). Follow each with a single space.',
        fingerTips: 'Curl right middle and ring fingers lightly without shifting your right index off J.',
        text: 'Apples, oranges, peaches, and plums grow fresh in the summer orchard.',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u13-l02-contractions-apostrophes',
        title: 'Everyday Contractions & Apostrophes',
        targetKeys: ['\''],
        explanation: 'Right pinky extends one key right from Semicolon to strike the Apostrophe (\') key.',
        fingerTips: 'Keep your right index anchored on J so your pinky finds the apostrophe accurately.',
        text: 'don\'t can\'t won\'t it\'s that\'s we\'re they\'re you\'ll I\'m isn\'t wasn\'t',
        minAccuracy: 92,
        minWpm: 20
      },
      {
        id: 'u13-l03-questions-exclamations',
        title: 'Questions, Colons & Exclamations',
        targetKeys: ['?', '!', ':'],
        explanation: 'Combine Shift with Slash (/), 1, and Semicolon (;) to express tone and structure.',
        fingerTips: 'Hold Left Shift for ? and :, and Right Shift for ! on the top-left number row.',
        text: 'Note: Where did you find that rare book? What an incredible discovery today!',
        minAccuracy: 92,
        minWpm: 21
      },
      {
        id: 'u13-l04-dialogue-quotes',
        title: 'Quotation Marks & Natural Dialogue',
        targetKeys: ['"', ',', '.'],
        explanation: 'Hold Left Shift and tap the Apostrophe key with your right pinky to type Quotation Marks (").',
        fingerTips: 'Place commas and periods inside the closing quotation mark cleanly.',
        text: '"Focus on rhythm first," the teacher said, "and speed will follow naturally."',
        minAccuracy: 93,
        minWpm: 22
      }
    ]
  },
  {
    id: 'unit-14-numbers-in-context',
    code: '14',
    title: 'Numbers & Dates in Context',
    subtitle: 'Top Row Digits with Words',
    description: 'Integrate all ten number keys (1–0) directly into real sentences with dates, quantities, and measurements.',
    targetKeysSummary: '1 2 3 4 5 · 6 7 8 9 0',
    lessons: [
      {
        id: 'u14-l01-quantities-inventories',
        title: 'Everyday Quantities & Counts',
        targetKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
        explanation: 'Reach up two rows from the home position to type two-digit numbers embedded in real phrases.',
        fingerTips: 'Left fingers handle 1–5; right fingers handle 6–0. Return to home keys after each number.',
        text: 'We packed 12 boxes, 24 bottles, 36 notebooks, 48 pencils, and 60 folders.',
        minAccuracy: 90,
        minWpm: 19
      },
      {
        id: 'u14-l02-dates-years',
        title: 'Historical Dates & Calendar Years',
        targetKeys: ['1', '2', '4', '6', '8', '9', '0'],
        explanation: 'Type full four-digit years and calendar dates smoothly alongside capitalized month names.',
        fingerTips: 'Keep your eyes on the text and feel the two-row upward distance from F and J.',
        text: 'The library opened on May 14, 1928 and expanded again on July 20, 2026.',
        minAccuracy: 91,
        minWpm: 20
      },
      {
        id: 'u14-l03-times-measurements',
        title: 'Clock Times, Distances & Speeds',
        targetKeys: ['0', '3', '5', '8', '9', ':'],
        explanation: 'Practice real-world schedules, distances, and velocity figures in complete sentences.',
        fingerTips: 'Use Left Shift + Right Pinky for the colon in clock times like 08:45.',
        text: 'The express train departs at 08:45 and covers 350 miles at 95 miles per hour.',
        minAccuracy: 91,
        minWpm: 20
      },
      {
        id: 'u14-l04-statistical-sentences',
        title: 'Data & Statistical Reporting',
        targetKeys: ['1', '2', '4', '5', '7', '8', '0'],
        explanation: 'Blend numbers and analytical vocabulary for reports, articles, and studies.',
        fingerTips: 'Transition back to lowercase letters immediately after completing each number.',
        text: 'Output rose by 42 percent across 18 regions with 1500 active members in 2026.',
        minAccuracy: 92,
        minWpm: 21
      }
    ]
  },
  {
    id: 'unit-15-symbols-digital-writing',
    code: '15',
    title: 'Symbols & Digital Writing',
    subtitle: 'Emails, Currency & Brackets',
    description: 'Master shifted number-row symbols (@ # $ % & *), parentheses, hyphens, and slashes in real modern writing.',
    targetKeysSummary: '@ # $ % & * ( ) - /',
    lessons: [
      {
        id: 'u15-l01-email-handles-tags',
        title: 'Emails, Handles & Hashtags (@ # _)',
        targetKeys: ['@', '#', '_', '.'],
        explanation: 'Type real email addresses, team handles, and channel tags with precision.',
        fingerTips: 'Hold Right Shift while your left ring finger taps 2 (@) or left middle taps 3 (#).',
        text: 'Send your update to support@tiptap.dev or tag @team_lead in channel #design.',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u15-l02-currency-percentages',
        title: 'Currency, Discounts & Percentages ($ % &)',
        targetKeys: ['$', '%', '&', '!'],
        explanation: 'Left index reaches 4 ($) and 5 (%) while Right Shift is held down; right index reaches 7 (&).',
        fingerTips: 'Coordinate Shift release cleanly before typing the following numbers or letters.',
        text: 'Save 25% on orders over $100 or claim a $15 bonus reward on books & gear!',
        minAccuracy: 90,
        minWpm: 18
      },
      {
        id: 'u15-l03-parentheses-hyphens',
        title: 'Parentheses, Hyphens & Slashes',
        targetKeys: ['(', ')', '-', '/'],
        explanation: 'Use right ring finger for 9 (open paren) and right pinky for 0 (close paren), hyphen (-), and slash (/).',
        fingerTips: 'Keep your right index near J so your pinky doesn\'t overshoot the top-right keys.',
        text: 'Review chapters 4-7 (pages 80/120) for well-known problem-solving methods.',
        minAccuracy: 91,
        minWpm: 19
      },
      {
        id: 'u15-l04-digital-communication',
        title: 'Complete Digital Message Synthesis',
        targetKeys: ['@', '#', '$', '(', ')', ':'],
        explanation: 'Combine emails, timestamps, order numbers, and currency in a realistic workplace message.',
        fingerTips: 'Stay calm on symbol clusters and maintain an even typing cadence.',
        text: 'Contact alex@studio.io before 5:00 PM (UTC) regarding order #4092 & invoice $250.',
        minAccuracy: 91,
        minWpm: 20
      }
    ]
  },
  {
    id: 'unit-16-programming-technical',
    code: '16',
    title: 'Programming & Technical Fluency',
    subtitle: 'Developer Vocabulary & Syntax',
    description: 'Practice essential software engineering terminology, camelCase identifiers, brackets, and clean code syntax.',
    targetKeysSummary: 'Code Terms · { } [ ] = > ;',
    lessons: [
      {
        id: 'u16-l01-developer-keywords',
        title: 'Core Programming Keywords',
        targetKeys: ['all'],
        explanation: 'Build instant muscle memory for the keywords typed hundreds of times a day in modern languages.',
        fingerTips: 'Type each keyword as a single rhythmic unit without pausing.',
        text: 'function variable constant return import export async await promise boolean',
        minAccuracy: 92,
        minWpm: 22
      },
      {
        id: 'u16-l02-architecture-terms',
        title: 'Systems & Web Architecture Vocabulary',
        targetKeys: ['all'],
        explanation: 'Practice common technical nouns used in documentation, pull requests, and architecture notes.',
        fingerTips: 'Keep a light, floating touch across long technical words.',
        text: 'component interface database server network request response protocol storage',
        minAccuracy: 92,
        minWpm: 23
      },
      {
        id: 'u16-l03-clean-code-expressions',
        title: 'TypeScript & Functional Expressions',
        targetKeys: ['=', '>', '(', ')', '.', ';'],
        explanation: 'Combine real identifier names with arrow functions, dot notation, parentheses, and semicolons.',
        fingerTips: 'Right pinky handles =, ;, and parentheses while right ring handles > and period.',
        text: 'const activeNames = items.filter(item => item.active).map(item => item.name);',
        minAccuracy: 90,
        minWpm: 19
      },
      {
        id: 'u16-l04-engineering-documentation',
        title: 'Engineering Documentation Passage',
        targetKeys: ['all'],
        explanation: 'Type clear, concise engineering documentation sentences at full natural speed.',
        fingerTips: 'Focus on zero errors so you never need to reach for Backspace.',
        text: 'Always write clear function names and modular components that are easy to test and maintain.',
        minAccuracy: 93,
        minWpm: 24
      }
    ]
  },
  {
    id: 'unit-17-business-professional',
    code: '17',
    title: 'Business & Workplace Mastery',
    subtitle: 'Professional Communication',
    description: 'Accelerate your daily emails, project updates, meeting notes, and executive summaries with real business prose.',
    targetKeysSummary: 'Professional Vocabulary & Sentences',
    lessons: [
      {
        id: 'u17-l01-leadership-vocabulary',
        title: 'Strategy & Leadership Vocabulary',
        targetKeys: ['all'],
        explanation: 'Master multi-syllable professional words frequently used in planning and leadership.',
        fingerTips: 'Let common suffixes like -ship, -tive, and -tion flow automatically.',
        text: 'strategy leadership performance objective milestone collaboration innovation',
        minAccuracy: 93,
        minWpm: 24
      },
      {
        id: 'u17-l02-email-correspondence',
        title: 'Polished Email Correspondence',
        targetKeys: ['all'],
        explanation: 'Type clear, courteous professional messages with zero hesitation.',
        fingerTips: 'Read ahead by full phrases so your hands stay in continuous motion.',
        text: 'Thank you for your prompt feedback regarding our quarterly project schedule and goals.',
        minAccuracy: 93,
        minWpm: 25
      },
      {
        id: 'u17-l03-project-status-updates',
        title: 'Executive Project Updates',
        targetKeys: ['all'],
        explanation: 'Practice concise status updates that combine team nouns, action verbs, and outcomes.',
        fingerTips: 'Keep your wrists level and relaxed through longer sentences.',
        text: 'Our engineering and design teams delivered the new platform release ahead of schedule.',
        minAccuracy: 94,
        minWpm: 26
      },
      {
        id: 'u17-l04-client-proposal-passage',
        title: 'Client Partnership Passage',
        targetKeys: ['all'],
        explanation: 'Sustain high accuracy across formal workplace writing.',
        fingerTips: 'Prioritize clean accuracy over bursty speed for effortless professional writing.',
        text: 'We appreciate the opportunity to partner with your organization on this strategic initiative.',
        minAccuracy: 94,
        minWpm: 26
      }
    ]
  },
  {
    id: 'unit-18-science-nature',
    code: '18',
    title: 'Science, Nature & Discovery',
    subtitle: 'Academic & Descriptive Prose',
    description: 'Expand your finger agility across rich scientific, environmental, and astronomical vocabulary and passages.',
    targetKeysSummary: 'Academic & Scientific Terms',
    lessons: [
      {
        id: 'u18-l01-astronomy-space',
        title: 'Astronomy & Space Exploration',
        targetKeys: ['all'],
        explanation: 'Practice diverse letter combinations found in astronomy and physics terminology.',
        fingerTips: 'Stay relaxed on unfamiliar letter sequences and trust your finger zones.',
        text: 'galaxies planets satellites telescopes orbit gravity atmosphere constellation',
        minAccuracy: 92,
        minWpm: 23
      },
      {
        id: 'u18-l02-earth-ecosystems',
        title: 'Earth, Climate & Ecosystems',
        targetKeys: ['all'],
        explanation: 'Type compound natural science words with smooth hand-to-hand coordination.',
        fingerTips: 'Keep your thumb ready for crisp spacing between long compound words.',
        text: 'rainforest ocean current mountain glacier biodiversity sunlight ecosystem',
        minAccuracy: 92,
        minWpm: 24
      },
      {
        id: 'u18-l03-natural-world-sentences',
        title: 'Energy & Nature Sentences',
        targetKeys: ['all'],
        explanation: 'Type informative science prose with proper capitalization and sentence structure.',
        fingerTips: 'Maintain a calm breathing rhythm while typing informative passages.',
        text: 'Sunlight provides the essential energy that drives weather and plant growth on Earth.',
        minAccuracy: 94,
        minWpm: 26
      },
      {
        id: 'u18-l04-scientific-discovery',
        title: 'Scientific Method & Curiosity Passage',
        targetKeys: ['all'],
        explanation: 'Combine complex academic vocabulary into a cohesive, inspiring passage.',
        fingerTips: 'Keep every keystroke light and deliberate from start to finish.',
        text: 'Curiosity drives scientists to observe nature closely and test new hypotheses every day.',
        minAccuracy: 94,
        minWpm: 27
      }
    ]
  },
  {
    id: 'unit-19-literature-philosophy',
    code: '19',
    title: 'Literature & Creative Prose',
    subtitle: 'Expressive & Rhythmic Writing',
    description: 'Develop artistic flow and thought-to-screen fluency with literary vocabulary, reflections, and storytelling.',
    targetKeysSummary: 'Literary & Expressive Passages',
    lessons: [
      {
        id: 'u19-l01-sensory-vocabulary',
        title: 'Expressive Sensory Vocabulary',
        targetKeys: ['all'],
        explanation: 'Master evocative descriptive words with rich vowel and consonant variety.',
        fingerTips: 'Feel the musical cadence of each word as your fingers glide across the rows.',
        text: 'luminous tranquil resonance harmony horizon silhouette whisper cascade',
        minAccuracy: 93,
        minWpm: 24
      },
      {
        id: 'u19-l02-philosophical-reflection',
        title: 'Mindful Practice Reflection',
        targetKeys: ['all'],
        explanation: 'Type a timeless reflection on skill acquisition and deliberate practice.',
        fingerTips: 'Let each word flow into the next without abrupt speed spikes.',
        text: 'Patience and deliberate practice transform difficult skills into effortless habits.',
        minAccuracy: 94,
        minWpm: 26
      },
      {
        id: 'u19-l03-narrative-storytelling',
        title: 'Storytelling & Scene Imagery',
        targetKeys: ['all'],
        explanation: 'Practice vivid narrative prose that exercises every finger across the keyboard.',
        fingerTips: 'Visualize the sentence meaning as your hands translate the words effortlessly.',
        text: 'Golden morning light spilled across the cobblestone street as the market awakened.',
        minAccuracy: 94,
        minWpm: 27
      },
      {
        id: 'u19-l04-literary-craft-passage',
        title: 'The Craft of Clear Writing',
        targetKeys: ['all'],
        explanation: 'Combine hyphens, commas, and expressive prose in a complete literary passage.',
        fingerTips: 'Keep your gaze relaxed and two words ahead of your active caret.',
        text: 'Clear writing reflects clear thinking, and every well-chosen word carries weight and grace.',
        minAccuracy: 94,
        minWpm: 28
      }
    ]
  },
  {
    id: 'unit-20-master-typist-endurance',
    code: '20',
    title: 'Master Typist Speed & Endurance',
    subtitle: 'Grandmaster Graduation',
    description: 'Prove your touch typing mastery across sustained, high-velocity passages designed for peak accuracy and flow.',
    targetKeysSummary: 'Full-Speed Mastery Passages',
    lessons: [
      {
        id: 'u20-l01-rhythm-cadence-sprint',
        title: 'Unbroken Rhythm & Cadence Sprint',
        targetKeys: ['all'],
        explanation: 'Sustain a high, metronome-steady tempo across a full sentence without a single pause.',
        fingerTips: 'Relax your hands completely; speed comes from smoothness, never tension.',
        text: 'Smooth continuous motion across the keyboard builds remarkable speed without extra effort or tension.',
        minAccuracy: 94,
        minWpm: 28
      },
      {
        id: 'u20-l02-precision-under-velocity',
        title: 'Precision Under High Velocity',
        targetKeys: ['all'],
        explanation: 'Protect your accuracy while pushing your pace to 30+ WPM.',
        fingerTips: 'Remember that every avoided mistake saves three extra keystrokes.',
        text: 'Accuracy is the true foundation of speed because every avoided mistake saves three extra keystrokes.',
        minAccuracy: 95,
        minWpm: 30
      },
      {
        id: 'u20-l03-cognitive-flow-passage',
        title: 'Thought-to-Screen Cognitive Flow',
        targetKeys: ['all'],
        explanation: 'Experience pure touch typing where the keyboard vanishes between your thoughts and the screen.',
        fingerTips: 'Keep your eyes strictly on the screen and let your muscle memory take over.',
        text: 'When your fingers know every key by touch, the keyboard disappears and your ideas appear directly on screen.',
        minAccuracy: 95,
        minWpm: 30
      },
      {
        id: 'u20-l04-grandmaster-graduation',
        title: 'Grandmaster Typist Graduation Challenge',
        targetKeys: ['all'],
        explanation: 'Complete the final 20th Unit challenge with high speed and precision to graduate the tipTap Academy.',
        fingerTips: 'Breathe steadily, trust your training, and finish strong.',
        text: 'Mastery is not a sudden leap but the quiet result of daily focus, steady rhythm, and mindful execution across every word you type.',
        minAccuracy: 95,
        minWpm: 32
      }
    ]
  }
];
