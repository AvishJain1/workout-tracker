// How people word things, so the coach can tell that two questions are the same. Data only, no DOM.

/** Phrases that act as one word. They turn into capitals, which nothing later changes. Order matters. */
export const PHRASES = `
HELLO = good (morning|evening|afternoon)
SETSREPS = \d+ ?x ?\d+|sets? (and|x|times) reps?
BULKY = (dont|not|without|too|scared of)( \w+){0,2} (getting |look |be |get |looking )?(too )?(big|bulky|muscly|muscular|manly)|bulky|big muscles
ABS = (6|six) ?packs?|abdominals|sit ?ups?|crunches|flat abs
ONEREP = one rep max(es)?|1 ?rms?|1 rep max|max(ing)? out|rep max|test my max|try my max
PREWORKOUT = pre ?work ?outs?|energy drinks?|red ?bull|monster( energy)?|c4( pre)?|pre ?wo
DOWN = (feel|feeling|felt) (\\w+ )?bad about myself|(feel|feeling|been|really|so|im|i am) (\w+ )?(low|down|rubbish|empty|awful)( lately| recently| today)?|(not|im not) (ok|okay)$
BADDAY = bad (work ?out|session|day at the gym)|(lifted|did|managed|got) less|(everything|weights?|bar) (felt|feels|was) ((so|really|very|super|extra|way|too|pretty) )*(heavy|heavier|hard)|(did|done|was) worse|weaker (today|than)
TWICE = (two|2) (a days?|work ?outs?|sessions?|times) (in|a|per|each) (one |a |the )?day|twice (a|in one|in a) day|two a days?|make up (for )?(a |the |my )?missed|do it tomorrow|double up|do both|catch up on
GIVEPLAN = (give|make|write|recommend|suggest|create|build|need|want|find)( me| us)? (a |an |some |any |another )?(new |good |different |simple |beginner |proper )*(work ?outs?|training|gym|lifting|exercise)? ?(plan|program|programme|routine|schedule)s?|what (workout|routine|program|programme) should i do|(give|make|suggest|recommend) me a workout
TRACKPROGRESS = (track|measure|monitor|check|record)(ing)?( \\w+){0,3} (progress|gains|improvements?|results)|(how|way)( \\w+){0,4} (see|know|tell)( \\w+){0,3} (progress\\w*|improving|getting (stronger|better|fitter))
BURNOUT = burn(t|ed)? ?out|burning out
HIIT = hiit|(high ?intensity )?interval training|intervals|high intensity
RETURN = (get|getting|got|go|going|come|coming|came|be) back(?! (into|in|to|day|workout|exercises|muscles?|bigger|wider|stronger))
TRAIN = work(ing|ed|s)? ?outs?|(go|going|get|getting) (to )?(the )?gym|hit(ting)? the gym
LAZY TRAIN = (do ?nt|not|didnt|dont) (really |even )?(feel like|want|wanna|fancy|feel up)( to| for)?( go| do| going| doing)?( to)?( the| my| a| any)? ?(it|training|train|TRAIN|gym|lifting|lift|today|tonight|session)|not feeling it|no (energy|motivation|desire)|lost (my |all )?motivation
LAZY = (make|making|making up) excuses|ca?nt be (bothered|arsed|assed|asked)|cba|cbb|couldnt be bothered|cant face
EVERYDAY = every ?(single )?day|(7|seven) (days|times)( (a|per) week)?|7x|daily|each day
HOWOFTEN = how often|how (many|much) (times|days|sessions)|(times|days|sessions) (a|per|each) week
DEFINE = what( is|s| are) (a|an)|what (does|do)( \w+){1,4} mean|meaning of|explain|definition of|whats the point of
HOWMUCH = how (much|many)
HOWLONG = how (long|soon)|(number of|many) (weeks|months)
DROPSET = drop ?sets?
SUPERSET = super ?sets?
FULLREST = between( my| your| the| each| every)?( \\w+)? sets?|rest(ing)? (time|period|interval)s?|(rest|break|wait)( \\w+)? (minutes?|seconds?|mins?|secs?)
RESTDAY = (rest|off|recovery|easy) days?|days? off
EMERGENCY = (car |bike )?(crash|accident)|hospital|funeral|(family )?emergency|(died|passed away)|a and e
APPLOVE = (app|interface|design|this)( \\w+){0,4} (great|good|fun|easy to use|simple|helpful|lovely|brilliant|clear|clearly|amazing|cool|awesome|sick|fire)|(love|like|enjoy|loving) (this|the|your|using( the| this)?) ?(\\w+ )?app
BORED = (tired|sick|fed up) (of|with) (the|this|my|doing)( \\w+){0,2} (same|routine|workouts?|plan|exercises?|thing|things)
BEGIN = (feel|feeling|so|bit|little|totally|completely|im) lost
GOAL = (my |a |your )?fitness (journey|goals?)
TIRED = energys?( \\w+){0,4} (gone|low|drained|zero|rubbish)|(low|zero|little|drained of) energy
EATMORE = (told|need|needs|have|should|supposed|got)( \\w+){0,4} eat more$
AWAY = back on track|(skip|miss|skipped|missed) (a|one|two|\\d+|a few|a couple of) (weeks?|months?)|(time|week|weeks|month|months) (off|away)|(havent|havnt|have not|not|didnt|havent really) (been|trained|gone|lifted|TRAIN|train|exercised)( \\w+)? ?(in|for|since)|coming back|(get|getting|got) back (into|in|to)|(after|had|took|taking|been on) (a |my )?(\\w+ )?(break|holiday|vacation)|on holiday|on vacation
FOAMROLL = foam ?roll(er|ing|ers)?
ICEBATH = (ice|cold) (bath|shower|plunge|water)s?|cryo\\w*
CARB = low carbs?
MEALPLAN = (meal|diet|food|eating|nutrition) ?plans?|(write|make|give) me a diet|what (should|do) i (be )?(eat|eating) (in |each |all |on |for )?(a |the )?(day|normal day|week|EVERYDAY|breakfast)|plan my (meals|food)
FATBURNER = fat ?burn(er|ers)|(diet|slimming|weight ?loss) (pill|tablet|tea|jab|injection)s?|ozempic|wegovy|mounjaro
POWDER = protein (powder|shake|bar|drink)s?|whey( protein)?|casein
UNFED = (on an |an )?empty stomach|without (eating|food|breakfast|having eaten)|fasted|fasting|before breakfast|(train|TRAIN|lift) hungry|not eaten
ILLNESS = (high |low )?blood pressure|heart (condition|problem|disease|murmur|issue)s?|(medical|health) (condition|problem|issue)s?|kidney problems?
WHICHGYM = puregym|pure gym|planet fitness|(the )?gym group|anytime fitness|jd gyms?|which gym|gym membership|(join|joining|choose|pick) (a |the )?gym|(good|cheap|best) gym
TRAINER = (personal|gym) (trainer|coach|partner|buddy|friend|mate)s?|(training|lifting|workout|TRAIN) (partner|buddy)s?
FREEWEIGHT = free ?weights?
SPLIT = push pull( legs?)?|ppl|upper ?(and |slash |body )?lower( body)?|full ?body|bro split|splits?
PUSHUP = push ?ups?|press ?ups?
PULLUP = pull ?ups?|chin ?ups?
SPOTFAT = love handles|muffin top|man ?boobs|moobs|double chin|(belly|stomach|tummy|gut|thigh|arm|face|chest|back|hip|waist) fat|(beer|pot) ?belly|fat (just |only )?(from|off|on|around|in) (my |the |one )?\\w+|flat(ter)? (belly|stomach|tummy)|(smaller|slimmer|thinner) (waist|legs|thighs|face|arms|stomach)|(slim|thin) (down )?my \\w+
PERIOD = (on|during|with|having|have|got|about) (my |a |your )?periods?|my periods?|periods? (cramps?|pains?|and)|periods?$|menstru\\w*|(that )?time of (the|my) month|on (my|a) (period|cycle)
STUCK = (without|no|not|never|havent|hasnt|dont|doesnt|didnt)( \\w+){0,3} (any |much )?(noticeable |visible |real )?(gains|progress|results|improvements?)|progress( \\w+){0,2} (slow\\w*|stopped|stalled)|(hasnt|havent|isnt|arent|wont|not|doesnt|dont|never|aint|cant|stopped)( been| seem to| seem| get| getting| lift| gone| go| going| any| really| even| much| making| seeing)*( any)? (up|improv\\w*|mov\\w*|budg\\w*|increas\\w*|progress\\w*|stronger|more weight|results|gains|heavier|better)|same weights?( for)?|(hit|hitting) (a|the) wall|plateau\\w*|stall(ed|ing)?|no (progress|results|improvement|gains)
OVERLOAD = (go|going|move|moving|put|bump) (up )?(in )?(the )?weights?( up)?|(add|adding|increase|raise|up|upping) (more |the |my )?(weights?|load)|progressive overload|heavier (next|each|every)
LIFTMORE = (bench|squat|deadlift|lift|press) (more|heavier|better)|(increase|improve|raise|up|boost|add)( \\w+){0,3} (bench|squat|deadlift|ohp|press|lifts|max|ONEREP)(?! (form|technique))|(bench|squat|deadlift|press|lifts)( \\w+)? (up|stronger|bigger|higher)|(stronger|bigger|better|heavier)( \\w+)? (bench|squat|deadlift|press)|(stronger|better) (at|on) (bench\\w*|squats?|deadlifts?|ohp|press\\w*|rows?|lifts)|(work on|improve|fix) my (bench|squat|deadlift|ohp|press|lifts)( numbers?)?$
BIGGER = get(ting)? (big|bigger|jacked|huge|massive|hench|swole|muscular|stacked|wider|ripped)|(put|putting) on (some |more |\\d+ ?(kg|kilos?|lbs?|pounds?) (of )?)?(muscle|size|mass)|(build|building|gain|gaining|grow|growing|add|adding) (more |some )?(muscles?|mass|size)
GAINWEIGHT = (put|putting) on (some )?weight|(gain|gaining) (some )?(weight|kilos|pounds)
LOSEWEIGHT = (lose|losing|drop|shed|burn) (some |more |the |my |a |bit |of |little |lot |few |all |this )*(weight|fat|kilos|pounds|body ?fat)|weight ?loss|fat ?loss|slim down|get(ting)? (slim|skinny|thin|lean|leaner)|(cut|cutting) (down|weight|fat|phase)|(want to|wanna|need to|trying to) (cut|diet)
LOSEMUSCLE = (los|burn|kill|ruin|stop|eat|hurt|affect|damag|shrink)\\w* (up |away )?(all )?(my |your |the |of )*(muscles?|gains?|strength|muscle growth)|muscle loss
QUIT = (give|giving|gave) up|keep (quitting|stopping|falling off)|(fall|fell) off
AITOOL = (use|using|get|add|have|connect|turn on|enable|want|talk to|with) (\\w+ ){0,2}(ai|chat ?gpt|chat ?bots?|gemini|claude)|(ai|chat ?bot) (to|for|in|with) \\w+|smarter (answers|coach|chat)|(what|which) (ai|chatbot|model)
REAL = (a |real )?person behind|chat ?gpt|a ?i|robot|bot|human|(real|actual) (person|coach|human|trainer)|(talking|speaking|chatting) to
JUNK = (fast|junk) food|take ?aways?|mcdonalds|cheat (meal|day)s?|unhealthy food
KNEESTOES = knees? (go(ing|es)? |are |to go |past |to )?(over|past|beyond|in front of)( my| the| your)? toes?|bad for (my |your |the )?knees?|(wreck|ruin|hurt|damage)\\w* (my |your )?knees?
BACKSAFE = bad for (my |your |the )?back|(wreck|ruin|hurt|damage|break)\\w* (my |your )?back
NERVOUS = (afraid|scared|worried|nervous|terrified)( \\w+){0,4} (mistakes?|fool|wrong|mess(ing)? up|judged|people|everyone|others)|(mistakes?|mess(ing)? up|fool)( \\w+){0,3} in front of|in front of (people|everyone|others|other \\w+)|mess(ing)? up|(get|getting|be|being|feel|feeling) judged|(looks?|looking|laugh(s|ing)?|star(e|es|ing)|judg(e|es|ing)) at me|judg(e|es|ing) me|watch(es|ing)? me|(dont|not) know what im doing|gym ?(anxiety|timidation)|feel (out of place|stupid|silly|awkward|judged)
PRIVATE = (see|look at|read|sell|share|get|have|access|steal) (my|our|your|all my) (data|stuff|info|information|workouts?|TRAIN|details|messages|chats?)|(data|info) (go|going|stored|saved|kept|safe)|where (is|does) (it|everything|my data|my info) (saved?|stored?|go|kept)
UNEVEN = (than|then|as|to) (the|my) (other|left|right)( one| side| arm| leg)?|one (of my )?(arm|leg|side|pec|bicep|shoulder|calf|glute)s?|(left|right) (arm|leg|side|pec|bicep)|lopsided
YOUDO = (do|did|does|are|can|would) (you|u|the coach|the app|this app|the trainer|the personal trainer|the ai) (\\w+ )?(pick|picking|choose|choosing|decide|deciding|calculate|calculating|set|work|works|working|make|made|come up with|figure out|plan|know|get|doing)|how (does )?(this|it|the app|the coach) works?
ALONE = (by|on) (myself|my own|your own|yourself)|(no|without a|without|dont have a|need a) spott?er|nobody (to )?(spot|help)|training alone|alone
BACKUP = (new|other|another|different|second) (phone|device|laptop|computer|tablet)|(to|on|onto) my (phone|laptop|computer|ipad|tablet)|back ?up|(move|transfer|sync|copy|export|import|restore) (my |the |all )?(data|everything|workouts?|TRAIN|it)|lose (my |all )?(data|everything|workouts|progress)
FORM = (properly|correctly|the right way|good form|proper form|right form)|(doing|do) (it|this|them|these|that) (right|wrong)
FEELIT = mind muscle( connection)?|(do ?nt|dont|ca?nt|cant|never) (really |even )?feel (it|my|the|anything)( \\w+)?|feel(ing)? it (in|more|mostly)
TALL = (stunt|stop|affect|ruin)\\w* (your |my |you |me |ur )?(growth|growing|height|from growing)|get(ting)? tall(er)?|grow(ing)? (taller|tall)|(make|makes|making) (you|me) short(er)?|height
HOME = (at|from) home|home ?(gym|workout|TRAIN)s?|garage gym|home
SPRINT = \\d+ ?m(etre|eter)?s? (time|sprint|dash|race)|sprint time
FITTER = out of (breath|puff)|puffed( out)?|breathless|winded|stamina|unfit
HOWAREYOU = how (are|r) (you|u|ya)( doing| today)?|how (you|u) doing|hows it going|whats up|wassup|sup|how is it going|hows (your day|life|things)|you (ok|okay|good|alright)|u (ok|good)
FAILURE = no pain no gain|until i (cant|fail)|(un)?til?l? fail\\w*|to fail\\w*|max effort|all out|(every|each) set (to|max)|as hard as (i can|possible)
BOOST = boost(ing|er|ers)?|raise|increase my|higher
HIGHREP = (high|higher|more|lots of) reps?
LOWREP = (low|lower|fewer|less) reps?
TOOMANY = too (many|much)|enough
LIGHTW = light(er)? ?weights?|small weights?
YOUNG = (is|am|was|be|are)? ?(\\w+ )?too (young|small|little)|i ?m (only |just )?1[0-7]\\b|(is |at |be )?1[0-7] (years? old|yo|too|year olds?|yr old)|(at|for|be) 1[0-7]\\b|what age|how old|under ?1[68]
OLD = too old|i ?m (only |just )?[4-9]\\d\\b|(over|(?<!SETSREPS )at|past) [4-9]\\d\\b|too late|my age|older people
BUSYGYM = (rack|machine|bench|gym|equipment|cage|cables?)s?( \\w+){0,3} (taken|busy|full|packed|crowded|occupied|used|free|in use|rammed)|someones? (is )?(on|using|hogging|in)|(wait|waiting|queue) (for|to use)
NOTIME = (no|not enough|not much|dont have|havent got|never have|little)( \\w+){0,2} time|too busy|so busy|(have|got|my) (\\w+ )?(exams?|finals|gcses?|a levels|deadlines?)|busy (week|schedule|life|at work|with)|fit (it|training|TRAIN|the gym|gym|this) (in|into|around)
BESTTIME = (after|past) \\d+ ?(pm|oclock)?|late night
SNACKBEFORE = (eat|have|snack|food|meal|fuel)( \\w+){0,3} (before|prior|pre)|(before|pre) ?(the |a |my )?(gym|TRAIN|training|session|lifting|run) (meal|food|snack)
EATAFTER = (eat|have|snack|food|meal|protein|fuel|drink)( \\w+){0,3} (after|post|afterwards)|post ?(workout|TRAIN|gym|training)( meal| food| snack| nutrition)?
CARDIOFIRST = (cardio|run|running|treadmill|bike) (before|after|first|then)( \\w+)?|(before|after) (my |the )?(cardio|run|running|treadmill)
BESTTIME = (time of (the )?day|(in|on) (the |a )?(morning|evening|night|afternoon)s?|mornings?|evenings?|at night|before bed|late at night|before (work|school)|after (work|school)|what time|best time|better time)
SLEEP = stay(ed|ing|s)? up( all night| late)?|late nights?|all ?nighter|up late
SLEEPHOURS = (\\d+|four|five|six|seven|eight|nine|ten|few|many|enough|more|less|bad|poor|no) (hours?( of)? )?sleep|slept( \\w+){0,2}|sleep( \\w+){0,2} hours|how (much|many) (hours )?.{0,16}sleep|HOWMUCH (hours )?.{0,16}sleep
SORENESS = (muscles?|legs?|arms?|chest|back|body|abs|glutes?|shoulders?|everything) (are |is |feel |feels |still |so |really |all |get )*(sore|ache|aches|achy|aching|stiff|killing me|dead|screaming|on fire)|doms|(barely|hardly|cant) (walk|move|sit)|sore(ness)?|ache|aches|aching|achy
WINS = finally|cant believe (the|my|how|ive)|(crushed|smashed|nailed|aced|killed) (it|my|a|the|that)|(feel|feeling|felt|getting) (so |much |a lot |way |really |loads )?stronger( now| today| already| lately)?$|saw( \\w+){0,2} (gains?|growth|progress)
RECORD = (hit|got|set|new|broke|beat)( \\w+){0,2} (pr|pb|prs|pbs|record|best)|finally (did|got|hit|managed)|i did it|(got|did|hit|managed|done|finally)( \\w+){0,3} first (pull ?up|PULLUP|plate|muscle ?up)|personal best
SEERESULTS = (see|seeing|notice|noticing|get|getting|show|showing|look|have)( \\w+){0,2} (results|difference|differences|changes?|progress|gains|different)|start(s|ed)? (showing|working|to show|to see)|results
COOK = (make|cook|bake|recipe)( \\w+)? (pasta|dinner|lunch|chicken|rice|food|cake|pizza|breakfast)|recipes?
OFFTOPIC = what time is it|whats the time|what day is it|whats the date|(my|a|the|what|which) (car|tv|phone|laptop|computer|console)|girlfriend|boyfriend|crush|homework|essay|movie|film|president|prime minister|weather|capital of|spanish|french|translate|football score|lyrics|horoscope|bitcoin|stock market|video game|fortnite|roblox|minecraft
`;

