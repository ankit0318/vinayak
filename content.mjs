// Approved clinic information and patient education copy.
export const clinic = {
  name: 'Vinayak Dental Care', url: 'https://vinayakdentalcare.com',
  street: 'Mini Bypass, Opp. Kadam Hospital',
  phone: '+919729439951', email: 'Contact@Vinayakdentalcare.in',
  maps: 'https://www.google.com/maps/search/?api=1&query=Vinayak+Dental+Hospital+Bhiwani+Haryana',
  reviews: 'https://www.google.com/search?q=Vinayak+Dental+Hospital+Bhiwani+Google+reviews',
  ga4: '', searchConsole: ''
}
export const portraitWidths = [384, 576, 768]
export const doctors = [
  ['Dr. Rahul Vashisth','Founder & Dentist','RV','dr-rahul-vashisth'],
  ['Dr. Himani Kaushik','Co-Founder & Dentist','HK','dr-himani-kaushik']
]
export const biographies = {
  'dr-rahul-vashisth': {
    paragraphs: [
      'Dr. Rahul Vashisth is a dedicated dental professional committed to providing comprehensive, ethical, and quality dental care. With a special focus on Root Canal Treatment (Endodontics) and Dental Implants, he strives to restore oral health, preserve natural teeth, and help patients regain confident, healthy smiles.',
      "His approach combines clinical precision, modern dental techniques, and a compassionate understanding of every patient's needs. He believes in educating patients, maintaining transparency in treatment planning, and delivering care that prioritises long-term oral health."
    ]
  },
  'dr-himani-kaushik': {
    degrees: 'BDS, MDS',
    subtitle: 'Specialist in Paediatric Dentistry | Comprehensive Family Dental Care',
    paragraphs: [
      'Dr. Himani Kaushik is a dedicated dental professional and specialist in Paediatric Dentistry, committed to providing comprehensive, compassionate, and quality dental care for the entire family.',
      'Her clinical expertise includes paediatric dentistry, gentle root canal treatments, early diagnosis and management of developing malocclusion, preventive dentistry, and comprehensive restorative dental care.',
      "She focuses on early orthodontic intervention to guide the healthy growth and development of children's teeth and jaws, while providing personalised dental solutions for patients of all age groups.",
      'With a special emphasis on child-friendly behaviour management, gentle treatment techniques, and patient comfort, she strives to make every dental visit a positive and reassuring experience. Her approach combines clinical precision, preventive care, and individualised treatment planning to promote long-term oral health.'
    ]
  }
}
export const reviews = [
  ['Ankit Sharma','Painless Root canal treatment done by Dr. Rahul. He explained the the procedure very well in leyman language. He made my overall experience good.'],
  ['Mamta Sharma','Dental checkup aur treatment ke liye best clinic hai. Maine yaha se daato ki cleaning karai thi aur bhot acha result aaya. Thankyou Doctor and vinayak dental hospital.'],
  ['Mukesh Kumar','I went to Hospital for treatment due to severe tooth pain and sensitivity. Excellent treatment given by Doctor on reasnable rates. Very Good conduct of Doctor.'],
  ['Sushila Sharma','Maine mere tooth ki RCT karvai thi dr Rahul ne bhut he ache se treat kia hai dard ka bilkul pta he ni lgta Bhut ache se samjhate hai or baat bhi bhut ache se krte hai Or fees bhi jyada nahi hai']
]
export const gallery = {
  chair:'A dental chair and overhead light in a treatment room',
  brushing:'Brushing technique demonstrated on a dental model',
  tools:'A dental mirror and explorer',
  aligner:'A removable clear aligner',
  implant:'A dental implant with a ceramic crown',
  toothbrush:'Soft toothbrushes for daily care',
  child:'A child getting ready to brush',
  adult:'A smiling adult',
  smile:'A close-up of a smile',
  'braces-and-clear-aligners':'A removable clear aligner on the left and fixed metal braces on the right',
  'dental-bridge':'Three joined ceramic crowns forming a dental bridge',
  dentures:'A complete upper denture',
  'dental-filling':'A tooth-coloured filling on a molar model',
  'full-mouth-rehabilitation':'A smiling older adult',
  'laser-gum-treatment':'Dental laser aimed at the gum line above the front teeth',
  'root-canal-treatment':'Cross-section of a molar showing a fine file inside a root canal',
  'wisdom-tooth-extraction':'An impacted wisdom tooth lying sideways beside a molar',
  'minor-oral-surgery':'A dental mirror and forceps held by gloved hands during an oral procedure',
  'dental-trauma-management':'A chipped front tooth with the broken piece of enamel below it',
  'mouth-ulcer-treatment':'A small, round ulcer on the inside of the lower lip'
}
export const categories = ['Pediatric Dentistry','Restorative Dentistry','Cosmetic Dentistry','Orthodontics','Periodontics & Oral Surgery','Oral Health']
// Category, name, image, purpose, clinical discussion, visit preparation, related guide.
export const treatments = {
 'pediatric-dentistry':[0,'Pediatric Dentistry','child',
 'Gentle check-ups and practical brushing advice for growing smiles.',
 'Our child-friendly visits focus on prevention. We check how teeth are coming through, look for early signs of decay and show children and parents how to clean hard-to-reach areas.',
 'Bring your child’s toothbrush and tell us what they find difficult at home. Pick a time when they are usually rested and describe the visit in simple, reassuring words.',3],
 'dental-implants':[1,'Dental Implants','implant',
 'Replace a missing tooth or support a full set of replacement teeth.',
 'We assess your gums, jawbone and medical history before discussing single implants, All-on-4 or All-on-6 options. Healing time and the number of visits depend on the plan.',
 'Bring any recent dental X-rays and your medication list. Ask about healing, maintenance and alternatives such as bridges or dentures.',1],
 'root-canal-treatment':[1,'Root Canal Treatment','root-canal-treatment',
 'Treat infection inside a tooth and help preserve the natural tooth.',
 'We examine the tooth and may take an X-ray. If the tooth can be saved, the dentist cleans and seals the canals before restoring the tooth with a filling or crown.',
 'Note when the pain began, what triggers it and how long it lasts. Contact us promptly if you notice swelling or fever.',0],
 'crowns-and-bridges':[1,'Crowns & Bridges','dental-bridge',
 'Protect a damaged tooth or fill a gap left by a missing tooth.',
 'We check the bite and the strength of the supporting teeth. Options include porcelain, zirconia and metal-ceramic restorations, chosen for the location and demands on the tooth.',
 'Tell us if you grind your teeth or have difficulty chewing. We can show you how to clean around a crown or under a bridge.',4],
 'dentures':[1,'Dentures','dentures',
 'Restore chewing and speech with fitted replacement teeth.',
 'We consider your remaining teeth, gum health and preferences. Complete, partial, flexible and implant-supported dentures offer different levels of support.',
 'Bring any dentures you already wear. Show us where they rub or slip so we can discuss how to improve the fit.',1],
 'dental-fillings':[1,'Dental Fillings','dental-filling',
 'Repair cavities and small areas of damage with tooth-coloured composite.',
 'We check the depth of the cavity and how much sound tooth remains. After removing decay, the dentist shapes the composite to match the tooth and checks your bite.',
 'Mention sensitivity to cold or sweet food. If the tooth hurts without a trigger, tell the dentist before treatment.',2],
 'full-mouth-rehabilitation':[1,'Full Mouth Rehabilitation','full-mouth-rehabilitation',
 'Plan care for several missing, worn or damaged teeth together.',
 'An assessment of your gums, jaw, bite and remaining teeth helps us plan care in stages. We discuss urgent problems first, then the options for comfortable chewing and appearance.',
 'Bring previous treatment records if available. Think about what matters most to you, including comfort, appearance, time and cost.',1],
 'dental-trauma-management':[1,'Dental Trauma Management','dental-trauma-management',
 'Prompt assessment for chipped, displaced or knocked-out teeth.',
 'Call immediately for a dental injury. The dentist checks the teeth and surrounding tissues, discusses urgent care and plans follow-up checks for changes that may appear later.',
 'Hold a knocked-out permanent tooth by the crown, keep it moist in milk and seek emergency dental care immediately. Never reinsert a baby tooth. For severe bleeding, major facial injury or breathing difficulty, seek emergency medical care.',4],
 'teeth-whitening':[2,'Teeth Whitening','smile',
 'Discuss professional whitening for stained or discoloured teeth.',
 'We check for sensitivity, cavities and gum problems before considering whitening. Natural teeth and existing restorations respond differently, so we discuss the shade you can reasonably expect.',
 'Tell us about previous whitening, sensitivity and any crowns, fillings or veneers on your front teeth.',2],
 'smile-makeover':[2,'Smile Makeover','adult',
 'Plan small or combined changes to the shape, colour and balance of your smile.',
 'We start with what you would like to change, then check your bite, teeth and gums. Options may include veneers, bonding or contouring.',
 'Bring questions about how much enamel would be affected, how long each option may last and what maintenance involves.',4],
 'dental-veneers':[2,'Dental Veneers','smile',
 'Porcelain veneers can change the appearance of chips, stains and small gaps.',
 'We consider enamel thickness, tooth alignment and bite before discussing veneers. Some cases require enamel removal, which is permanent.',
 'Tell us if you clench or grind your teeth. Ask how bonding or orthodontic care might compare for your goals.',5],
 'clear-aligners':[3,'Clear Aligners','aligner',
 'Straighten teeth gradually with a series of transparent, removable trays.',
 'Your dentist checks your bite, gum health and the movements needed. If aligners suit your case, we explain daily wear, tray changes and progress visits.',
 'Consider when you could remove, clean and replace your trays around meals. Consistent wear and retention after treatment matter.',5],
 'braces':[3,'Traditional Braces','smile',
 'Guide teeth into position using fixed metal or ceramic braces.',
 'We assess how the teeth fit together and discuss the type of brackets, planned adjustments and hygiene routine. The treatment timeline depends on your bite.',
 'Ask how often you will need visits, which foods to avoid and how to clean around brackets and wires.',5],
 'laser-gum-treatment':[4,'Laser Gum Treatment','laser-gum-treatment',
 'Explore whether laser treatment is appropriate for a gum condition.',
 'Bleeding or swollen gums need an examination to identify the cause. We assess gum health and discuss whether a laser has a role alongside cleaning and ongoing care.',
 'Tell us when bleeding occurs and bring a list of medicines. Continue gentle brushing while waiting for advice.',2],
 'wisdom-tooth-extraction':[4,'Wisdom Tooth Extraction','wisdom-tooth-extraction',
 'Assess impacted or troublesome wisdom teeth and discuss removal.',
 'We examine the area and may recommend imaging to check the tooth’s position. We explain the benefits and risks of removal, alternatives and what to expect during recovery.',
 'Mention recurring swelling or difficulty opening your mouth. Bring your medication list and follow the dentist’s instructions before your appointment.',4],
 'minor-oral-surgery':[4,'Minor Oral Surgery','minor-oral-surgery',
 'Plan a minor dental procedure with clear guidance on preparation and recovery.',
 'The dentist reviews your medical history, examines the area and explains the recommended procedure, pain control options and possible risks.',
 'Tell us about allergies and medicines, including blood thinners. Do not stop prescribed medication without advice from your clinician.',4],
 'mouth-ulcer-treatment':[5,'Mouth Ulcer Treatment','mouth-ulcer-treatment',
 'Get painful, recurring or slow-healing mouth ulcers checked.',
 'Your dentist will examine the sore and check for irritation from a sharp tooth, braces or a denture. We’ll discuss ways to ease the pain and whether you need further tests or a referral.',
 'Note when the ulcer appeared and whether it has happened before. Most mouth ulcers heal within one to two weeks. If a sore lasts longer than three weeks, bleeds or becomes more painful, arrange a prompt dental or medical assessment.',4]
}
export const articles = [
 ['root-canal-signs','When do you need a root canal?','root-canal-treatment','Restorative care','root-canal-treatment',
 'Pain that lingers after a cold drink, wakes you at night or returns when you bite can mean the soft tissue inside a tooth is inflamed. A crack or a deep cavity can produce similar symptoms.',
 'What to notice','Compare a brief twinge with pain that lasts after the drink is gone. Note swelling, a change in tooth colour or a small bump on the gum. Even if pain settles, infection can remain.',
 'At the dental visit','A dentist may check the response to cold, tap the tooth gently and take an X-ray. The decision depends on the health of the pulp and whether the tooth can be restored. A filling may be enough for a smaller cavity.',
 'When to act quickly','Call a dentist promptly for swelling, fever or worsening pain. Trouble swallowing or breathing, or swelling spreading towards the neck or eye, needs emergency medical care.'],
 ['benefits-of-dental-implants','What are the benefits of dental implants?','implant','Restorative care','dental-implants',
 'An implant replaces the root of a missing tooth. Once it has healed in the jaw, it can support a crown, bridge or denture. The right choice depends on the space, your health and your preferences.',
 'Support for everyday chewing','A single implant can support a crown without reshaping healthy neighbouring teeth. For people with loose dentures, implants can also improve stability while speaking and eating.',
 'Who may be a candidate?','Healthy gums and adequate bone help support an implant. Smoking, gum disease and poorly controlled diabetes can affect healing. Your dentist can explain how these factors affect your options.',
 'Plan for long-term care','Compare the full cost, healing period and cleaning routine with a bridge or denture. Implants still need daily cleaning around the gumline and regular professional checks.'],
 ['daily-oral-hygiene','How to keep your teeth and gums healthy','toothbrush','Daily care','dental-fillings',
 'A reliable morning and bedtime routine helps remove plaque before it irritates the gums. Make room for two minutes of brushing twice a day and a separate moment to clean between your teeth.',
 'Start at the gumline','Use fluoride toothpaste and a soft brush. Angle the bristles towards the gums and use gentle, short movements. Follow the same route each time, including the inside surfaces and the back molars.',
 'Clean between teeth','Use floss for close contacts or an appropriately sized interdental brush for wider spaces. Curve floss against each tooth and guide it gently along the side. Avoid snapping it into the gum.',
 'Keep fluoride in contact','Spit out toothpaste after brushing and avoid rinsing straight away. If you use mouthwash, choose another time of day. Ask about persistent bleeding or sensitivity at your next check-up.'],
 ['first-dental-visit','When should children visit a dentist?','child','Child dentistry','pediatric-dentistry',
 'Plan the first dental visit within six months of the first tooth appearing, and by the first birthday. A short early visit gives parents a chance to ask about feeding, brushing and teething.',
 'Before you arrive','Choose a time when your child is rested. Try counting teeth together in a mirror and practise opening wide. Bring the toothbrush you use at home.',
 'What happens at the visit','The dentist can check the teeth and gums while your child sits close to you. You can discuss how much toothpaste to use and which parts of the mouth are easy to miss.',
 'Make a follow-up plan','The next visit depends on your child’s needs and risk of decay. Contact a dentist sooner if you see new chalky patches, a chip, swelling or signs of pain while eating.'],
 ['regular-dental-checkups','Why regular dental check-ups matter','chair','Prevention','laser-gum-treatment',
 'A small cavity between teeth or early gum inflammation can develop without pain. A check-up helps identify changes and decide what to monitor or treat.',
 'What your dentist checks','A visit may cover the teeth, gumline, soft tissues and bite. X-rays are recommended when they can answer a particular question about areas that are hard to see.',
 'How often should you go?','There is no single interval for everyone. A history of decay, gum problems, dry mouth or changes in health may mean closer follow-up. Ask which factors determine your next visit.',
 'Bring a short list','Mention areas that trap food, bleed when brushed or feel sensitive. Bring a current medication list. Before leaving, check what to do at home and when to return.'],
 ['braces-vs-aligners','Braces or clear aligners?','braces-and-clear-aligners','Orthodontics','clear-aligners',
 'Both options apply gradual pressure to move teeth. Your bite and the movements your teeth need come first. If either approach is suitable, your daily routine can help you decide.',
 'Fixed braces','Brackets stay in place through meals and sleep. They can help manage complex movements. Allow extra time to clean around wires and avoid foods that could damage the brackets.',
 'Removable aligners','Clear trays come out for meals and brushing. They rely on wearing each set for the hours prescribed. Consider how you will clean and store them during school, work or travel.',
 'Compare the whole plan','Ask about review visits, adjustments, replacement trays and retainers. Both methods generally require retention to help keep teeth in their new positions.'],
 ['preventing-childhood-tooth-decay','Preventing tooth decay in children','brushing','Child dentistry','pediatric-dentistry',
 'Bacteria in plaque use sugars to make acids that weaken enamel. Frequent sweet drinks or snacks can keep teeth exposed to acid throughout the day.',
 'Make brushing a shared task','Start twice-daily brushing with the first tooth. Use a rice-grain smear of fluoride toothpaste for children under three and a pea-sized amount from ages three to six. Help until they can clean every surface well.',
 'Think about timing','Offer plain water between meals and keep sweet foods for mealtimes. Avoid putting a child to bed with a bottle of juice or milk. Brush after the last feed before sleep when teeth are present.',
 'Look for early changes','Lift the lip gently and check along the gumline. Chalky white spots or brown marks deserve a dental check even when the child has no pain.']
]
