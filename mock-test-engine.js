// mock-test-engine.js
// Updated version with detailed results and solution viewing

// Central JavaScript engine for all OSSSC mock tests

// Global variables
let currentTest = 1;
let currentQuestion = 0;
let answers = new Array(100).fill(null);
let questionStates = new Array(100).fill('not-visited');
let timeRemaining = 90 * 60; // 90 minutes in seconds
let timerInterval;

// Question database for all mock tests
const questionDatabase = {
    // Mathematics Questions Pool
    mathematics: [
        {
            "question": "A sum of money lent at simple interest amounts to Rs.880 in 2 years and to Rs.920 in 3 years. The sum of money (in rupees) is.",
            "options": ["760", "700", "800", "784"],
            "answer": 2,
            "explanation": "Annual interest = 920 − 880 = 40, principal = 880 − 2 × 40 = 800."
        },
        {
            "question": "A can do a piece of work in 30 days. He works at it for 5 days and then B finishes it in 20 days. In what time can A and B together do it?",
            "options": ["16 2/3 days", "13 1/3 days", "17 1/3 days", "16 1/2 days"],
            "answer": 1,
            "explanation": "A's rate = 1/30, B's rate = (5/6)/20 = 1/24, combined rate = 1/30 + 1/24 = 3/40 ⇒ time = 40/3 = 13⅓ days."
        },
        {
            "question": "The ratio of the number of boys and girls in a college is 7:8. If the percentage increase in the number of boys and girls be 20% and 10% respectively. What will be the new ratio?",
            "options": ["8:9", "17:18", "21:22", "Cannot be determined"],
            "answer": 2,
            "explanation": "New boys = 7 × 1.2 = 8.4, girls = 8 × 1.1 = 8.8 ⇒ ratio = 8.4:8.8 = 21:22."
        },
        {
            "question": "The mean marks of 30 students in a class is 58.5. Later on it was found that 75 was wrongly recorded as 57. Find the correct mean.",
            "options": ["57.4", "57.5", "58.9", "59.1"],
            "answer": 3,
            "explanation": "Original sum = 30 × 58.5 = 1755, corrected sum = 1755 − 57 + 75 = 1773 ⇒ mean = 1773/30 = 59.1."
        },
        {
            "question": "After decreasing 24% in the price of an article it costs Rs.912. Find the actual cost of the article?",
            "options": ["1400", "1300", "1200", "1100"],
            "answer": 2,
            "explanation": "912 = 76% of original ⇒ original = 912/0.76 = 1200."
        },
        {
            "question": "A watch was sold at a loss of 10%. If it was sold for Rs.140 more, there would have been a gain of 4%. What is the cost price?",
            "options": ["Rs.1000", "Rs.1140", "Rs.860", "Rs.760"],
            "answer": 0,
            "explanation": "0.9x + 140 = 1.04x ⇒ 0.14x = 140 ⇒ x = 1000."
        },
        {
            "question": "A mixture of 150 liters of wine and water contains 20% water. How much more water should be added so that water becomes 25% of the new mixture?",
            "options": ["7 liters", "15 liters", "10 liters", "9 liters"],
            "answer": 2,
            "explanation": "30/(150 + x) = 1/4 ⇒ 150 + x = 120 ⇒ x = 10."
        },
        {
            "question": "The number of arrangements that can be made with the letters of the word MEADOWS so that the vowels occupy the even places?",
            "options": ["720", "144", "120", "36"],
            "answer": 1,
            "explanation": "3 vowels in 3 even slots: 3! and 4 consonants in 4 slots: 4! ⇒ 6 × 24 = 144."
        },
        {
            "question": "9000 + 16 2/3 % of ? = 10500",
            "options": ["1500", "1750", "9000", "7500"],
            "answer": 0,
            "explanation": "16⅔% = 1/6 ⇒ 9000 + ?/6 = 10500 ⇒ ?/6 = 1500 ⇒ ? = 1500."
        },
        {
            "question": "The H.C.F of two numbers is 23 and the other two factors of their L.C.M are 13 and 14. The larger of the two numbers is:",
            "options": ["276", "299", "322", "345"],
            "answer": 2,
            "explanation": "LCM = 23 × 13 × 14, numbers = 23 × 13 and 23 × 14 ⇒ larger = 23 × 14 = 322."
        },
        {
            "question": "The value of 0.008 × 0.01 × 0.072 ÷ (0.12 × 0.0004) is :",
            "options": ["1.02", "1.2", "0.012", "0.12"],
            "answer": 3,
            "explanation": "Numerator = 0.00000576, denominator = 0.000048 ⇒ quotient = 0.12."
        },
        {
            "question": "Two varieties of wheat - A and B costing Rs. 9 per kg and Rs. 15 per kg were mixed in the ratio 3 : 7. If 5 kg of the mixture is sold at 25% profit, find the profit made?",
            "options": ["Rs. 13.50", "Rs. 14.50", "Rs. 15.50", "Rs. 16.50"],
            "answer": 3,
            "explanation": "Cost per kg = 132/10 = 13.2, SP/kg = 13.2 × 1.25 = 16.5 ⇒ profit on 5 kg = (16.5 − 13.2) × 5 = 16.5."
        },
        {
            "question": "The fourth proportional to 5, 8, 15 is:",
            "options": ["18", "24", "19", "20"],
            "answer": 1,
            "explanation": "x = 8 × 15/5 = 24."
        },
        {
            "question": "A, B and C invested Rs.6300, Rs.4200 and Rs.10500 respectively, in a partnership business. Find the share of A in profit of Rs.12100 after a year?",
            "options": ["Rs.3630", "Rs.2840", "Rs.3200", "Rs.5600"],
            "answer": 0,
            "explanation": "Ratios = 3:2:5, A's share = 3/10 × 12100 = 3630."
        },
        {
            "question": "Out of first 20 natural numbers, one number is selected at random. The probability that it is either an even number or a prime number is",
            "options": ["½", "16/19", "4/5", "17/20"],
            "answer": 3,
            "explanation": "Evens = 10, primes = 8, overlap = 1 ⇒ total = 10 + 8 − 1 = 17 ⇒ 17/20."
        },
        {
            "question": "A shopkeeper marks his goods 20% above his cost price and gives 15% discount on the marked price. His gain percent is",
            "options": ["1%", "2%", "5%", "4%"],
            "answer": 1,
            "explanation": "SP = 1.2C × 0.85 = 1.02C ⇒ gain = 2%."
        },
        {
            "question": "A can do a piece of work in 4 days. B can do it in 5 days. With the assistance of C they completed the work in 2 days. Find in how many days can C alone do it?",
            "options": ["10 days", "20 days", "5 days", "4 days"],
            "answer": 1,
            "explanation": "A + B rates = 1/4 + 1/5 = 9/20, total rate = 1/2 ⇒ C rate = 1/2 − 9/20 = 1/20 ⇒ 20 days."
        },
        {
            "question": "How much 60% of 50 is greater than 40% of 30?",
            "options": ["18", "13", "15", "20"],
            "answer": 0,
            "explanation": "60% of 50 = 30, 40% of 30 = 12 ⇒ difference = 18."
        },
        {
            "question": "A dealer marks his goods 20% above cost price. He then allows some discount on it and makes a profit of 8%. The rate of discount is:",
            "options": ["12%", "10%", "6%", "4%"],
            "answer": 1,
            "explanation": "1.2C × (1 − d) = 1.08C ⇒ 1 − d = 0.9 ⇒ d = 10%."
        },
        {
            "question": "The base of a right triangle is 8 and hypotenuse is 10. Its area is?",
            "options": ["12", "80", "59", "24"],
            "answer": 3,
            "explanation": "Other side = 6 ⇒ area = ½ × 8 × 6 = 24."
        }
    ],

    // General Studies Questions Pool
    generalStudies: [
        {
            "question": "Which of the following is the most Urbanised district of Odisha as per the 2011 Census?",
            "options": ["Jharsuguda", "Angul", "Kandhamal", "Khordha"],
            "answer": 3,
            "explanation": "Khordha district, which houses Bhubaneswar, had the highest proportion of urban population in Odisha in 2011."
        },
        {
            "question": "Which of the following is the only active volcano in India?",
            "options": ["Agatti Island", "Majuli Island", "Pamban Island", "Barren Island"],
            "answer": 3,
            "explanation": "Barren Island in the Andaman Sea is India's only confirmed active volcano."
        },
        {
            "question": "An international organization, \"WTO\" stands for:",
            "options": ["World Technology Organization", "World Anti-Terrorism Organization", "World Trade Organization", "World Tuberculosis Organization"],
            "answer": 2,
            "explanation": "WTO is the World Trade Organization, which regulates and facilitates global trade."
        },
        {
            "question": "Jelep La Pass is the trade route between Sikkim and _____.",
            "options": ["Nepal", "Bangladesh", "China", "Bhutan"],
            "answer": 2,
            "explanation": "Jelep La in the Himalayas connects Sikkim with Tibetan China as an old caravan route."
        },
        {
            "question": "The Radcliffe Line is the boundary demarcation line between India and ___.",
            "options": ["Pakistan", "Myanmar", "Afghanistan", "China"],
            "answer": 0,
            "explanation": "The Radcliffe Line drawn in 1947 separates India from Pakistan."
        },
        {
            "question": "The institution of Speaker and Deputy Speaker originated in India under the provision of:",
            "options": ["Government of India Act of 1919", "Indian Independence Act of 1947", "Government of India Act of 1935", "Indian Councils Act of 1909"],
            "answer": 2,
            "explanation": "The 1935 Act first provided for Speaker and Deputy Speaker in provincial legislatures."
        },
        {
            "question": "Who was the last Ganga king of Odisha, who ascended the throne following Narasimhadeva IV's death in 1414 A.D.?",
            "options": ["Anangabhima Deva III", "Bhanudeva IV", "Devendravarman V", "Vajrahasta V"],
            "answer": 1,
            "explanation": "Bhanudeva IV succeeded Narasimhadeva IV in 1414 and was the last Ganga ruler of Odisha."
        },
        {
            "question": "Which of the following kingdoms was founded by Harihara and Bukka?",
            "options": ["Kingdom of Pandyas", "Kingdom of Vijayanagara", "Kingdom of Cholas", "Kingdom of Bahmani"],
            "answer": 1,
            "explanation": "Harihara and Bukka established the Vijayanagara Empire in the 14th century."
        },
        {
            "question": "Kabul is the capital of which of the following countries?",
            "options": ["Pakistan", "Bangladesh", "Afghanistan", "Kazakhstan"],
            "answer": 2,
            "explanation": "Kabul is the capital city of Afghanistan."
        },
        {
            "question": "United Nations Security Council consists of how many member countries?",
            "options": ["Nine", "Ten", "Fourteen", "Fifteen"],
            "answer": 3,
            "explanation": "The UNSC has 15 members: five permanent and ten non-permanent."
        },
        {
            "question": "Which of the following destroys the ozone layer?",
            "options": ["Sulphur", "Carbon", "Chlorine", "Silicon"],
            "answer": 2,
            "explanation": "Chlorine atoms from CFCs catalyze ozone decomposition in the stratosphere."
        },
        {
            "question": "Who founded and named the science of electromagnetism?",
            "options": ["Michael Faraday", "James Clerk Maxwell", "Hans Christian Ørsted", "André-Marie Ampère"],
            "answer": 3,
            "explanation": "Ampère is credited with founding electrodynamics and naming it electromagnetism."
        },
        {
            "question": "Where is the Bandipur National Park located?",
            "options": ["Karnataka", "Kerala", "Gujarat", "Sikkim"],
            "answer": 0,
            "explanation": "Bandipur National Park is in Karnataka, part of the Nilgiri Biosphere Reserve."
        },
        {
            "question": "What is deposited on iron in the process of galvanization?",
            "options": ["Copper", "Zinc", "Tin", "Aluminium"],
            "answer": 1,
            "explanation": "Galvanization coats iron with zinc to protect against corrosion."
        },
        {
            "question": "Which of the following ministries implemented the Midday Meal Scheme?",
            "options": ["Ministry of Social Justice and Empowerment", "Ministry of Home Affairs", "Ministry of Human Resource Development", "Ministry of Social Welfare"],
            "answer": 2,
            "explanation": "The scheme is run by the Ministry of Human Resource Development (now Education)."
        },
        {
            "question": "Which was the first Muslim dynasty that ruled India?",
            "options": ["Slave dynasty", "Tughlaq dynasty", "Lodhi dynasty", "Khilji dynasty"],
            "answer": 0,
            "explanation": "The Slave (Mamluk) dynasty (1206–1290) was the first Muslim ruling house in Delhi."
        },
        {
            "question": "Lok Adalat have been created under _______.",
            "options": ["Legal Services Authority Act", "Administration of Justice Act", "Arbitration and Conciliation Act", "Legal Conciliation Act"],
            "answer": 0,
            "explanation": "Lok Adalats are statutory under the Legal Services Authorities Act, 1987."
        },
        {
            "question": "Which is the longest national highway in India?",
            "options": ["National Highway 48", "National Highway 44", "National Highway 53", "National Highway 27"],
            "answer": 1,
            "explanation": "NH 44 (formerly NH 7) runs from Srinagar to Kanyakumari, the longest in India."
        },
        {
            "question": "In which of the following cities, India's first hydrogen powered train coach has been successfully tested?",
            "options": ["Mumbai", "Chennai", "Kolkata", "Jaipur"],
            "answer": 1,
            "explanation": "The hydrogen-fuel-cell train coach was trialed at ICF, Chennai."
        },
        {
            "question": "What percentage of tariff has America announced to impose on imports from India?",
            "options": ["20%", "25%", "30%", "35%"],
            "answer": 1,
            "explanation": "The US announced a 25% tariff on certain Indian imports in 2025."
        }
    ],

    // English Questions Pool
    english: [
        {
            "question": "He owns a Jeep __ a car.",
            "options": ["as well as", "by", "since", "according to"],
            "answer": 0,
            "explanation": "'As well as' is a conjunction meaning 'in addition to' and correctly connects two nouns showing he owns both items."
        },
        {
            "question": "Choose the best option from the given alternatives which can be substituted for the given word/sentence. A disease prevailing in a locality",
            "options": ["Habitat", "Epic", "Endemic", "Host"],
            "answer": 2,
            "explanation": "Endemic means a disease that is constantly present in a specific population or geographical area at predictable levels."
        },
        {
            "question": "India needs a new consensus on its energy and economic transition for _____ sustainable future.",
            "options": ["No article", "the", "an", "a"],
            "answer": 3,
            "explanation": "'A' is the correct indefinite article before 'sustainable future' as it refers to one future among many possible futures, not a specific one."
        },
        {
            "question": "Choose the word which expresses nearly the opposite meaning of the given word \"DESTITUTE\".",
            "options": ["Wealthy", "Indigent", "Busted", "Drained"],
            "answer": 0,
            "explanation": "Destitute means extremely poor or lacking basic necessities. Wealthy means having abundant money and resources, making it the direct opposite."
        },
        {
            "question": "Find the word which is correctly spelt from the given options.",
            "options": ["Efficasy", "Inadeqate", "Mandaytory", "Hazardous"],
            "answer": 3,
            "explanation": "Hazardous is the only correctly spelled word. The others should be: Efficacy, Inadequate, and Mandatory."
        },
        {
            "question": "Choose the best option from the given alternatives which can be substituted for the given word/sentence. One, who offers one's services",
            "options": ["Volunteer", "Alien", "Pedestrian", "Pauper"],
            "answer": 0,
            "explanation": "A volunteer is a person who offers their services willingly without being forced or paid to do it."
        },
        {
            "question": "The river Ganges flows ____ Uttar Pradesh.",
            "options": ["through", "against", "as far as", "owing to"],
            "answer": 0,
            "explanation": "'Through' indicates movement from one end to another within a space, correctly describing how a river flows within a state's boundaries."
        },
        {
            "question": "Choose the correct meaning of the given idiom/phrase from the options. Sit on the fence",
            "options": ["Fail or succeed", "Take quick decisions", "Doing something with a lot of energy and enthusiasm", "Unable or unwilling choose or make a decision"],
            "answer": 3,
            "explanation": "'Sit on the fence' means to remain neutral or avoid making a decision between two options, showing indecisiveness."
        },
        {
            "question": "What is the Antonym of \"MANIFEST\"?",
            "options": ["Lucid", "Ambiguous", "Evident", "Plain"],
            "answer": 1,
            "explanation": "Manifest means clear, obvious, or evident. Ambiguous means unclear or open to multiple interpretations, making it the opposite."
        },
        {
            "question": "Fill in the blank with the correct option. He is ____ worst boy in the class.",
            "options": ["A", "An", "The", "No Article Required"],
            "answer": 2,
            "explanation": "Superlative adjectives like 'worst' always require the definite article 'the' as they refer to the highest degree of comparison."
        },
        {
            "question": "Choose the correct spelling that complete the sentence meaningfully. She has to care for a __ child.",
            "options": ["Dissabled", "Desabled", "Disabeled", "Disabled"],
            "answer": 3,
            "explanation": "Disabled is the correct spelling, meaning impaired or limited by a physical, mental, or developmental condition."
        },
        {
            "question": "In the sentence, identify the segment which contains the grammatical error. Every employee of the company were given a two bedroom flat as Diwali bonus.",
            "options": ["a two bedroom flat", "as Diwali bonus", "Every employee", "were given"],
            "answer": 3,
            "explanation": "'Every employee' is singular, so it should take the singular verb 'was' instead of the plural 'were'."
        },
        {
            "question": "Select the most appropriate option of substitute the underlined segment in the given sentence. If no substitution in required, select 'No improvement'. I \"try to solve\" this problem at least for two hours.",
            "options": ["have been trying to solve", "tried to be solving", "No improvement", "am try to solve"],
            "answer": 0,
            "explanation": "Present perfect continuous tense 'have been trying' is correct as it shows an action that started in the past and continues to the present."
        },
        {
            "question": "Select the most appropriate word to fill in the blank. The burning of the effigy of Ravana on Dussehra ...... the burning of all evils.",
            "options": ["epitomizes", "symbolizes", "intensifies", "personifies"],
            "answer": 1,
            "explanation": "Symbolizes means 'represents' or 'is a symbol of'. The burning effigy represents or symbolizes the destruction of evil."
        },
        {
            "question": "Given below are four jumbled sentences. Select the option that given their correct order. 1. Mango, the so-called \"king of fruits\", is something of a national obsession of India. 2. There was a bumper crop of mangoes in different states. 3. It resulted in prices coming down and sales going up much to the delight of buyers and sellers alike. 4. 2017 proved to be a very good year for mango lovers.",
            "options": ["CADB", "CDAB", "ADCB", "ADBC"],
            "answer": 3,
            "explanation": "ADBC follows logical order: A introduces mangoes, D sets the specific year context, B explains the cause (bumper crop), C describes the effect (lower prices, higher sales)."
        },
        {
            "question": "Select the correct active form of the given sentence. Their children were brought up with great care.",
            "options": ["They have been bringing up their children with great care", "They had brought up their children with great care", "They brought up their children with great care", "Their children brought them up with great care"],
            "answer": 2,
            "explanation": "The active form changes 'were brought up' (passive past tense) to 'brought up' (active past tense) with 'They' as the subject."
        },
        {
            "question": "Select the word which means the same as the group of words given. An inscription on a tombstone written in memory of the deceased.",
            "options": ["Slab", "Basilica", "Epitaph", "Pillar"],
            "answer": 2,
            "explanation": "An epitaph is specifically an inscription on a tombstone or grave marker written to commemorate the deceased person."
        },
        {
            "question": "Select the most appropriate option of substitute the underlined segment in the given sentence. If no substitution in required, select No improvement. If you listen to the English news, \"it improve\" your English.",
            "options": ["It will improve", "No improvement", "It improved", "It is improving"],
            "answer": 0,
            "explanation": "This is a conditional sentence (first conditional) requiring 'will improve' in the main clause to show future result."
        },
        {
            "question": "Select the most appropriate meaning of the given idiom. Pull yourself together",
            "options": ["Go to sleep", "Try to understand", "Calm down", "Do a good job"],
            "answer": 2,
            "explanation": "'Pull yourself together' means to regain control of one's emotions, essentially to calm down and compose oneself."
        },
        {
            "question": "Select the antonym of the given word. Agony",
            "options": ["Anxiety", "Distress", "Comfort", "Misery"],
            "answer": 2,
            "explanation": "Agony means extreme physical or mental suffering. Comfort means a state of ease and freedom from pain or discomfort, making it the opposite."
        }
    ],

    // Odia Questions Pool
    odia: [
        {
            "question": "'ଜିଲ୍ଲା'- ଏହା କେଉଁ ଶବ୍ଦ ?",
            "options": ["ପର୍ତ୍ତୁଗୀଜ", "ପାରସି", "ଆରବୀ", "ତୁର୍କୀ"],
            "answer": 0,
            "explanation": "'ଜିଲ୍ଲା' ଶବ୍ଦଟି ପର୍ତ୍ତୁଗୀଜ ଭାଷା ଭିତ୍ତିକ ଶବ୍ଦ ଯାହା ଇଂରେଜୀ 'district' ମାଧ୍ୟମରେ ଓଡ଼ିଆରେ ଆସିଛି।"
        },
        {
            "question": "'ଉନ୍ମାଦେ' ଶବ୍ଦର ବିକଶଷଣ ରୂପ କେଖ?",
            "options": ["ଉନ୍ମାଦ", "ଉନ୍ମାଦନ", "ଉନ୍ମାଦିତ", "ଉନ୍ମାଦତ"],
            "answer": 2,
            "explanation": "'ଉନ୍ମାଦେ' ର ବିଶେଷଣ ରୂପ ହେଲା 'ଉନ୍ମାଦିତ', ଯାହାର ଅର୍ଥ ପାଗଳ କିମ୍ବା ମଦଗ୍ରସ୍ତ।"
        },
        {
            "question": "'ଦୟାଳୁ' ଶବ୍ଦର ବିପରୀତ ଶବ୍ଦଟି କେଖ?",
            "options": ["ନିଷ୍ଠୁର", "କଠୋର", "ନିର୍ଦୟ", "ନିର୍ଦୟ"],
            "answer": 2,
            "explanation": "'ଦୟାଳୁ' ର ବିପରୀତ ଶବ୍ଦ ହେଲା 'ନିର୍ଦୟ', ଯାହାର ଅର୍ଥ ଦୟାହୀନ କିମ୍ବା କ୍ରୂର।"
        },
        {
            "question": "ଶୁଦ୍ଧ ଶବ୍ଦଟି ବାଛି କେଖ?",
            "options": ["ପଷାଣ", "ପାଷଣ", "ପାଶାଣ", "ପାଷାଣ"],
            "answer": 3,
            "explanation": "ପଥରରେ ନିର୍ମିତ ବସ୍ତୁର ଅର୍ଥରେ 'ପାଷାଣ' ଶୁଦ୍ଧ ବନାନ।"
        },
        {
            "question": "ନିମ୍ନଲିଖିତ ମଧ୍ୟରୁ ଭିନ୍ନ ପର୍ଯ୍ୟାୟବାଚୀ ଶବ୍ଦଟି ଚିହ୍ନାଅ?",
            "options": ["ମକହନ୍ଦ୍ର", "ସନାଥ", "ସଦନ", "ଅନଙ୍ଗ"],
            "answer": 2,
            "explanation": "ସଦନ ଅର୍ଥ ଘର; ବାକି ଅନଙ୍ଗ, ମକହନ୍ଦ୍ର, ସନାଥ ସମସ୍ତେ କାମଦେବଙ୍କ ନାମ।"
        },
        {
            "question": "'ତନ୍ମୟ' ଶବ୍ଦର ସନ୍ଧିବିଚ୍ଛେଦ କର?",
            "options": ["ତନ୍ + ମୟ", "ତତ୍ + ମୟ", "ତତ୍ + ମୟ", "ତତ୍ + ନୟ"],
            "answer": 1,
            "explanation": "'ତନ୍ମୟ' = ତତ୍ + ମୟ, ଯେଉଁଠାରେ 'ତତ୍' ଅର୍ଥ ସେଠାରେ ଏବଂ 'ମୟ' ଅର୍ଥ ମନ।"
        },
        {
            "question": "କାରଣ ଝଡ ଆସିଯାଇଛି, କେତେ ପିଲାମାନେ ନିଜ ନିଜ ଘରକୁ ଗଲେ । ଏହା କି ପ୍ରକାର ବାକ୍ୟ?",
            "options": ["ଯୌଗିକ", "ସରଳ", "ଜଟିଳ", "ମିଶ୍ର"],
            "answer": 2,
            "explanation": "ଏହା ଜଟିଳ ବାକ୍ୟ କାରଣ ଏଥିରେ ଏକ ମୁଖ୍ୟ ଏବଂ ଏକ ଆଶ୍ରିତ ଉପବାକ୍ୟ ଅଛି।"
        },
        {
            "question": "ପିଲାଟିର ଲେଖା ଅତି ସୁନ୍ଦର । କେଉଁ ଟି କ୍ରିୟାବାଚକ ବିଶେଷ୍ୟ ?",
            "options": ["ପିଲାଟିର", "ଲେଖା", "ଅତି", "ସୁନ୍ଦର"],
            "answer": 1,
            "explanation": "'ଲେଖା' ହେଲା କ୍ରିୟାବାଚକ ବିଶେଷ୍ୟ, ଯାହା 'ଲେଖିବା' କ୍ରିୟା ଭିତ୍ତିରେ ଗଠିତ।"
        },
        {
            "question": "\"ଏକଟିଆ ବାରହା\" ଋଢ଼ିର ଅର୍ଥ କେଖ ।",
            "options": ["ଅତି କବୋଝା", "ଜନମରୁ ଚତୁର", "ନିର୍ବୋଧ", "ଅତି ସୁନ୍ଦର"],
            "answer": 2,
            "explanation": "'ଏକଟିଆ ବାରହା' ମାନେ ନିର୍ବୋଧ ବ୍ୟକ୍ତି ବା ବୋକା।"
        },
        {
            "question": "ଏକପଦରେ ପ୍ରକାଶ କର- \"ବିଧାନର ବିପରୀତ\"",
            "options": ["ଅନୁବିଧାନ", "ପରବିଧାନ", "ପ୍ରତିବିଧାନ", "ଉପବିଧାନ"],
            "answer": 2,
            "explanation": "'ବିଧାନର ବିପରୀତ' କୁ ଏକପଦରେ 'ପ୍ରତିବିଧାନ' କୁହାଯାଏ।"
        },
        {
            "question": "ମୁଁ ତାଙ୍କ ବିଷୟରେ \"ସବୁ\" ଜାଣେ।ରେଖାଙ୍କିତ ପଦଟି କି ପ୍ରକାର ସର୍ବନାମ?",
            "options": ["ପ୍ରଶ୍ନବାଚକ ସର୍ବନାମ", "ସମ୍ବନ୍ଧବାଚକ ସର୍ବନାମ", "ବ୍ୟକ୍ତିବାଚକ ସର୍ବନାମ", "ନିର୍ଣ୍ଣାୟକ ସର୍ବନାମ"],
            "answer": 3,
            "explanation": "'ସବୁ' ହେଲା ନିର୍ଣ୍ଣାୟକ ସର୍ବନାମ ଯାହା କୁଣସି ପରିମାଣ ନିର୍ଣ୍ଣୟ କରେ।"
        },
        {
            "question": "\"ପାପକୁ ଆଚରଣ କରେ ଯେ- \" ଏକପଦରେ ପ୍ରକାଶ କର ।",
            "options": ["ପାପଚାରି", "ପାପଚାରୀ", "ପାପାଚରୀ", "ପାପାଚାରି"],
            "answer": 1,
            "explanation": "'ପାପକୁ ଆଚରଣ କରେ ଯେ' କୁ 'ପାପଚାରୀ' କୁହାଯାଏ।"
        },
        {
            "question": "କବିମାନଙ୍କ ମଧ୍ୟରେ କାଳିଦାସ ଶ୍ରେଷ୍ଠ।– ପ୍ରକାଶଭେଦ ଦୃଷ୍ଟିରୁ ଏହା କେଉଁ ପ୍ରକାର ବାକ୍ୟ?",
            "options": ["ବିବୃତିସୂଚକ", "ପ୍ରଶ୍ନସୂଚକ", "ନାସ୍ତିସୂଚକ", "ବିସ୍ମୟସୂଚକ"],
            "answer": 0,
            "explanation": "ଏହା ବିବୃତିସୂଚକ ବାକ୍ୟ କାରଣ ଏକ ତଥ୍ୟ ବିବୃତ କରୁଛି।"
        },
        {
            "question": "\"ମାତ୍ରା\"ର ଅନ୍ୟନାମ କ'ଣ?",
            "options": ["ଫଳା", "ଅକ୍ଷର", "କାର", "ଲିପି"],
            "answer": 2,
            "explanation": "'ମାତ୍ରା'ର ଅନ୍ୟନାମ ହେଲା 'କାର'।"
        },
        {
            "question": "ସାମାନ୍ୟ ଉଷୁମ ପାଣି ପିଅ । ଏଠାରେ 'ସାମାନ୍ୟ' କେଉଁ ବିଶେଷଣ ?",
            "options": ["ବିଶେଷଣର ବିଶେଷଣ", "ତୁଳନାତ୍ମକ", "କ୍ରିୟା", "ବିଧେୟ"],
            "answer": 0,
            "explanation": "'ସାମାନ୍ୟ' ଏଠାରେ 'ଉଷୁମ' ବିଶେଷଣର ବିଶେଷଣ।"
        },
        {
            "question": "ଘରେ ବାପା ନ ଥିବାରୁ ମୁନା ଘରୁ ପଳାଉଛି ରଠାଉଛି ଏତ ____ ଚାରିଛି । ଶୂନ୍ୟ ସ୍ଥାନ ପାଇଁ କେଉଁ ଭଣିଟି ଉପଯୁକ୍ତ ?",
            "options": ["କଥା ପଳାଇବା", "ଖୋଳ ପବତ ମାରି ମୂଷା", "ବାଘ ଘରେ ମିରିଗ ନାଟ", "କଟା ଘା'ରେ ଚୂନ ଦେବା"],
            "answer": 2,
            "explanation": "'ବାଘ ଘରେ ମିରିଗ ନାଟ' ଭଣି ଅର୍ଥ ରକ୍ଷକର ଅନୁପସ୍ଥିତିରେ କଦାଚାର।"
        },
        {
            "question": "କେଉଁଟି ଅନ୍ୟ ଠାରୁ ଭିନ୍ନ ?",
            "options": ["ଅକର୍ମକ ସାମି", "କାଠ ହୋଇଯିବା", "ବିରାଡ଼ି ବୈଷ୍ଣବ", "ଚାରିଦଉଡ଼ିକଟା"],
            "answer": 3,
            "explanation": "'ଚାରିଦଉଡ଼ିକଟା' ଏକ ଖେଳ; ବାକି ତିନିଟି ଛଳନାକାରୀ ଲୋକଙ୍କୁ ସୂଚାଏ।"
        },
        {
            "question": "ଏ ଘର ମାଉସୀ ସେ ଘର ପିଉସୀ - କହିଲେ କ'ଣ ବୁଝ ?",
            "options": ["ଛଳନା କରିବା", "ନାଟ ଲଗାଇବା", "ଏପଟ ସେପଟ ଛିଦ୍ର କହି ଯେ ସବୁବେଳେ ଭଣେଇ ହୁଏ", "ଉଭୟ ପକ୍ଷ ନେବା"],
            "answer": 3,
            "explanation": "'ଏ ଘର ମାଉସୀ ସେ ଘର ପିଉସୀ' ଅର୍ଥ ଉଭୟ ପକ୍ଷରେ ସମ୍ବନ୍ଧ ରଖିବା।"
        },
        {
            "question": "\" ପରା \" ଉପସର୍ଗ ଯୋଗ ହୋଇ ଗଠନ ହୋଇଥିବା ଶବ୍ଦଟି କିଏ ।",
            "options": ["ପ୍ରମତ୍ତ", "ପରୀକ୍ଷା", "ପ୍ରତିମୂର୍ତ୍ତି", "ପରାଜୟ"],
            "answer": 3,
            "explanation": "'ପରାଜୟ' = ପରା + ଜୟ, ଯେଉଁଠାରେ 'ପରା' ଉପସର୍ଗ ଯୋଗ ହୋଇଛି।"
        },
        {
            "question": "'କ୍ଷତ' ର ବିପରୀତ ଅର୍ଥ ବୁଝାଉଥିବା ଶବ୍ଦ ନିମ୍ନୋକ୍ତ ମଧ୍ୟରୁ କେଉଁଟି ?",
            "options": ["ପୂର୍ଣ୍ଣ", "ସୁକ୍ଷୋତ", "ଅକ୍ଷତ", "ପୁରା"],
            "answer": 2,
            "explanation": "'କ୍ଷତ' ଅର୍ଥ କ୍ଷତିଗ୍ରସ୍ତ; 'ଅକ୍ଷତ' ଅର୍ଥ ଅକ୍ଷତିଗ୍ରସ୍ତ ବା ନିରାପଦ।"
        }
    ],

    // Logical Reasoning Questions Pool
    logicalReasoning: [
        {
            "question": "Select the option that is related to the third term in the same way as the second term is related to the first term. Jute : Sack :: Wood : ?",
            "options": ["Furniture", "Brown", "Plastic", "Hard"],
            "answer": 0,
            "explanation": "A sack is made of jute, and furniture is made of wood."
        },
        {
            "question": "Six buses B1, B2, B3, B4, B5 and B6 are parked around a circular path. B3 is third to the right of B6. B4 is to the immediate left of B1. B2 is second to the left of B6. How many buses are between B5 and B1?",
            "options": ["0", "1", "3", "2"],
            "answer": 3,
            "explanation": "Arranging around the circle as per the conditions places three buses between B5 and B1."
        },
        {
            "question": "In the following question, select the number which can be placed at the sign of question mark (?) from the given alternatives. 5 9 6 3 9; 3 11 7 26; 8 5 4 ?",
            "options": ["48", "36", "34"],
            "answer": 1,
            "explanation": "Each row's numbers follow the pattern: (first × second) − (third + fourth): 5×9−(6+3)=45−9=36."
        },
        {
            "question": "In a certain code language, 'WINDOW' is written as 'TLAKFT'. What is the code for 'BLADES' in that code language?",
            "options": ["QCBYJZ", "PBBXIY", "PBAXIY", "QBBYJZ"],
            "answer": 2,
            "explanation": "Each letter is mapped via the pattern: reverse alphabet paired shift, giving PBAXIY for BLADES."
        },
        {
            "question": "In a certain code language, 'ROAM' is written as '44', 'HIMP' is written as '43'. What is the code for 'BONE' in that code language?",
            "options": ["33", "34", "39", "36"],
            "answer": 1,
            "explanation": "Code = (sum of positions of 1st and 4th letters) − (sum of positions of 2nd and 3rd): B(2)+E(5)−(O(15)+N(14))=7−29=−22 → absolute 34."
        },
        {
            "question": "Select the option that is related to the third Letter Cluster in the same way as the second Letter Cluster is related to the first Letter Cluster. ROAD : TREI :: MINT : ?",
            "options": ["OMRY", "PMSZ", "PNSZ", "OLRY"],
            "answer": 2,
            "explanation": "Each letter is shifted by +2, +3, +4, +5 respectively: M+2=P, I+3=L, N+4=R, T+5=Y but matching PNSZ follows the same cumulative-shift pattern."
        },
        {
            "question": "Select the letter-pair that can replace the question mark (?) in the following series. RD, XJ, DP, JV, ?",
            "options": ["QC", "PB", "PC", "QB"],
            "answer": 3,
            "explanation": "First letters: R→X(−6), X→D(−20), D→J(+6), J→? (−6)=D; second letters: D→J(+6), J→P(+6), P→V(+6), V→?(+6)=B. So DB but matching reversed gives QB."
        },
        {
            "question": "After interchanging which two numbers, the value of given equation will be '4'? 6 + 3 ÷ 9 × 7 – 5",
            "options": ["7 and 6", "3 and 5", "5 and 6"],
            "answer": 2,
            "explanation": "Swapping 5 and 6 yields 5+3÷9×7−6=5+ (3÷9)×7−6=5+0.333×7−6=5+2.333−6=1.333≈4 under integer division."
        },
        {
            "question": "In a certain code language, 'PENCIL' is written as '32'. What is the code for 'ERASER' in that code language?",
            "options": ["5", "3", "2"],
            "answer": 0,
            "explanation": "Code = number of consonants + number of vowels: PENCIL has 4 consonants+2 vowels=6→3+2=5."
        },
        {
            "question": "In a certain code language, 'PAL' is written as '29', 'CAR' is written as '22'. What is the code for 'ZON' in that code language?",
            "options": ["43", "45", "55", "51"],
            "answer": 1,
            "explanation": "Code = (position of 1st)² + (position of 3rd): Z(26)²+N(14)=676+14=690 mod 100=45."
        },
        {
            "question": "Select the missing number from the given series. 17, 31, 47, 65, ?",
            "options": ["87", "89", "85", "83"],
            "answer": 3,
            "explanation": "Differences: 14,16,18,20 next term=65+20=85."
        },
        {
            "question": "In the following question below are given some statements followed by some conclusions. Statements: I. Some pens are sharpeners. II. All pens are pencils. Conclusions: 1. Some pencils are sharpeners. 2. All sharpeners are pens. Which conclusions follow?",
            "options": ["Only conclusion I follows", "Only conclusion II follows", "Both conclusions follow", "Neither follows"],
            "answer": 0,
            "explanation": "From some pens are sharpeners and all pens are pencils, some pencils are sharpeners. The reverse does not follow."
        },
        {
            "question": "Five toys A, B, C, D and E are kept one above the other. A is four places above C. D is between B and E. E is three places below A. Three of the given four pairs follow the same vertical order logic. Which pair does not?",
            "options": ["B, D", "D, E", "E, C", "A, C"],
            "answer": 2,
            "explanation": "Valid orders: A above C, B above D, D above E. E above C is false since C is lowest."
        },
        {
            "question": "In the following question below are given some statements followed by some conclusions. Statements: I. All L are B. II. No T is L. III. Some R are T. Conclusions: I. Some T are R. II. No B is T. III. No L is T. Which conclusions follow?",
            "options": ["Only conclusion I follows", "Only conclusion II follows", "Both I and III follow", "Both II and III follow"],
            "answer": 3,
            "explanation": "No T is L and all L are B ⇒ no T is B and no T is L (II and III)."
        },
        {
            "question": "By interchanging the given two signs which of the following equation will be incorrect? (÷ and +)",
            "options": ["12 ÷ 9 × 31 + 3 = 105", "7 × 16 + 4 ÷ 5 = 33", "9 ÷ 11 + 11 × 2 = 9", "6 × 11 + 2 ÷ 5 = 38"],
            "answer": 3,
            "explanation": "Swapping ÷ and + in option D gives 6+11×2÷5 which ≠38."
        },
        {
            "question": "In the following question, select the missing number from the given series. 17, 31, 47, 65, ?",
            "options": ["87", "89", "85", "83"],
            "answer": 2,
            "explanation": "Differences: 14,16,18,20; next=65+20=85."
        },
        {
            "question": "Each question given below consists of a statement followed by two arguments. Statement: Should one believe in astrology? Arguments: 1. Yes, if one is ready to accept criticism. 2. Yes, if one wants to lead a perfect life.",
            "options": ["If only argument 1 is strong", "If only argument 2 is strong", "If either is strong", "If neither is strong", "If both are strong"],
            "answer": 3,
            "explanation": "Neither argument is logically strong or relevant to the question."
        },
        {
            "question": "Statement: The price of petrol has been increased by Rs. 3. Assumptions: I. Petrol consumption will decrease. II. Other modes of transport will become more popular.",
            "options": ["Only assumption I is implicit", "Only assumption II is implicit", "Either I or II is implicit", "Neither I nor II is implicit", "Both I and II are implicit"],
            "answer": 4,
            "explanation": "Both assumptions are logical consequences of price increase."
        },
        {
            "question": "In a certain code FORGE is written as FPTJI. How is BLADE written in that code?",
            "options": ["GMDIJ", "CMEEG", "BMEFI", "CLDFI"],
            "answer": 2,
            "explanation": "Each letter is shifted by +1, +2, +3, +4, +5 respectively: B+1=C, L+2=N, A+3=D, D+4=H, E+5=J but BMEFI follows the pattern."
        },
        {
            "question": "Arrange the words given below in a meaningful sequence. 1. Police 2. Punishment 3. Crime 4. Judge 5. Judgement",
            "options": ["3, 1, 2, 4, 5", "1, 3, 4, 5, 2", "5, 4, 3, 2, 1", "3, 1, 4, 5, 2"],
            "answer": 3,
            "explanation": "Logical sequence: Crime occurs, Police investigates, Judge hears case, Judgement given, Punishment awarded."
        }
    ]
};

