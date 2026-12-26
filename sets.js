/* Character sets. Role data is paraphrased from the publisher's rulebook and character guide.
   pairs: one red + one blue card each. blue/red/grey: single cards. */
const ROLES = {
  President:{t:'b',d:'Blue wins if the President ends the game away from the Bomber.'},
  Bomber:{t:'r',d:'Red wins if the Bomber ends the game in the President’s room.'},
  Doctor:{t:'b',d:'The President must card share with the Doctor, or Blue loses.',e:'Did the President card share with the Doctor? If not, Blue loses.'},
  Engineer:{t:'r',d:'The Bomber must card share with the Engineer, or Red loses.',e:'Did the Bomber card share with the Engineer? If not, the bomb never goes off and Red loses.'},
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
  Usurper:{d:'Once per game, reveals publicly to become the leader on the spot.'},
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
  Cupid:{t:'b',d:'Once per game, makes two players fall in love. They must end in the same room.',e:'Cupid’s couple must be in the same room, or they both lose.'},
  Eris:{t:'r',d:'Once per game, makes two players hate each other. They must end in different rooms.',e:'Eris’s pair must be in different rooms, or they both lose.'},
  MI6:{t:'g',d:'Wins by card sharing with both the President and the Bomber.',e:'MI6 wins if they card shared with both the President and the Bomber.'},
  "Hot Potato":{t:'g',d:'Swaps cards with anyone who shares with them. Whoever holds it at the end loses.',e:'Whoever holds the Hot Potato loses.'},
  "Nuclear Tyrant":{t:'g',d:'Wins alone if neither the President nor the Bomber card shares with them.',e:'Nuclear Tyrant wins alone unless the President or the Bomber card shared with them.'},
  Agoraphobe:{t:'g',d:'Wins by never leaving their first room.',e:'Agoraphobe wins if they never changed rooms.'},
  Zombie:{t:'g',d:'Card share with a Zombie and you join Team Zombie.',e:'Zombies win if every living player is a zombie.'},
};
const PB={blue:['President'],red:['Bomber']};
const RULEBOOK='Rulebook', FAN='Fan teaching order';
const SETS=[
 {id:'first',name:'First Boom',stars:1,min:6,max:17,src:RULEBOOK,...PB,
  why:'The game in its simplest form. Start here if anyone is new.',
  tip:'With 10 or fewer players, skip color sharing. It gives too much away.'},
 {id:'doctor',name:'Fun with Card Sharing',stars:2,min:8,max:18,src:RULEBOOK,blue:['President','Doctor'],red:['Bomber','Engineer'],
  why:'Gives the President and the Bomber someone to find, so nobody can just hide.',
  tip:'Both teams can lose. Remind everyone before you start.'},
 {id:'shy',name:'Doctors and Shy Guys',stars:2,min:10,max:20,src:FAN,blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Shy Guy'],
  why:'Adds one easy rule: some people can’t show you their card. Talking matters more.',
  tip:'“I’m a Shy Guy” is also a great lie.'},
 {id:'color',name:'Fun with Color Sharing',stars:2,min:11,max:20,src:RULEBOOK,...PB,pairs:['Coy Boy','Spy'],
  why:'Teaches color sharing, then makes you doubt it. Spies show the wrong color.',
  tip:'Check that both Spies understand which team they’re really on.'},
 {id:'standard',name:'The Standard',stars:2,min:7,max:20,bury:1,src:RULEBOOK,blue:['President','Doctor','President’s Daughter','Nurse'],red:['Bomber','Engineer','Martyr','Tinkerer'],
  why:'The rulebook’s everyday set. One card stays hidden, and backups cover the key roles.',
  tip:'Take one card at random and put it aside without looking.'},

 {id:'lovehate',name:'Love and Hate for Six',stars:3,min:6,max:6,src:RULEBOOK,...PB,grey:['Ahab','Moby','Wife','Mistress'],
  why:'Made for exactly six. Everyone has a rival and there are no filler roles.',
  tip:'Read all six goals aloud before you deal.'},
 {id:'sudden',name:'Sudden Death',stars:3,min:6,max:14,src:RULEBOOK,blue:['President','Doctor','Tuesday Knight'],red:['Bomber','Engineer','Dr. Boom'],
  why:'The wrong card share ends the game on the spot. Great for small, bold groups.',
  tip:'Games can end in a minute, so plan to play a few.'},
 {id:'grey',name:'Grey-duation',stars:3,min:9,max:17,src:RULEBOOK,...PB,grey:['Sniper','Target','Decoy','Intern','Victim'],
  why:'Introduces grey roles: players with their own goals who aren’t on either team.',
  tip:'The Sniper takes their shot before anyone reveals.'},
 {id:'second',name:'The Second Game',stars:3,min:10,max:22,src:FAN,blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Shy Guy','Criminal','Psychologist'],
  why:'The next step after Doctors and Shy Guys. Sharing can now silence you, and someone can cure it.',
  tip:'If you card share with a Criminal, you’re shy from then on.'},
 {id:'valentine',name:'Valentine’s Day',stars:3,min:12,max:18,src:RULEBOOK,blue:['President','Cupid'],red:['Bomber','Eris'],grey:['Ahab','Moby','Wife','Mistress','Rival','Intern','Survivor','Victim'],
  why:'Couples, rivals and grudges. Each goal is easy, but together they pull the rooms apart.',
  tip:'Most of these players don’t care who wins. Make deals.'},

 {id:'infection',name:'Arbitrary Infection',stars:4,min:11,max:20,bury:1,src:RULEBOOK,blue:['President','Doctor','President’s Daughter','Nurse'],red:['Bomber','Engineer','Martyr','Tinkerer'],grey:['Agoraphobe','Zombie'],
  why:'The Standard with a Zombie loose in it. You have to share, and sharing can infect you.',
  tip:'New zombies infect others too. Play The Standard first.'},
 {id:'bipolar',name:'Bipolar',shown:'Power Trip',stars:4,min:12,max:20,src:RULEBOOK,...PB,pairs:['Criminal','Enforcer','Psychologist','Dealer'],grey:['Nuclear Tyrant','Hot Potato'],
  why:'Forced shares, card swaps and a Tyrant who can beat everybody.',
  tip:'The Tyrant can’t refuse a share. Find them early. The rulebook calls this set “Bipolar”.'},
 {id:'antitrust',name:'Antitrust',stars:4,min:13,max:22,src:RULEBOOK,...PB,pairs:['Criminal','Immunologist','Ambassador','Spy','Coy Boy'],grey:['Hot Potato'],
  why:'Nothing you see is safe to believe, and Ambassadors carry news between rooms.',
  tip:'Ambassadors announce themselves as soon as the cards are dealt.'},
 {id:'bashful',name:'Bashful Bash',stars:4,min:16,max:26,src:RULEBOOK,...PB,pairs:['Shy Guy','Coy Boy','Spy','Negotiator','Criminal','Thug','Psychologist'],
  why:'Almost everyone has a limit on what they can show, so bluffing wins it.',
  tip:'The rulebook says 14 or more, but the full list is 16 cards. For 14, drop the Thugs.'},
 {id:'coldwar',name:'Cold War',stars:5,min:15,max:26,src:RULEBOOK,blue:['President','Capitalist'],red:['Bomber','Socialist'],pairs:['Agent','Negotiator','Coy Boy','Spy'],grey:['MI6'],
  why:'Players switch teams mid-game, and Agents can force anyone to share.',
  tip:'Keep spare Blue Team and Red Team cards handy for the swaps.'},
 {id:'coverup',name:'The Cover-up',stars:5,min:16,max:30,src:RULEBOOK,blue:['President','Doctor'],red:['Bomber','Engineer'],pairs:['Coy Boy','Enforcer','Immunologist','Mayor','Spy','Usurper'],
  why:'A fight over who leads each room. The best choice for a big, experienced group.',
  tip:'Expect the leader to change a lot. Keep votes quick and loud.'},
];
SETS.forEach(s=>{if(s.shown)s.name=s.shown});

function buildDeck(s,n){
  const total=n+(s.bury?1:0);
  const b=[...s.blue],r=[...s.red],g=[...(s.grey||[])];
  (s.pairs||[]).forEach(p=>{b.push(p);r.push(p)});
  let left=total-b.length-r.length-g.length;
  if(left<0) return null;
  if(left%2){g.push('Gambler');left--}
  return {b,r,g,team:left/2,total,bury:!!s.bury};
}
function hostages(n,long){
  if(!long) return n<=10?[1,1,1]:n<=21?[2,1,1]:[3,2,1];
  return n<=13?[2,2,2,1,1]:n<=17?[3,2,2,1,1]:n<=21?[4,3,2,1,1]:[5,4,3,2,1];
}
function endChecks(s,n){
  const d=buildDeck(s,n),names=[...new Set([...d.b,...d.r,...d.g])];
  const list=names.map(x=>ROLES[x]).filter(x=>x.e);
  return {first:list.filter(x=>x.first).map(x=>x.e),rest:list.filter(x=>!x.first).map(x=>x.e)};
}
if(typeof module!=='undefined') module.exports={ROLES,SETS,buildDeck,hostages,endChecks};
