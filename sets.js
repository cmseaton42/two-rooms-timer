/* Character sets. Role data is paraphrased from the publisher's rulebook and character guide.
   pairs: one red + one blue card each. blue/red/grey: single cards. */
const ROLES = {
  President:{t:'b',d:'Blue wins if the President ends the game away from the Bomber.'},
  Bomber:{t:'r',d:'Red wins if the Bomber ends the game in the President’s room.'},
  Doctor:{t:'b',d:'The President must card share with the Doctor, or Blue can’t win.'},
  Engineer:{t:'r',d:'The Bomber must card share with the Engineer, or Red can’t win.'},
  Nurse:{t:'b',d:'Stands in for the Doctor if the Doctor is the buried card.'},
  Tinkerer:{t:'r',d:'Stands in for the Engineer if the Engineer is the buried card.'},
  "President’s Daughter":{t:'b',d:'Becomes the President if the President is the buried card.'},
  Martyr:{t:'r',d:'Becomes the Bomber if the Bomber is the buried card.'},
  "Tuesday Knight":{t:'b',d:'Card share with the Bomber and the game ends at once. Everyone in that room dies except the President, so Blue wins.'},
  "Dr. Boom":{t:'r',d:'Card share with the President and the game ends at once. Everyone in that room dies, so Red wins.'},
  "Blue Team":{t:'b',d:'No power. Help keep the President safe.'},
  "Red Team":{t:'r',d:'No power. Help get the Bomber to the President.'},
  Spy:{d:'Looks like the other team. The red Spy’s card is blue, and the blue Spy’s card is red.'},
  "Coy Boy":{d:'Can only color share, unless a power forces a card share.'},
  "Shy Guy":{d:'Can’t show any part of the card to anyone.'},
  Negotiator:{d:'Can only card share. No color shares and no one-way reveals.'},
  Criminal:{d:'Card share with a Criminal and you become shy: no more showing your card.'},
  Thug:{d:'Card share with a Thug and you become coy: color shares only.'},
  Psychologist:{d:'Can privately show their card to a shy, coy or paranoid player to cure them.'},
  Immunologist:{d:'Immune to every power and condition.'},
  Ambassador:{d:'Card is face up all game. Walks freely between rooms, can’t vote, is never a hostage and doesn’t count toward your player count.'},
  Dealer:{d:'Card share with a Dealer and you become foolish: you can’t refuse a card share or a color share.'},
  Enforcer:{d:'Once per round, forces two other players to card share with each other.'},
  Agent:{d:'Once per round, forces one player to card share with them.'},
  Mayor:{d:'In a room with an even number of players, reveals publicly to make their vote for a new leader count twice.'},
  Usurper:{d:'Once per game, reveals publicly to become the leader on the spot. Not in the last round, and the card stays face up after.'},
  Medic:{d:'Card share with a Medic and all your conditions are removed.'},
  Gambler:{t:'g',d:'Before the big reveal, guesses whether Red, Blue or neither won. Wins if right.',e:'Gambler: say who you think won, Red, Blue or neither.',first:2},
  Sniper:{t:'g',d:'Shoots one player at the end. Wins by hitting the Target.',e:'Sniper: name who you shoot, in either room. You win if it’s the Target.',first:3},
  Target:{t:'g',d:'Wins if the Sniper doesn’t shoot them.',e:'Target wins if they weren’t shot.'},
  Decoy:{t:'g',d:'Wins if the Sniper shoots them.',e:'Decoy wins if they were shot.'},
  Intern:{t:'g',d:'Wins by ending in the President’s room.',e:'Intern wins if they’re with the President.'},
  Rival:{t:'g',d:'Wins by ending away from the President.',e:'Rival wins if they’re away from the President.'},
  Victim:{t:'g',d:'Wins by ending in the Bomber’s room.',e:'Victim wins if they’re with the Bomber.'},
  Survivor:{t:'g',d:'Wins by ending away from the Bomber.',e:'Survivor wins if they’re away from the Bomber.'},
  Ahab:{t:'g',d:'Wins if Moby ends with the Bomber and Ahab doesn’t.',e:'Ahab wins if Moby is with the Bomber and Ahab isn’t. Flip it for Moby.'},
  Moby:{t:'g',d:'Wins if Ahab ends with the Bomber and Moby doesn’t.'},
  Wife:{t:'g',d:'Wins if she ends with the President and the Mistress doesn’t.',e:'Wife wins if she’s with the President and the Mistress isn’t. Flip it for the Mistress.'},
  Mistress:{t:'g',d:'Wins if she ends with the President and the Wife doesn’t.'},
  Cupid:{t:'r',d:'Once per game, makes two players fall in love. They must end in the same room.',e:'Cupid’s couple must be in the same room, or they both lose.'},
  Eris:{t:'b',d:'Once per game, makes two players hate each other. They must end in different rooms.',e:'Eris’s pair must be in different rooms, or they both lose.'},
  MI6:{t:'g',d:'Wins by card sharing with both the President and the Bomber.',e:'MI6 wins if they card shared with both the President and the Bomber.'},
  "Hot Potato":{t:'g',d:'Swaps cards with anyone who shares with them. Whoever holds it at the end loses.',e:'Whoever holds the Hot Potato loses.'},
  "Nuclear Tyrant":{t:'g',d:'Wins alone if neither the President nor the Bomber card shares with them.',e:'Nuclear Tyrant wins alone unless the President or the Bomber card shared with them.'},
  Agoraphobe:{t:'g',d:'Wins by never leaving their first room.',e:'Agoraphobe wins if they never changed rooms.'},
  Romeo:{t:'g',d:'Wins if Romeo, Juliet and the Bomber all end in the same room.',e:'Romeo and Juliet win if they’re both with the Bomber.'},
  Juliet:{t:'g',d:'Wins if Juliet, Romeo and the Bomber all end in the same room.'},
  Butler:{t:'g',d:'Wins if the Butler, the Maid and the President all end in the same room.',e:'Butler and Maid win if they’re both with the President.'},
  Maid:{t:'g',d:'Wins if the Maid, the Butler and the President all end in the same room.'},
  Leprechaun:{t:'z',d:'Swaps cards with anyone who card shares or color shares with them. Whoever holds it at the end wins. The Leprechaun can’t refuse a share, and you can only be it once per game.',e:'Whoever holds the Leprechaun wins.'},
  "Private Eye":{t:'g',d:'Wins by naming the buried card at the end. Only works if you bury a card.',e:'Private Eye: name the buried card before anyone turns it over. You win if you’re right.',first:1},
  Angel:{d:'Must always tell the truth out loud.'},
  Demon:{d:'Must always lie out loud.'},
  Mime:{d:'Must try not to make a sound all game.'},
  Mummy:{d:'Card share with a Mummy and you’re cursed: you have to stay quiet.'},
  Paranoid:{d:'Can only card share, and only once all game.'},
  Security:{d:'Once per game, reveals publicly to stop one player being sent as a hostage that round. The card stays face up after.'},
  Anarchist:{t:'g',d:'Wins if their vote helped replace a leader in most of the rounds.',e:'Anarchist wins if their vote helped replace a leader in most rounds.'},
  Blind:{d:'Must try to keep their eyes closed all game.'},
  "Bomb-Bot":{t:'g',d:'Wins by ending in the Bomber’s room, away from the President.',e:'Bomb-Bot wins if they’re with the Bomber and the President isn’t.'},
  Bouncer:{d:'In a room with more players than the other, can privately show their card to someone and send them to the other room. Not in the last round.'},
  Clone:{t:'g',d:'Wins if the first player they share with wins. Loses if they never share.',e:'Clone wins if the first player they shared with won.'},
  Clown:{d:'Must try to smile all game.'},
  Conman:{d:'When someone agrees to color share with them, both players have to show their full cards instead.'},
  Mastermind:{t:'g',d:'Wins by being a room’s leader at the end, after leading the other room at some point.',e:'Mastermind wins if they’re leading a room now and led the other room earlier.'},
  Minion:{t:'g',d:'Wins if no leader is ever replaced in the room they’re in.',e:'Minion wins if no leader was ever replaced in a room they were in.'},
  Paparazzo:{d:'Must try to stop anyone having a private conversation, without touching people.'},
  Queen:{t:'g',d:'Wins by ending away from both the President and the Bomber.',e:'Queen wins if neither the President nor the Bomber is in her room.'},
  Robot:{t:'g',d:'Wins if the first player they share with loses. Loses if they never share.',e:'Robot wins if the first player they shared with lost.'},
  Traveler:{t:'g',d:'Wins by being sent to the other room as a hostage in most of the rounds.',e:'Traveler wins if they were a hostage in most rounds.'},
  Drunk:{t:'p',d:'In the last round, swaps their card for a “sober” card that was set aside at the start, and becomes that character.'},
  Zombie:{t:'z',d:'Card share or color share with a Zombie and you join Team Zombie.',e:'Zombies win if every living player is a zombie.'},
};
const PB={blue:['President'],red:['Bomber']};
const NOCOLOR='No color sharing in this set, whatever your group size.';
/* page: page of the version 4.0 rulebook where the list is printed.
   printed: minimum players as printed (6 is the rulebook's default for tutorial sets).
   optional: pairs the rulebook marks optional, added when there are enough players.
   noTeam: the printed list has no Blue Team or Red Team cards. */
