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
  "Tuesday Knight":{t:'b',d:'Card shares with the Bomber: the game ends at once and Blue wins.'},
  "Dr. Boom":{t:'r',d:'Card shares with the President: the game ends at once and Red wins.'},
  "Blue Team":{t:'b',d:'No power. Help keep the President safe.'},
  "Red Team":{t:'r',d:'No power. Help get the Bomber to the President.'},
  Spy:{d:'Looks like the other team. The red Spy’s card is blue, and the blue Spy’s card is red.'},
  "Coy Boy":{d:'Can only color share. Never shows a full card.'},
  "Shy Guy":{d:'Can’t show any part of the card to anyone.'},
  Negotiator:{d:'Can only card share. No color shares and no one-way reveals.'},
  Criminal:{d:'Card share with a Criminal and you become shy: no more showing your card.'},
  Thug:{d:'Card share with a Thug and you become coy: color shares only.'},
  Psychologist:{d:'Can privately show their card to a shy or coy player to cure them.'},
  Immunologist:{d:'Immune to every power and condition.'},
  Ambassador:{d:'Card is face up all game. Walks freely between rooms, can’t vote, is never a hostage and doesn’t count toward your player count.'},
  Dealer:{d:'Card share with a Dealer and you become foolish: you can’t refuse an offer to card share.'},
  Enforcer:{d:'Once per round, forces two other players to card share with each other.'},
  Agent:{d:'Once per round, forces one player to card share with them.'},
  Mayor:{d:'Reveals publicly to have their leader vote count twice.'},
  Usurper:{d:'Once per game, reveals publicly to become the leader on the spot. Not in the last round, and the card stays face up after.'},
  Medic:{d:'Card share with a Medic and you lose every condition you’ve picked up.'},
  Gorgon:{d:'Card share with a Gorgon and you become stoned: you can’t vote for a leader.'},
  Capitalist:{t:'b',d:'Card share with them and you trade your card for a Blue Team card. Doesn’t work on the President, the Bomber, their backups or grey players.'},
  Socialist:{t:'r',d:'Card share with them and you trade your card for a Red Team card. Doesn’t work on the President, the Bomber, their backups or grey players.'},
  Gambler:{t:'g',d:'Before the big reveal, guesses whether Red, Blue or neither won. Wins if right.',e:'Gambler: say who you think won, Red, Blue or neither.',first:3},
  Sniper:{t:'g',d:'Shoots one player at the end. Wins by hitting the Target. Anyone else they hit dies, except the Decoy.',e:'Sniper: name who you shoot, in either room. You win if it’s the Target.',first:2},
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
  "Private Investigator":{t:'g',d:'Wins by naming the buried card at the end. Only works if you bury a card.',e:'Private Investigator: name the buried card before anyone turns it over. You win if you’re right.',first:1},
  Angel:{d:'Must always tell the truth out loud.'},
  Demon:{d:'Must always lie out loud.'},
  Mime:{d:'Must try not to make a sound all game.'},
  Mummy:{d:'Card share with a Mummy and you’re cursed: you have to stay quiet.'},
  Paranoid:{d:'Can only card share, and only once all game.'},
  Security:{d:'Once per game, reveals publicly to stop one player being sent as a hostage that round. The card stays face up after.'},
  Zombie:{t:'z',d:'Card share or color share with a Zombie and you join Team Zombie.',e:'Zombies win if every living player is a zombie.'},
};
const PB={blue:['President'],red:['Bomber']};
const NOCOLOR='No color sharing in this set, whatever your group size.';
/* page: page of the version 4.0 rulebook where the list is printed.
   printed: minimum players as printed (6 is the rulebook's default for tutorial sets).
   optional: pairs the rulebook marks optional, added when there are enough players.
   noTeam: the printed list has no Blue Team or Red Team cards. */
