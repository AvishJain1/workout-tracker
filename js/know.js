// What the coach knows, in plain words: common questions, and how to do each exercise. Data only, no DOM.
// A block starts with @name, then the ways people ask, split by |. The answer comes next.
//   !      this one is always answered word for word, never by an AI
//   teen:  what to say instead to someone under 18
//   try:   things to offer as buttons, split by ;
export const ANSWERS = `
@start | how do i start | im new to the gym what do i do | advice for a beginner | where should a beginner start | ive never lifted before | any tips for a beginner | total beginner where do i begin | first time going to the gym tomorrow any tips | what should beginners do | im a beginner | ive never been to a gym before how do i start | how do i get started | what do i do first at the gym | teach me the basics | i want to learn the basics
Use weights you could lift a few more times, and learn the movements before you chase numbers. Two or three full-body sessions a week is plenty. Your plan already works that way, so just do the next session.
try: What's my next session?

@results | when will i see results | how long does it take to see results | how long until i look different | how fast will i build muscle | when will i notice a difference | how long until i get muscles | ive been training for a month and i look the same | i dont see any difference | how do i know its working | when does it start showing | why dont i see results | how soon will people notice | when will people notice | i dont look any different after 6 weeks | is it working | how can i see improvements faster | how do i get results faster | can i speed up my progress
You'll feel stronger in two to four weeks. Changes you can see take more like eight to twelve weeks of turning up, eating enough and sleeping.

@startweight | what weight should i start with | how heavy should i go | how do i know what weight to use | how do i pick a weight | is this weight right for me | how much should a beginner lift | how much weight should i put on the bar | how do i find my starting weight | should i start with just the bar | is this too light | is this too heavy | how heavy should my dumbbells be | how do i know how heavy to go
Start light and add weight until your last rep leaves two or three more in the tank. Log that set, and from then on I work out the next weight for you.

@recomp | can i build muscle and lose fat at the same time | body recomposition | lose fat and gain muscle together | i want to lose my belly but also get bigger | should i lose fat or build muscle first | lose weight and build muscle | get leaner and bigger | can you gain muscle while losing weight
Yes, most easily if you're new or coming back after a break. Lift hard, eat plenty of protein, and eat about as much as you burn. It's slower than doing one at a time.
teen: Yes, and while you're growing it often happens by itself. Eat proper meals, train and sleep. Don't cut back on food to do it.

@rest | how long should i rest between sets | rest time between sets | how much rest between sets | how many minutes between sets | how long to rest after squats | why rest so long | how long should i wait between sets | is 30 seconds rest enough | do i have to wait between sets | is one minute rest ok | rest longer on heavy sets | do i need 3 minutes rest for curls | how long to rest on small exercises | when am i ready for the next set
Two to three minutes after big lifts like squats, presses and deadlifts. A minute or so is enough after small ones like curls. Resting isn't lazy: it lets you lift more in the next set.
try: Give me longer rests

@reps | how many reps should i do | what is the best rep range | how many reps for muscle | how many reps for strength | is 5 reps enough | high reps or low reps | heavy weight or more reps | is 3x10 or 5x5 better | whats the best number of reps | are low reps better for strength | how many reps should i do per set | heavy or light weights to build muscle | should i lift heavy or light | is 12 reps too many | what rep range is best for size
Anything from 5 to 30 reps builds muscle if the last few are hard. Six to twelve is the easiest to work with. For pure strength, sets of three to five with more weight work best.
teen: Six to twelve with good form does the most for you right now. Very heavy sets can wait a few years.

@sets | how many sets should i do | how many sets per muscle | how many sets a week | how much volume do i need | what is volume | how many exercises should i do | am i doing enough volume | how many sets per exercise | is 3 sets enough | is one set enough | am i doing enough | is 5 sets too many | is 5 sets of bench overkill | how many exercises per muscle group | how many exercises per workout | is this too much volume
Ten to twenty hard sets a week for each muscle suits most people, and five to ten is plenty when you're new. More only helps if you recover from it. Volume is just the name for that total.

@failure | should i train to failure | should i go to failure | should i keep going until i cant do another rep | how hard should i push myself | should every set be max effort | how many reps should i leave in the tank | is it ok to stop before failure | how close to failure should i go | should i push until i cant | should my last rep be a struggle | how hard should a set feel | should my last rep be hard | do i have to struggle on every set
Not often. Stop most sets with one to three good reps left. Going all the way now and then is fine on small exercises like curls, but not on squats, deadlifts or bench.

@overload | what is progressive overload | how do i progress | when should i add weight | when should i increase the weight | how much weight should i add each week | my reps are getting easy now what | the weight feels too easy now | when do i move up to heavier weights | should i go heavier | how much weight should i go up by | is it time to go up | when do i get heavier dumbbells | when should i start using heavier weights | when should i lift heavier
Do slightly more over time. Get every set to the top of its rep range, then add the smallest weight you can and work back up. I do that sum for you after each session.

@tempo | how fast should i lift | how slow should my reps be | what is tempo | slow reps or fast reps | should i lift slowly | should i pause at the bottom | how long should a rep take | do slow reps build more muscle
Lower the weight under control for about two seconds, then lift it firmly. Going slower than that doesn't add much.

@superset | what is a superset | should i do supersets | what does superset mean | is it ok to superset biceps and triceps | can i superset
Two exercises back to back with no rest between them, like curls then pushdowns. They save time and suit small muscles. Keep your big lifts on their own.

@dropset | what is a drop set | should i do drop sets | what does drop set mean | are drop sets worth it
You lift until it's hard, take some weight off and carry on straight away. It's a quick way to get more from the last set of a small exercise. Once or twice a week is enough.

@amrap | what does amrap mean | what is amrap | what is an amrap set
As many reps as possible. Stop when your form starts to slip, not when you drop it.

@onerep | what is a one rep max | what does 1rm mean | should i test my max | how do i test my max | should i try to max out | how do i find out my one rep max | when can i test my max
It's the most you could lift once. I estimate it from your normal sets, so there's no need to test it. If you want to try anyway, warm up well, use the safety bars and have someone experienced watch.
teen: It's the most you could lift once. I estimate it from your normal sets, so there's no need to test it. Leave real max attempts for when you're older.

@hypertrophy | what does hypertrophy mean | what is hypertrophy | whats hypertrophy training
It just means building muscle size. Sets of six to twelve close to your limit, with enough food and sleep, is how you get it.

@compound | what is a compound exercise | compound or isolation exercises | what is an isolation exercise | what is a compound lift | whats the difference between compound and isolation | what does compound mean | are compound lifts enough
A compound lift uses several joints and muscles at once, like a squat or a row. An isolation exercise works one, like a curl. Do the compound ones first and fill the gaps with the others.

@deload | what is a deload | what is the easy week for | why is this week lighter | why is it easier this week | do i need an easy week | what is ease off week | when should i take a deload | do i really need a deload | why is it lighter this week | why did the weights go down this week
Every fourth week is lighter on purpose. Tiredness builds up over three hard weeks, and an easy one lets it clear so you come back stronger. Don't skip it.

@length | how long should a workout be | how long should i train for | is 30 minutes enough | is an hour enough | are long workouts better | how long should i stay in the gym | is 2 hours in the gym too long | is 20 minutes enough | my workout took two hours | how long should i be at the gym | whats a good workout length | am i in the gym too long
Thirty to seventy-five minutes covers almost everyone. When you're short of time, do the first two or three exercises well and go home.
try: I only have 30 minutes today

@howoften | how many days a week should i train | how often should i go to the gym | how often should i work out | is 3 days a week enough | is twice a week enough | is 3 times a week enough to build muscle | how many days should i train | can i just go once a week | is once a week pointless | how many gym sessions a week is ideal | should i train more often | can i do an extra workout | i want to train more often
Two to four days suits most people, and three is a great place to be. What matters is training each muscle about twice a week and keeping it up.
try: I can train 3 days a week; I can train 4 days a week

@everyday | is it bad to work out every day | can i train every day | can i work out 7 days a week | should i go to the gym every day | can i do the same workout every day | can i do push ups every day | can i train the same muscle two days in a row | can i train chest two days in a row | can i do abs every day | can i go to the gym two days in a row | is training 7 days a week too much | back to back days | can i train arms every day | is 6 days in a row too much | can i squat every day
Hard training every day is too much for most people. The same muscles need about two days between hard sessions. A walk, a swim or a kickabout on the other days is good for you.

@restday | what should i do on rest days | do i need rest days | is it ok to take a day off | are rest days important | what is a rest day | what do i do on my days off | how many rest days do i need
Rest days are when the work pays off. Walk, stretch or play something easy if you feel like it. Eat and sleep just as well as on training days.

@split | what is the best workout split | full body or split | push pull legs | is full body good | upper lower split | bro split | what split should i do | which split should a beginner do | what is a push pull legs split | should i do push pull legs | whats split training | tell me about splits
The best one is the one you'll keep to. With two or three days, train the whole body each time. With four or more, split it up so each muscle still gets trained about twice a week.

@order | what order should i do my exercises in | should i do squats first | which exercise should i do first | does exercise order matter | should i do curls before bench | arms before or after chest | what do i do first | which muscle do i train first | small exercises first or big ones | should i do leg press before or after squats
Big lifts first while you're fresh, then the smaller ones, then core. Your plan is already in that order.

@change | how often should i change my workout | muscle confusion | should i switch exercises every week | should i change my routine | do i need to change my exercises | should i keep doing the same exercises | how long should i stick to a program | how long should i do the same workout | do i need to mix up my workouts | when should i change my routine
Not often. Keep your main lifts for two or three months so you can see them go up. Swap one if it hurts or bores you.

@machines | are machines or free weights better | free weights vs machines | are machines bad | should i use machines | machines or barbells | is the smith machine bad | do machines build muscle | should beginners use machines | are cables good | can i only use machines
Both build muscle just as well. Free weights also teach you to balance the load, and machines are easier to push hard on safely. Use whichever you'll do well.

@dumbbells | dumbbells or barbell | are dumbbells as good as a barbell | can i build muscle with just dumbbells | is a barbell better than dumbbells | are dumbbells enough | can you get big with only dumbbells
Dumbbells build muscle just as well, and each side has to do its own work. A barbell is easier to load heavily and go up in small steps. If dumbbells are all you have, tell me and I'll change the plan.
try: Just dumbbells from now on

@tone | how do i get toned | how do i tone up | light weights to tone | how do i get lean and toned | how do i firm up | how do i get more defined | i want to look toned not bulky | how do i get muscle definition
Looking toned is muscle with a bit less fat over it. So lift weights that feel hard for six to fifteen reps, eat enough protein, and walk a lot. Very light weights don't tone anything.
teen: Looking toned is mostly muscle. So lift weights that feel hard for six to twelve reps, eat proper meals and stay active. You don't need to lose weight for it.

@feelit | i dont feel it in my chest | i cant feel the muscle working | mind muscle connection | i feel it in the wrong place | i dont feel my back working | i only feel bench in my shoulders | i feel squats in my back | i dont feel anything when i train
Use a bit less weight, lower it slowly, and pause where the muscle is working hardest. Don't worry too much, though. If the weight goes up over the months, the muscle is doing its job.

@breathing | how should i breathe when lifting | when do i breathe in | should i hold my breath | how do i brace | what does bracing mean | how do i brace my core | when should i breathe out | how do i keep my core tight | i forget to breathe when i lift
Breathe in and tighten your middle, as if someone's about to poke you in the stomach. Lower the weight, lift it, and breathe out once the hard part is over. If you have high blood pressure or a heart condition, don't hold your breath, and ask your doctor about heavy lifting.

@depth | how deep should i squat | how low should i go on squats | do i need to squat below parallel | how low should i squat | do half squats count | is my squat deep enough | how far down should i go on squats | ass to grass | should my bum touch the floor when i squat | should i go all the way down | do i have to go all the way down
As deep as you can with your heels down and your back steady. Thighs about level with the floor is a good target for most people. Deeper is fine if it feels good.

@kneestoes | should my knees go over my toes | are knees past toes bad | is squatting bad for your knees | are squats bad for my knees
Knees going past your toes is normal, and fine for healthy knees. Keep them pointing the same way as your feet. Squats done well make knees stronger. If yours hurt, tell me and I'll change the exercise.

@backround | my back rounds when i deadlift | is it ok if my back rounds | how do i keep my back straight | how do i keep a flat back | my back bends on deadlifts | my lower back rounds
Take some weight off and start again with the bar touching your shins, your chest up and your middle tight. Push the floor away instead of pulling with your back. If it rounds before the set is done, stop there.

@alone | how do i bench without a spotter | is it safe to bench alone | what if i get stuck under the bar | what if i fail a squat | how do i fail a rep safely | do i need a spotter | what happens if i cant get the bar back up on bench | what if the bar falls on me | what do i do if im stuck under the bar | how do i drop the bar safely
Use a rack with the safety bars just below your chest, or just below your lowest squat, so the bar lands on them. Leave a rep or two in the tank when you're alone. No safety bars? Use dumbbells.

@grip | my grip gives out | how do i improve my grip | the bar slips out of my hands | how do i get a stronger grip | should i use straps | should i use chalk | my hands slip when i deadlift | my forearms give out before my back | how can i hold the bar for longer | i cant hold on to the bar
Chalk helps most, and so does squeezing the bar hard from the start. Hold your last set of deadlifts for ten seconds at the top. Once the bar is heavy, straps are fine.

@belt | should i use a weightlifting belt | do i need a belt | when should i wear a belt | are lifting belts worth it | will a belt protect my back
Not until your squat or deadlift is heavy for you. A belt gives your middle something to push against, and it can add a few kilos. It won't protect a back that hurts.

@shoes | what shoes should i wear | can i squat in running shoes | can i lift barefoot | what should i wear on my feet | what should i wear to the gym | are lifting shoes worth it | do i need special shoes for the gym
Flat, firm shoes are best for squats and deadlifts. Soft running shoes wobble. Socks are fine for deadlifts if your gym allows it. For the rest, wear anything you can move in.

@gloves | should i wear gloves | do i need lifting gloves | how do i stop getting blisters | how do i get rid of calluses | my hands are getting rough from the bar | how do i stop my hands getting rough | my hands are getting hard skin
You don't need them. They make the bar thicker and harder to hold. Hold the bar where your fingers meet your palm, file down hard skin, and use chalk if your hands sweat.

@form | is my form right | how do i check my form | how do i know if im doing it right | can you check my form | how do i improve my form | is my technique good | am i squatting properly | am i doing this right | am i lifting properly | is my squat form good | how do i know im using good form
I can't see you lift. Film a set from the side and watch it next to a good demonstration, or ask a trainer at your gym. You can also ask me how to do any exercise.
try: How do I do a squat?; How do I do a deadlift?

@uneven | one arm is stronger than the other | my left side is weaker | muscle imbalance | one side is bigger than the other | my left chest is smaller than my right | one bicep is bigger than the other | my right side is stronger | one of my arms is stronger | one of my legs is weaker
That's normal. Use dumbbells or one-sided exercises, start with the weaker side, and do the same reps on the other. It evens out over a few months.

@cardiogains | will cardio kill my gains | does cardio stop muscle growth | can i do cardio and weights | does running burn muscle | is cardio bad for muscle | i love running but i want to build muscle | can i run and build muscle | does running make you lose muscle | will jogging ruin my gains | can i do both running and lifting
No. Two or three sessions of twenty to thirty minutes won't hold your muscles back if you eat enough. Do it after lifting or on another day.

@cardiomuch | how much cardio should i do | do i need to do cardio | should i do cardio | how often should i do cardio | how many minutes of cardio a week | is lifting enough without cardio | do i have to run
Aim for about 150 minutes a week of anything that gets you a bit out of breath. Fast walking counts, and half of that is still worth doing.
teen: Aim for about an hour a day of anything that gets you a bit out of breath. PE, sport, cycling and walking all count.

@cardioorder | cardio before or after weights | should i run before lifting | weights or cardio first | should i do cardio first | treadmill first or weights first
Lift first, then cardio. Tired legs make for bad squats. If you can, do them on different days.

@steps | how many steps should i do a day | is 10000 steps a day good | is walking good exercise | does walking count as exercise | is walking enough exercise | does walking help
Walking is some of the best exercise there is. Around 7,000 steps a day brings most of the health benefit, and more is fine. If you do less now, add a thousand.

@runlegs | should i run after leg day | can i run the day after legs | can i run and lift | running and squats | i also run
Easy runs are fine. Keep hard runs at least a day away from heavy squats and deadlifts, so each gets your best.

@sport | how do i fit lifting around football | can i lift and play football | should i lift before a match | gym and sport together | i have a match this weekend | i play basketball | i play rugby | should i go to the gym the day before a match | i do boxing | i play football on saturdays | training for my team | i do martial arts
Keep heavy leg work two days or more away from a match. In a busy week, one or two short sessions keep your strength. Tell me which day to move and I'll sort out the plan.

@jump | how do i jump higher | how do i improve my vertical | how do i dunk | exercises to improve my vertical jump | how do i get more explosive | what are plyometrics | should i do plyometrics | plyometric exercises | how do i get more explosive
Get stronger at squats and deadlifts, and practise jumping while you're fresh: three to five sets of three big jumps, twice a week, landing softly. The Athletic and fit goal puts jumps in your plan.

@sprint | how do i run faster | how do i get faster | how do i improve my sprint | how do i get quicker | how to improve my 100m time | how do i get faster at sprinting
Sprint fully rested: four to eight runs of 20 to 40 metres, with two or three minutes between them, twice a week. Strong legs help, so keep squatting. For long distances, do most of your running slowly.

@fitter | how do i get fitter | how do i improve my stamina | i get out of breath easily | how do i improve my endurance | how do i get better at running | i get tired so fast when i run | i have no stamina | i get out of breath on the stairs | how do i run for longer | how do i run further | im really unfit | im puffed out after two minutes of running | how can i build stamina for football | how do i get my cardio up | i cant run for long
Do two or three easy sessions a week where you can still talk, and one harder one. Add a few minutes each week. If very little leaves you breathless, see a doctor first.

@hiit | what is hiit | is hiit good | should i do hiit | interval training | are intervals better than steady cardio | what are intervals | what are the benefits of hiit | whats interval training | is interval training good
Short hard bursts with rests between, like 30 seconds fast and 90 easy, eight times. It saves time but it's tiring, so once or twice a week is enough. Keep it away from heavy leg days.

@fatcardio ! | what is the best cardio to lose fat | what burns the most fat | what is the best exercise to lose weight | fat burning zone | is running or walking better for fat loss | is running the best way to lose fat
Whichever you'll keep doing. Food decides most of it, and walking is the easiest thing to add. Keep lifting too, because it tells your body to hold on to its muscle.
teen: Whichever one you enjoy enough to keep doing. You're still growing, so losing weight isn't the aim. If your weight worries you, talk to a doctor or a parent.

@yoga | is yoga good | should i do pilates | does yoga build muscle | is swimming good for you | is cycling good for you | does yoga count as strength training | i do yoga
Yes, and it goes well with lifting. It won't make you as strong as weights do, so keep both if you enjoy it.

@powder | do i need protein powder | should i take protein shakes | is whey protein good | are protein shakes bad | what is the best protein powder | are protein bars good | do i have to drink protein shakes to build muscle | will protein powder make me fat
You don't need it. It's just handy food for days when meals fall short. Chicken, eggs, yoghurt, beans, fish and tofu do the same job for less money.
teen: You don't need it, and normal meals do the job better while you're growing. Eggs, milk, chicken, beans, yoghurt and fish all have plenty.

@creatine ! | should i take creatine | is creatine safe | does creatine work | how much creatine should i take | what does creatine do | does creatine make you go bald | when should i take creatine
It's the best-tested supplement there is. 3 to 5 g a day helps a little with hard sets, and it's safe for healthy adults. You don't need it, though. Ask a doctor first if you have kidney problems or take medicine.
teen: Leave it for now. It hasn't been tested much on people your age, and food, sleep and training do far more. If you're thinking about it for sport, ask a doctor.

@preworkout ! | should i take pre workout | is pre workout bad | what is the best pre workout | energy drinks before the gym | coffee before the gym | does caffeine help | how much caffeine | is it ok to drink monster before the gym | does coffee help you lift more
Caffeine does help a little, and a cup of coffee an hour before is enough. Stay under about 400 mg a day, and skip it later on because it ruins sleep. Many pre-workout powders have far more than you need.
teen: Skip pre-workout and energy drinks. They have a lot of caffeine for your age, and they wreck sleep. A snack and some water before training works better.

@supplements ! | what supplements should i take | what are the best supplements | do i need bcaas | should i take amino acids | do i need vitamins | are mass gainers good | do vitamins help build muscle | what supplements do i need to build muscle | are supplements worth it | do i need omega 3 | should i take vitamin d
Very few do anything. Creatine helps a bit, caffeine helps a bit, and protein powder is just food. Spend the money on groceries, and take vitamins if a doctor suggests them.
teen: None. Proper meals, sleep and training beat anything in a tub. Only take vitamins or anything else if a doctor suggests it.

@fatburner ! | do fat burners work | should i take fat burners | diet pills | weight loss pills | detox tea | weight loss injections | ozempic | do slimming teas work | does green tea burn fat
I can't help with those. Fat burners don't do much and some are dangerous. Anything that needs a prescription is between you and a doctor.

@steroids ! | should i take steroids | are steroids bad | should i take sarms | testosterone injections | growth hormone | should i go on gear | peptides | clenbuterol | how do i do a cycle of steroids | how much bigger would i get on steroids | my friend is taking steroids should i try it | are steroids worth it | is creatine a steroid
No. They can damage your heart, liver and hormones, sometimes for good, and I won't help with them. If you've already used any, tell a doctor. They've heard it before.

@testosterone ! | do i have low testosterone | how do i boost my testosterone | do testosterone boosters work | how do i raise my testosterone | testosterone levels | trt | can you boost testosterone naturally | does lifting increase testosterone
A blood test from a doctor is the only way to know. Sleep, enough food and regular training all help keep it healthy. Things sold to boost it don't.

@beforefood | what should i eat before training | should i eat before the gym | what to eat before a workout | can i train on an empty stomach | fasted training | is it bad to train without eating | im going to the gym at 6am do i need to eat | what should i eat in the morning before the gym | do i have to eat before training | is it ok to eat right before training | how long should i wait after eating to train | how long before the gym should i eat | is it ok to go to the gym hungry
Have a normal meal two or three hours before, or a snack like a banana or toast within the last hour. Training on an empty stomach is fine if you feel good, but it doesn't burn extra fat.
teen: Have a normal meal two or three hours before, or a snack like a banana or toast within the last hour. Don't train on an empty stomach while you're growing.

@afterfood | what should i eat after training | what to eat after a workout | do i need protein right after training | anabolic window | should i eat after the gym | do i have to eat straight after the gym | whats the best thing to eat post workout | how soon should i eat after training | best foods to help my body recover after a workout | what food helps recovery
Your next normal meal, with some protein and some carbs in it. There's no rush: any time in the next few hours works. The whole day matters more than the hour after.

@water | how much water should i drink | should i drink water while training | how do i stay hydrated | should i drink water during my workout | is it bad to drink water between sets | am i drinking enough water | how do i stay hydrated | staying hydrated while training | i forget to drink water | tips for staying hydrated
Drink when you're thirsty, and keep a bottle with you while you train. If your pee is pale yellow you're doing fine. Drink more on hot days.

@bulk | how do i bulk | how do i gain weight | how much should i eat to gain muscle | im too skinny | i cant gain weight | how do i put on weight | im a hard gainer | what is bulking | how do i get bigger | how much should i eat to bulk | how much protein and calories do i need to bulk | no matter how much i eat i cant put on weight | how do i put on muscle | i want to put on 5kg of muscle | i need to eat more
Add a bit at a time: an extra snack or a bigger portion each day, about 200 to 300 calories. Aim to gain a quarter to half a percent of your weight a week. Milk, nuts, rice, eggs and olive oil are easy ways to do it.
teen: Eat three proper meals and two or three snacks every day. Milk, nuts, peanut butter, rice, pasta and eggs are easy ways to get more in. If you eat plenty and still lose weight, see a doctor.

@cut ! | how do i lose fat | how do i lose weight | how do i cut | what is cutting | how many calories should i eat to lose weight | calorie deficit | how do i get lean | how do i get shredded | i need to lose 5kg what do i do | whats the best diet to lose weight | how can i slim down | how to lose fat fast | how do i burn fat | how do i burn more fat | how can i lose weight
Eat a little less than you do now, not a lot less: about 300 to 500 calories a day. Keep up the protein and the lifting so you lose fat and not muscle. Half a percent of your weight a week is a good pace, and one percent is the most I'd plan for.
teen: You're still growing, so I won't plan weight loss. Eat regular meals, move a lot and keep lifting, and your shape changes as you grow. If your weight worries you, talk to a doctor or a parent.

@calories ! | should i count calories | how many calories should i eat | how many calories do i need | do calories matter | how many calories do i burn | maintenance calories | do i have to track my calories | do i need to track what i eat | should i use a calorie app | how do i track calories | how many calories should i be eating a day | is 2000 calories enough | do i need to eat in a surplus
You don't have to count. Weigh yourself a few times a week and look at the average. If it isn't going the way you want after two or three weeks, change your portions a little.
teen: No need. You're growing, so eat when you're hungry and have regular meals. Counting calories isn't a good idea at your age.

@carbs | are carbs bad | should i cut carbs | keto diet | low carb diet | do carbs make you fat | is bread bad | is rice good | is pasta bad for you | should i eat less carbs | how many carbs should i eat
No, they're what hard training runs on. Rice, potatoes, oats, fruit and bread are all fine. What counts is how much you eat overall.

@junk | can i eat junk food | cheat meals | can i eat pizza | is sugar bad | can i still eat chocolate | i ate too much | is fast food bad | can i have sweets if i work out | can i eat what i want if i train | does one bad meal ruin it | i ate junk food today
If most of what you eat is proper food, pizza or chocolate now and then does no harm. You don't have to earn food with exercise.

@vegan | can i build muscle as a vegetarian | vegan protein | can vegans build muscle | plant based protein | i dont eat meat | how do vegetarians get protein | im vegetarian how do i get enough protein | do i need meat to build muscle
Yes. Eat a bit more protein overall and mix your sources: beans, lentils, tofu, soya milk, nuts, and eggs or dairy if you have them. If you're vegan, take vitamin B12.

@alcohol ! | can i drink alcohol | does alcohol affect muscle | drinking and training | does beer kill gains | can i train after drinking | does drinking ruin your gains | is it bad to go to the gym hungover | can i drink at the weekend
Less is better. A drink or two now and then won't undo your training, but more than that hurts sleep and recovery. Don't train drunk or badly hungover.
teen: Skip it. It gets in the way of sleep, recovery and growing, and in most places it isn't legal at your age.

@smoking ! | does vaping affect training | does smoking affect the gym | i smoke | does weed affect gains | i vape does it matter
Smoking and vaping make training harder and recovery slower. Stopping would help you more than any change to this plan, and a doctor or pharmacist can make it easier.

@mealplan ! | give me a meal plan | what should i eat in a day | write me a diet | what is a good diet plan | what should my diet be | what should i be eating every day | what should i eat for breakfast lunch and dinner | can you plan my meals
I don't write meal plans. For most meals, have a palm of protein, a fist or two of rice, potatoes, pasta or bread, and plenty of veg or fruit. For anything medical, see a dietitian.

@latefood | is it bad to eat at night | does eating late make you fat | should i eat before bed | does eating at night make you gain weight | is it ok to eat after 8pm | is late night eating bad
No. How much you eat in a day matters, not the time on the clock. A big meal right before bed can keep you awake, that's all.

@abs | how do i get abs | how do i get a six pack | why cant i see my abs | do sit ups give you abs | what are the best ab exercises | how do i get a stronger core | how long does it take to get a six pack | whats the best ab workout | should i train abs
Everyone has them. Whether they show depends on body fat, which food decides, and on your genes. Training them makes them stronger and thicker.
teen: Everyone has them, and whether they show is mostly genes and body fat. Don't diet for it while you're growing. Training your core does make it stronger.
try: Add more core

@spotfat ! | how do i lose belly fat | how do i lose fat from my thighs | can you target fat loss | how do i get rid of love handles | man boobs | how do i lose arm fat | how do i get a flat stomach | how do i lose face fat | my thighs are fat how do i slim them | how do i make my waist smaller | how do i slim my legs | how do i lose my belly | can i lose fat just from my stomach | how do i lose fat in one place
You can't choose where fat comes off. It goes from all over, at the pace your food sets. Keep lifting and walking, and eat slightly less than you do now.
teen: You can't choose where fat comes off, and while you're growing your shape changes by itself. Eat proper meals, stay active and lift. If it worries you, talk to someone you trust.

@bigarms | how do i get bigger arms | how do i grow my biceps | how do i get bigger triceps | what are the best arm exercises | my arms wont grow | my arms are small | my arms are skinny | how do i fix skinny arms
Get stronger at rows, pulldowns and presses, then add curls and pushdowns two or three times a week, close to your limit. Triceps are the bigger half of your arm, so don't leave them out.
try: Add more arms

@bigchest | how do i get a bigger chest | how do i grow my chest | what are the best chest exercises | my chest wont grow | how do i get pecs | how do i build my upper chest | my chest is small
Press twice a week, once flat and once on an incline, and lower the weight slowly. Add flys for a few extra sets. Then add weight or reps whenever you can.
try: Add more chest

@bigback | how do i get a wider back | how do i grow my back | what are the best back exercises | how do i get a v shape | how do i grow my lats | how do i get that v taper | how do i make my back wider
Pull in both directions: rows for thickness, pulldowns or pull-ups for width. Drive your elbows back instead of pulling with your hands. Ten or more hard sets a week does it.
try: Add more back

@bigshoulders | how do i get bigger shoulders | how do i get broad shoulders | what are the best shoulder exercises | how do i grow my delts | how can i make my shoulders wider | my shoulders are narrow
Press overhead once or twice a week and add lateral raises, which do the most for width. Use a weight you can control for twelve to fifteen reps.
try: Add more shoulders

@biglegs | how do i get bigger legs | how do i grow my quads | my legs wont grow | what are the best leg exercises | how do i get bigger thighs | my legs are tiny | how do i get rid of chicken legs | skinny legs
Do squats or leg press, something for the back of your legs, and one single-leg exercise, twice a week. Legs take hard work, so take full rests.
try: Add more legs

@glutes | how do i grow my glutes | how do i get a bigger bum | what are the best glute exercises | bigger booty | how can i get a bigger butt | my bum is flat
Hip thrusts, Romanian deadlifts and split squats, two or three times a week. Pause for a second at the top of each thrust. Add weight as soon as you hit all your reps.
try: Add more glutes

@calves | my calves wont grow | how do i get bigger calves | what are the best calf exercises | how do you grow calves | my calves are skinny
Slow calf raises with a full stretch at the bottom, three times a week, ten to twenty reps. They're stubborn, and genes decide a lot.
try: Add more calves

@forearms | how do i get bigger forearms | how do i grow my forearms | how do i get a bigger neck | how do i grow my traps | how do i get veiny forearms | how do i get thick forearms
Deadlifts, rows and hanging from a bar do most of it. Hammer curls add the rest.

@genetics | do genetics matter | i have bad genetics | am i just not built for this | some guys grow way faster than me | why do other people get stronger faster than me | my friend is stronger than me | everyone is bigger than me | is it all genetics | are some people just naturally strong
They decide some of it, like how fast you grow and your shape. Nobody knows theirs until they've trained well for a year or two. Compare yourself with last month, not with anyone else.

@taller | does lifting weights stunt your growth | how do i get taller | will lifting make me short | does the gym stop you growing | im 15 will weights stop me growing | can i still get taller if i lift | how do i increase my height | im short
Lifting doesn't stunt growth. Your height comes mostly from your genes, and good food and sleep let you reach it. Lift with good form and with someone experienced around.

@woman | will lifting make me bulky | should women train differently | is lifting good for girls | weight training for women | i dont want to get bulky | i dont want to get too big | im a girl will i get too muscly | will lifting make me look like a man | will weights make me look manly
Getting very big takes years of hard work and a lot of food, so it won't happen by accident. Women get stronger just as well as men do, on the same kind of plan. Lift weights that feel hard.

@period | should i train on my period | can i work out on my period | does the menstrual cycle affect training | period cramps | is it ok to lift weights on my period | i lost my period | my period stopped
Yes, if you feel like it. Moving often helps with cramps, and plenty of people lift as well as ever. If you feel rough, make it lighter. If your periods stop or become irregular, see a doctor, because it can mean you're not eating enough.
try: Make today easier

@pregnant ! | can i train while pregnant | is it safe to exercise when pregnant | after having a baby | postpartum exercise | im pregnant
Moving is good for most pregnancies, and after them too, but check with your midwife or doctor before you follow this plan. They know what's right for you.

@older | am i too old to lift | lifting over 60 | is it too late to start | can i start lifting at 50 | im 55 is it too late for me | is 60 too old to start | how should older people train
You're not too old. People in their eighties get stronger by lifting, and it protects bones and balance. Start light, take your time and add weight slowly. If you have a health condition, check with your doctor first.

@young | am i too young to lift weights | can kids lift weights | is 14 too young for the gym | what age can i start lifting | can teenagers lift weights | what age should you start going to the gym | can i go to the gym at 14 | how old do you have to be for the gym
Lifting is safe for teenagers with good form, sensible weights and someone experienced around. Stick to six reps or more, and leave max attempts for later. Many gyms let you in from 14 or 16, so ask yours.

@posture | how do i fix my posture | how do i stop slouching | rounded shoulders | hunched back | is my posture bad | i sit at a desk all day | how do i stand up straight | how do i stop hunching over | how do i fix rounded shoulders
There's no perfect posture, and changing position often matters more. Rows, face pulls and a strong back help you stand tall without thinking about it.

@flexible | how do i get more flexible | should i stretch before or after | should i stretch | how do i touch my toes | how do i improve my mobility | is stretching good | do i need to stretch after training | im so stiff | how do i do the splits | how do i get more mobile hips | is it bad if i dont stretch | how do i loosen up my hips
Before lifting, do a few lighter sets instead of long stretches. Save those for afterwards: hold each for about 30 seconds, two or three times. Lifting through a full range helps too.

@scale | why did my weight go up overnight | my weight went up | why does my weight change every day | why am i heavier today | how often should i weigh myself | weighed myself and im up 2kg since yesterday | the scale went up | why do i weigh more at night | is my scale wrong | when should i weigh myself
Water, salt and food move it by a kilo or two from day to day. Look at the average over a week instead. One reading doesn't mean anything.

@musclefat | does muscle turn into fat | does muscle weigh more than fat | can fat turn into muscle | will i get fat if i stop training | does muscle weigh more | what happens to muscle when you stop training
They're different things, so one can't turn into the other. If you stop training, muscle shrinks slowly, and if you keep eating the same, fat can build up. A little training keeps most of what you have.

@howmuchmuscle | how much muscle can i gain in a month | how much muscle can i gain in a year | how much muscle can i build naturally | how fast can you build muscle naturally | how many kg of muscle can i gain in 3 months | how fast does muscle grow
In your first year, about a quarter of a kilo to a kilo a month if you train and eat well. After that it slows down. Anyone promising more is selling something.

@strongenough | is my bench good | is my squat strong for my age | how strong should i be | am i strong | how much should i be able to squat | what is the average bench press | is my squat good for my weight | how much should i bench | whats a good bench for my weight | how much should a 16 year old bench | what should i be lifting | how strong is average
Compare with your own last month, not with strangers online. Bodies, ages and years of training are all different. If your numbers go up, you're doing it right.
try: What's my max?

@looks ! | am i fat | do i look ok | am i overweight | am i too thin | i dont like how i look | im insecure about my body | i look skinny | i feel fat | am i ugly | do you think im fat | do i look big | do i look skinny to you | rate my physique | am i good looking
I can't judge that, and a number on a scale can't either. If how you look is weighing on you, talk to someone you trust, or a doctor. What I can do is help you get stronger.

@bodyfat | what is my body fat | how do i measure body fat | what is a good body fat percentage | how do i work out my body fat | how much body fat do i have
There's no exact way at home. Scales and photos are rough guesses. A tape round your waist and how your clothes fit tell you more, and you can save measurements on the Lifts screen.

@sleep | how much sleep do i need | does sleep matter | is 6 hours of sleep enough | i only sleep 5 hours | is sleep important for muscle | i only got 4 hours of sleep should i still go | how many hours of sleep do i need to grow | i slept badly | does staying up late affect muscle | does sleep affect gains | i stayed up all night | how do i sleep better
Seven to nine hours. It does more for you than any supplement, because that's when most of the repair happens. After a short night, keep the session but do less.
teen: Eight to ten hours at your age. It does more for you than any supplement, because that's when most of the repair and growing happens. After a short night, do less in the gym.
try: Make today easier

@soreness | is being sore a good sign | do i need to be sore | im not sore did it work | how do i get rid of soreness | how long does soreness last | why am i so sore | what is doms | why do my legs ache after training | everything aches after the gym | i can barely walk after leg day | im not sore anymore does that mean its not working
Soreness means something was new, or you did more than usual. It isn't the sign of a good session, and not being sore is fine. It peaks after a day or two, and easy movement helps.

@trainsore | should i train when im sore | can i work out with sore muscles | is it ok to lift if im still sore | my legs are still killing me can i train them | im still sore from last time
Yes, if it's mild and it eases once you've warmed up. If it changes how you move, train something else or wait a day. If it's a joint, or it's sharp, tell me where.

@icebath | are ice baths good | cold showers after training | cold plunge | do cold showers help recovery
They can ease soreness, but one straight after lifting may slow muscle growth. If you enjoy them, do it on another day, keep it short and don't do it alone.

@sauna | is the sauna good after a workout | sauna after gym | hot bath after training | is it good to use the sauna after lifting
It feels good and does no harm if you drink enough. Ten to fifteen minutes is plenty. Skip it if you feel light-headed or have a heart condition.

@massage | does foam rolling help | should i foam roll | are massages good | massage gun | is a massage gun worth it | should i get a massage
It can make you feel looser for a while. It won't fix anything by itself. A few minutes before training is fine if you like it.

@comeback | i havent trained in a month | coming back after a break | how do i get back into it | will i lose my muscle if i stop | do i lose gains if i miss a week | how fast do you lose muscle | taking a week off | i stopped going for 2 months how do i start again | i stopped training for a while | how do i start again after a break | im going on holiday will i lose everything | i havent lifted in half a year | how do i get back into training after being ill | i havent trained since summer
A week or two off changes almost nothing. After longer, start about ten percent lighter, and you'll be back faster than it took the first time. Your plan does that by itself after three weeks away.

@overtrain | am i overtraining | what are the signs of overtraining | am i doing too much | is this too much training | im always tired and my lifts are going down | im tired all the time | im exhausted all the time | im tired every day | i feel burnt out | im burned out from training | how do i avoid burnout | i feel weak and have no energy lately | my energy has been low for weeks | im tired all day
Watch for lifts going down for two weeks, bad sleep, a low mood and no wish to train. If that's you, take an easy week, and eat and sleep more. If it lasts, see a doctor.
try: Make the plan easier

@injury | how do i avoid getting injured | how do i not get hurt | is lifting dangerous | are deadlifts dangerous | is deadlifting bad for your back | are deadlifts safe | is the gym dangerous | how do i stop getting injured | will i hurt my back deadlifting | is squatting dangerous | how do i train without hurting myself | is it safe to lift heavy
Lifting is safer than most sports. Add weight slowly, keep a rep or two spare, and stop when something hurts. Deadlifts done well make your back stronger.

@condition ! | i have asthma | i have high blood pressure | i have diabetes | i have a heart condition | can i train with a hernia | i take medication | i have epilepsy | i have arthritis | i have scoliosis | i had surgery | ive got high blood pressure is lifting ok | is it safe with my condition | im on bed rest | my doctor told me to rest | the doctor said i cant exercise | ive just had an operation
Ask your doctor before you follow this plan, and tell them you'll be lifting weights. Most people with a health condition can train, and they'll know what to change for yours. I can't judge it from here.

@motivation | i dont feel like training today | i cant be bothered | im not motivated | motivate me | how do i stay motivated | i feel lazy | i dont want to go to the gym | i have no motivation | give me some motivation | how do i force myself to go to the gym | how do i make myself go | i really dont want to go today | how do i get myself to train | convince me to go | i keep making excuses not to go | i need motivation | whats the point of going
Just do the first exercise. If you still want to leave after that, leave, and it still counts. Most days you'll stay.
try: I only have 20 minutes today; Skip today

@anxiety | im scared to go to the gym | gym anxiety | everyone is looking at me | im embarrassed at the gym | im nervous about the gym | i feel judged at the gym | i dont know what im doing in the gym and people stare | i feel awkward at the gym | people laugh at me | im scared of messing up in front of people | im nervous about making a mistake at the gym | everyone else at the gym knows what theyre doing
Nearly everyone feels that at first, and other people are busy with their own sets. Go at a quiet time, take your plan with you, and start with one exercise you know. It gets easier by the third visit.

@notime | i dont have time to work out | im too busy to train | how do i fit training in | i work long hours | i have exams | ive got exams and no time | i only have weekends | im really busy with school how do i fit it in | im so busy | i have too much to do | i have an appointment
Two sessions of twenty to thirty minutes a week still make you stronger. Put them in your calendar like anything else. Tell me how long you've got and I'll cut the session to fit.
try: I only have 20 minutes today; I can train 2 days a week

@habit | how do i stick to it | how do i stay consistent | i keep quitting | i always give up | how do i build a habit | how do i stay disciplined | i keep starting and stopping | i always stop after a few weeks | i never stick to it | how do i keep going | how do i make it a habit
Make it smaller than you think you need, on the same days each week, and don't miss twice in a row. A year of okay weeks beats one perfect month.

@bored | this is boring | im bored of my workouts | my workouts are boring | training is boring | i find lifting boring | same thing every week is boring
Swap one or two exercises for ones you like, and keep the rest so you can see progress. Tell me which one bores you.
try: Swap lunges for step-ups

@stuck | why am i not getting stronger | ive hit a plateau | my bench is stuck | my lifts arent going up | im not making progress | im not improving | why isnt my weight going up | how do i break a plateau | ive been benching the same weight for months | i cant get past 60kg | why arent my muscles growing | why am i not getting bigger | nothing is changing | why am i not growing | my squat is stuck | is it normal to go weeks without gains | my progress has slowed down | ive been lifting for years and dont improve | im frustrated with my progress
Check the boring things first: sleep, food and missed sessions cause most stalls. Then rest longer between sets, and take the easy week properly. If one lift is still stuck after a month, swap it for something close for a few weeks.
try: Give me longer rests

@badday | i was weaker today | i lifted less than last week | i had a bad workout | why was i so weak today | everything felt heavy today | i couldnt lift what i did last week | my strength went down | im getting weaker | why am i weaker this week | i couldnt finish my sets today | everything felt super heavy today | why was i weaker than last time | i did worse than last time | my legs feel heavy today | everything feels heavy today
It happens to everyone. Sleep, food, stress and time of day can all move your strength by five to ten percent. One session means nothing. Look at the last month.

@guilty | i feel guilty for missing a workout | i missed leg day should i do it tomorrow | should i make up a missed workout | should i do two workouts in one day | i skipped yesterday should i do two today | i missed a workout what do i do | i missed a session last week | i missed my workout yesterday | i skipped a session last week | i missed leg day | i didnt go to the gym this week
One missed session doesn't matter, so don't double up to make up for it. Just do the next one on the list.

@partner | should i train with a friend | do i need a gym partner | should i get a personal trainer | is a personal trainer worth it | is it worth paying for a trainer | should i train alone or with someone | should i get a pt | how much is a personal trainer | who should i train with
If it gets you there, yes. A good trainer is worth paying for a few sessions to learn the big lifts. A friend at your level is great for turning up.

@besttime | what is the best time to train | morning or evening workouts | is it bad to work out at night | can i train before bed | should i work out in the morning | should i go to the gym before school or after | whats better morning or evening | when is the best time to go to the gym | is it ok to train late at night
Whenever you'll actually do it. Most people are a little stronger later in the day, but your body gets used to any time. If late sessions keep you awake, finish two hours before bed.

@homekit | what equipment should i buy | how do i build a home gym | what do i need to train at home | is it worth buying dumbbells | which dumbbells should i buy | what should i buy for home | best equipment for home | whats the best stuff to buy for training at home | is a pull up bar worth it | are resistance bands good | what exercises can i do at home | exercises without equipment | workout at home no equipment | exercises for beginners with no equipment
Adjustable dumbbells and a doorway pull-up bar cover almost everything. A bench is the next thing to add. Set your equipment under Profile and goal, and the plan uses only that.

@nobench | i dont have a bench | what can i do without a bench | how do i bench without a bench | how can i train chest without a bench | whats a good chest exercise if i dont have a bench
Press dumbbells lying on the floor, or do push-ups. Both work your chest just as well.
try: Swap bench press for dumbbell floor press

@busygym | the rack is taken | the machine is taken | the gym is packed | someone is on the bench | someone is using the squat rack | the gym is busy | the gym is full | theres always someone on the bench | i cant get a rack | whats the best time to avoid the crowds
Do the next exercise on your list and come back to it. Asking "how many sets have you got left?" is normal, too. If it stays busy, swap it for something close with dumbbells.

@etiquette | gym etiquette | what are the gym rules | what should i know before my first time at the gym | what do i do on my first day at the gym | what should i bring to the gym | what do i need for the gym | how do i behave in the gym | is it rude to ask to use someones bench | how do i ask to share a machine | do i have to put weights back
Wipe down what you use, put the weights back, and don't stand right in front of someone who's lifting. Let people in between your sets. That's all there is to it.

@homegym | is training at home as good as the gym | can i get strong at home | can i build muscle with bodyweight exercises | do i need to join a gym | are push ups enough | can i get muscle at home with no equipment | are home workouts any good | can i train at home without equipment | is it possible to get strong without a gym | can i build muscle without a gym
You can get strong at home if the exercises stay hard. Use slower reps, one leg at a time, and a pull-up bar. A gym makes it easier to keep adding weight, most of all for legs and back.

@music | what music should i listen to | does music help
Anything that makes you want to move. It helps most people do a rep or two more.

@howwork | how do you work | how do you make my plan | how do you decide the weights | how does the coach work | where do my weights come from | how was my plan made | how does this app work | how does the trainer work | how do you know how much i should lift | how did you make this plan | is this plan any good | where do these numbers come from | how does the app choose my exercises | why did you pick these exercises for me | how do you calculate my max
I follow training rules, not guesses. Your days, time, equipment, experience and goal pick the exercises, sets and reps. Then every set you log gives me an estimate of your max, and I set your next weight from that.
try: Why this plan?

@real | are you real | are you human | are you ai | are you a robot | are you chatgpt | who made you | who are you | what is your name | are you a real person | am i talking to a person | am i talking to a real trainer | are you a bot | is there a person behind this | is this a real person | are you alive
I'm the coach in this app, not a person. I follow training rules written into it, and I can look up answers to common questions.

@free | is this free | do i have to pay | does this app cost money | how much does this cost | can i use the ai for free | do i need to pay for this | is there a subscription | is this app free | do i have to pay to chat with you
It's free, with nothing to unlock. The free AI in Settings runs on your own device, so that costs nothing either. Only Claude costs money, and you never need it.

@privacy | who can see my data | is my data private | do you share my data | where is my data stored | is this private | do you sell my data | does anyone else see what i type | who can read this chat | is this chat private | can people see my weight
Only you. Everything is saved in this browser, on this device. Nothing is sent anywhere unless you add a Claude key in Settings. Back it up now and then, because clearing your browser's data deletes it.

@logging | how do i log a workout | how do i record a set | how do i use this app | how do i save my workout | where do i put in what i lifted | where do i write down my weights | how do i put in my sets | how do i track my workouts | how do i finish a workout | how do i mark a set as done | how do i start my workout in this app
Press Start on your next session. Tick each set as you finish it, and change the weight or reps if they were different. Press Finish at the end and say how it felt.

@units | how do i change to pounds | kg or lb | how do i switch to lbs | how do i change units | change to kilograms | how do i switch to pounds | can this show lbs
Open Settings and change Units. Past workouts convert too.

@deleteworkout | how do i delete a workout | i logged it wrong | how do i edit a workout | how do i fix a mistake in my log | i put the wrong weight in | how do i change a past workout | i entered the wrong reps | i logged the wrong thing how do i remove it | how do i remove a workout
Open History and tap the workout. You can delete it there.

@backup | how do i back up | how do i move to a new phone | how do i transfer my data | how do i restore my data | will i lose my data | im getting a new phone how do i keep my workouts | how do i use this on my laptop | how do i put this on my other phone | does this sync between devices
In Settings, press Back up to save a file. On the other device, open the app, go to Settings and press Restore. Do it now and then, because everything lives only in this browser.

@goalchange | how do i change my goal | how do i change my profile | how do i get a new plan | how do i change my equipment | how do i update my age | i want to change my goal | how do i change my days | i want a different plan
Press Profile and goal under your week, change what you like and save. You get a new plan, and your lifts and weights carry over.

@timer | is there a rest timer | how do i set the rest timer | how do i turn off the sound | how do i change the rest time | where is the timer
It starts by itself when you tick a set, using the rest in your plan. You can turn the sound off in Settings.
try: Give me longer rests

@plates | which plates do i put on the bar | how do i load the bar | plate calculator | how much does the bar weigh | what plates do i need for 80kg | how do i work out the plates
The picture above each barbell lift shows the plates for one side. There's a plate calculator on the Lifts screen too. A standard bar is 20 kg, or 45 lb.

@bodyweightlog | where do i log my weight | how do i track my weight | where do i put my measurements | how do i track my measurements
On the Lifts screen, under Your body. Or just tell me "I weigh 72 kg".

@addexercise | how do i add an exercise | how do i add my own exercise | can i make my own routine | how do i create a routine | can i add my own exercise | how do i make a routine
In a workout, press Add exercise, and you can make your own if it isn't in the list. For a whole routine of your own, use Routines on the Train screen.

@hello | hi | hello | hey | hey coach | good morning | yo | hiya | hi coach | are you there | sup coach
Hi. Tell me how training's going, ask me anything about it, or say what you want changed.
try: What's my next session?; Make today easier

@howareyou | how are you | whats up | hows it going | how is your day | you ok | how is your day going
Ready when you are. How's training going?

@joke | tell me a joke | say something funny | do you know any jokes | make me laugh | say a joke | got any jokes
My best squat joke needs more depth. So might your squats.

@bye | bye | see you later | goodnight | see ya | gotta go | ok bye | im done for today | talk later
See you next session. Sleep well.

@sorry | sorry | my bad | im sorry coach
Nothing to be sorry for. What do you need?

@rude | you suck | this is stupid | youre useless | shut up | this app is bad | i hate this app | youre dumb | youre annoying | you dont know anything | that was a bad answer | youre wrong
Fair enough. Tell me what isn't working and I'll change it.

@nice | i love you | youre the best | you are great | i love this app | good bot | youre a good coach | this app is great | i like you | i love this app | the app is easy to use
That's kind. Now go and lift something.

@proud | i hit a new pr | i got a new record | i finally did a pull up | i benched 100 | i did it | new personal best | i just benched 100kg for the first time | i can finally do a pull up | i beat my record | im getting stronger | i can see muscle growth | im getting stronger
Brilliant. That's what all those ordinary sessions were for. Log it, and I'll build from there.

@down ! | im sad | im depressed | i feel down | im really stressed | im having a hard time | i feel terrible about myself | i feel hopeless | i feel like a failure | i feel really low lately | im feeling low | im not ok | everything is too much | im lonely | im having a bad time | i feel like rubbish all the time | i hate myself | i hate everything | i want to give up on everything | nobody likes me
I'm sorry it's rough at the moment. Moving a little can help, even just a walk, but it isn't the whole answer. Talk to someone you trust, and if it goes on for more than a couple of weeks, see a doctor.

@bulkcut ! | should i bulk or cut | bulk or cut first | should i cut or bulk first | am i too fat to bulk | is it better to cut or bulk | when should i stop bulking | should i lose weight before i build muscle
If you're new, neither: eat normally, train hard, and you'll gain muscle and lose a bit of fat anyway. Later on, eat slightly more when you want to grow and slightly less when you want to lean out. Small changes work better than big swings.
teen: Neither. You're growing, so eat proper meals, train and sleep, and let your body do the rest.

@notation | what does 3x10 mean | what does 3 x 8 mean | what do the numbers mean | what is a set | what is a rep | whats the difference between sets and reps | sets and reps explained | what does 4x8 mean | what are sets and reps | what does each side mean
A rep is one full lift, down and up. A set is a group of reps without a break. So 3 × 10 means ten reps, a rest, ten more, a rest, and ten more.

@proteinfood | what foods have protein | how do i get more protein | what are high protein foods | cheap protein | protein sources | easy protein snacks | whats a good source of protein | what should i eat for protein | is milk good for building muscle | are eggs good for building muscle | does protein help build muscle | is protein important for muscle
Chicken, fish, eggs, milk, yoghurt, cheese, beans, lentils and tofu. Tinned fish, eggs, beans and milk are the cheap ones. Have a palm-sized piece or a big cup of one of them with each meal.
try: How much protein do I need?

@firstpullup | how do i get my first pull up | i cant do a pull up | how do i do more pull ups | how do i get better at pull ups | how do i do a chin up for the first time | how can i do more pullups | i cant even do one pull up | pull ups are too hard
Step up so your chin is over the bar, then take five seconds to lower yourself. Do three sets of three to five of those, two or three times a week, along with rows or pulldowns. When you can lower for ten seconds, try one from the bottom.

@firstpushup | i cant do a push up | how do i do more push ups | how do i get better at push ups | how many push ups should i do | i can only do 5 push ups | why cant i do push ups | push ups are too hard | how do i get to 50 push ups
Put your hands on a bench or a table and do three sets of eight. When that's easy, use something lower, and keep going until you're on the floor. Three times a week is plenty.

@liftup | how do i increase my bench | how do i get my bench up | how do i bench more | how do i get my squat up | how do i deadlift more | how do i get stronger at bench | how do i improve my squat | how do i get a bigger bench | how can i increase my bench press | tips to get my squat up | how do i add 10kg to my bench | how do i get a stronger bench | how do i get a stronger squat
Do that lift twice a week, once heavy for three to five reps and once lighter for six to ten. Add the smallest plates you've got, rest three minutes between sets, and keep a rep in the tank. If it's your main aim, set it as your goal and I'll build the plan around it.

@cramp | my legs cramp when i train | why do i get cramps | i get cramp in my calf | muscle cramps | how do i stop cramps | i got cramp in my hamstring | my foot keeps cramping
Stop, stretch it gently and let it pass. Being tired, short of water or new to an exercise can all bring it on, so build up slowly and drink through the day. If it keeps happening, ask a doctor.

@clicking | my knees click when i squat | my shoulder clicks | is it bad if my joints crack | why do my joints click | my knees crack | my shoulder makes a popping sound but doesnt hurt | my elbow clicks when i press
Clicking without pain is common and usually harmless. If it comes with pain, swelling or the joint giving way, stop loading it and see a doctor or physio.

@shaking | why do i shake when i lift | my arms shake on bench | why are my legs shaking | is it normal to shake | is it bad if im shaking during a set | my muscles shake
It's normal when a set is hard or an exercise is new, and it settles as you learn it. If you feel shaky and light-headed between sets, stop, sit down, and have a drink and something to eat.

@burn | should it burn | what does the burn mean | why do my muscles burn | is the burn good | is it good when it burns | my muscles are burning
That burn is normal in long sets, and it goes in a minute or so. It isn't what builds muscle, though. Hard sets with a weight that keeps going up do that. Sharp pain is different: stop if you feel it.

@pump | what is a pump | how do i get a pump | why do i look bigger after the gym | why do i look smaller the next day | i dont get a pump | why do my muscles go down after the gym | my muscles look flat today
It's extra blood in the muscle, so you look bigger for an hour or two. It feels great, but it doesn't tell you how good the session was.

@newbie | what are newbie gains | what are noob gains | do beginners gain faster | why am i getting stronger so fast | how long do newbie gains last
In your first year nearly everything works, so you get stronger almost every week. Make the most of it: turn up, eat and sleep. It slows down later, and that's normal.

@natty | is he natural | how do i know if someone is on steroids | how do i look like chris hemsworth | how do i get a body like a bodybuilder | how do i look like a fitness influencer | are influencers natural | is chris bumstead natural | how did he get so big | how do actors get so big
I can't tell, and nobody can from a photo. Many of those bodies took ten years, good lighting, and sometimes drugs. Compare yourself with last month instead.

@bodytype | what body type am i | am i an ectomorph | what is a mesomorph | what is an endomorph | body types | im an ectomorph what should i do
Those types don't tell you how to train or eat, so you can forget them. Everyone gets stronger from the same things: hard sets, enough food and sleep.

@sweat | i sweat a lot when i train | i dont sweat is that bad | is sweating good | does sweating burn fat | i dont really sweat when i lift is that ok
Sweat shows how warm you are, not how good the session was. Drink a bit more if you sweat a lot, and don't worry if you don't.

@whichgym | which gym should i join | how do i choose a gym | is a cheap gym ok | how much is a gym membership | is the gym worth it | is puregym any good | whats a good gym
The one closest to home or school, because that's the one you'll go to. Check it has a squat rack, a bench and dumbbells that go heavy enough. Ask for a free trial and a student price.

@parents | my parents wont let me go to the gym | my mum says lifting is bad for me | my dad says im too young to lift | my mum wont let me lift weights | how do i convince my parents to let me go to the gym
Show them the plan and ask if you can start at home with push-ups, squats and rows. It also helps to say that doctors think lifting is fine for teenagers with good form and someone experienced around.

@fivek | how do i train for a 5k | how do i run a faster 5k | how do i start running | couch to 5k | training for a marathon | i want to run 10k | i want to start running where do i start | how do i train for a race
Run three times a week: two easy ones where you can still talk, and one with some faster minutes in it. Add about a tenth more distance each week. Keep one or two short lifting days, away from the hard run.
try: I can train 2 days a week

@breakfast | is it bad to skip breakfast | do i have to eat breakfast | i never eat breakfast | is it ok to skip breakfast | i skip breakfast | what should i have for breakfast
Skipping it is fine if you eat enough over the rest of the day. If you train in the morning, have at least a banana or some toast first. Eggs, oats, yoghurt and fruit all make a good one.
teen: Try not to skip it. You're growing, and school and training both go better with something inside you. Eggs, oats, toast, yoghurt and fruit all work.

@skiplegs | can i skip leg day | do i have to train legs | i dont want to train legs | is it ok to not train legs | i hate leg day | why should i train legs
You can, but your legs are about half your muscle, and strong ones help with every sport. If it's one exercise you can't stand, tell me which and I'll swap it.

@medicine ! | can i take ibuprofen before training | should i take painkillers before the gym | can i train on antibiotics | can i take paracetamol and work out | is it ok to train on medication
Ask a pharmacist or your doctor about that one. Don't take painkillers so that you can train, though. Pain is telling you to stop.

@chatbot | can i use chatgpt with this | can i get a real ai chatbot | how do i turn on the ai | is there an ai i can talk to | how do i get smarter answers | what ai does this use | how do i use an ai with this | can i add chatgpt | do you use ai | i want a real chatbot
There are two free ways. Chrome on a computer has an AI built in, and Settings turns it on for this chat. Or press Ask another chatbot under the message box, and I'll copy your plan so you can paste it into one.

@recover | how do i recover faster | best way to recover after a workout | how to recover from a hard session | how long do muscles take to recover | how do i recover between workouts | recovery tips | what helps recovery | how do i rest and recover properly
Sleep is most of it: seven to nine hours. Eat enough, protein included, drink water, and leave a day before you train the same muscles hard again. Easy walking helps more than lying still.
teen: Sleep is most of it, and at your age that's eight to ten hours. Eat proper meals, drink water, and leave a day before you train the same muscles hard again.

@trackprogress | how do i track my progress | how do i measure my progress | how can i see my progress | whats the best way to track progress | how do i know if im getting stronger | how do i know if im making progress | should i take progress photos | where is my progress | how do i see how im doing
Look at your lifts first. Every set you log goes on a chart in the Lifts screen, with your estimated max, so you can see it climb. Tape measurements every two to four weeks tell you more than the mirror does.

@giveplan | give me a workout plan | can you make me a plan | recommend a workout plan | i need a workout routine | write me a program | suggest a workout | can you recommend a program | what workout should i do | make me a workout | whats a good workout plan | i want a new plan
You've got one already: it's on this page, built from your days, time, kit and goal. To get a different one, change those under Profile and goal. Or tell me what you'd like more or less of.

@snacks | healthy snack ideas | what are good snacks | what should i snack on | good snacks for the gym | what snacks have protein | healthy snacks | what can i eat between meals
Greek yoghurt, fruit, nuts, boiled eggs, cheese on toast, hummus, milk or a tuna sandwich. Pick ones with some protein, and keep one in your bag for after training.

@meditate | does meditation help with training | can you recommend meditation | how do i calm down before a lift | breathing exercises for stress | how do i relax | mindfulness exercises
Breathe in for four seconds and out for six, for two minutes. It works before a heavy set and before bed. If stress is getting in the way of normal life, talk to someone you trust or a doctor.

@balanced | how do i eat healthy | how do i balance my diet | what is a balanced diet | how do i eat better | what does a healthy meal look like | tips for healthy eating | how do i manage my nutrition | what should my plate look like
Fill about half your plate with fruit and veg, a quarter with protein such as chicken, fish, eggs, beans or tofu, and a quarter with rice, potatoes, pasta or bread. Do that at most meals and don't worry about the rest.

@cheapprotein | how do i get protein on a budget | cheap protein | cheapest protein sources | i cant afford protein powder | how to eat enough protein cheaply | protein is expensive
Eggs, milk, tinned tuna, chicken thighs, beans, lentils, tofu and own-brand yoghurt. A pint of milk and a tin of beans on toast is about 35 g for very little money.

@backpack | can i squat with a backpack | can i use a backpack as a weight | what can i use instead of weights | household weights | can i lift water bottles | how do i add weight at home without weights
Yes. Fill a backpack with books and wear it for squats, lunges and push-ups, or hold it for rows. Pack it tight so it doesn't shift, and add a book when you can do 15 reps.

@metabolism | how do i speed up my metabolism | how do i boost my metabolism | i have a slow metabolism | fast metabolism | does lifting increase metabolism | what is metabolism
Moving more through the day and building some muscle are what change it, and only by a bit. Green tea, spicy food and pills do next to nothing. Skipping meals slows it down.

@losing ! | i keep losing weight without trying | im losing weight and i dont want to | im worried about losing weight | why am i losing weight | i was told i need to eat more | im losing too much weight
Eat a bit more at every meal and add a snack or two. If you're losing weight without meaning to, see a doctor soon, because that's worth checking. Losing weight isn't something to train through.

@discouraged | i feel like giving up | im discouraged | is it even worth it | i want to quit the gym | whats the point of going | i feel like a failure | im disappointed in myself | it feels pointless
Look back at your first logged workout, then at your last one. That gap is yours, and it only grows if you keep turning up. Make the next session small enough that you can't say no to it.
try: I only have 20 minutes today

@emergency | i have a family emergency | i was in a car accident | i need to go to hospital | someone in my family died | im going to a funeral | something bad happened | i had a car crash
That comes first. The plan will wait, and a week or two away costs you very little. If anyone needs medical help now, call your local emergency number.
try: Skip my next session

@headache ! | i have a headache | can i train with a headache | my head hurts | i get headaches when i lift | headache after training
Drink some water, eat something and give it half an hour. If it's still there, leave training for today. If it's sudden and severe, comes on during a lift, or you feel confused or can't see properly, get medical help now.

@stiff | my back is stiff | my neck is stiff | my shoulders feel tight | im really stiff today | my hips are tight | my hamstrings are tight
Stiffness on its own usually eases once you're warm. Do five easy minutes, then light sets through the full movement. If it turns into pain, stop and tell me where it hurts, and I'll change the plan.

@ask | can i ask you something | quick question | i have a question | i need some help | can you help me with something | i need advice
Go ahead. Ask about training, food, sleep, an exercise or your plan, or tell me what's going on and I'll change the plan.

@ready | lets do this | lets go | im ready | im so excited | im pumped for today | ready to train
Good. Press Start on your next session and do the first warm-up set. The rest follows from there.

@luck | wish me luck | i have a competition today | big match today | i have a meet tomorrow | its competition day
Good luck. Eat something you know agrees with you, warm up properly, and trust the work you've already done.

@adjust | can you change the weight | can we adjust the weight | the weight is wrong | change the weights | can we tweak the weight
Tell me "too heavy" or "too light", with the exercise if it's just one, and I'll change it. Or type your own number in the set, and I'll work from that next time.
try: Make my next session easier; Make my next session harder
`;