const SETS=[
 {id:'first',name:'The Basic Game',stars:1,min:6,max:17,printed:6,src:'Rulebook, basic game',...PB,
  why:'The game in its simplest form. Start here if anyone is new.',tip:''},
 {id:'thirty',name:'My First 30 Player Game',stars:1,min:6,max:30,printed:6,src:'Publisher’s website',url:'https://www.tuesdayknightgames.com/pages/two-rooms-and-a-boom-music-playsets',...PB,
  steps:[[16,['Angel']],[18,['Mime']],[20,['Paparazzo']],[22,['Clown']],[24,['Demon']],[26,['President’s Daughter b','Martyr r']],[28,['Nurse b','Tinkerer r']]],
  why:'A first game for any size of group, using only the cards in one box. Simple acting roles join as the group grows.',tip:'Nothing is buried, so the President’s Daughter, Martyr, Nurse and Tinkerer just play as ordinary team members.'},
 {id:'cardshare',name:'My First Card Share',stars:1,min:6,max:30,printed:6,src:'Rulebook p. 13',...PB,pairs:['Negotiator'],
  why:'Teaches card sharing: two players show each other their full cards at the same time.',tip:NOCOLOR},
 {id:'doctor',name:'Fun with Card Sharing',stars:2,min:6,max:18,printed:6,src:'Rulebook p. 14',blue:['President','Doctor'],red:['Bomber','Engineer'],
  why:'Gives the President and the Bomber someone to find, so nobody can just hide.',tip:NOCOLOR+' Both teams can lose, so say that before you start.'},
 {id:'acting',name:'My First Acting',stars:2,min:6,max:23,printed:6,src:'Rulebook p. 15',...PB,pairs:['Paparazzo','Mime'],steps:[[7,['Angel']]],
  why:'Silly roles that only change how you behave. Good for warming up a new group.',tip:'Angels join with 8 or more players.'},
 {id:'color',name:'Fun with Color Sharing',stars:2,min:11,max:20,src:'Rulebook p. 15',...PB,pairs:['Coy Boy','Spy'],
  why:'Teaches color sharing, then makes you doubt it. Spies show the wrong color.',tip:'The publisher only allows color sharing with 11 or more players, so this starts at 11.'},
 {id:'standard',name:'The Standard',stars:2,min:7,max:20,printed:7,bury:1,src:'Rulebook p. 22',blue:['President','Doctor','President’s Daughter','Nurse'],red:['Bomber','Engineer','Martyr','Tinkerer'],
  why:'The rulebook’s everyday set. One card stays hidden, and backups cover the key roles.',tip:'Burying a card is the rulebook’s suggestion. This list includes it.'},

 {id:'firstbury',name:'My First Bury',stars:2.5,min:9,max:23,printed:9,bury:1,src:'Publisher’s website',url:'https://www.tuesdayknightgames.com/pages/two-rooms-and-a-boom-music-playsets',blue:['President','Doctor','President’s Daughter','Nurse'],red:['Bomber','Engineer','Martyr','Tinkerer'],grey:['Private Eye'],
  why:'One card stays hidden, and the Private Eye wins by working out which one.',tip:''},

 {id:'lovehate',name:'6 Player Game of Love & Hate',stars:3,min:6,max:6,printed:6,src:'Rulebook p. 21',...PB,grey:['Ahab','Moby','Wife','Mistress'],
  why:'Made for exactly six. Everyone has a rival and there are no filler roles.',tip:'Read all six goals aloud before you deal.'},
 {id:'firstcolor',name:'My First Color Share',stars:3,min:11,max:25,printed:11,src:'Publisher’s website',url:'https://www.tuesdayknightgames.com/pages/two-rooms-and-a-boom-music-playsets',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Coy Boy','Negotiator','Spy'],
  why:'Mixes people who can only show a color with people who can only show a full card.',tip:'Before you start, make sure everyone knows the difference between a color share and a card share.'},
 {id:'condition',name:'My First Condition',stars:3.5,min:14,max:29,src:'Publisher’s website',url:'https://www.tuesdayknightgames.com/pages/two-rooms-and-a-boom-music-playsets',...PB,pairs:['Coy Boy','Criminal','Negotiator','Psychologist','Shy Guy','Spy'],
  why:'Shows how conditions work: some limits you start with, some you catch, and some can be cured.',tip:'The website says 11 to 29 players, but its own list is 14 cards, so this starts at 14.'},
 {id:'firstgrey',name:'My First Grey Game',stars:3.5,min:12,max:27,printed:12,odd:'MI6',src:'Publisher’s website',url:'https://www.tuesdayknightgames.com/pages/two-rooms-and-a-boom-music-playsets',...PB,pairs:['Coy Boy','Spy','Negotiator'],grey:['Intern','Rival','Survivor','Victim'],
  why:'Four grey players who each want a different room, plus Spies to muddy the water.',tip:'With an odd number of players, MI6 joins instead of the Gambler.'},
 {id:'sudden',name:'Sudden Death Card Sharing',stars:3,min:6,max:14,printed:6,src:'Rulebook p. 14',blue:['President','Doctor','Tuesday Knight'],red:['Bomber','Engineer','Dr. Boom'],
  why:'The wrong card share ends the game on the spot. Great for small, bold groups.',tip:NOCOLOR+' With six players, this is also the “6 Player Instant Death” set on page 21.'},
 {id:'grey',name:'Grey-duation',stars:3,min:7,max:17,printed:7,src:'Rulebook p. 17',...PB,grey:['Sniper','Target','Decoy','Victim','Intern'],
  why:'Introduces grey roles: players with their own goals who aren’t on either team.',tip:'Never bury the Sniper, Target or Decoy. They need each other.'},
 {id:'second',name:'The Second Game',stars:3.5,min:10,max:22,fan:1,src:'Fan made',url:'https://boardgamegeek.com/thread/982550/how-i-introduce-2r1b-to-a-new-group',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Shy Guy','Criminal','Psychologist'],
  why:'A BoardGameGeek host’s follow-up for new groups. Sharing can silence you, and someone can cure it.',tip:'If you card share with a Criminal, you’re shy from then on.'},
 {id:'valentine',name:'Valentine’s Day',stars:3.5,min:12,max:18,printed:12,src:'Rulebook p. 23',blue:['President','Eris'],red:['Bomber','Cupid'],grey:['Ahab','Moby','Wife','Mistress','Rival','Intern','Survivor','Victim'],
  why:'Couples, rivals and grudges. Each goal is easy, but together they pull the rooms apart.',tip:'Most of these players don’t care who wins. Make deals.'},

 {id:'infection',name:'Arbitrary Infection',stars:4,min:11,max:20,printed:11,bury:1,src:'Rulebook p. 25',blue:['President','Doctor','President’s Daughter','Nurse'],red:['Bomber','Engineer','Martyr','Tinkerer'],grey:['Agoraphobe'],green:['Zombie'],
  why:'The Standard with a Zombie loose in it. You have to share, and sharing can infect you.',tip:'You must bury a card. Play The Standard first.'},
 {id:'bipolar',name:'Bipolar',stars:4,min:12,max:20,printed:12,noTeam:1,src:'Rulebook p. 23',...PB,pairs:['Criminal','Enforcer','Psychologist','Dealer'],grey:['Nuclear Tyrant','Hot Potato'],
  why:'Forced shares, card swaps and a Tyrant who can beat everybody.',tip:'The Tyrant can’t refuse a share. Find them early. The newer guide in your box warns against mixing the Nuclear Tyrant with Criminals or the Hot Potato, so expect some chaos.'},
 {id:'antitrust',name:'Antitrust',stars:4.5,min:13,max:22,printed:13,src:'Rulebook p. 23',...PB,pairs:['Criminal','Immunologist','Ambassador','Spy','Coy Boy'],grey:['Hot Potato'],
  why:'Nothing you see is safe to believe, and Ambassadors carry news between rooms.',tip:'Ambassadors announce themselves as soon as the cards are dealt.'},
 {id:'bashful',name:'Bashful Bash',stars:4.5,min:16,max:26,printed:14,src:'Rulebook p. 24',...PB,pairs:['Shy Guy','Coy Boy','Spy','Negotiator','Criminal','Thug','Psychologist'],
  why:'Almost everyone has a limit on what they can show, so bluffing wins it.',tip:'The rulebook prints “at least 14”, but its own list is 16 cards, so this starts at 16.'},
 {id:'coverup',name:'The Cover-up',stars:5,min:16,max:30,printed:16,noTeam:1,src:'Rulebook p. 25',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Coy Boy','Enforcer','Immunologist','Mayor','Spy','Usurper'],optional:['Medic'],
  why:'A fight over who leads each room. The best choice for a big, experienced group.',tip:'Medics are optional in the rulebook. They join here at 18 players.'},

 /* Fan made. min is the player count the layout was posted or played with. */
 {id:'smalltown',name:'Small Town Rally',stars:3.5,min:8,max:16,fan:1,src:'Fan made',url:'https://boardgamegeek.com/thread/1101708/great-role-recommendations-for-6-8-players',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Mayor','Security'],
  why:'A small-group fight over votes and hostages, from a BoardGameGeek thread on 6 to 8 player games.',tip:'The person who posted it hadn’t playtested it yet.'},
 {id:'messages',name:'Love & Hate with Messages',stars:3,min:8,max:14,fan:1,src:'Fan made',url:'https://boardgamegeek.com/thread/1101708/great-role-recommendations-for-6-8-players',...PB,pairs:['Ambassador'],grey:['Ahab','Moby','Wife','Mistress'],
  why:'The 6 player Love & Hate game, plus two Ambassadors carrying messages between rooms.',tip:'The character guide says Ambassadors work best with 11 or more players.'},
 {id:'favorites',name:'Crowd Favorites',stars:5,min:12,max:27,fan:1,src:'Player favorites',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Spy','Shy Guy','Angel','Demon'],green:['Drunk'],
  why:'The characters that reviewers and players praise most, all in one game. Put together for this app, not taken from one source.',tip:'Best at 13, when the Gambler joins too. Everyone gets a special character.'},
 {id:'crown',name:'Crown and Countdown',stars:4,min:13,max:23,fan:1,src:'Fan made',url:'https://boardgamegeek.com/wiki/page/TwoRoomsAndABoom_PBF',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Spy','Mayor','Coy Boy'],grey:['Bomb-Bot','Queen'],
  why:'A Bomb-Bot chasing the Bomber and a Queen avoiding everyone. From forum game 102, won by Red, the Queen and the Gambler.',tip:'The name is this app’s own.'},
 {id:'tyrant',name:'Tyrant’s Table',stars:5,min:14,max:20,fan:1,src:'Fan made',url:'https://boardgamegeek.com/wiki/page/TwoRoomsAndABoom_PBF',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Security','Negotiator'],grey:['Ahab','Moby','Wife','Mistress','MI6','Nuclear Tyrant'],
  why:'Six players with their own goals, and a Tyrant hoping to be ignored. From forum game 34, which the Nuclear Tyrant won.',tip:'The name is this app’s own.'},
 {id:'corners',name:'Four Corners',stars:4.5,min:16,max:24,fan:1,src:'Fan made',url:'https://boardgamegeek.com/wiki/page/TwoRoomsAndABoom_PBF',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Negotiator','Shy Guy','Dealer'],grey:['Intern','Victim','Survivor','Rival'],
  why:'Four grey players who each want a different room. From forum game 17, which Blue won.',tip:'The name is this app’s own.'},
 {id:'crossed',name:'Star-Crossed',stars:5,min:17,max:24,fan:1,src:'Fan made',url:'https://boardgamegeek.com/wiki/page/TwoRoomsAndABoom_PBF',blue:['President','Eris'],red:['Bomber','Cupid'],pairs:['Mummy','Thug','Negotiator','Spy'],grey:['Romeo','Juliet','Butler','Maid','MI6'],
  why:'Couples everywhere, with Cupid and Eris making more trouble. From forum game 43, won by Blue and both couples.',tip:'The name is this app’s own.'},
 {id:'fullhouse',name:'Full House',stars:5,min:20,max:28,fan:1,src:'Fan made',url:'https://boardgamegeek.com/wiki/page/TwoRoomsAndABoom_PBF',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Negotiator','Shy Guy','Psychologist','Spy'],grey:['Intern','Rival','Victim','Survivor'],
  why:'A big mix of sharing limits and grey goals. From forum game 38, won by Blue and the Rival.',tip:'The name is this app’s own.'},
];