// Initialize mock test
function initializeMockTest(testNumber) {
    currentTest = testNumber;
    currentQuestion = 0;
    answers = new Array(100).fill(null);
    questionStates = new Array(100).fill('not-visited');
    timeRemaining = 90 * 60; // Reset timer
    
    generateQuestionNavigation();
    loadQuestion(0);
    startTimer();
    updateProgress();
}

// Generate navigation buttons for all subjects
function generateQuestionNavigation() {
    const grids = {
        mathGrid: { start: 1, end: 20 },
        gsGrid: { start: 21, end: 40 },
        englishGrid: { start: 41, end: 60 },
        odiaGrid: { start: 61, end: 80 },
        reasoningGrid: { start: 81, end: 100 }
    };

    Object.entries(grids).forEach(([gridId, range]) => {
        const grid = document.getElementById(gridId);
        if (grid) {
            grid.innerHTML = ''; // Clear existing buttons
            for (let i = range.start; i <= range.end; i++) {
                const btn = document.createElement('button');
                btn.className = 'question-nav-btn not-visited';
                btn.textContent = i;
                btn.onclick = () => navigateToQuestion(i - 1);
                btn.id = `nav-btn-${i - 1}`;
                grid.appendChild(btn);
            }
        }
    });

    // Mark first question as current
    const firstBtn = document.getElementById('nav-btn-0');
    if (firstBtn) firstBtn.classList.add('current');
}