/* How to do each exercise: getting set, the movement, and the thing people get wrong. */
export const HOW = {
  'back-squat': 'Bar across your upper back, feet about shoulder width, toes slightly out. Breathe in, tighten your middle and sit down between your hips until your thighs are about level, then push the floor away. Heels stay down, and knees point the same way as your toes.',
  'front-squat': 'Rest the bar on the front of your shoulders with your elbows high. Sit straight down with your chest up, and drive up through your whole foot. If your elbows drop, it\'s too heavy.',
  'romanian-deadlift': 'Start standing, with the bar at your thighs. Push your hips back with soft knees and slide the bar down your legs until you feel a stretch behind your thighs. Stand up by squeezing your glutes, and keep your back flat.',
  'barbell-lunge': 'Bar on your back, take a long step, and drop your back knee almost to the floor. Push through your front heel to come back. Stay upright and find your balance before the next one.',
  'hip-thrust': 'Upper back on a bench, padded bar over your hips. Drive through your heels until you\'re level from shoulders to knees, squeeze for a second, then lower. Tuck your chin so your back doesn\'t arch.',
  'leg-press': 'Feet shoulder width in the middle of the plate. Lower it until your knees reach about a right angle, or deeper if your lower back stays on the pad. Push through your whole foot, and don\'t snap your knees straight.',
  'leg-curl': 'Line your knees up with the machine\'s hinge. Pull your heels in as far as they go, pause, then let the weight out slowly. Keep your hips on the pad.',
  'leg-extension': 'Knees in line with the hinge, back against the pad. Straighten your legs, pause for a second at the top and lower slowly. Stop if the front of your knee hurts.',
  'calf-raise': 'Balls of your feet on the edge. Drop your heels for a full stretch, pause, then rise as high as you can. No bouncing.',
  'goblet-squat': 'Hold one dumbbell upright against your chest. Sit down between your knees with your elbows inside them, then stand up. It\'s the easiest squat to learn.',
  'split-squat': 'One foot forward and the other behind you, on the floor or on a bench. Drop straight down until your front thigh is about level, then push up through the front heel. Finish one side, then swap.',
  'step-up': 'Put your whole foot on a bench or box about knee height. Push through that heel and stand up without springing off the back foot. Lower yourself slowly.',
  deadlift: 'Bar over the middle of your feet, shins almost touching it. Grip it, lift your chest, tighten your middle, and push the floor away with the bar against your legs. Stand tall, then lower it the same way. Your back keeps its shape the whole time.',
  'barbell-row': 'Bend forward with a flat back and soft knees. Pull the bar to your lower ribs, pause, then lower it slowly. If you have to jerk it, take weight off.',
  'power-clean': 'Learn this one with a coach if you can. Start like a deadlift, jump hard with straight arms, then whip your elbows under and catch the bar on your shoulders. Keep it light and fast.',
  'rack-pull': 'Set the bar on pins just below your knees. Stand up with it like the top half of a deadlift, with a flat back. It\'s easy to load too heavy, so don\'t.',
  'lat-pulldown': 'Hands a bit wider than your shoulders. Lean back slightly, pull the bar to the top of your chest with your elbows going down, and let it up slowly. No swinging.',
  'cable-row': 'Sit tall with soft knees. Pull the handle to your stomach, squeeze your shoulder blades together, then let your arms go long. Your back stays still.',
  'face-pull': 'Set the rope at face height. Pull it towards your forehead with your elbows high, and turn your hands back at the end. Light weight, slow reps.',
  'dumbbell-row': 'One hand and knee on a bench, back flat. Pull the dumbbell towards your hip, pause, and lower it all the way. Don\'t twist to lift more.',
  'pull-up': 'Hang with your palms facing away. Pull your elbows down to your sides until your chin clears the bar, then lower all the way. Can\'t do one yet? Use a band, or step up and take five seconds to lower.',
  'chin-up': 'Palms facing you, hands shoulder width. Pull until your chin is over the bar, then lower all the way. Can\'t do one yet? Step up and take five seconds to lower.',
  'inverted-row': 'Lie under a bar set at about waist height and hold it. Keep your body straight and pull your chest to the bar. Bend your knees to make it easier.',
  'bench-press': 'Pinch your shoulder blades together, feet flat on the floor. Lower the bar to the middle of your chest with your elbows about 45 degrees from your sides, then press it up and slightly back. Use the safety bars or a spotter.',
  'incline-bench-press': 'Set the bench to about 30 degrees. Shoulder blades back, lower the bar to your upper chest, then press straight up. Expect to use less than on the flat.',
  'close-grip-bench-press': 'Hands about shoulder width, not closer. Keep your elbows near your sides, lower to your lower chest and press up. It puts more on your triceps.',
  'dumbbell-bench-press': 'Sit with the dumbbells on your thighs and lie back with them. Lower them beside your chest with your elbows about 45 degrees out, then press up. Keep your shoulder blades pressed into the bench.',
  'dumbbell-fly': 'Lie with the dumbbells above you and a slight bend in your elbows. Open your arms until you feel a stretch, then bring them back as if you\'re hugging a tree. Keep it light.',
  'cable-fly': 'Stand between the cables, one foot forward, with a slight bend in your elbows. Bring your hands together in front of your chest, squeeze, and open slowly. Your arms move and your body doesn\'t.',
  'chest-press': 'Set the seat so the handles are level with the middle of your chest. Shoulder blades on the pad, press until your arms are almost straight, and come back slowly.',
  'push-up': 'Hands a bit wider than your shoulders, body in one straight line. Lower until your chest is just above the floor, then push up. Too hard? Put your hands on a bench. Too easy? Put your feet on one.',
  dip: 'Hold yourself up on the bars, lean forward a little and lower until your upper arms are about level. Push back up. Stop if the front of your shoulder hurts.',
  'overhead-press': 'Bar at your collarbones, hands just outside your shoulders. Squeeze your glutes, press straight up, and move your head through once the bar has passed it. Don\'t lean back.',
  'push-press': 'Set up like an overhead press. Dip your knees a little, drive up hard with your legs and finish with your arms. Keep your heels down until you drive.',
  'dumbbell-shoulder-press': 'Sit or stand with the dumbbells at ear height. Press until your arms are straight, then lower to your ears. Keep your ribs down so your back doesn\'t arch.',
  'lateral-raise': 'Keep a slight bend in your elbows. Lift the dumbbells out to the sides until they\'re level with your shoulders, then lower slowly. If you have to swing, go lighter.',
  'rear-delt-fly': 'Bend forward with a flat back. Lift the dumbbells out to the sides with soft elbows and squeeze your shoulder blades. Light and slow.',
  'barbell-curl': 'Elbows by your sides. Curl the bar up without moving your upper arms, then take two seconds to lower it. If you lean back, it\'s too heavy.',
  'skull-crusher': 'Lie down with the bar above your chest. Bend only your elbows to bring the bar to just behind your head, then straighten. Keep your elbows pointing up.',
  'dumbbell-curl': 'Elbows by your sides, palms turning up as you lift. Curl all the way up, lower all the way down, and don\'t swing.',
  'hammer-curl': 'Like a curl, with your thumbs pointing up the whole time. Keep your elbows still. It works the side of your arm and your forearm.',
  'triceps-pushdown': 'Pin your elbows to your sides. Push the rope or bar down until your arms are straight, pause, and come back slowly. Only your forearms move.',
  'cable-curl': 'Stand close to the cable with your elbows by your sides. Curl up, squeeze, and lower slowly without letting the weights touch down.',
  'hanging-leg-raise': 'Hang from a bar and lift your legs by curling your hips up, not by swinging. Lower slowly. Bend your knees to make it easier.',
  'sit-up': 'Knees bent, feet flat. Curl your ribs towards your hips and lower slowly. Don\'t pull on your neck.',
  'ab-wheel': 'Kneel, tighten your middle and squeeze your glutes. Roll out only as far as your back stays flat, then pull back. Start with short rolls.',
  'back-extension': 'Hips on the pad. Bend forward from the hips, then lift until your body is straight and no further. Squeeze your glutes at the top.',
  'cable-crunch': 'Kneel facing the cable with the rope by your head. Curl your ribs down towards your hips, pause, and come up slowly. Your hips stay still.',
  'pallof-press': 'Stand side-on to a cable and hold the handle at your chest. Press it straight out and don\'t let it turn you. Hold for two seconds. Finish one side, then swap.',
  'dumbbell-romanian-deadlift': 'Hold the dumbbells in front of your thighs. Push your hips back with soft knees and a flat back until you feel a stretch, then stand up. Keep the dumbbells close to your legs.',
  'dumbbell-lunge': 'A dumbbell in each hand. Take a long step, lower your back knee almost to the floor, and push back through the front heel. Stay upright.',
  'dumbbell-hip-thrust': 'Upper back on a bench, one dumbbell across your hips. Drive through your heels until you\'re level, squeeze for a second and lower.',
  'dumbbell-calf-raise': 'Hold a dumbbell and stand with the balls of your feet on a step. Drop your heels, pause, then rise as high as you can.',
  'bodyweight-squat': 'Feet shoulder width, arms out in front. Sit down as low as you can with your heels on the floor, then stand. Go slower, or pause at the bottom, to make it harder.',
  'reverse-lunge': 'Step backwards, lower your back knee almost to the floor, and push through the front heel to stand. It\'s kinder to your knees than stepping forward.',
  'glute-bridge': 'Lie on your back, knees bent and feet flat. Push your hips up until you\'re straight from shoulders to knees, squeeze for two seconds and lower.',
  'single-leg-glute-bridge': 'Like a glute bridge, with one leg in the air. Keep your hips level and push through the heel on the floor.',
  'single-leg-romanian-deadlift': 'Stand on one leg with a soft knee. Tip forward from the hip while the other leg goes back, until you\'re about level, then stand up. Touch a wall with one finger if you wobble.',
  'standing-calf-raise': 'Stand on the edge of a step. Drop your heels below it, pause, then rise as high as you can. Use one leg at a time once two gets easy.',
  'squat-jump': 'Squat about halfway down, jump as high as you can and land softly with bent knees. Get set again before each one. Stop when the jumps get lower.',
  'skater-jump': 'Jump sideways from one foot to the other and hold each landing for a second. Land softly, with your knee in line with your toes.',
  'assisted-pull-up': 'Set the help so you can just get your reps. Pull your elbows to your sides until your chin clears the bar, then lower all the way. Take a bit of help off over time.',
  'chest-supported-row': 'Chest on the pad. Pull the handles back until your elbows pass your body, squeeze, and lower slowly. Your chest stays on the pad.',
  'superman-pull': 'Lie face down with your arms stretched out. Lift your chest a little, pull your elbows to your sides and squeeze, then reach out again. Small and slow.',
  'reverse-snow-angel': 'Lie face down with your chest slightly up. Sweep your arms from above your head to your hips without touching the floor, and back.',
  'incline-dumbbell-press': 'Set the bench to about 30 degrees. Lower the dumbbells beside your upper chest, then press up. Keep your shoulder blades back.',
  'dumbbell-floor-press': 'Lie on the floor with your knees bent. Lower until your upper arms touch the floor, pause, then press up. It\'s gentle on your shoulders.',
  'incline-push-up': 'Hands on a bench or a sturdy table, body in a straight line. Lower your chest to the edge and push away. The lower the surface, the harder it gets.',
  'landmine-press': 'Wedge one end of the bar in a corner and hold the other at your shoulder. Press up and forward, reaching at the top. Keep your ribs down. Finish one side, then swap.',
  'pike-push-up': 'Hands and feet on the floor with your hips high, like an upside-down V. Lower your head towards the floor just in front of your hands, then push up.',
  'overhead-triceps-extension': 'Hold one dumbbell above your head with both hands. Bend your elbows to lower it behind your head, then straighten. Keep your elbows pointing up.',
  'close-grip-push-up': 'A push-up with your hands under your shoulders and your elbows close to your sides. Put your knees down if you need to.',
  'dead-bug': 'Lie on your back with your arms up and your knees bent above your hips. Lower the opposite arm and leg while your lower back stays flat on the floor, then swap. Breathe out as they go down.',
  'bird-dog': 'On your hands and knees, stretch out the opposite arm and leg until they\'re level. Hold for two seconds without twisting, then swap.',
  'side-plank-lift': 'Lie on your side, up on your elbow, feet together. Lift your hips until your body is straight, lower, and repeat. Bend your knees to make it easier.',
};

