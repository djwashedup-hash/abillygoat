const cases=campaign.candidates
const links=[
 {title:'Who can afford the order?',low:'The minimum is $50. One person has $14. Could several people order together?',mid:'The group can cover $50, but who can pay before everyone settles up?',high:'The group can meet the minimum. Could it negotiate separate payments for the next group?',
  proposal:'Share one delivery',role:'Check prices from home',task:'Compare the delivered cost per 100 g for the same three items.',need:'a supplier willing to take separate payments',book:'0-0',read:'Why compare unit prices?',place:'Ottawa’s Good Food Box',field:'1-0'},
 {title:'Who would you trust to pay?',low:'Someone has to collect the money. Would you join if you had to send it to a stranger?',mid:'People know the organiser. How will everyone check the bill?',high:'People trust the group. How could a newcomer check the figures too?',
  proposal:'Let each person check their share',role:'Check the group receipt',task:'Compare each price with the order and flag substitutions.',need:'a second person to check any refund',book:'0-1',read:'How could we check the bill?',place:'Québec’s collective kitchens',field:'1-2'},
 {title:'Who knows how to run it?',low:'Nobody has handled a group order before. Who could show us how?',mid:'One person knows the process. What happens when they are away?',high:'Several people know the routine. Could they teach the next group?',
  proposal:'Run a practice packing day',role:'Write a packing checklist',task:'List the steps from unpacking the delivery to checking each bag.',need:'a partner willing to show the first shift how',book:'1-3',read:'What help does a new market get?',place:'Québec’s collective kitchens',field:'1-2'},
 {title:'Where does extra food go?',low:'A whole case may spoil before anyone can use it. Can we order less?',mid:'Most food is spoken for. Who can use any surplus on the day?',high:'There is room to store a surplus. Could another group share it?',
  proposal:'Make a plan for extra produce',role:'Check what can be shared',task:'Ask a community kitchen which items it can take and when.',need:'an agreed collection time with the kitchen',book:'0-2',read:'What happens to leftovers?',place:'Community markets in Toronto',field:'1-3'},
 {title:'Whose food is on the list?',low:'A standard box might contain little that some families cook. What would they choose?',mid:'Several households want the same ingredients. Who is still missing from the conversation?',high:'The list suits many kitchens. Which recipes could help new households take part?',
  proposal:'Let households choose the list',role:'Gather ingredient requests',task:'Ask each household what they would use and what they would leave behind.',need:'someone to check which items the supplier can offer',book:'1-2',read:'How do people plan meals together?',place:'Community markets in Toronto',field:'1-3'},
 {title:'Would people feel welcome?',low:'Someone wants the food but finds a busy pickup hard. Is there a quieter way?',mid:'Some want to stay and talk. Others want to collect their bag and go.',high:'People enjoy meeting here. Could the group welcome someone on their first visit?',
  proposal:'Offer a quiet pickup time',role:'Welcome new neighbours',task:'Explain how to collect a bag or leave without joining a gathering.',need:'a host who can keep a quieter time available',book:'1-1',read:'When can people come?',place:'Ottawa’s Good Food Box',field:'1-0'},
 {title:'Who has a say?',low:'The person paying for the order chooses everything. How could others change the list?',mid:'The group votes on food, but who can challenge a substitution?',high:'The group makes decisions together. How can another neighbourhood adapt its rules?',
  proposal:'Agree on substitutions before ordering',role:'Collect preferences',task:'Ask which swaps are acceptable and make it easy to decline.',need:'the households to agree on a refund rule',book:'0-3',read:'Where can agreement mislead us?',place:'Québec’s collective kitchens',field:'1-2'},
 {title:'Who can get to pickup?',low:'The group can afford delivery. Who will take a bag to someone who cannot get there?',mid:'One driver can help. What happens when their shift changes?',high:'Several neighbours can deliver. Can another group use a spare stop?',
  proposal:'Arrange a second pickup or a drop-off',role:'Check pickup times',task:'Ask people which times work without asking them to explain why.',need:'someone to confirm a late pickup or a delivery',book:'1-0',read:'How does a pickup work?',place:'Fairview in Halifax',field:'1-1'}
]
const barriers=[
 [0,'It costs too much','Compare the price per 100 g and delivery.'],
 [1,'I can’t pay for everyone','Find a way to split the bill.'],
 [7,'I can’t get to pickup','Arrange a later stop or a drop-off.']
]
const samples=[
 [14,17,12],
 [14,17,12,7]
]

const levelActs=[
 [['Pool money for one delivery','Count who can chip in','Ask each household what it could add, from nothing up to $14.','someone to hold the money safely until delivery','How do small orders add up?'],
  ['Ask for separate payments','Draft the request to the supplier','Write one short message asking for one delivery with separate payments.','a supplier contact who can say yes','What would a supplier need to hear?']],
 [['Choose who holds the money','Suggest two people the group might trust','Ask neighbours who they would hand money to, and why.','two people willing to take turns','Who could we trust to pay?'],
  ['Let a newcomer check the figures','Walk a newcomer through the bill','Show one new household the receipt and how each price was checked.','a newcomer who wants to see the figures','How can a newcomer check the bill?']],
 [['Find someone who has run a group order','Ask around for experience','Ask one neighbour or group who has packed a shared order before.','one person willing to answer questions','Who has done this before?'],
  ['Teach the next group','Write the lessons down','List what went well and what went wrong in the last order so the next group can read it.','one person from the last order to review it','How do groups pass on what they know?']],
 [['Order less food','Count what will be used','Ask each household how much it can use before the food spoils.','a final count before the order closes','What happens to leftovers?'],
  ['Share a surplus with another group','Offer spare produce','Tell a nearby kitchen or group what extra is available and when to collect it.','a collection time the other group can meet','Who can take extra food?']],
 [['Ask what people cook','Ask for a favourite dish','Ask each household for one dish it would cook from the order.','someone to gather the answers','How do people plan meals together?'],
  ['Pass recipes on to new households','Share a recipe card','Write one recipe that uses items from the order, for a household new to them.','a way to hand the cards out','How do people plan meals together?']],
 [['Make pickup easy to leave','Say plainly that people can take a bag and go','Write two lines for the pickup notice: collect and leave, or stay and talk.','someone to put up the notice','When can people come?'],
  ['Welcome a first-time visitor','Greet someone new','Offer to meet a first-time household at the door and show them how it works.','a greeter for each pickup','When can people come?']],
 [['Let one more person choose','Ask one household what it would change','Ask one household that is not on the list which swap or change it would want.','the organiser to listen to the answer','Where can agreement mislead us?'],
  ['Share the rules with another neighbourhood','Write the rules in plain words','Write how the group decides substitutions on one page another group could copy.','a group that wants to borrow it','Where can agreement mislead us?']],
 [['Find a driver','Ask who could drive','Ask neighbours who has a car and a free hour on pickup day. Do not ask why anyone cannot go.','one driver for one day','How does a pickup work?'],
  ['Offer a spare stop to another group','Check spare seats','Tell another group which route has room for a second stop.','a group whose pickup fits the route','How does a pickup work?']]
]
links.forEach((l,i)=>{
 const mk=a=>({proposal:a[0],role:a[1],task:a[2],need:a[3],ask:a[4]})
 l.acts=[mk(levelActs[i][0]),{proposal:l.proposal,role:l.role,task:l.task,need:l.need,ask:l.read},mk(levelActs[i][1])]
})