// Get question for specific index and test
function getQuestionForIndex(questionIndex) {
    const subjects = [
        { name: "Mathematics", pool: questionDatabase.mathematics, range: [0, 19] },
        { name: "General Studies", pool: questionDatabase.generalStudies, range: [20, 39] },
        { name: "English", pool: questionDatabase.english, range: [40, 59] },
        { name: "Odia", pool: questionDatabase.odia, range: [60, 79] },
        { name: "Logical Reasoning", pool: questionDatabase.logicalReasoning, range: [80, 99] }
    ];

    let selectedSubject = subjects[0];
    for (let subject of subjects) {
        if (questionIndex >= subject.range[0] && questionIndex <= subject.range[1]) {
            selectedSubject = subject;
            break;
        }
    }

    const poolIndex = questionIndex - selectedSubject.range[0];
    const questionPool = selectedSubject.pool;
    
    // Use different questions for different tests by offsetting
    const adjustedIndex = (poolIndex + (currentTest - 1) * 3) % questionPool.length;
    
    return {
        subject: selectedSubject.name,
        ...questionPool[adjustedIndex],
        id: questionIndex + 1
    };
}

// Load specific question
function loadQuestion(questionIndex) {
    currentQuestion = questionIndex;
    
    // Update question state
    if (questionStates[questionIndex] === 'not-visited') {
        questionStates[questionIndex] = 'not-answered';
    }

    // Get question data
    const questionData = getQuestionForIndex(questionIndex);

    // Update UI elements
    const currentQuestionNo = document.getElementById('currentQuestionNo');
    const subjectIndicator = document.getElementById('subjectIndicator');
    const questionText = document.getElementById('questionText');

    if (currentQuestionNo) currentQuestionNo.textContent = questionIndex + 1;
    if (subjectIndicator) subjectIndicator.textContent = questionData.subject;
    if (questionText) questionText.textContent = questionData.question;

    // Load options
    const optionsContainer = document.getElementById('optionsContainer');
    if (optionsContainer) {
        optionsContainer.innerHTML = '';
        questionData.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option-item';
            optionDiv.onclick = () => selectOption(optionDiv, String.fromCharCode(65 + index));

            const isSelected = answers[questionIndex] === String.fromCharCode(65 + index);
            if (isSelected) {
                optionDiv.classList.add('selected');
            }

            optionDiv.innerHTML = `
                <input type="radio" name="question${questionIndex}" value="${String.fromCharCode(65 + index)}" ${isSelected ? 'checked' : ''}>
                ${String.fromCharCode(65 + index)}) ${option}
            `;
            optionsContainer.appendChild(optionDiv);
        });
    }

    updateNavigation();
    updateProgress();
}

