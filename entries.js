const sections=`
#Follow a purchase|billy
Receipt camera|Photograph a receipt, review the shop and items, then follow a brand.|receipt_parser
Name search|Look up a product or company without buying it.|scan_first_screen
Barcode|Scan a package and check the suggested match.|product_lookup_service
Paste a receipt|Bring in the text of an order or email.|unified_add_screen
Enter by hand|Record a purchase or fix what the scan read.|purchase_service
Missing records|Ask for a lookup when the name is missing.|scan_miss_service
Scan history|Revisit barcodes you scanned and update whether you bought an item.|your_scans_screen
Receipt totals|Opt in to monthly ranges by owner and product type in the market plan.|receipt_totals_service|off
#Who owns what?|chain0
Ownership chain|Go from a label to a parent company, then follow the next link.|receipt_chain_service
Ownership gauge|Read the kind of ownership on file. Some records are incomplete.|gauge_reading
Futurism tower|Open a layer to see a stake. Check whether it measures equity or votes.|ownership_stack
Shareholder details|See what else the record connects to that holder.|shareholder_detail_sheet
Connections map|Follow links among companies and owners.|connections_map_screen
Company record|Read the source and date beside each claim.|on_file_section
Outside assessments|See who rated a company and what they measured.|on_file_section
Corrections|Offer evidence and see which facts are under review.|facts_being_checked_screen
Monopolies|Explore concentration in an industry.|monopolies_screen
Power and history|Trace how power accumulated and how people can respond.|levers_of_power_screen
Data centres|Check records about computing infrastructure.|data_centers_screen
#Alternatives and shopping|options
Alternatives|Find other ways to meet the same need.|alternatives_screen
Side by side|Compare a proposed switch with what you use now.|alternative_comparison_screen
Rank and share|Order your choices and pass a list along.|rank_alternatives_screen
Missing options|Ask for a product or suggest a local place.|alternative_request_service
My List|Add items, share a list and check it in the shop.|shared_list_service
Voice input|Speak a shopping list.|voice_add_sheet
Weekly plan|Organise shopping for the week.|week_plan_screen
Campaign route|See who owns what and which issues people are taking on.|route_screen
Store mode|Check off purchases and record spending.|store_mode_screen
Shelf prices|Look up or contribute a price seen in store.|shelf_prices_screen
Price changes|Investigate price rises and possible causes.|price_rises_card
Buy together|Look for existing buying clubs and shared delivery groups.|buy_together_section
Community demand|Signal what you would buy nearby.|community_demand_screen|off
#Money and attention|billy
Bank files|Import a CSV or PDF statement and review matches.|csv_review_screen
Bank connection · Pro|Connect an eligible account where supported.|bank_connect_flow
Purchase alerts|Read supported transaction alerts with permission.|purchase_alert_parser
Recurring charges · Pro|Find bills that keep coming back.|repeat_charges_screen
Money flows|See where tracked purchases go.|money_flow_service
Company spending|See how much of your tracked spending relates to a company.|company_spend_summary
Switch history|Report a switch and see how many people have verified theirs.|switch_service
Pro insights|Explore insights from your own spending. Access depends on membership.|pro_insights_service
Data export|Make a CSV copy with the export tool.|pro_csv_export
Attention|See how much time you spend with ad-funded apps. Android usage access is optional.|attention_statement_screen
Screen time capture|Review a screen-time image for an attention check.|attention_screenshot
#Consumer Union and campaigns|union
Boycotts|Read the demand, the evidence and the company’s response.|boycott_campaign_service
Propose a campaign|Bring a demand forward for review.|boycott_campaign_service
Commitments|Choose how to take part and revisit that choice.|commitment_service
Blackout Day|Join a coordinated day of action.|blackout_card
Day reports|Report what happened, including a switch or a barrier.|blackout_report|off
Next month|Express a preference for the next campaign. Automatic selection depends on settings.|monthly_action_service
Daily question|Help choose a nearer action.|todays_question_screen
Statements and agreement|Consider ideas from other members.|deliberation_service
Union demands|Weigh in on what the Union asks for.|union_decide_screen
Campaign record|Check what members did and what the company changed.|boycott_outcome
Organiser tools|Apply to organise and manage demands.|organizer_dashboard_screen
Union course|Follow the steps of a coordinated campaign when available.|course_steps_screen
Action away from screens|Read about organising with others.|unionize_manual_screen
#Public life and preferences|talk0
Public money|Look up public spending records.|public_money_screen
Political money|Review totals connected to official records.|political_money_service
Lobbying|Compare lobbying contacts and legislative votes. Timing alone cannot show influence.|lobbying_and_votes_screen
Parliament|Follow bills and see how representatives voted.|parliament_bills_screen
Contact an office|Find a representative and a way to reach them. On iPhone, call your MP or member of Congress in one tap.|official_screen
Speed Dial|Find local petitions and letters to representatives.|speed_dial|soon
Write a draft|Write a letter to your representative and send it from your own email.|speed_dial_write|soon
Representatives|Look up which office to contact.|official_screen
Compass|See how many records and alternatives billy has found.|compass_screen
Neighbourhood links|See the route into parley.|parley_door_host
Saved findings|Return to records and discoveries.|what_youve_found_screen
Charter|Read the rules for participation.|charter_screen
Display and shortcuts|Choose the theme, starting view and extras.|settings_screen
Safety and account|Manage sign-in, notifications and blocked accounts.|blocked_users_screen
#Read your neighbourhood|parley
Find a neighbourhood|Search for a place or return to one you know.|pick_neighbourhood_screen
Local map|Explore nearby places and community resources.|place_map
Wealth Wheel|Describe eight kinds of wealth, from care to agency.|wealth_ring_screen
Reasons and range|Compare different views of the same place and see why people chose them.|wealth_reasons_sheet
Compass|Explore places to live, share, grow or repair.|compass_map_screen
Community patterns|Open examples of projects and their evidence in parley’s own field guide.|field_guide_screen
Local questions|Read local questions.|clarity_board_screen|off
Updates|See what changed since your last visit.|since_you_were_here
#Find common ground|proposal
Town Hall|See what needs help, open proposals and recent wins.|town_hall_screen
Clarity|Review reasons and ideas.|clarity_session_screen|off
Start a proposal|Propose a change. Offer to lead or leave that role open.|propose_to_place_sheet
Back a proposal|Support a neighbour’s idea or withdraw support.|proposal_page
Statements|Add one idea for others to weigh in on.|add_statement_field
Reactions|Respond to individual statements.|vote_buttons
Ballots|Review choices and the result of a neighbourhood ballot.|consensus_results_screen
Decisions|Record what the group decided.|record_decision_sheet
Emotional Weather|See how the group’s feelings change over time.|feeling_weather_stream
#People and projects|proposal
People|Discover who is involved and what they can offer.|people_screen
Visibility|Choose whether other members can see you in a village.|be_seen_here_screen
Skills and offers|Ask for help or offer time, practical help or a skill.|add_offer_sheet
Projects|Start a shared project and see what it needs.|start_project_sheet
Roles|Describe a job that someone could take on.|add_role_sheet
Events|Plan a meeting or activity.|add_event_sheet
Support near you|Find help nearby or reach a support service.|supports_screen
Wins|Keep a record of what changed.|log_win_sheet
#Villages and agreements|proposal
Create a village|Start a smaller group around a shared purpose.|create_village_screen
Discover groups|Discover and join groups in a place.|villages_here_screen
Invitations|Invite others to join.|village_invite_screen
Village square|Follow what the group is doing.|village_square_panel
Questions|Put a question to your village.|ask_village_question_screen
Agreements|Read the rules the group has adopted.|agreements_screen
Work it out|Address a disagreement together.|work_it_out_screen
Stewards|See who looks after the group.|village_stewards_row
Village digest|Catch up on group news.|village_digest_screen
#Shared resources and alliances|parley
Build together|Explore a neighbourhood over twenty years in a funding simulation.|build_together_screen
Pot membership|Membership in a shared fund.|pot_membership_screen|off
Fundraisers|Follow a village’s own external fundraising link. parley does not collect the funds here.|village_fundraiser
Money log|Record a village’s money decisions.|village_money_log
Treasury view|Read-only pot status. parley does not take payments here.|treasury_card
Shared campaigns|See other villages backing the same work.|what_we_share_screen
Twin groups|Explore links with other communities.|twin_card
Alliances|See how groups connect beyond one place.|alliances_panel
#Speak up and stay connected|talk0
Shared boycotts|See which villages already back the same boycott.|share_a_boycott_panel
Bluesky|Connect an account and read or write social posts.|connect_bluesky_screen
Chat links|Open a village’s chosen conversation space.|village_chat_links
Safety|Report content or hide it from your view.|report_and_hide
Profile|Review your participation and preferences.|you_screen
Saved copy|Open information the app has saved for later.|saved_copy_screen
`.trim().split('#').slice(1).map((s,i)=>{
 const [header,...lines]=s.trim().split('\n')
 const [title,route]=header.split('|')
 return {title,route,app:i<6?'billy':'parley',rows:lines.map(line=>line.split('|'))}
})
