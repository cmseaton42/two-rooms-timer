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
  Ambassador:{d:'Card is face up all game. Walks freely between rooms, can’t vote and is never a hostage.'},
  Dealer:{d:'Card share with a Dealer and you become foolish: you can’t refuse a share.'},
  Enforcer:{d:'Once per round, forces two other players to card share with each other.'},
  Agent:{d:'Once per round, forces one player to card share with them.'},
  Mayor:{d:'Reveals publicly to have their leader vote count twice.'},
  Usurper:{d:'Once per game, reveals publicly to become the leader on the spot. Not in the last round.'},
  Medic:{d:'Card share with a Medic and you lose every condition you’ve picked up.'},
  Gorgon:{d:'Card share with a Gorgon and you become stoned: you can’t vote for a leader.'},
  Capitalist:{t:'b',d:'Anyone who card shares with them swaps their card for a Blue Team card.'},
  Socialist:{t:'r',d:'Anyone who card shares with them swaps their card for a Red Team card.'},
  Gambler:{t:'g',d:'Before the big reveal, guesses which team won. Wins if right.',e:'Gambler: before anyone reveals, say who you think won.',first:1},
  Sniper:{t:'g',d:'Shoots one player at the end. Wins by hitting the Target.',e:'Sniper: before anyone reveals, name who you shoot. You win if it’s the Target.',first:1},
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
  Leprechaun:{t:'z',d:'Swaps cards with anyone who card shares or color shares with them. Whoever holds it at the end wins. You can only be the Leprechaun once per game.',e:'Whoever holds the Leprechaun wins.'},
  "Private Investigator":{t:'g',d:'Wins by naming the buried card at the end. Only works if you bury a card.',e:'Private Investigator: name the buried card before anyone turns it over. You win if you’re right.',first:1},
  Angel:{d:'Must always tell the truth out loud.'},
  Demon:{d:'Must always lie out loud.'},
  Mime:{d:'Must try not to make a sound all game.'},
  Mummy:{d:'Card share with a Mummy and you’re cursed: you have to stay quiet.'},
  Paranoid:{d:'Can only card share, and only once all game.'},
  Security:{d:'Once per game, reveals publicly to stop one player being sent as a hostage.'},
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
 {id:'cardshare',name:'My First Card Share',stars:2,min:6,max:18,printed:6,src:'Rulebook p. 13',...PB,pairs:['Negotiator'],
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
 {id:'second',name:'The Second Game',stars:3,min:10,max:22,src:'Not in the rulebook',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Shy Guy','Criminal','Psychologist'],
  why:'A BoardGameGeek host’s follow-up for new groups. Sharing can silence you, and someone can cure it.',tip:'If you card share with a Criminal, you’re shy from then on.'},
 {id:'valentine',name:'Valentine’s Day',stars:3,min:12,max:18,printed:12,src:'Rulebook p. 23',blue:['President','Eris'],red:['Bomber','Cupid'],grey:['Ahab','Moby','Wife','Mistress','Rival','Intern','Survivor','Victim'],
  why:'Couples, rivals and grudges. Each goal is easy, but together they pull the rooms apart.',tip:'Most of these players don’t care who wins. Make deals.'},

 {id:'infection',name:'Arbitrary Infection',stars:4,min:11,max:20,printed:11,bury:1,src:'Rulebook p. 25',blue:['President','Doctor','President’s Daughter','Nurse'],red:['Bomber','Engineer','Martyr','Tinkerer'],grey:['Agoraphobe'],green:['Zombie'],
  why:'The Standard with a Zombie loose in it. You have to share, and sharing can infect you.',tip:'You must bury a card. Play The Standard first.'},
 {id:'bipolar',name:'Bipolar',stars:4,min:12,max:20,printed:12,noTeam:1,src:'Rulebook p. 23',...PB,pairs:['Criminal','Enforcer','Psychologist','Dealer'],grey:['Nuclear Tyrant','Hot Potato'],
  why:'Forced shares, card swaps and a Tyrant who can beat everybody.',tip:'The Tyrant can’t refuse a share. Find them early.'},
 {id:'antitrust',name:'Antitrust',stars:4,min:13,max:22,printed:13,src:'Rulebook p. 23',...PB,pairs:['Criminal','Immunologist','Ambassador','Spy','Coy Boy'],grey:['Hot Potato'],
  why:'Nothing you see is safe to believe, and Ambassadors carry news between rooms.',tip:'Ambassadors announce themselves as soon as the cards are dealt.'},
 {id:'bashful',name:'Bashful Bash',stars:4,min:16,max:26,printed:14,src:'Rulebook p. 24',...PB,pairs:['Shy Guy','Coy Boy','Spy','Negotiator','Criminal','Thug','Psychologist'],
  why:'Almost everyone has a limit on what they can show, so bluffing wins it.',tip:'The rulebook prints “at least 14”, but its own list is 16 cards, so this starts at 16.'},
 {id:'coldwar',name:'Cold War',stars:5,min:15,max:26,printed:15,src:'Rulebook p. 24',blue:['President','Capitalist'],red:['Bomber','Socialist'],pairs:['Agent','Negotiator','Coy Boy','Spy'],grey:['MI6'],
  why:'Players switch teams mid-game, and Agents can force anyone to share.',tip:'Keep spare Blue Team and Red Team cards handy for the swaps.'},
 {id:'coverup',name:'The Cover-up',stars:5,min:16,max:30,printed:16,noTeam:1,src:'Rulebook p. 25',blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Coy Boy','Enforcer','Immunologist','Mayor','Spy','Usurper'],optional:['Medic','Gorgon'],
  why:'A fight over who leads each room. The best choice for a big, experienced group.',tip:'Medics and Gorgons are optional in the rulebook. They join here at 18 and 20 players.'},
];