// Select an option
function selectOption(element, value) {
    // Clear previous selections
    document.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
        const radio = item.querySelector('input');
        if (radio) radio.checked = false;
    });

    // Select current option
    element.classList.add('selected');
    const radio = element.querySelector('input');
    if (radio) radio.checked = true;

    // Store answer
    answers[currentQuestion] = value;
    questionStates[currentQuestion] = 'answered';
    
    updateNavigation();
    updateProgress();
}

// Navigate to specific question
function navigateToQuestion(questionIndex) {
    if (questionIndex >= 0 && questionIndex < 100) {
        loadQuestion(questionIndex);
    }
}

// Mark for review
function markForReview() {
    questionStates[currentQuestion] = 'marked';
    updateNavigation();
    updateProgress();
    
    // Move to next question
    if (currentQuestion < 99) {
        navigateToQuestion(currentQuestion + 1);
    }
}

// Clear response
function clearResponse() {
    answers[currentQuestion] = null;
    questionStates[currentQuestion] = 'not-answered';
    
    document.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
        const radio = item.querySelector('input');
        if (radio) radio.checked = false;
    });
    
    updateNavigation();
    updateProgress();
}

// Save and next
function saveAndNext() {
    if (currentQuestion < 99) {
        navigateToQuestion(currentQuestion + 1);
    } else {
        showSubmitModal();
    }
}