const SETS=[
 {id:'first',name:'The Basic Game',stars:1,min:6,max:30,printed:6,src:'Rulebook, basic game',...PB,
  why:'The game in its simplest form. Start here if anyone is new.',tip:''},
 {id:'cardshare',name:'My First Card Share',stars:1,min:6,max:30,printed:6,src:'Rulebook p. 13',...PB,pairs:['Negotiator'],
  why:'Teaches card sharing: two players show each other their full cards at the same time.',tip:NOCOLOR},
 {id:'doctor',name:'Fun with Card Sharing',stars:2,min:6,max:18,printed:6,src:'Rulebook p. 14',blue:['President','Doctor'],red:['Bomber','Engineer'],
  why:'Gives the President and the Bomber someone to find, so nobody can just hide.',tip:NOCOLOR+' Both teams can lose, so say that before you start.'},
 {id:'color',name:'Fun with Color Sharing',stars:2,min:6,max:20,printed:6,src:'Rulebook p. 15',...PB,pairs:['Coy Boy','Spy'],colorOK:1,
  why:'Teaches color sharing, then makes you doubt it. Spies show the wrong color.',tip:'Color sharing is allowed here even with 10 or fewer players, as practice.'},
 {id:'standard',name:'The Standard',stars:2,min:7,max:20,printed:7,bury:1,src:'Rulebook p. 22',blue:['President','Doctor','President’s Daughter','Nurse'],red:['Bomber','Engineer','Martyr','Tinkerer'],
  why:'The rulebook’s everyday set. One card stays hidden, and backups cover the key roles.',tip:'Burying a card is the rulebook’s suggestion. This list includes it.'},

 {id:'lovehate',name:'6 Player Game of Love & Hate',stars:3,min:6,max:6,printed:6,src:'Rulebook p. 21',...PB,grey:['Ahab','Moby','Wife','Mistress'],
  why:'Made for exactly six. Everyone has a rival and there are no filler roles.',tip:'Read all six goals aloud before you deal.'},
 {id:'sudden',name:'Sudden Death Card Sharing',stars:3,min:6,max:14,printed:6,src:'Rulebook p. 14',blue:['President','Doctor','Tuesday Knight'],red:['Bomber','Engineer','Dr. Boom'],
  why:'The wrong card share ends the game on the spot. Great for small, bold groups.',tip:NOCOLOR+' With six players, this is also the “6 Player Instant Death” set on page 21.'},
 {id:'grey',name:'Grey-duation',stars:3,min:7,max:17,printed:7,src:'Rulebook p. 17',...PB,grey:['Sniper','Target','Decoy','Victim','Intern'],
  why:'Introduces grey roles: players with their own goals who aren’t on either team.',tip:'Never bury the Sniper, Target or Decoy. They need each other.'},
 {id:'second',name:'The Second Game',stars:3.5,min:10,max:22,src:'Not in the rulebook',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Shy Guy','Criminal','Psychologist'],
  why:'A BoardGameGeek host’s follow-up for new groups. Sharing can silence you, and someone can cure it.',tip:'If you card share with a Criminal, you’re shy from then on.'},
 {id:'valentine',name:'Valentine’s Day',stars:3.5,min:12,max:18,printed:12,src:'Rulebook p. 23',blue:['President','Eris'],red:['Bomber','Cupid'],grey:['Ahab','Moby','Wife','Mistress','Rival','Intern','Survivor','Victim'],
  why:'Couples, rivals and grudges. Each goal is easy, but together they pull the rooms apart.',tip:'Most of these players don’t care who wins. Make deals.'},

 {id:'infection',name:'Arbitrary Infection',stars:4,min:11,max:20,printed:11,bury:1,src:'Rulebook p. 25',blue:['President','Doctor','President’s Daughter','Nurse'],red:['Bomber','Engineer','Martyr','Tinkerer'],grey:['Agoraphobe'],green:['Zombie'],
  why:'The Standard with a Zombie loose in it. You have to share, and sharing can infect you.',tip:'You must bury a card. Play The Standard first.'},
 {id:'bipolar',name:'Bipolar',stars:4,min:12,max:20,printed:12,noTeam:1,src:'Rulebook p. 23',...PB,pairs:['Criminal','Enforcer','Psychologist','Dealer'],grey:['Nuclear Tyrant','Hot Potato'],
  why:'Forced shares, card swaps and a Tyrant who can beat everybody.',tip:'The Tyrant can’t refuse a share. Find them early.'},
 {id:'antitrust',name:'Antitrust',stars:4.5,min:13,max:22,printed:13,src:'Rulebook p. 23',...PB,pairs:['Criminal','Immunologist','Ambassador','Spy','Coy Boy'],grey:['Hot Potato'],
  why:'Nothing you see is safe to believe, and Ambassadors carry news between rooms.',tip:'Ambassadors announce themselves as soon as the cards are dealt.'},
 {id:'bashful',name:'Bashful Bash',stars:4.5,min:16,max:26,printed:14,src:'Rulebook p. 24',...PB,pairs:['Shy Guy','Coy Boy','Spy','Negotiator','Criminal','Thug','Psychologist'],
  why:'Almost everyone has a limit on what they can show, so bluffing wins it.',tip:'The rulebook prints “at least 14”, but its own list is 16 cards, so this starts at 16.'},
 {id:'coldwar',name:'Cold War',stars:5,min:15,max:26,printed:15,src:'Rulebook p. 24',blue:['President','Capitalist'],red:['Bomber','Socialist'],pairs:['Agent','Negotiator','Coy Boy','Spy'],grey:['MI6'],
  why:'Players switch teams mid-game, and Agents can force anyone to share.',tip:'Keep spare Blue Team and Red Team cards handy for the swaps.'},
 {id:'coverup',name:'The Cover-up',stars:5,min:16,max:30,printed:16,noTeam:1,src:'Rulebook p. 25',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Coy Boy','Enforcer','Immunologist','Mayor','Spy','Usurper'],optional:['Medic','Gorgon'],
  why:'A fight over who leads each room. The best choice for a big, experienced group.',tip:'Medics and Gorgons are optional in the rulebook. They join here at 18 and 20 players.'},
];