/* What each exercise works. Movements first, then the exercises that aren't covered by one. */
export const WORKS = {
  squat: 'your thighs and glutes, with your back and core holding you steady', hinge: 'the backs of your thighs, your glutes and your back', hinge2: 'your glutes and the backs of your thighs', single: 'your thighs and glutes, one side at a time', push: 'your chest, the fronts of your shoulders and your triceps', vpush: 'your shoulders and triceps', row: 'your upper back, lats and biceps', vpull: 'your lats, upper back and biceps', power: 'most of your body at once, for speed and power', quad: 'the fronts of your thighs', ham: 'the backs of your thighs', calf: 'your calves', side: 'the sides of your shoulders, which makes them look wider', rear: 'the backs of your shoulders and your upper back', biceps: 'your biceps, with some forearm', triceps: 'your triceps', chest: 'your chest', core: 'your core, which is the muscle all round your middle',
  'hip-thrust': 'mostly your glutes, with some of the backs of your thighs', 'dumbbell-hip-thrust': 'mostly your glutes', 'glute-bridge': 'your glutes', 'single-leg-glute-bridge': 'your glutes, one side at a time', 'leg-curl': 'the backs of your thighs', 'barbell-lunge': 'your thighs and glutes, one side at a time', 'rack-pull': 'your back, your glutes and your grip', 'close-grip-bench-press': 'your triceps and chest', 'chest-press': 'your chest, the fronts of your shoulders and your triceps', dip: 'your chest, triceps and the fronts of your shoulders', 'skull-crusher': 'your triceps', 'sit-up': 'the front of your core', 'ab-wheel': 'your whole core, very hard', 'back-extension': 'your lower back, your glutes and the backs of your thighs', 'cable-crunch': 'the front of your core', 'hanging-leg-raise': 'the front of your core and your hips', 'pallof-press': 'the sides of your core, which stop you twisting', 'side-plank-lift': 'the sides of your core', 'bird-dog': 'your lower back and core', 'front-squat': 'the fronts of your thighs most, with your glutes and upper back', 'face-pull': 'the backs of your shoulders and your upper back', 'dumbbell-fly': 'your chest', 'cable-fly': 'your chest', 'dumbbell-floor-press': 'your chest and triceps', 'chin-up': 'your lats and biceps', 'superman-pull': 'your upper and lower back',
};