/* Add-ons: small groups of cards that can go into any layout.
   g: tab. w: how much harder it makes the game, in stars. Half for one simple rule or goal, a full star for powers and surprises. Card endings b, r, g, z are the card's side.
   big: weak with 10 or fewer players. goes/tip: a companion and why. not: characters it clashes with.
   Clashes, companions and player notes come from the character guide in the Classic box. Weights are this app's own judgment. */
const TABS=[['linked','Linked'],['goals','Own goals'],['wild','Wild cards'],['roles','Special roles']];
const EVEN=(a,b)=>`${a} can tilt the game toward one team. Adding ${b} evens it out.`;
const ADDONS=[
 {id:'romeo',g:'linked',w:.5,name:'Romeo and Juliet',cards:['Romeo g','Juliet g'],d:'They win by ending up together in the Bomber’s room.',goes:'butler',tip:'Romeo and Juliet can help Red. With 15 or more players, add the Butler and Maid to balance them.'},
 {id:'sniper',g:'linked',w:1,name:'Sniper, Target and Decoy',cards:['Sniper g','Target g','Decoy g'],d:'The Sniper takes one shot at the end and hopes it hits the Target.',not:['Hot Potato','Leprechaun','Dr. Boom','Tuesday Knight']},
 {id:'butler',g:'linked',w:.5,name:'Butler and Maid',cards:['Butler g','Maid g'],d:'They win by ending up together in the President’s room.',goes:'romeo',tip:'The Butler and Maid can help Blue. With 15 or more players, add Romeo and Juliet to balance them.'},
 {id:'ahab',g:'linked',w:.5,name:'Ahab and Moby',cards:['Ahab g','Moby g'],d:'Each wants the other stuck with the Bomber.',goes:'wife',tip:EVEN('Ahab and Moby','the Wife and Mistress')},
 {id:'wife',g:'linked',w:.5,name:'Wife and Mistress',cards:['Wife g','Mistress g'],d:'Each wants to be with the President without the other.',goes:'ahab',tip:EVEN('The Wife and Mistress','Ahab and Moby')},
 {id:'queen',g:'linked',w:.5,name:'Bomb-Bot and Queen',cards:['Bomb-Bot g','Queen g'],d:'The Bomb-Bot wants the Bomber but not the President. The Queen wants neither.'},

 {id:'intern',g:'goals',w:.5,name:'Intern and Victim',cards:['Intern g','Victim g'],d:'The Intern chases the President. The Victim chases the Bomber.'},
 {id:'rival',g:'goals',w:.5,name:'Rival and Survivor',cards:['Rival g','Survivor g'],d:'The Rival avoids the President. The Survivor avoids the Bomber.'},
 {id:'mi6',g:'goals',w:.5,name:'MI6',cards:['MI6 g'],d:'Must card share with both the President and the Bomber.'},
 {id:'agoraphobe',g:'goals',w:.5,name:'Agoraphobe',cards:['Agoraphobe g'],d:'Wins by never leaving their first room.',not:['Bouncer']},
 {id:'traveler',g:'goals',w:.5,name:'Traveler',cards:['Traveler g'],d:'Wins by being a hostage in most rounds.',goes:'agoraphobe',tip:'The Traveler works best with the Agoraphobe, who wants the opposite.'},
 {id:'clone',g:'goals',w:1,name:'Clone and Robot',cards:['Clone g','Robot g'],d:'The first person they share with decides it. The Clone needs that player to win. The Robot needs them to lose.'},
 {id:'anarchist',g:'goals',w:.5,name:'Anarchist and Minion',cards:['Anarchist g','Minion g'],d:'The Anarchist wants leaders replaced. The Minion wants them to stay.'},
 {id:'mastermind',g:'goals',w:.5,name:'Mastermind',cards:['Mastermind g'],d:'Has to lead both rooms, one after the other.',not:['Criminal']},
 {id:'tyrant',g:'goals',w:1,name:'Nuclear Tyrant',cards:['Nuclear Tyrant g'],d:'Beats everyone if the President and the Bomber never card share with them.',not:['Criminal','Hot Potato','Leprechaun']},

 {id:'cupid',g:'wild',w:1,name:'Cupid and Eris',cards:['Cupid r','Eris b'],d:'One makes two players fall in love. The other makes two players hate each other.'},
 {id:'sudden',g:'wild',w:1,name:'Tuesday Knight and Dr. Boom',cards:['Tuesday Knight b','Dr. Boom r'],d:'One wrong card share ends the game on the spot.',not:['Sniper','Private Eye']},
 {id:'potato',g:'wild',w:1,name:'Hot Potato',cards:['Hot Potato g'],d:'Share with it and you swap cards. Don’t be holding it at the end.',not:['Nuclear Tyrant','Leprechaun','Dealer','Sniper']},
 {id:'leprechaun',g:'wild',w:1,name:'Leprechaun',cards:['Leprechaun z'],d:'Share with it and you swap cards. You want to be holding it at the end.',not:['Nuclear Tyrant','Hot Potato','Sniper']},
 {id:'zombie',g:'wild',w:1,name:'Zombie',cards:['Zombie z'],d:'Anyone who shares with a Zombie joins the Zombies.',not:['Medic','Immunologist','Criminal']},
 {id:'drunk',g:'wild',w:1,name:'Drunk',cards:['Drunk z'],d:'Swaps into a mystery character for the last round. Uses one extra card.'},

 {id:'doctor',g:'roles',w:1,name:'Doctor and Engineer',cards:['Doctor b','Engineer r'],bury:['Nurse b','Tinkerer r'],d:'The President and the Bomber each have someone they must card share with.'},
 {id:'spies',g:'roles',w:0.5,name:'Spies',cards:['Spy b','Spy r'],d:'Each one’s card shows the other team’s color.',big:1,goes:'coy',tip:'Spies work best with Coy Boys, because everyone has a reason to color share.'},
 {id:'coy',g:'roles',w:0.5,name:'Coy Boys',cards:['Coy Boy b','Coy Boy r'],d:'They can only color share.',big:1},
 {id:'shy',g:'roles',w:0.5,name:'Shy Guys',cards:['Shy Guy b','Shy Guy r'],d:'They can’t show anyone their card.'},
 {id:'negotiator',g:'roles',w:0.5,name:'Negotiators',cards:['Negotiator b','Negotiator r'],d:'They can only card share.',big:1},
 {id:'criminal',g:'roles',w:0.5,name:'Criminals',cards:['Criminal b','Criminal r'],d:'Card share with one and you can’t show your card anymore.',goes:'psych',tip:'Criminals work best with Psychologists, who can undo the damage.',not:['Private Eye','Nuclear Tyrant','Zombie','Mastermind']},
 {id:'thug',g:'roles',w:0.5,name:'Thugs',cards:['Thug b','Thug r'],d:'Card share with one and you can only color share.',big:1,not:['Private Eye'],goes:'psych',tip:'Thugs work best with Psychologists, who can undo the damage.'},
 {id:'psych',g:'roles',w:0.5,name:'Psychologists',cards:['Psychologist b','Psychologist r'],d:'They can cure players who are shy or coy.'},
 {id:'dealer',g:'roles',w:0.5,name:'Dealers',cards:['Dealer b','Dealer r'],d:'Card share with one and you can’t refuse a share anymore.',not:['Hot Potato']},
 {id:'immune',g:'roles',w:0.5,name:'Immunologists',cards:['Immunologist b','Immunologist r'],d:'Nothing affects them.',not:['Zombie']},
 {id:'ambassador',g:'roles',w:1,name:'Ambassadors',cards:['Ambassador b','Ambassador r'],d:'Face up all game, and free to walk between rooms.',big:1},
 {id:'agent',g:'roles',w:1,name:'Agents',cards:['Agent b','Agent r'],d:'Once per round, they force someone to card share with them.',big:1},
 {id:'enforcer',g:'roles',w:1,name:'Enforcers',cards:['Enforcer b','Enforcer r'],d:'Once per round, they force two other players to card share.',big:1},
 {id:'mayor',g:'roles',w:0.5,name:'Mayors',cards:['Mayor b','Mayor r'],d:'They can reveal themselves to make their vote count twice.'},
 {id:'usurper',g:'roles',w:0.5,name:'Usurpers',cards:['Usurper b','Usurper r'],d:'Once per game, they can take over as leader.'},
 {id:'security',g:'roles',w:1,name:'Security',cards:['Security b','Security r'],d:'Once per game, they stop a player being sent as a hostage.'},
 {id:'angel',g:'roles',w:0.5,name:'Angels',cards:['Angel b','Angel r'],d:'They must always tell the truth.'},
 {id:'demon',g:'roles',w:1,name:'Demons',cards:['Demon b','Demon r'],d:'They must always lie, which is harder than it sounds.'},
 {id:'mime',g:'roles',w:0.5,name:'Mimes',cards:['Mime b','Mime r'],d:'They try to stay silent all game.'},
 {id:'clown',g:'roles',w:0.5,name:'Clowns',cards:['Clown b','Clown r'],d:'They have to keep smiling.'},
 {id:'paparazzo',g:'roles',w:0.5,name:'Paparazzi',cards:['Paparazzo b','Paparazzo r'],d:'They ruin every private conversation.'},
 {id:'blind',g:'roles',w:0.5,name:'Blinds',cards:['Blind b','Blind r'],d:'They play with their eyes closed. Clear the floor and help them between rooms.',not:['Mummy']},
 {id:'conman',g:'roles',w:0.5,name:'Conmen',cards:['Conman b','Conman r'],d:'Agree to a color share and you have to show your whole card.',big:1},
 {id:'bouncer',g:'roles',w:1,name:'Bouncers',cards:['Bouncer b','Bouncer r'],d:'They throw people out of the fuller room. Best with an odd number of players.',not:['Agoraphobe']},
 {id:'mummy',g:'roles',w:0.5,name:'Mummies',cards:['Mummy b','Mummy r'],d:'Card share with one and you have to stay quiet.',not:['Blind']},
 {id:'medic',g:'roles',w:0.5,name:'Medics',cards:['Medic b','Medic r'],d:'They clear conditions, so add them with Criminals, Thugs, Dealers or Mummies.',not:['Zombie']},
 {id:'paranoid',g:'roles',w:0.5,name:'Paranoids',cards:['Paranoid b','Paranoid r'],d:'They can card share only once all game.'},
];
// The first character already in the layout that this add-on clashes with, if any.
const clash=(s,a)=>(a.not||[]).find(n=>[...s.blue,...s.red,...(s.pairs||[]),...(s.optional||[]),...(s.grey||[]),...(s.green||[])].includes(n));
// The cards an add-on would bring that this layout doesn't already have, as [name, side].
function addCards(s,a){
  const side={b:[...s.blue,...(s.pairs||[])],r:[...s.red,...(s.pairs||[])],g:s.grey||[],z:s.green||[]};
  return [...a.cards,...(s.bury&&a.bury||[])].map(c=>[c.slice(0,-2),c.slice(-1)]).filter(([n,c])=>!side[c].includes(n));
}
function withAdds(s,ids){
  let o={...s,blue:[...s.blue],red:[...s.red],grey:[...(s.grey||[])],green:[...(s.green||[])],added:[],adds:[],base:s.stars};let w=0;
  ADDONS.filter(a=>(ids||[]).includes(a.id)).forEach(a=>{
    const c=addCards(o,a);if(!c.length)return;
    c.forEach(([n,t])=>{({b:o.blue,r:o.red,g:o.grey,z:o.green})[t].push(n);o.added.push(n+' '+t)});o.adds.push(a.id);w+=a.w});
  o.stars=Math.min(5,s.stars+w);
  if(!o.adds.length)return o;
  const named=o.blue.length+o.red.length+2*(o.pairs||[]).length+o.grey.length+o.green.length-(o.bury?1:0)-drunk(o);
  o.min=Math.max(s.min,named);o.max=s.min===s.max?o.min:Math.max(s.max,o.min);
  return o;
}
const drunk=s=>(s.green||[]).includes('Drunk')?1:0; // the Drunk needs one extra card, the "sober" one
/* Exact cards for n players: named cards, then team cards to even the sides, then a Gambler if one seat is left. */
function buildDeck(s,n){
  const total=n+(s.bury?1:0)+drunk(s);
  const b=[...s.blue],r=[...s.red],g=[...(s.grey||[])],z=[...(s.green||[])];
  (s.pairs||[]).forEach(p=>{b.push(p);r.push(p)});
  let left=total-b.length-r.length-g.length-z.length,tb=0,tr=0;
  if(left<0) return null;
  (s.optional||[]).forEach(p=>{if(left>=2&&!b.includes(p)){b.push(p);r.push(p);left-=2}});
  (s.steps||[]).forEach(([over,c])=>{
    const add=c.flatMap(x=>/ [br]$/.test(x)?[x]:[x+' b',x+' r']).filter(x=>!(x.endsWith(' b')?b:r).includes(x.slice(0,-2)));
    if(n>over&&left>=add.length)add.forEach(x=>{(x.endsWith(' b')?b:r).push(x.slice(0,-2));left--})});
  const gap=Math.min(left,Math.abs(b.length-r.length));
  if(b.length<r.length)tb=gap;else tr=gap;
  left-=gap;
  const spare=[s.odd,'Gambler'].find(x=>x&&!g.includes(x));
  if(left%2&&spare){g.push(spare);left--}
  tb+=Math.ceil(left/2);tr+=Math.floor(left/2);
  return {b,r,g,z,tb,tr,total,bury:!!s.bury,drunk:!!drunk(s),uneven:b.length+tb!==r.length+tr};
}
const roleOf=(s,x)=>(s.custom&&s.custom[x])||(Object.prototype.hasOwnProperty.call(ROLES,x)?ROLES[x]:{});
/* Hostage chart, rulebook p. 9. Columns are the 5, 4, 3, 2 and 1 minute rounds. */
const CHART=[[10,[null,null,1,1,1]],[13,[2,2,2,1,1]],[17,[3,2,2,1,1]],[21,[4,3,2,1,1]],[30,[5,4,3,2,1]]];
const roundsFor=(n,r)=>n<=10?3:r;
const hostages=(n,r)=>CHART.find(c=>n<=c[0])[1].slice(5-roundsFor(n,r));
// Ambassadors aren't part of either room, so hostages and rounds go by everyone else (Classic character guide p. 2).
function ambassadors(s,n){const d=buildDeck(s,n);return d?[...d.b,...d.r].filter(x=>x==='Ambassador').length:0}
function endChecks(s,n){
  const d=buildDeck(s,n),names=[...new Set([...d.b,...d.r,...d.g,...d.z])];
  const list=names.map(x=>({x,...roleOf(s,x)})).map(o=>o.own&&o.t==='g'&&o.d?{...o,e:o.x+': '+o.d}:o).filter(o=>o.e);
  return {first:list.filter(o=>o.first).sort((a,b)=>a.first-b.first).map(o=>o.e),early:names.includes('Dr. Boom')||names.includes('Tuesday Knight'),rest:list.filter(o=>!o.first).map(o=>o.e),doctor:names.includes('Doctor'),engineer:names.includes('Engineer')};
}
/* Role guide, in our own words, from the character guide in the Classic box. p: its page. m: finer points. g: good with. x: watch out for. */
const GUIDE='https://www.scribd.com/document/986877886/Documents-pub-Two-Rooms-and-a-Boom-Character-Guide-Rooms-and-a-Boom-Character-Boomtwo';
const PSY='A Psychologist can cure this.',FOOL=c=>`If you become foolish, it cancels out ${c} and you’re left with neither.`,LOW='Weak with 10 or fewer players.';
const BACK=(a,b)=>[`Only matters if the ${a} is buried. Then you do everything the ${a} would, including ${b}.`];
const SWAP=['Both players take on the powers and team of their new card.','A new card comes clean, so any condition you’d picked up is gone.','A new President or Bomber has to card share with the Doctor or Engineer again.'];
/* Conditions, from the Classic guide. BEGINS and GIVES say which characters start with one or hand one out. */
const BEGINS={Angel:'honest',Demon:'liar',Blind:'blind','Coy Boy':'coy','Shy Guy':'shy',Paranoid:'paranoid',Negotiator:'savvy',Leprechaun:'foolish','Nuclear Tyrant':'foolish',Immunologist:'immune',Ambassador:'immune',Zombie:'zombie'};
const GIVES={Criminal:'shy',Thug:'coy',Dealer:'foolish',Mummy:'cursed',Cupid:'in love',Eris:'in hate',Zombie:'zombie',Bomber:'dead','Dr. Boom':'dead','Tuesday Knight':'dead'};
const MEDIC='Card share with a Medic to remove it.',NOVOICE='Uses a spoken power, so it can’t be used while cursed.',
 POTATO='Sharing trades your cards, and your new card comes clean. You’re now holding the Hot Potato, though.',LEPR='Sharing trades your cards, and your new card comes clean. Leprechauns begin foolish, though.',DRUNK='If the Drunk has this, trading for the sober card in the last round clears it.',
 BLOCK={Immunologist:'Immune to every condition.',Ambassador:'Immune to every condition.'},
 PSYCH='They privately show you their card. You can then card share with them right away, which cures you.',NOPSY='The guide only calls shy, coy and paranoid psych conditions, so a Psychologist can’t cure this one.';