/** Words that mean the same thing here. The first stands for the rest. */
export const SAME = `
TRAIN train training exercise exercising gym lift lifting session sessions trained trains lifter
BIGGER big bigger grow growing grown gain gaining gains larger thicker thick size muscular jacked wider wide broad broader mass
MUSCLE muscle muscles
STRONG strong stronger strength
STUCK stuck
PROGRESS progress progressing improve improving improvement
ARM arm arms bicep biceps tricep triceps guns
CHEST chest pec pecs
BACK back lat lats
LEG leg legs quad quads thigh thighs hamstring hamstrings
GLUTE glute glutes bum butt booty ass
SHOULDER shoulder shoulders delt delts
CALF calf calves
FOREARM forearm forearms neck traps
LAZY lazy unmotivated motivated motivation motivate demotivated bothered
BORED bored boring dull repetitive monotonous
WOMAN woman women girl girls female females lady ladies feminine
YOUNG kid kids teen teens teenager teenagers child children young
OLD old older elderly pensioner
DANGER harmful unhealthy dangerous unsafe risky
SAFE safe safely safety
SLEEP sleep sleeping slept nap naps
EAT eat eating food foods meal meals ate
DRINK drink drinking
ALCOHOL alcohol beer beers wine booze drunk alcoholic vodka pub hangover hungover
OVERWEIGHT fat overweight chubby obese
THIN skinny thin underweight scrawny skinnyfat hardgainer
CARDIO cardio treadmill aerobic aerobics
RUN run running jog jogging runs marathon
STEP walk walking walks step steps
STRETCH stretch stretching stretches
FLEX flexible flexibility mobility mobile splits
REST rest resting break breaks
NERVOUS scared nervous anxious anxiety embarrassed intimidated intimidating shy awkward stares staring self-conscious
HEAVY heavy heavier
LIGHT light lighter easy easier
FORM form technique
BELT belt belts
SHOE shoe shoes trainers sneakers footwear barefoot converse
GLOVE glove gloves blisters calluses callus blister
GRIP grip grips strap straps chalk
MACHINE machine machines
DUMBBELL dumbbell dumbbells db dbs
BARBELL barbell barbells
STEROID steroid steroids juice sarm sarms gear roids peptides peptide clenbuterol clen hgh tren enhanced anabolics
VEGAN vegan vegetarian veggie plant vegans vegetarians meat
CARB carb carbs carbohydrate carbohydrates keto bread rice pasta potatoes
JUNK sugar sweets chocolate candy cake pizza junk crisps burger burgers chips icecream
SUPPLEMENT supplement supplements bcaa bcaas vitamin vitamins aminos
CUT cut cutting lean leaner shredded ripped
BULK bulk bulking
TONE tone toned toning firm
QUIT quit quitting discouraged disheartened pointless
HABIT habit habits consistent consistency discipline disciplined
PREGNANT pregnant pregnancy expecting postpartum baby
CRAMP cramp cramps cramping
SHAKE shake shaking shaky shakes trembling
CLICK click clicks clicking crack cracks cracking pop popping
SWEAT sweat sweating sweaty
BURN burn burning burns
PUMP pump pumped
PROTEIN protein proteins
PARENTS parents mum mom dad
POSTURE posture slouch slouching slouched hunched hunch rounded
BREATHE breathe breathing breath breathes
BRACE brace bracing
DEEP deep deeper depth low lower parallel
SQUAT squat squats squatting
DEADLIFT deadlift deadlifts deadlifting
BENCH bench benching benched
SPRINT faster quicker speed sprint sprinting
TEMPO slow slowly slower tempo
SMOKE smoke smoking vape vaping weed cigarettes nicotine vapes
TRAINER friend friends mate mates buddy partner trainer pt
MUSIC music songs song playlist
JOKE joke jokes funny
PRIVATE private privacy secure
UNIT pounds lbs lb pound kilos kilograms kilogram units
WEIGHSELF scale scales weigh weighed weighing
WEEK week weeks
MONTH month months
DAY day days
REP rep reps repetitions repetition
SET set sets
DOCTOR doctor gp
SPORT match football soccer basketball rugby tennis hockey netball cricket sport sports matches
JUMP jump jumping vertical dunk jumps plyometric plyometrics plyos explosive explosiveness
MEDICINE ibuprofen paracetamol painkiller painkillers aspirin antibiotic antibiotics tylenol advil codeine inhaler medicine
RECOVER recover recovery recovering
MEDITATE meditation meditate mindfulness relax calm
SNACK snack snacks
MEASURE measure measurements measurement
DELETE delete remove erase
FIX fix correct edit wrong mistake
COST cost pay price paid free subscription money
HELLO hi hello hey heya hiya yo hii heyy heyyy
BYE bye goodbye goodnight cya
DOWN sad depressed unhappy miserable hopeless stressed stress stressful worthless lonely overwhelmed
RUDE stupid useless dumb rubbish suck sucks trash terrible crap annoying shut
LOOK look looks looking appearance insecure ugly
GUILTY guilty guilt
CALORIE calorie calories kcal cals cal
YOGA yoga pilates pool swimming swim cycling cycle bike biking
INJURY injury injured injuries
SKIPS skip skipping
MISS miss missed missing skipped
CAFFEINE coffee caffeine
OVERTRAIN overtrain overtraining overtrained
WEAK weak weaker
UNEVEN side uneven imbalance imbalances asymmetry
TIRED tired exhausted
BULKY bulky manly masculine muscly
ILLNESS asthma diabetes diabetic asthmatic hernia medication epilepsy arthritis scoliosis surgery
LOG log logging record tick
TESTOSTERONE testosterone trt test
HOMEKIT equipment
GENES genetics genes genetic
OVERLOAD overload
SAUNA sauna steam
MASSAGE massage massages
KNEE knee knees
CHANGE change switch swap changing switching
FITTER fitter fit fitness stamina endurance
GOAL goal goals
PLATE plate plates
TIMER timer
WATER water hydrated hydration
ALONE spotter
ETIQUETTE etiquette rules
BEGIN beginner beginners newbie noob start starting begin beginning
ROUTINE routine routines workout programme program
HYPERTROPHY hypertrophy
`;