/* Add-ons: small groups of cards that can go into any layout.
   g: tab. w: how much harder it makes the game, in stars. Card endings b, r, g, z are the card's side.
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
 {id:'zombie',g:'wild',w:1,name:'Zombie',cards:['Zombie z'],d:'Anyone who shares with a Zombie joins the Zombies.',not:['Ambassador','Immunologist','Medic','Hot Potato']},

 {id:'doctor',g:'roles',w:.5,name:'Doctor and Engineer',cards:['Doctor b','Engineer r'],bury:['Nurse b','Tinkerer r'],d:'The President and the Bomber each have someone they must card share with.'},
 {id:'spies',g:'roles',w:0.5,name:'Spies',cards:['Spy b','Spy r'],d:'Each one’s card shows the other team’s color.',big:1,goes:'coy',tip:'Spies work best with Coy Boys, because everyone has a reason to color share.'},
 {id:'coy',g:'roles',w:0.5,name:'Coy Boys',cards:['Coy Boy b','Coy Boy r'],d:'They can only color share.',big:1},
 {id:'shy',g:'roles',w:0.5,name:'Shy Guys',cards:['Shy Guy b','Shy Guy r'],d:'They can’t show anyone their card.'},
 {id:'negotiator',g:'roles',w:0.5,name:'Negotiators',cards:['Negotiator b','Negotiator r'],d:'They can only card share.',big:1},
 {id:'criminal',g:'roles',w:0.5,name:'Criminals',cards:['Criminal b','Criminal r'],d:'Card share with one and you can’t show your card anymore.',big:1,not:['Private Investigator'],goes:'psych',tip:'Criminals work best with Psychologists, who can undo the damage.'},
 {id:'thug',g:'roles',w:0.5,name:'Thugs',cards:['Thug b','Thug r'],d:'Card share with one and you can only color share.',big:1,not:['Private Investigator'],goes:'psych',tip:'Thugs work best with Psychologists, who can undo the damage.'},
 {id:'psych',g:'roles',w:0.5,name:'Psychologists',cards:['Psychologist b','Psychologist r'],d:'They can cure players who are shy or coy.'},
 {id:'dealer',g:'roles',w:0.5,name:'Dealers',cards:['Dealer b','Dealer r'],d:'Card share with one and you can’t refuse a share anymore.'},
 {id:'immune',g:'roles',w:0.5,name:'Immunologists',cards:['Immunologist b','Immunologist r'],d:'Nothing affects them.',not:['Zombie']},
 {id:'ambassador',g:'roles',w:0.5,name:'Ambassadors',cards:['Ambassador b','Ambassador r'],d:'Face up all game, and free to walk between rooms.',big:1,not:['Zombie']},
 {id:'agent',g:'roles',w:0.5,name:'Agents',cards:['Agent b','Agent r'],d:'Once per round, they force someone to card share with them.',big:1},
 {id:'enforcer',g:'roles',w:0.5,name:'Enforcers',cards:['Enforcer b','Enforcer r'],d:'Once per round, they force two other players to card share.',big:1},
 {id:'mayor',g:'roles',w:0.5,name:'Mayors',cards:['Mayor b','Mayor r'],d:'They can reveal themselves to make their vote count twice.'},
 {id:'usurper',g:'roles',w:0.5,name:'Usurpers',cards:['Usurper b','Usurper r'],d:'Once per game, they can take over as leader.'},
 {id:'security',g:'roles',w:0.5,name:'Security',cards:['Security b','Security r'],d:'Once per game, they stop a player being sent as a hostage.'},
 {id:'angel',g:'roles',w:0.5,name:'Angels',cards:['Angel b','Angel r'],d:'They must always tell the truth.'},
 {id:'demon',g:'roles',w:0.5,name:'Demons',cards:['Demon b','Demon r'],d:'They must always lie, which is harder than it sounds.'},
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
  o.stars=Math.min(5,s.stars+Math.ceil(w));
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
function endChecks(s,n){
  const d=buildDeck(s,n),names=[...new Set([...d.b,...d.r,...d.g,...d.z])];
  const list=names.map(x=>({x,...roleOf(s,x)})).map(o=>o.own&&o.t==='g'&&o.d?{...o,e:o.x+': '+o.d}:o).filter(o=>o.e);
  return {first:list.filter(o=>o.first).map(o=>o.e),rest:list.filter(o=>!o.first).map(o=>o.e),doctor:names.includes('Doctor'),engineer:names.includes('Engineer')};
}
if(typeof module!=='undefined') module.exports={ROLES,SETS,ADDONS,clash,addCards,withAdds,buildDeck,roleOf,hostages,endChecks};