/* Add-ons: small groups of cards that can go into any layout.
   g: tab. w: how much harder it makes the game, in stars. Half for one simple rule or goal, a full star for powers and surprises. Card endings b, r, g, z are the card's side.
   big: weak with 10 or fewer players. goes/tip: a companion and why. not: characters it clashes with.
   Clashes, companions and player notes come from the character guide. Weights are this app's own judgment. */
const TABS=[['linked','Linked'],['goals','Own goals'],['wild','Wild cards'],['roles','Special roles']];
const EVEN=(a,b)=>`${a} can tilt the game toward one team. Adding ${b} evens it out.`;
const ADDONS=[
 {id:'romeo',g:'linked',w:.5,name:'Romeo and Juliet',cards:['Romeo g','Juliet g'],d:'They win by ending up together in the Bomber’s room.',big:1},
 {id:'sniper',g:'linked',w:1,name:'Sniper, Target and Decoy',cards:['Sniper g','Target g','Decoy g'],d:'The Sniper takes one shot at the end and hopes it hits the Target.'},
 {id:'butler',g:'linked',w:.5,name:'Butler and Maid',cards:['Butler g','Maid g'],d:'They win by ending up together in the President’s room.',big:1},
 {id:'ahab',g:'linked',w:.5,name:'Ahab and Moby',cards:['Ahab g','Moby g'],d:'Each wants the other stuck with the Bomber.',goes:'wife',tip:EVEN('Ahab and Moby','the Wife and Mistress')},
 {id:'wife',g:'linked',w:.5,name:'Wife and Mistress',cards:['Wife g','Mistress g'],d:'Each wants to be with the President without the other.',goes:'ahab',tip:EVEN('The Wife and Mistress','Ahab and Moby')},

 {id:'intern',g:'goals',w:.5,name:'Intern and Victim',cards:['Intern g','Victim g'],d:'The Intern chases the President. The Victim chases the Bomber.'},
 {id:'rival',g:'goals',w:.5,name:'Rival and Survivor',cards:['Rival g','Survivor g'],d:'The Rival avoids the President. The Survivor avoids the Bomber.'},
 {id:'mi6',g:'goals',w:.5,name:'MI6',cards:['MI6 g'],d:'Must card share with both the President and the Bomber.'},
 {id:'agoraphobe',g:'goals',w:.5,name:'Agoraphobe',cards:['Agoraphobe g'],d:'Wins by never leaving their first room.'},
 {id:'tyrant',g:'goals',w:1,name:'Nuclear Tyrant',cards:['Nuclear Tyrant g'],d:'Beats everyone if the President and the Bomber never card share with them.',not:['Hot Potato','Leprechaun']},

 {id:'cupid',g:'wild',w:1,name:'Cupid and Eris',cards:['Cupid r','Eris b'],d:'One makes two players fall in love. The other makes two players hate each other.'},
 {id:'sudden',g:'wild',w:1,name:'Tuesday Knight and Dr. Boom',cards:['Tuesday Knight b','Dr. Boom r'],d:'One wrong card share ends the game on the spot.'},
 {id:'trade',g:'wild',w:1,name:'Capitalist and Socialist',cards:['Capitalist b','Socialist r'],d:'Card share with one and you switch to their team. Keep spare team cards handy.'},
 {id:'potato',g:'wild',w:1,name:'Hot Potato',cards:['Hot Potato g'],d:'Share with it and you swap cards. Don’t be holding it at the end.',not:['Nuclear Tyrant','Zombie']},
 {id:'leprechaun',g:'wild',w:1,name:'Leprechaun',cards:['Leprechaun z'],d:'Share with it and you swap cards. You want to be holding it at the end.',not:['Nuclear Tyrant']},
 {id:'zombie',g:'wild',w:1,name:'Zombie',cards:['Zombie z'],d:'Anyone who shares with a Zombie joins the Zombies.',not:['Ambassador','Immunologist','Medic','Hot Potato','Usurper','Security']},

 {id:'doctor',g:'roles',w:1,name:'Doctor and Engineer',cards:['Doctor b','Engineer r'],bury:['Nurse b','Tinkerer r'],d:'The President and the Bomber each have someone they must card share with.'},
 {id:'spies',g:'roles',w:0.5,name:'Spies',cards:['Spy b','Spy r'],d:'Each one’s card shows the other team’s color.',big:1,goes:'coy',tip:'Spies work best with Coy Boys, because everyone has a reason to color share.'},
 {id:'coy',g:'roles',w:0.5,name:'Coy Boys',cards:['Coy Boy b','Coy Boy r'],d:'They can only color share.',big:1},
 {id:'shy',g:'roles',w:0.5,name:'Shy Guys',cards:['Shy Guy b','Shy Guy r'],d:'They can’t show anyone their card.'},
 {id:'negotiator',g:'roles',w:0.5,name:'Negotiators',cards:['Negotiator b','Negotiator r'],d:'They can only card share.',big:1},
 {id:'criminal',g:'roles',w:0.5,name:'Criminals',cards:['Criminal b','Criminal r'],d:'Card share with one and you can’t show your card anymore.',big:1,not:['Private Investigator'],goes:'psych',tip:'Criminals work best with Psychologists, who can undo the damage.'},
 {id:'thug',g:'roles',w:0.5,name:'Thugs',cards:['Thug b','Thug r'],d:'Card share with one and you can only color share.',big:1,not:['Private Investigator'],goes:'psych',tip:'Thugs work best with Psychologists, who can undo the damage.'},
 {id:'psych',g:'roles',w:0.5,name:'Psychologists',cards:['Psychologist b','Psychologist r'],d:'They can cure players who are shy or coy.'},
 {id:'dealer',g:'roles',w:0.5,name:'Dealers',cards:['Dealer b','Dealer r'],d:'Card share with one and you can’t refuse a share anymore.'},
 {id:'immune',g:'roles',w:0.5,name:'Immunologists',cards:['Immunologist b','Immunologist r'],d:'Nothing affects them.',not:['Zombie']},
 {id:'ambassador',g:'roles',w:1,name:'Ambassadors',cards:['Ambassador b','Ambassador r'],d:'Face up all game, and free to walk between rooms.',big:1,not:['Zombie']},
 {id:'agent',g:'roles',w:1,name:'Agents',cards:['Agent b','Agent r'],d:'Once per round, they force someone to card share with them.',big:1},
 {id:'enforcer',g:'roles',w:1,name:'Enforcers',cards:['Enforcer b','Enforcer r'],d:'Once per round, they force two other players to card share.',big:1},
 {id:'mayor',g:'roles',w:0.5,name:'Mayors',cards:['Mayor b','Mayor r'],d:'They can reveal themselves to make their vote count twice.'},
 {id:'usurper',g:'roles',w:0.5,name:'Usurpers',cards:['Usurper b','Usurper r'],d:'Once per game, they can take over as leader.',not:['Zombie']},
 {id:'security',g:'roles',w:1,name:'Security',cards:['Security b','Security r'],d:'Once per game, they stop a player being sent as a hostage.',not:['Zombie']},
 {id:'angel',g:'roles',w:0.5,name:'Angels',cards:['Angel b','Angel r'],d:'They must always tell the truth.'},
 {id:'demon',g:'roles',w:1,name:'Demons',cards:['Demon b','Demon r'],d:'They must always lie, which is harder than it sounds.'},
 {id:'mime',g:'roles',w:0.5,name:'Mimes',cards:['Mime b','Mime r'],d:'They try to stay silent all game.'},
 {id:'mummy',g:'roles',w:0.5,name:'Mummies',cards:['Mummy b','Mummy r'],d:'Card share with one and you have to stay quiet.'},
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
  const named=o.blue.length+o.red.length+2*(o.pairs||[]).length+o.grey.length+o.green.length-(o.bury?1:0);
  o.min=Math.max(s.min,named);o.max=s.min===s.max?o.min:Math.max(s.max,o.min);
  return o;
}
/* Exact cards for n players: named cards, then team cards to even the sides, then a Gambler if one seat is left. */
function buildDeck(s,n){
  const total=n+(s.bury?1:0);
  const b=[...s.blue],r=[...s.red],g=[...(s.grey||[])],z=[...(s.green||[])];
  (s.pairs||[]).forEach(p=>{b.push(p);r.push(p)});
  let left=total-b.length-r.length-g.length-z.length,tb=0,tr=0;
  if(left<0) return null;
  (s.optional||[]).forEach(p=>{if(left>=2&&!b.includes(p)){b.push(p);r.push(p);left-=2}});
  const gap=Math.min(left,Math.abs(b.length-r.length));
  if(b.length<r.length)tb=gap;else tr=gap;
  left-=gap;
  if(left%2&&!g.includes('Gambler')){g.push('Gambler');left--}
  tb+=Math.ceil(left/2);tr+=Math.floor(left/2);
  return {b,r,g,z,tb,tr,total,bury:!!s.bury,uneven:b.length+tb!==r.length+tr};
}
const roleOf=(s,x)=>(s.custom&&s.custom[x])||(Object.prototype.hasOwnProperty.call(ROLES,x)?ROLES[x]:{});
/* Hostage chart, rulebook p. 9. Columns are the 5, 4, 3, 2 and 1 minute rounds. */
const CHART=[[10,[null,null,1,1,1]],[13,[2,2,2,1,1]],[17,[3,2,2,1,1]],[21,[4,3,2,1,1]],[30,[5,4,3,2,1]]];
const roundsFor=(n,r)=>n<=10?3:r;
const hostages=(n,r)=>CHART.find(c=>n<=c[0])[1].slice(5-roundsFor(n,r));
// Ambassadors aren't part of either room, so hostages and rounds go by everyone else (character guide p. 3).
function ambassadors(s,n){const d=buildDeck(s,n);return d?[...d.b,...d.r].filter(x=>x==='Ambassador').length:0}
function endChecks(s,n){
  const d=buildDeck(s,n),names=[...new Set([...d.b,...d.r,...d.g,...d.z])];
  const list=names.map(x=>({x,...roleOf(s,x)})).map(o=>o.own&&o.t==='g'&&o.d?{...o,e:o.x+': '+o.d}:o).filter(o=>o.e);
  return {first:list.filter(o=>o.first).sort((a,b)=>a.first-b.first).map(o=>o.e),sniper:names.includes('Sniper'),rest:list.filter(o=>!o.first).map(o=>o.e),doctor:names.includes('Doctor'),engineer:names.includes('Engineer')};
}
/* Role guide, in our own words. p: page in the version 4.0 character guide. m: finer points. g: good with. x: watch out for. */
const GUIDE='https://cdn.1j1ju.com/medias/67/db/c8-two-rooms-and-a-boom-character-guide.pdf';
const SHY='Shy and foolish cancel each other out.',COY='Coy and foolish cancel each other out.',LOW='Weak with 10 or fewer players.';
const BACK=a=>[`Also takes over if the ${a} is killed early, such as by the Sniper.`];
const SWAP=['Both players take on the powers and team of their new card.','A new President or Bomber starts fresh, so they must card share with the Doctor or Engineer again.','Conditions given out before the swap stay in place.'];
const INFO={
 President:{p:35,g:'Rival, Intern, Wife and Mistress, who tend to help you.'},
 Bomber:{p:8,m:['Everyone in your room at the end dies, not only the President.','If you’re killed before the end, the bomb never goes off.'],g:'Survivor, Victim, Ahab and Moby, who tend to help you.'},
 'Blue Team':{p:7,g:'First-time players.',x:'Can bore experienced players.'},
 'Red Team':{p:39,g:'First-time players.',x:'Can bore experienced players.'},
 Doctor:{p:14,m:['At the end, the President is asked whether they card shared with the Doctor, and both confirm it.','If the President card changes hands, the new President has to card share with the Doctor too.'],g:'Engineer, and characters with card share powers.',x:'With an Engineer too, everyone can lose.'},
 Engineer:{p:17,m:['At the end, the Bomber is asked whether they card shared with the Engineer, and both confirm it.','If the Bomber card changes hands, the new Bomber has to card share with the Engineer too.'],g:'Doctor, and characters with card share powers.',x:'With a Doctor too, everyone can lose.'},
 Nurse:{p:33,m:BACK('Doctor'),g:'Must be played with the Doctor.'},
 Tinkerer:{p:46,m:BACK('Engineer'),g:'Must be played with the Engineer.'},
 'President’s Daughter':{p:35,m:[...BACK('President'),'Takes on everything the President has to do, including card sharing with the Doctor.'],g:'Must be played with the President.'},
 Martyr:{p:28,m:[...BACK('Bomber'),'Takes on everything the Bomber has to do, including card sharing with the Engineer.'],g:'Games with a buried card.'},
 'Tuesday Knight':{p:47,m:['Doesn’t work on the Martyr.','If the Bomber is buried, this power is never used.'],g:'Dr. Boom, Engineer, and characters with card share powers.',x:'Games can end in under 30 seconds.'},
 'Dr. Boom':{p:15,m:['Doesn’t work on the President’s Daughter.','If the President is buried, this power is never used.'],g:'Tuesday Knight, Engineer, and characters with card share powers.',x:'Games can end in under 30 seconds.'},
 Spy:{p:43,g:'Coy Boy.',x:'Weak without Coy Boys, or with fewer than 10 players.'},
 'Coy Boy':{p:12,m:['Coy beats any power that would force a card share.','After a Psychologist privately shows you their card, you can card share with them.',COY],g:'Spy and Negotiator.',x:'With 10 or fewer players there’s no color sharing, so you can’t show anything.'},
 'Shy Guy':{p:42,m:['After a Psychologist privately shows you their card, you can card share with them.',SHY],g:'Psychologist and Criminal.'},
 Negotiator:{p:32,m:['If you also become coy, you can’t reveal your card in any way.'],g:'Shy Guy and Coy Boy.',x:'Pointless with 10 or fewer players, since everyone can only card share anyway.'},
 Criminal:{p:12,m:['Shy players can’t show any part of their card to anyone.',SHY],g:'Psychologist, Doctor and Engineer.',x:'Clashes with the Private Investigator. Weak at around 10 players.'},
 Thug:{p:45,m:['Coy beats any power that would force a card share.',COY],g:'Psychologist, Spy, Doctor and Engineer.',x:'Clashes with the Private Investigator. '+LOW},
 Psychologist:{p:37,m:['Privately show your card to a shy or coy player. They may then card share with you, which cures them.','A paranoid player who card shares with you is cured too.'],g:'Criminal, Shy Guy, Thug, Paranoid and Coy Boy.'},
 Immunologist:{p:24,m:['Never lie about being immune. If someone doubts it, show them your card privately.'],g:'Characters with card share powers.',x:'Clashes with the Zombie, who can never infect you.'},
 Ambassador:{p:3,m:['Right after the deal, announce that you’re an Ambassador and keep your card face up all game.','You’re immune to every power and condition.','Hostage counts ignore you: 18 players with 2 Ambassadors plays as a 16 player game.','Always use two, and never bury one.'],g:'Games of 11 or more players.',x:'Not recommended with the Zombie.'},
 Dealer:{p:13,m:[SHY],g:'Criminal.',x:'Information gets out very quickly.'},
 Enforcer:{p:17,m:['Show your card privately to two players and tell them they must reveal to each other.','You can’t pick yourself, but another Enforcer can pick you.','If one of them can’t card share, they must honestly say why, and the power is used up.'],g:'Agent, and games of 11 or more players.',x:LOW},
 Agent:{p:1,m:['Show your card privately and tell the player you’re using your Agent power.','If they can’t card share, they must honestly say why, and the power is used up.'],g:'Zombie, Medic, and other card share powers.',x:LOW},
 Mayor:{p:29,m:['The double vote counts for or against a new leader.'],g:'Rooms with an even number of players.'},
 Usurper:{p:47,m:['Nobody can replace you for the rest of that round, not even another Usurper.','If two Usurpers go in the same room and round, the first one stays leader.'],x:'Once your card is face up, you can’t card share or reveal normally.'},
 Security:{p:41,m:['Tell the player they’re going nowhere. If they’re on the other team, they can’t be a hostage this round.','If you pick a teammate by mistake, they must keep their card face up for the rest of the game.']},
 Capitalist:{p:9,m:['The trade happens before the next round starts, and before they show their card to anyone else.'],g:'Socialist.',x:'Doesn’t work well without the Socialist.'},
 Socialist:{p:43,m:['The trade happens before the next round starts, and before they show their card to anyone else.'],g:'Capitalist.',x:'Doesn’t work well without the Capitalist.'},
 Medic:{p:30,m:['Medics aren’t immune. If you pick up a condition, find the other Medic.'],g:'Characters that give out conditions.',x:'Confusing with the Zombie: a Medic who is a zombie cures first, then infects.'},
 Gorgon:{p:21,m:['During a vote, stoned players stand stiff with their arms straight down.']},
 Angel:{p:4,m:['Only spoken words count. You can mislead people in other ways.','Honest and liar cancel each other out.'],g:'Demon.'},
 Demon:{p:14,m:['Only spoken words count. You can show the truth in other ways.','Honest and liar cancel each other out.'],g:'Angel.',x:'Tough to pull off.'},
 Mime:{p:30,g:'Mummy.',x:'Some players really dislike this one.'},
 Mummy:{p:31,m:['Cursed players can’t use any power that needs them to speak, such as the Agent’s.'],g:'Mime.'},
 Paranoid:{p:34,g:'Psychologist, who can cure you.'},
 Gambler:{p:20,m:['Announce your guess after the last round, before anyone reveals.']},
 Sniper:{p:43,m:['Your target can be in either room.','A dead Bomber doesn’t go off, and Red wins if you kill the President.'],g:'Must be played with the Target and the Decoy.'},
 Target:{p:44,g:'Must be played with the Sniper and the Decoy.'},
 Decoy:{p:13,g:'Must be played with the Sniper and the Target.'},
 'Private Investigator':{p:36,m:['You guess first, before the Sniper and the Gambler.'],g:'Games of 10 or fewer players.',x:'Clashes with the Criminal and the Thug.'},
 Intern:{p:25,g:'Victim, Rival and Survivor.',x:'Can help Blue if there’s no Victim.'},
 Victim:{p:48,g:'Intern, Survivor and Rival.',x:'Can help Red if there’s no Intern.'},
 Rival:{p:39,g:'Survivor, Intern and Victim.',x:'Can help Blue if there’s no Survivor.'},
 Survivor:{p:44,g:'Rival, Victim and Intern.',x:'Can help Red if there’s no Rival.'},
 Ahab:{p:2,m:['Strictly, you win if Moby is dead and you aren’t, however that happens.'],g:'Must be played with Moby. Best with the Wife and Mistress too.',x:'Can help Red without the Wife and Mistress.'},
 Moby:{p:31,m:['Strictly, you win if Ahab is dead and you aren’t, however that happens.'],g:'Must be played with Ahab. Best with the Wife and Mistress too.',x:'Can help Red without the Wife and Mistress.'},
 Wife:{p:49,g:'Must be played with the Mistress. Best with Ahab and Moby too.',x:'Can help Blue without Ahab and Moby.'},
 Mistress:{p:31,g:'Must be played with the Wife. Best with Ahab and Moby too.',x:'Can help Blue without Ahab and Moby.'},
 Romeo:{p:40,g:'Must be played with Juliet. Good with the Butler and Maid.',x:LOW},
 Juliet:{p:26,g:'Must be played with Romeo. Good with the Butler and Maid.',x:LOW},
 Butler:{p:9,g:'Must be played with the Maid. Good with Romeo and Juliet.',x:LOW},
 Maid:{p:28,g:'Must be played with the Butler. Good with Romeo and Juliet.',x:LOW},
 Cupid:{p:13,m:['Show your card privately to two players and tell them they’re in love. You can’t pick yourself.','Ending together replaces whatever they were trying to do before.','Love and hate cancel each other out.'],g:'Eris.'},
 Eris:{p:18,m:['Show your card privately to two players and tell them they hate each other. You can’t pick yourself.','Ending apart replaces whatever they were trying to do before.','Love and hate cancel each other out.'],g:'Cupid.'},
 MI6:{p:30,g:'Nuclear Tyrant.'},
 'Hot Potato':{p:22,m:SWAP,g:'Bigger groups.',x:'Clashes with characters who can’t refuse a share, such as the Nuclear Tyrant.'},
 Leprechaun:{p:27,m:['If you’ve already been the Leprechaun, say so. You can’t take the card again.',...SWAP],g:'Bigger groups.',x:'Clashes with characters who can’t refuse a share, such as the Nuclear Tyrant.'},
 'Nuclear Tyrant':{p:33,m:['Starts foolish, so you can’t refuse an offer to card share.',SHY,'If you win, everyone else loses.'],g:'MI6.',x:'Clashes with card swappers like the Hot Potato and Leprechaun.'},
 Agoraphobe:{p:1,m:['It doesn’t matter who sends you. If you change rooms at all, you lose.']},
 Zombie:{p:51,m:['Team Zombie wins if everyone still alive at the end is a zombie.','New zombies keep their card and powers, but only the zombie goal counts now.','New zombies infect others too, so quietly tell people when you share with them.'],g:'Doctor and Engineer.',x:'Clashes with the Medic, Hot Potato, Ambassador and Immunologist, and with cards that stay face up, like the Usurper and Security.'},
};
if(typeof module!=='undefined') module.exports={ROLES,SETS,INFO,ambassadors,ADDONS,clash,addCards,withAdds,buildDeck,roleOf,hostages,endChecks};