// d: what it means, m: other rules, x: how it plays with particular characters, p: guide pages.
// cure, cancel, clear and block: every way out of it, by character. none: said when there isn't one.
const CONDS={
 honest:{p:'3',d:'You must always tell the truth out loud.',m:['Only spoken words count, so you can still mislead people in other ways.','Becoming a liar cancels it out, and you’re left with neither. No Classic character hands out liar, so that won’t normally happen.',NOPSY],
  cure:{Medic:MEDIC},clear:{'Hot Potato':POTATO,Leprechaun:LEPR},x:{Demon:'Demons begin as liars, which is the opposite condition. They don’t pass it on.'}},
 liar:{p:'7',d:'You must always lie out loud.',m:['Only spoken words count, so you can still show the truth in other ways.','Becoming honest cancels it out, and you’re left with neither. No Classic character hands out honest, so that won’t normally happen.',NOPSY],
  cure:{Medic:MEDIC},clear:{'Hot Potato':POTATO,Leprechaun:LEPR},x:{Angel:'Angels begin honest, which is the opposite condition. They don’t pass it on.'}},
 blind:{p:'3',d:'Do your best never to open your eyes during the game.',m:['The guide doesn’t list any condition that cancels it out.',NOPSY],
  cure:{Medic:MEDIC},clear:{'Hot Potato':POTATO,Leprechaun:LEPR},x:{Mummy:'The guide says not to use the two together. A cursed player has to act things out, and you can’t see it.'}},
 coy:{p:'5 and 18',d:'You can only color share. No card shares.',m:['It’s a psych condition.','Becoming foolish cancels it out, and you’re left with neither.','With 10 or fewer players there’s no color sharing, so being coy is the same as being shy.','The guide says a power can force a Coy Boy to card share, but can’t force someone a Thug made coy. Agree on this before you start.'],
  cure:{Psychologist:PSYCH,Medic:'Removes it, but you have to card share with them. For a Coy Boy, an Enforcer can force that.'},
  cancel:{Dealer:'Gives you foolish, which cancels it out. You have to card share with them, so for a Coy Boy, an Enforcer can force that.'},
  clear:{'Hot Potato':'A color share is enough. '+POTATO,Leprechaun:'A color share is enough. '+LEPR,Drunk:DRUNK},block:BLOCK,
  x:{Agent:'Can force a Coy Boy to card share with them.',Enforcer:'Can force a Coy Boy to card share with another player.',Spy:'A color share with a Spy shows you the wrong team.',Conman:'Agree to color share with them and you both have to show your full cards.',Zombie:'A color share is enough to infect you.',Negotiator:'If a Negotiator becomes coy, they can’t do anything with their card.',Doctor:'If the President is coy, they can’t choose to card share with the Doctor, and Blue needs that share.',Engineer:'If the Bomber is coy, they can’t choose to card share with the Engineer, and Red needs that share.'}},
 shy:{p:'6 and 17',d:'You can’t show any part of your card to anyone.',m:['It’s a psych condition.','Becoming foolish cancels it out, and you’re left with neither.'],
  cure:{Psychologist:PSYCH,Medic:'Removes it, but you have to card share with them. An Enforcer can force that.'},
  cancel:{Dealer:'Gives you foolish, which cancels it out. You have to card share with them, and an Enforcer can force that.'},
  clear:{'Hot Potato':'You can’t agree to a share, but an Enforcer can force one. '+POTATO,Leprechaun:'You can’t agree to a share, but an Enforcer can force one. '+LEPR,Drunk:DRUNK},block:BLOCK,
  x:{Agent:'Their power still works on you, so they can force you to card share with them.',Enforcer:'Their power still works on you, so they can force you to card share with another player.',Negotiator:'If a Negotiator becomes shy, they can’t do anything with their card.',Doctor:'If the President is shy, they can’t choose to card share with the Doctor, and Blue needs that share.',Engineer:'If the Bomber is shy, they can’t choose to card share with the Engineer, and Red needs that share.','Private Eye':'Shy players make it much harder to work out the buried card.'}},
 paranoid:{p:'14',d:'You can only card share, and only once in the whole game.',m:['It’s a psych condition.','Becoming foolish cancels it out, and you’re left with neither.'],
  cure:{Psychologist:PSYCH,Medic:'Card share with a Medic to remove it. If you’ve already used your one share, a power has to force it.'},
  cancel:{Dealer:'Gives you foolish, which cancels it out. If you’ve already used your one share, a power has to force it.'},
  clear:{'Hot Potato':POTATO,Leprechaun:LEPR},x:{Agent:'A card share they force doesn’t use up your one share.',Enforcer:'A card share they force doesn’t use up your one share.'}},
 savvy:{p:'13',d:'You can only card share. No color shares, and no private or public reveals.',m:['If you also become coy or shy, you’re stuck with both and can’t do anything with your card.','The guide doesn’t list any condition that cancels it out.',NOPSY],
  cure:{Medic:MEDIC},clear:{'Hot Potato':POTATO,Leprechaun:LEPR},x:{Criminal:'Makes you shy as well, so you can’t do anything with your card.',Thug:'Makes you coy as well, so you can’t do anything with your card.',Psychologist:'Can’t cure savvy, but can cure the shy or coy you picked up on top of it.'}},
 foolish:{p:'6, 10, 13 and 14',d:'You can’t refuse an offer to card share or color share.',m:['Becoming shy, coy or paranoid cancels it out, and you’re left with neither. No Classic character hands out paranoid.',NOPSY],
  cure:{Medic:MEDIC},cancel:{Criminal:'Gives you shy, which cancels it out.',Thug:'Gives you coy, which cancels it out.'},clear:{'Hot Potato':POTATO+' The guide says foolish and the Hot Potato don’t mix well.',Drunk:DRUNK},block:BLOCK,
  x:{Leprechaun:'Take their card and you’re still foolish, because Leprechauns begin that way.','Shy Guy':'If a Shy Guy becomes foolish, they’re left with neither condition.','Coy Boy':'If a Coy Boy becomes foolish, they’re left with neither condition.',Paranoid:'If a Paranoid player becomes foolish, they’re left with neither condition.',Zombie:'You can’t refuse a share with a Zombie, so you’re easy to infect.'}},
 cursed:{p:'13',d:'Do your best not to make any noise.',m:['You can’t use any power that needs you to speak.','The guide doesn’t list any condition that cancels it out.',NOPSY],
  cure:{Medic:MEDIC},clear:{'Hot Potato':POTATO,Leprechaun:LEPR,Drunk:DRUNK},block:BLOCK,
  x:{Agent:NOVOICE,Enforcer:NOVOICE,Bouncer:NOVOICE,Cupid:NOVOICE,Eris:NOVOICE,Security:NOVOICE,Blind:'The guide says not to use the two together. A Blind player can’t see you act things out.'}},
 immune:{p:'2 and 10',d:'No power or condition affects you.',m:['Never lie about being immune.'],none:'Nothing removes it. Even the powers that clear conditions don’t work on you.',
  x:{Zombie:'They can never infect you, which makes it very hard for Team Zombie to win.',Ambassador:'Ambassadors don’t count for or against Team Zombie.',Agent:'They can’t force you to card share.',Enforcer:'They can’t force you to card share.',Bouncer:'They can’t throw you out of the room.',Security:'They can’t stop you leaving as a hostage.',Criminal:'You can card share with them and not become shy.',Thug:'You can card share with them and not become coy.',Dealer:'You can card share with them and not become foolish.',Mummy:'You can card share with them and not be cursed.',Cupid:'They can’t make you fall in love.',Eris:'They can’t make you hate anyone.','Hot Potato':'Sharing with them doesn’t trade your cards.',Leprechaun:'Sharing with them doesn’t trade your cards.'}},
 'in love':{p:'6',d:'You win only if you end the game in the same room as the player you’re in love with.',m:['This replaces whatever you were trying to do before.','Being made to hate someone cancels it out for you alone, and you’re left with neither.',NOPSY],
  cure:{Medic:MEDIC},cancel:{Eris:'Gives you in hate, which cancels it out.'},clear:{'Hot Potato':POTATO,Leprechaun:LEPR,Drunk:DRUNK},block:BLOCK,
  x:{President:'Cupid can win it for Red by making the President and the Bomber fall in love.',Zombie:'Being a zombie also replaces your goal. The guide doesn’t say which one counts, so agree before you start.'}},
 'in hate':{p:'9',d:'You win only if you end the game in a different room from the player you hate.',m:['This replaces whatever you were trying to do before.','Being made to fall in love cancels it out for you alone, and you’re left with neither.',NOPSY],
  cure:{Medic:MEDIC},cancel:{Cupid:'Gives you in love, which cancels it out.'},clear:{'Hot Potato':POTATO,Leprechaun:LEPR,Drunk:DRUNK},block:BLOCK,
  x:{President:'Eris can win it for Blue by making the President and the Bomber hate each other.',Zombie:'Being a zombie also replaces your goal. The guide doesn’t say which one counts, so agree before you start.'}},
 zombie:{p:'20',d:'You’re on Team Zombie. You win if everyone who isn’t dead at the end is a zombie.',m:['This replaces whatever you were trying to do before.','Anyone who card shares or color shares with you becomes a zombie too, so tell them when it happens.','The guide doesn’t list any condition that cancels it out.',NOPSY],
  cure:{Medic:'Card share with a Medic to remove it. The guide says not to use Medics and the Zombie together.'},clear:{'Hot Potato':'A new card clears it, but that same share also infects. The guide doesn’t say which happens first, so agree before you start.',Leprechaun:'A new card clears it, but that same share also infects. The guide doesn’t say which happens first, so agree before you start.',Drunk:DRUNK},
  block:{Immunologist:'Immune to every condition. The guide says not to use them with the Zombie.',Ambassador:'Immune to every condition, and doesn’t count for or against Team Zombie.'},
  x:{Bomber:'Players in the Bomber’s room at the end are dead, so they don’t count when you check whether Team Zombie won.'}},
 dead:{p:'4, 8 and 19',d:'You were caught in an explosion. Blue wins if the President isn’t dead at the end, and Red wins if the President is.',m:['It normally happens to everyone in the Bomber’s room when the game ends.'],none:'Nothing removes it. The game ends as soon as it happens.',
  x:{'Dr. Boom':'Card shares with the President, and everyone in that room is dead at once. The game ends there.','Tuesday Knight':'Card shares with the Bomber, and everyone in that room except the President is dead at once. The game ends there.',Zombie:'Dead players don’t count when you check whether Team Zombie won.'}},
};
const INFO={
 Anarchist:{p:3,m:['Most rounds means 2 of 3, 3 of 4 or 3 of 5.'],g:'Minion.',x:'Hard if you’re not good at starting a movement. The Minion is your natural enemy.'},
 Blind:{p:3,m:['Keep the floor clear, and have someone guide you if you change rooms.'],g:'A considerate group.',x:'Not recommended with the Mummy.'},
 'Bomb-Bot':{p:4,g:'Queen.',x:'Tends to help Blue.'},
 Bouncer:{p:4,m:['Show your card privately and tell the player to get out. They have to leave right away.','Doesn’t work in the last round or between rounds, or if both rooms have the same number of players.'],g:'Odd numbers of players.',x:'People can get bounced back and forth until time runs out. Makes life hard for the Agoraphobe.'},
 Clone:{p:5,m:['Card shares and color shares both count.','If you and the Robot were each other’s first share, you both lose.'],g:'Robot, and groups that need a nudge to start sharing.',x:'Can unbalance the teams.'},
 Clown:{p:5,g:'Groups who don’t mind being silly.',x:'Some players can’t stand being this one.'},
 Conman:{p:5,m:['This is a private reveal, not a card share, so card share powers don’t apply.'],g:'Making people nervous about color sharing.',x:'Useless with 10 or fewer players, because there’s no color sharing.'},
 Drunk:{p:8,m:['At setup, shuffle the other cards, put one face down where everyone can reach it, then shuffle the Drunk in and deal. The card you set aside is the sober card.','At the start of the last round, trade your card for the sober card and become that character.','If you forget, or can’t make the trade, you lose.','The sober card comes clean, with no conditions.','If nobody collects the sober card, that character still counts at the end from wherever the card is.'],g:'Almost any group. It’s a crowd favorite.',x:'Making the trade without being noticed is hard.'},
 Mastermind:{p:11,g:'Usurper and Minion.',x:'Hard to win, especially with the Usurper and Minion around. Not recommended with the Criminal.'},
 Minion:{p:12,m:['It only counts in the room you’re in at the time.'],g:'Mastermind and Usurper.',x:'Can be dull with a very steady leader, and tough to win once a Usurper acts.'},
 Paparazzo:{p:14,m:['Be as nosy as you like, but never touch people or their cards.'],g:'Groups who play with the Privacy Promise variant.',x:'You’ll be annoying. That’s the job.'},
 Queen:{p:15,g:'Bomb-Bot.',x:'Tends to help Red.'},
 Robot:{p:16,m:['Card shares and color shares both count.','If you and the Clone were each other’s first share, you both lose.'],g:'Clone.',x:'Makes people wary of sharing early, and can unbalance the teams.'},
 Traveler:{p:18,m:['Most rounds means 2 of 3, 3 of 4 or 3 of 5.'],g:'Agoraphobe.',x:'The last round can be dull, because you may already know if you’ve won.'},
 President:{p:14,g:'Grey players who need to know where you are. They’re your natural allies.'},
 Bomber:{p:4,m:['Everyone in your room at the end dies, not only the President.','If you’re killed before the end, the bomb never goes off.'],g:'Grey players who need to know where you are. They’re your natural allies.'},
 'Blue Team':{p:3,g:'First-time players.',x:'Can bore experienced players.'},
 'Red Team':{p:15,g:'First-time players.',x:'Can bore experienced players.'},
 Doctor:{p:7,m:['At the end, the President is asked whether they card shared with the Doctor, and both confirm it.','If the President card changes hands, the new President has to card share with the Doctor too.'],g:'Engineer, and characters with card share powers.',x:'With an Engineer too, everyone can lose.'},
 Engineer:{p:9,m:['At the end, the Bomber is asked whether they card shared with the Engineer, and both confirm it.','If the Bomber card changes hands, the new Bomber has to card share with the Engineer too.'],g:'Doctor, and characters with card share powers.',x:'With a Doctor too, everyone can lose.'},
 Nurse:{p:14,m:BACK('Doctor','card sharing with the President'),g:'Doctor, Tinkerer, and a buried card.'},
 Tinkerer:{p:18,m:BACK('Engineer','card sharing with the Bomber'),g:'Engineer, Nurse, and a buried card.'},
 'President’s Daughter':{p:15,m:BACK('President','card sharing with the Doctor'),g:'Martyr, and a buried card.'},
 Martyr:{p:11,m:BACK('Bomber','card sharing with the Engineer'),g:'President’s Daughter, and a buried card.'},
 'Tuesday Knight':{p:19,m:['Doesn’t work on the Martyr.','If the Bomber is buried, this power is never used.'],g:'Dr. Boom, and characters with card share powers.',x:'Games can end in under 30 seconds. Clashes with characters who pause the game at the end, like the Sniper and Private Eye. Blue has the edge without Dr. Boom.'},
 'Dr. Boom':{p:8,m:['Doesn’t work on the President’s Daughter.','If the President is buried, this power is never used.'],g:'Tuesday Knight, and characters with card share powers.',x:'Games can end in under 30 seconds. Clashes with characters who pause the game at the end, like the Sniper and Private Eye. Red has the edge without the Tuesday Knight.'},
 Spy:{p:17,g:'Coy Boy.',x:'Not recommended without Coy Boys or Thugs, or with fewer than 10 players.'},
 'Coy Boy':{p:5,m:['A power like the Agent’s can still force you to card share.',PSY,FOOL('coy')],g:'Spy and Negotiator.',x:'Pointless with 10 or fewer players. There’s no color sharing, so you can’t show anything.'},
 'Shy Guy':{p:17,m:['A power like the Agent’s or Enforcer’s still works on you.',PSY,FOOL('shy')],g:'Psychologist and Criminal.',x:'Most people enjoy Shy Guys being in the game, but not being one.'},
 Negotiator:{p:13,m:['If you also become coy or shy, you can’t do anything with your card.'],g:'Characters with card share powers.',x:'Pointless with 10 or fewer players, since everyone can only card share anyway.'},
 Criminal:{p:6,m:['Shy players can’t show any part of their card to anyone.','If a foolish player becomes shy, the two cancel out.'],g:'Psychologist, Doctor and Engineer.',x:'Not recommended with the Private Eye, the Mastermind or the Zombie.'},
 Thug:{p:18,m:['Players you make coy can only color share, even if a power would force a card share.','If a foolish player becomes coy, the two cancel out.'],g:'Psychologist, Spy, Doctor and Engineer.',x:'Not recommended with the Private Eye, or with fewer than 11 players.'},
 Psychologist:{p:15,m:['Privately show your card to someone who is shy, coy or paranoid. They can then card share with you right away, which cures them.'],g:'Shy Guy, Coy Boy, Paranoid, Criminal and Thug.',x:'Nearly pointless if nobody can be shy, coy or paranoid.'},
 Immunologist:{p:10,m:['Never lie about being immune.'],g:'Characters with card share powers.',x:'Not recommended with the Zombie, who can never infect you.'},
 Ambassador:{p:2,m:['Announce that you’re an Ambassador as soon as you’re dealt the card, and keep it face up all game.','You’re immune to every power and condition, and you can’t be the leader.','Hostage counts ignore you: 18 players with 2 Ambassadors plays as a 16 player game.','Always use two, and never bury one.'],g:'Games of 11 or more players.'},
 Dealer:{p:6,m:['If a shy or coy player becomes foolish, the two cancel out.'],g:'Criminal.',x:'Information gets out very quickly.'},
 Enforcer:{p:8,m:['Show your card privately to two players and tell them they must reveal to each other.','You can’t pick yourself, but another Enforcer can pick you.','It works even on players who normally can’t card share, such as a Shy Guy.'],g:'Games of 11 or more players.',x:LOW},
 Agent:{p:2,m:['Show your card privately and tell the player you’re using your Agent power.','It works even on players who normally can’t card share, such as a Shy Guy.'],g:'Characters with card share powers or limits on sharing.',x:'Not recommended with 10 or fewer players.'},
 Mayor:{p:11,m:['Reveal when your room is trying to replace its leader.','If the other Mayor reveals too, both votes go back to counting once.'],g:'Rooms with an even number of players.',x:'Pointless with 6, 10, 14, 18, 22, 26 or 30 players, because both rooms start with an odd number.'},
 Usurper:{p:19,g:'Mastermind and Minion.',m:['Nobody can replace you for the rest of that round, not even another Usurper.','If two Usurpers go in the same room and round, the first one stays leader.'],x:'Once your card is face up, you can’t card share or reveal normally.'},
 Security:{p:16,m:['Reveal your card, pick someone else in the room and tell them they’re going nowhere.'],x:'Slightly more useful for Blue than for Red.'},
 Medic:{p:12,m:['Medics aren’t immune. If you pick up a condition, find the other Medic.'],g:'Characters that start with or give out conditions.',x:'Not recommended with the Zombie.'},
 Angel:{p:3,m:['Only spoken words count. You can mislead people in other ways.','Honest and liar cancel each other out.'],g:'Demon.'},
 Demon:{p:7,m:['Only spoken words count. You can show the truth in other ways.','Honest and liar cancel each other out.'],g:'Angel.'},
 Mime:{p:12,g:'Mummy, and people who love charades.',x:'People who hate charades will hate this one.'},
 Mummy:{p:13,m:['Cursed players can’t use any power that needs them to speak, such as the Agent’s or Enforcer’s.'],g:'Mime and Medic.',x:'Not recommended with the Blind.'},
 Paranoid:{p:14,m:['If a power forces you to card share, that one doesn’t count.',PSY,FOOL('paranoid')],g:'Psychologist, and groups that share too much.',x:'Relies on honesty about how many times you’ve shared.'},
 Gambler:{p:9,m:['Announce your guess after the Private Eye and before the Sniper.'],g:'Odd numbers of players.'},
 Sniper:{p:17,m:['The player you pick can be in either room.','You announce last, after the Private Eye and the Gambler.'],g:'Must be played with the Target and the Decoy.',x:'Not recommended with card swappers like the Hot Potato and Leprechaun.'},
 Target:{p:18,g:'Must be played with the Sniper and the Decoy.',x:'Not recommended with a very large group.'},
 Decoy:{p:7,g:'Must be played with the Sniper and the Target.',x:'Harder to win than most characters.'},
 'Private Eye':{p:15,m:['You announce first, before the Gambler and the Sniper.'],g:'Games of 10 or fewer players.',x:'Not recommended with characters who limit sharing, such as the Criminal and the Thug.'},
 Intern:{p:10,g:'Victim, Rival and Survivor.',x:'Can help Blue if there’s no Victim.'},
 Victim:{p:19,g:'Intern, Survivor and Rival.',x:'Can help Red if there’s no Intern.'},
 Rival:{p:16,g:'Survivor, Intern and Victim.',x:'Can help Blue if there’s no Survivor.'},
 Survivor:{p:17,g:'Rival, Victim and Intern.',x:'Can help Red if there’s no Rival.'},
 Ahab:{p:2,g:'Must be played with Moby. Best with the Wife and Mistress too.',x:'Can help Red without the Wife and Mistress.'},
 Moby:{p:13,g:'Must be played with Ahab. Best with the Wife and Mistress too.',x:'Can help Red without the Wife and Mistress.'},
 Wife:{p:12,m:['The guide covers this card on the Mistress’s page.'],g:'Must be played with the Mistress. Best with Ahab and Moby too.',x:'Can help Blue without Ahab and Moby.'},
 Mistress:{p:12,g:'Must be played with the Wife. Best with Ahab and Moby too.',x:'Can help Blue without Ahab and Moby.'},
 Romeo:{p:16,g:'Must be played with Juliet. Best with the Butler and Maid, and 15 or more players.',x:'Can help Red without the Butler and Maid.'},
 Juliet:{p:10,g:'Must be played with Romeo. Best with the Butler and Maid, and 15 or more players.',x:'Can help Red without the Butler and Maid.'},
 Butler:{p:4,g:'Must be played with the Maid. Best with Romeo and Juliet, and 15 or more players.',x:'Can help Blue without Romeo and Juliet.'},
 Maid:{p:11,g:'Must be played with the Butler. Best with Romeo and Juliet, and 15 or more players.',x:'Can help Blue without Romeo and Juliet.'},
 Cupid:{p:6,m:['Show your card privately to two players and tell them they’re in love. You can’t pick yourself.','Ending together replaces whatever they were trying to do before.','Love and hate cancel each other out.'],g:'Eris. Use it on the President and the Bomber to win it for Red.',x:'Getting two players together to use your power can be hard.'},
 Eris:{p:9,m:['Show your card privately to two players and tell them they hate each other. You can’t pick yourself.','Ending apart replaces whatever they were trying to do before.','Love and hate cancel each other out.'],g:'Cupid. Use it on the President and the Bomber to win it for Blue.',x:'Getting two players together to use your power can be hard.'},
 MI6:{p:12,g:'Odd numbers of players, and the Nuclear Tyrant.',x:'Hard to win without making deals with both teams.'},
 'Hot Potato':{p:9,m:SWAP,g:'Bigger groups.',x:'Clashes with players who can’t refuse a share, such as the Nuclear Tyrant, the Leprechaun, and anyone who has met a Dealer.'},
 Leprechaun:{p:10,m:['If you’ve already been the Leprechaun, say so. You can’t take the card again.',...SWAP],g:'Bigger groups.',x:'Can cause a lot of confusion.'},
 'Nuclear Tyrant':{p:13,m:['Starts foolish, so you can’t refuse an offer to card share.','If you become shy or coy, it cancels out foolish.','If you win, everyone else loses.'],g:'MI6.',x:'Not recommended with the Criminal, or with card swappers like the Hot Potato.'},
 Agoraphobe:{p:2,m:['It doesn’t matter why you moved. If you leave your first room at all, you lose.'],g:'Traveler.',x:'Hard to win with characters who force room changes, such as the Bouncer.'},
 Zombie:{p:20,m:['Team Zombie wins if everyone still alive at the end is a zombie.','Being a zombie replaces whatever you were trying to do before.','New zombies infect others too, so tell people quietly when you share with them.'],g:'Doctor and Engineer.',x:'Not recommended with the Medic, the Immunologist or the Criminal.'},
};
if(typeof module!=='undefined') module.exports={ROLES,SETS,INFO,CONDS,BEGINS,GIVES,drunk,ambassadors,ADDONS,clash,addCards,withAdds,buildDeck,roleOf,hostages,endChecks};