/** Words that say nothing about the subject. */
export const SKIP = 'yet a an the i im ive id ill me my mine myself you your youre u ur we us our it its is am are was were be been being to of for in on at with and or but so if then than that this these those there do does did done doing have has had having can could should would will shall may might must just really very quite actually like get got getting go going gone went make making made some any as from by about into out too also only now please pls plz thanks thank coach bro mate dude man lol haha tbh ngl honestly basically kinda sorta sort kind think know tell say said wondering wonder question want wanna need gonna gotta what whats which whos how hows because cause cos s t re ve ll d m um well thing things way ways something anything someone anyone everyone people person ones good best better great worth ideal optimal bad ok okay okey alright fine right still even ever here them they he she his her him not dont doesnt isnt arent wont cant cannot couldnt shouldnt didnt havent hasnt no yes yeah give let put use using used take taking per each lot lots bit little more less most many always never keep one two three four five six seven eight nine ten kg kgs stuff more most';

/** Words that say only a little. */
export const LIGHTLY = 'instead why when where who see come came first last next new different difference happen happens mean means today yesterday tomorrow tonight again around long short high help try trying tried work works working stop able during while every such same other another feel feeling feels felt affect affects important matter matters recommend suggest advice allowed ready happening seeing since until till normal supposed between leave time times hard weight weights body show add adding pick choose much year years before after fast quickly quick buy buying build building weekend weekends DEFINE TOOMANY';