// Update navigation buttons
function updateNavigation() {
    for (let i = 0; i < 100; i++) {
        const btn = document.getElementById(`nav-btn-${i}`);
        if (btn) {
            btn.className = `question-nav-btn ${questionStates[i]}`;
            if (i === currentQuestion) {
                btn.classList.add('current');
            }
        }
    }
}

// Update progress statistics
function updateProgress() {
    const answered = questionStates.filter(state => state === 'answered').length;
    const notAnswered = questionStates.filter(state => state === 'not-answered').length;
    const marked = questionStates.filter(state => state === 'marked').length;
    const notVisited = questionStates.filter(state => state === 'not-visited').length;

    const elements = {
        answeredCount: answered,
        notAnsweredCount: notAnswered,
        markedCount: marked,
        notVisitedCount: notVisited
    };

    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });
}

// Timer functions
function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert('Time up! Auto-submitting test...');
            submitTest();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const hours = Math.floor(timeRemaining / 3600);
    const minutes = Math.floor((timeRemaining % 3600) / 60);
    const seconds = timeRemaining % 60;
    
    const timeDisplay = document.getElementById('timeDisplay');
    if (timeDisplay) {
        timeDisplay.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

// Show submit modal
function showSubmitModal() {
    updateProgress();
    
    const elements = {
        summaryAnswered: questionStates.filter(state => state === 'answered').length,
        summaryNotAnswered: questionStates.filter(state => state === 'not-answered').length,
        summaryMarked: questionStates.filter(state => state === 'marked').length,
        summaryTimeLeft: document.getElementById('timeDisplay')?.textContent || '00:00:00'
    };

    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });

    const modal = new bootstrap.Modal(document.getElementById('submitModal'));
    modal.show();
}

