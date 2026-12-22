const campaign={
 sample:true,
 month:'January',nextMonth:'February',
 current:{
  company:'North Foods',demand:'Label smaller packs on the shelf',
  example:'Example: a 500 g box becomes 400 g at the same $4 price, and nothing on the shelf says so.',
  aim:25000,pledged:8350,members:214,
  products:[
   {name:'Morning Mill',what:'Corn flakes',price:5.20,perMonth:2,
    owner:{company:'North Foods',owner:'Larkspur Capital Partners',kind:'big',billionaire:true,source:'Sample: company annual report, p. 41',checked:'2026-12-01'},
    alts:[{name:'Harbour Mill',kind:'independent',where:'3 km',price:5.40,note:'Family-run, says so on its own site'},{name:'Hillside Bakery Co-op',kind:'co-op',where:'6 km',price:5.10,note:'Member-owned'}]},
   {name:'Bright Oats',what:'Rolled oats',price:4.75,perMonth:2,
    owner:{company:'North Foods',owner:'Larkspur Capital Partners',kind:'big',source:'Sample: company annual report, p. 41',checked:'2026-12-01'},
    alts:[{name:'Hillside Grain Co-op',kind:'co-op',where:'5 km',price:4.60,note:'Member-owned'}]},
   {name:'Breakwater',what:'Coffee',price:12.50,perMonth:1,
    owner:{company:'Breakwater Coffee Ltd.',owner:'Widely held public company',kind:'big',source:'Sample: stock exchange filing',checked:'2026-11-20'},
    alts:[]},
   {name:'Daylight',what:'Sparkling water',price:2.75,perMonth:4,
    owner:{company:'Daylight',owner:null,kind:'none'},
    alts:[{name:'Springline Refills',kind:'local',where:'1 km',price:2.20,note:'Refill station, locally owned'}]}
  ],
  calls:[
   {who:'Your member of Parliament',where:'Constituency office',phone:'613-555-0140',ask:'Support clear labels when a pack gets smaller.',say:'Hello, I live in your riding. When a pack gets smaller and the price stays the same, shoppers should be told on the shelf. Will you support that?'},
   {who:'North Foods customer care',where:'Company line',phone:'800-555-0141',ask:'Ask when the company will label smaller packs.',say:'Hello. I am a customer. I would like to know when you will label smaller packs on the shelf.'}
  ]
 },
 counter:{switched:312,moved:9140,average:29.3,neighbours:38,stays:3210},
 candidates:[
  {name:'Shop A',demand:'Show prices per 100 g',votes:208,groups:[18,17],aim:18000,
   products:['Hearth Loaf','Everyday Rice 500 g','Farm Eggs, dozen'],
   calls:[{who:'Your member of Parliament',where:'Constituency office',phone:'613-555-0142',ask:'Support unit prices on every online listing.',say:'Hello, I live in your riding. Online shoppers cannot compare bags of different sizes. Will you support a unit price on every listing?'},
          {who:'Shop A customer care',where:'Company line',phone:'800-555-0143',ask:'Ask for a price per 100 g beside the pack price.',say:'Hello. Please show the price per 100 grams beside each pack price.'}],
   statement:'Online shops should show the price per 100 g beside the price of the pack.',
   why:'Shoppers trying to compare bags of different sizes have to do the maths themselves. They want the same unit on each listing.',
   reply:'The shop says shoppers can sort by the price of the whole bag.',
   check:'Check ten listings of different sizes. Can shoppers compare them without doing a calculation?',
   request:'Ask the retailer to show a unit price.',barrier:0,book:'0-0'},
  {name:'Wholesaler B',demand:'Let households combine small orders',votes:207,groups:[17,9],aim:12000,
   products:['Bulk Lentils 5 kg','Case of Pears','Oat Flour 10 kg'],
   calls:[{who:'Your city councillor',where:'Ward office',phone:'613-555-0144',ask:'Ask for a drop point that several households can share.',say:'Hello, I live in your ward. Several households want to share one delivery. Could the city help find a shared drop point?'},
          {who:'Wholesaler B sales desk',where:'Company line',phone:'800-555-0145',ask:'Ask for one delivery with separate payments.',say:'Hello. Would you deliver to one address and take separate payments from each household?'}],
   statement:'A supplier should let households combine orders while paying separately.',
   why:'A household can spend $14. The supplier will only deliver $50 or more to one address.',
   reply:'The wholesaler says small deliveries cost too much. It would consider one drop for several neighbours.',
   check:'Try placing three small orders together. Check the delivery charge and who has to pay first.',
   request:'Ask for one delivery with separate payments.',barrier:1,book:'1-0'},
  {name:'Delivery service C',demand:'Offer an evening collection time',votes:126,groups:[14,16],aim:9000,
   products:['Same-day grocery drop','Weekly produce box','Pharmacy pickup'],
   calls:[{who:'Your member of the legislature',where:'Constituency office',phone:'613-555-0146',ask:'Ask about evening pickup for shift workers.',say:'Hello, I live in your area. People on late shifts cannot collect an order before four. Will you raise it?'},
          {who:'Delivery service C support',where:'Company line',phone:'800-555-0147',ask:'Ask for a trial evening stop.',say:'Hello. Could you try an evening collection stop for people who finish work late?'}],
   statement:'People who work through the day should be able to collect an order in the evening.',
   why:'The only collection window ends at four. People on the late shift can pay for the food but cannot reach it.',
   reply:'The service says evening staffing would cost more.',
   check:'Look for an evening slot on the booking page. Ask who can use it and whether the fee changed.',
   request:'Ask the delivery service to trial a later stop.',barrier:7,book:'1-1'}
 ]
}

;[
 ['Loop Social','Let people switch off targeted ads','Sponsored posts','Users want a permanent setting.','Try the setting again after signing back in.',[17,12]],
 ['Reel Club','Make cancelling as easy as joining','Streaming plan','Members must call during business hours to cancel.','Check whether a subscriber can cancel online.',[16,17]],
 ['Oak Bank','Show the full monthly fee upfront','Everyday account','The minimum balance is hard to find.','Compare the account summary with the first statement.',[12,15]]
].forEach(([name,demand,product,why,check,groups],k)=>campaign.candidates.push({
 name,demand,products:[product],why,check,groups,votes:[189,167,98][k],aim:[0,12000,15000][k],
 statement:['People should be able to opt out of targeted ads.','A subscription should be as easy to cancel as it is to start.','An account should show fees before you sign up.'][k],
 calls:[{who:'Customer service',where:name,ask:demand+'.',say:'Can you tell me who can change this policy?'}],
 reply:'No response in this example yet.',request:demand+'.',barrier:6,book:'0-3'
}))