/** Well-known exercises that aren't in the list: how people say them, and how to do them. */
export const OTHERS = {
  plank: [/ planks?(ing)? /, 'Plank: on your elbows and toes, with your body in one straight line. Squeeze your glutes and tighten your middle, and don\'t let your hips sag. Hold for 20 to 40 seconds, and stop when your hips drop.'],
  'side-plank': [/ side planks? /, 'Side plank: on one elbow, feet together, body in a straight line. Lift your hips and hold for 20 to 30 seconds. Bend your knees to make it easier, then swap sides.'],
  burpee: [/ burpees? /, 'Burpee: hands on the floor, step or jump your feet back, lower your chest, step your feet in again and jump up. Step instead of jumping to make it easier.'],
  climber: [/ mountain climbers? /, 'Mountain climber: start at the top of a push-up. Bring one knee towards your chest, then swap, as quickly as you can keep your hips level.'],
  twist: [/ russian twists? /, 'Russian twist: sit, lean back a little and lift your heels. Turn your shoulders from side to side with your middle tight. Go slowly, and leave it if your back complains.'],
  swing: [/ kettle ?bell swings? /, 'Kettlebell swing: push your hips back, swing the bell between your legs, then snap your hips forward so it floats up to chest height. Your arms only guide it, and your back stays flat.'],
  'box-jump': [/ box jumps? /, 'Box jump: stand close to a box, bend, jump and land softly with your whole foot on top. Stand up, then step down, don\'t jump. Pick a box you can land on without tucking your knees up.'],
  carry: [/ farmer'?s? (walks?|carr(y|ies)) /, 'Farmer\'s walk: hold a heavy weight in each hand and walk tall for 20 to 40 metres with short steps. It trains your grip, your upper back and your core.'],
  muscleup: [/ muscle ?-?ups? /, 'Muscle-up: get ten clean pull-ups and ten dips first. Then practise pulling the bar to your lower chest fast, and rolling your wrists over the top. Learn it on low rings or with a band.'],
  handstand: [/ hand ?stands? /, 'Handstand: practise against a wall. Walk your feet up with your belly facing it, push tall through your shoulders, and hold for 20 seconds. Learn to come down safely before you try it without the wall.'],
  jacks: [/ (jumping jacks?|star jumps?) /, 'Jumping jack: jump your feet out as your arms go up, then back together. Land softly. It\'s good for warming up.'],
  'wall-sit': [/ wall sits? /, 'Wall sit: back flat against a wall, slide down until your thighs are about level, and hold for 20 to 45 seconds.'],
  arnold: [/ arnold (press|presses) /, 'Arnold press: start with the dumbbells in front of your shoulders, palms facing you. Turn your palms forward as you press up, and back again as you lower.'],
  preacher: [/ preacher curls? /, 'Preacher curl: upper arms flat on the pad. Curl up, then lower slowly until your arms are nearly straight. Keep it light at the bottom.'],
  hack: [/ hack squats? /, 'Hack squat: shoulders and back against the pads, feet in the middle of the plate. Lower until your thighs are about level, then push through your whole foot.'],
  sumo: [/ sumo (deadlifts?|squats?) /, 'Sumo deadlift: feet wide with your toes turned out, hands inside your knees. Push your knees out, keep your chest up, and push the floor apart. It needs less from your back and more from your hips.'],
  goodmorning: [/ good morning exercises? | barbell good mornings? /, 'Good morning: bar on your back as for a squat. Push your hips back with soft knees until your chest is well forward, then stand up. Keep it light and your back flat.'],
  shrug: [/ shrugs? /, 'Shrug: hold the weights by your sides, lift your shoulders straight up towards your ears, pause, and lower slowly. Don\'t roll them.'],
  upright: [/ upright rows? /, 'Upright row: pull the bar up close to your body until your elbows are level with your shoulders, no higher. If it pinches your shoulders, do lateral raises instead.'],
  pecdeck: [/ pec ?deck | pec fl(y|ies|ys) machine /, 'Pec deck: set the seat so your elbows are level with your shoulders. Bring your arms together, squeeze, and open slowly.'],
  kickback: [/ (tricep|triceps) kick ?backs? /, 'Triceps kickback: bend forward with your elbow by your side. Straighten your arm behind you, pause, and bend it slowly. Use a light weight.'],
  abduction: [/ (hip )?(abduct\w*|adduct\w*) (machine)? ?/, 'Hip abduction and adduction machines: sit tall, move the pads slowly, and pause at the end. One works the outside of your hips and the other your inner thighs.'],
  skipping: [/ (skipping rope|jump rope|skip rope) /, 'Skipping: small jumps on the balls of your feet, turning the rope from your wrists. Start with 30 seconds on and 30 off, ten times.'],
};