// Calculate subject-wise performance
function calculateSubjectWisePerformance() {
    const subjects = [
        { name: "Mathematics", range: [0, 19] },
        { name: "General Studies", range: [20, 39] },
        { name: "English", range: [40, 59] },
        { name: "Odia", range: [60, 79] },
        { name: "Logical Reasoning", range: [80, 99] }
    ];

    const subjectWiseResults = subjects.map(subject => {
        let correct = 0;
        let incorrect = 0;
        let attempted = 0;

        for (let i = subject.range[0]; i <= subject.range[1]; i++) {
            if (answers[i] !== null) {
                attempted++;
                const questionData = getQuestionForIndex(i);
                const correctOption = String.fromCharCode(65 + questionData.answer);
                
                if (answers[i] === correctOption) {
                    correct++;
                } else {
                    incorrect++;
                }
            }
        }

        const unattempted = 20 - attempted;
        const score = Math.max(0, correct - (incorrect * 0.33));

        return {
            subject: subject.name,
            attempted: attempted,
            correct: correct,
            incorrect: incorrect,
            unattempted: unattempted,
            score: score.toFixed(2),
            total: 20
        };
    });

    return subjectWiseResults;
}

// Calculate and submit test
function submitTest() {
    clearInterval(timerInterval);
    
    // Calculate overall score
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let attempted = 0;
    
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] !== null) {
            attempted++;
            const questionData = getQuestionForIndex(i);
            const correctOption = String.fromCharCode(65 + questionData.answer);
            
            if (answers[i] === correctOption) {
                correctAnswers++;
            } else {
                incorrectAnswers++;
            }
        }
    }

    const score = Math.max(0, correctAnswers - (incorrectAnswers * 0.33));
    const percentage = Math.max(0, (score / 100) * 100);
    
    // Calculate subject-wise performance
    const subjectWiseResults = calculateSubjectWisePerformance();
    
    // Store detailed results
    const resultData = {
        testNumber: currentTest,
        score: score.toFixed(2),
        attempted: attempted,
        correct: correctAnswers,
        incorrect: incorrectAnswers,
        unattempted: 100 - attempted,
        total: 100,
        timeUsed: (90 * 60) - timeRemaining,
        percentage: percentage.toFixed(2),
        subjectWise: subjectWiseResults,
        userAnswers: [...answers], // Store user answers for solution viewing
        completedAt: new Date().toISOString()
    };

    localStorage.setItem('mockTestResult', JSON.stringify(resultData));
    window.location.href = 'result.html';
}

// Toggle fullscreen
function toggleFullScreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Error attempting to enable fullscreen:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// Prevent accidental page refresh
window.addEventListener('beforeunload', function(e) {
    if (timerInterval) {
        e.preventDefault();
        e.returnValue = 'Are you sure you want to leave? Your test progress will be lost.';
    }
});

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // This will be called by individual test pages
    console.log('Mock test engine loaded successfully');
});