/** More words worth spelling right: days, exercises and things people ask to change. */
/** The answer for a subject, when a message is about it but isn't worded like any question in know.js. The first that fits wins. */
export const TOPICS = `
steroids = STEROID sarms trt
medicine = MEDICINE
pregnant = PREGNANT pregnant
smoking = SMOKE
alcohol = ALCOHOL
creatine = creatine
preworkout = PREWORKOUT caffeine
fatburner = FATBURNER
supplements = SUPPLEMENT
powder = POWDER
cut = LOSEWEIGHT CALORIE
spotfat = SPOTFAT
trackprogress = TRACKPROGRESS
stuck = STUCK
overtrain = BURNOUT
recover = RECOVER
soreness = SORENESS
water = WATER
hiit = HIIT
jump = JUMP
flexible = STRETCH
posture = POSTURE
anxiety = NERVOUS
motivation = LAZY
sleep = SLEEP SLEEPHOURS
abs = ABS
notime = NOTIME
busygym = BUSYGYM
comeback = AWAY
giveplan = GIVEPLAN
form = FORM
proteinfood = PROTEIN
cardiogains = CARDIO
`;

/** Shortened words, as people type them. */
export const SLANG = { u: 'you', r: 'are', ur: 'your', y: 'why', n: 'and', shud: 'should', shld: 'should', wud: 'would', cud: 'could', wat: 'what', wot: 'what', wut: 'what', hw: 'how', cos: 'because', cuz: 'because', coz: 'because', bc: 'because', abt: 'about', b4: 'before', tmrw: 'tomorrow', tmr: 'tomorrow', tmw: 'tomorrow', tomoz: 'tomorrow', '2moro': 'tomorrow', '2day': 'today', '2nite': 'tonight', tn: 'tonight', tonite: 'tonight', rn: 'right now', pls: 'please', plz: 'please', thx: 'thanks', ty: 'thank you', alot: 'a lot', sesh: 'session', hrs: 'hours', hr: 'hour', min: 'minute', wk: 'week', wks: 'weeks', bday: 'birthday', def: 'definitely', defo: 'definitely', gd: 'good', dat: 'that', dis: 'this', ma: 'my', excercise: 'exercise', excercises: 'exercises', excersise: 'exercise', exersise: 'exercise' };
/** Four-letter words that people often type with two letters swapped. */
export const SHORTS = 'pain hurt knee back rest reps sets legs arms curl diet food';
export const SPELLED = 'monday tuesday wednesday thursday friday saturday sunday tomorrow dumbbell dumbbells barbell overhead romanian lateral pulldown pushdown hamstring incline goblet bulgarian lunge lunges press presses curls easier harder shorter longer minutes minute heavier lighter shoulder elbow wrist ankle hurts swap switch replace instead extra session exercise exercises';
