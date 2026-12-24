const concepts=[["Second-Nature Divisions", "Social and cultural divisions baked into the physical landscape, becoming an entrenched, seemingly naturalized or implicit part of how people experience cities."], ["The Division Paradox", "Cities are simultaneously built on power struggles to spatially divide populations and categorize groups by race, class, ethnicity, labor, and more, and yet these divisions have also served as creative engines of cultural production and innovation."], ["Identity Waystations", "Places in cities characterized by dense interactional networks with high turnover, fluid cultural cross-sections, and affordable accommodations, where people (predominantly but not exclusively youths) engage in low-stakes experimentation around taste, style, self-presentation, and creative pursuits, before transitioning to more conventional lifestyles."], ["Improvisational Cultures", "The spontaneous and open-ended nature of collective creation within scenes, where artists treat music as an open-ended dialogue and styles are often fluid."], ["Subcultural Infrastructure", "The network of venues, businesses, informal gathering sites, and street-level cultural intermediaries that anchor and coordinate a subcultural scene. These nodes facilitate interaction, circulate information, and provide material and semi-organizational resources that allow participants to find one another, collaborate, and reproduce shared practices over time"], ["Urban Cultural Terroir", "The locally embedded ordinary culture (i.e., specific practices, spatial designs, material resources, aesthetic qualities, and collective narratives) that give the cultural production in a specific place its distinctive texture and meaning."], ["Assemblage Analysis", "The tools to examine the non-linear mixing and merging of people, materials, ideas, and symbols as an ongoing process, often held together as division, connection, scene, or theme."]];
const cities=[
  [
    "Lagos",
    6.52,
    3.38
  ],
  [
    "San Juan",
    18.47,
    -66.11
  ],
  [
    "Buenos Aires",
    -34.6,
    -58.38
  ],
  [
    "Los Angeles",
    34.05,
    -118.24
  ],
  [
    "Seoul",
    37.57,
    126.98
  ],
  [
    "Tokyo",
    35.68,
    139.69
  ],
  [
    "Paris",
    48.86,
    2.35
  ],
  [
    "London",
    51.51,
    -0.13
  ],
  [
    "Mexico City",
    19.43,
    -99.13
  ],
  [
    "Istanbul",
    41.01,
    28.98
  ],
  [
    "Reykjavík",
    64.1466,
    -21.9426
  ],
  [
    "Hong Kong",
    22.3193,
    114.1694
  ],
  [
    "Bangalore",
    12.9716,
    77.5946
  ],
  [
    "Beijing",
    39.9042,
    116.4074
  ],
  [
    "Cape Town",
    -33.9249,
    18.4241
  ],
  [
    "Mumbai",
    19.076,
    72.8777
  ],
  [
    "Nairobi",
    -1.2921,
    36.8219
  ],
  [
    "São Paulo",
    -23.5505,
    -46.6333
  ],
  [
    "Naples",
    40.8518,
    14.2681
  ],
  [
    "Miami",
    25.7617,
    -80.1918
  ],
  [
    "New York",
    40.7128,
    -74.006
  ],
  [
    "Madrid",
    40.4168,
    -3.7038
  ],
  [
    "Chicago",
    41.8781,
    -87.6298
  ],
  [
    "Dubai",
    25.2048,
    55.2708
  ],
  [
    "Melbourne",
    -37.8136,
    144.9631
  ],
  [
    "Shanghai",
    31.2304,
    121.4737
  ],
  [
    "Moscow",
    55.7558,
    37.6173
  ],
  [
    "Bishkek",
    42.8746,
    74.5698
  ],
  [
    "Oakland, California",
    37.8044,
    -122.2712
  ],
  [
    "Memphis",
    35.1495,
    -90.049
  ]
];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function animate(el){if(!reduced.matches&&el.animate)el.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:350})}const cb=document.querySelector('#conceptButtons'),cd=document.querySelector('#conceptDisplay');function slug(n){return n.toLowerCase().replaceAll(' ','-')}function selectConcept(i,update=true){const [n,d]=concepts[i];cd.replaceChildren();const h=document.createElement('h3');h.textContent=n;const p=document.createElement('p');p.textContent=d;cd.append(h,p);[...cb.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));animate(cd);if(update)history.replaceState(null,'','#concept-'+slug(n))}concepts.forEach(([n],i)=>{const b=document.createElement('button');b.textContent=`0${i+1}  ${n}`;b.onclick=()=>selectConcept(i);cb.append(b)});// Invisible grid siblings reserve the exact height of every definition at the current width.
const conceptStack=document.createElement('div');conceptStack.className='concept-stack';cd.before(conceptStack);conceptStack.append(cd);for(const [name,definition] of concepts){const reserve=document.createElement('div');reserve.className='panel concept-reserve';reserve.setAttribute('aria-hidden','true');reserve.inert=true;const h=document.createElement('h3');h.textContent=name;const p=document.createElement('p');p.textContent=definition;reserve.append(h,p);conceptStack.append(reserve)}
let initial=concepts.findIndex(([n])=>location.hash==='#concept-'+slug(n));selectConcept(Math.max(0,initial),false);if(initial>=0)document.querySelector('#concepts').scrollIntoView();
const excerpts=[
  [
    "Living Between Two Worlds",
    "Teju Cole, an American-born writer raised in Nigeria and college-educated in Michigan, wrote Every Day Is For The Thief to describe living in between two worlds. His novel tells the story of a young man returning to Lagos, one of the fastest growing cities in Africa and the largest city in Nigeria…"
  ],
  [
    "The Boundaries of La Perla",
    "Stuck between the ocean and the touristic San Juan district is La Perla. The old fort’s wall is the darker boundary that runs through the middle…"
  ],
  [
    "The Bar Notable",
    "In the Theater District of Buenos Aires, for example, sits Bar Celta, a laid-back, wood-paneled establishment. The city has officially designated it a Bar Notable—one of roughly 80 historic venues explicitly protected…"
  ],
  [
    "Four Urban Ecologies",
    "Reyner Banham, an architectural critic and University of Southern California professor, saw LA as having four distinct ecologies, each with unique connections between culture and the physical environment, orchestrating distinct cultural dynamics and ways of life…"
  ],
  [
    "The Seeds of K-Pop",
    "Although the Moon Night Club, next door to the U.S. Army base in the Itaewon district of Seoul where American soldiers brought US sounds, sowed the early seeds of the modern industrial K-Pop system…"
  ],
  [
    "The Pocket Bars of Golden Gai",
    "Around the corner from Shinjuku Station is something a little curious: Golden Gai, a maze of tiny bars tucked between an old streetcar track and the Tokyo Metro’s Fukutoshin Line. Built after World War II, this warren of pocket-sized establishments…"
  ],
  [
    "The Parisian Banlieues",
    "But we can also see this intersection in the Parisian banlieues (which technically means ‘suburb’ but has come to mean socially disenfranchised and impoverished enclaves, characterized by massive housing projects), in the New Jersey suburbs…"
  ],
  [
    "Counterculture in Soho",
    "the guitarist and principal songwriter for The Who, Pete Townshend, met the journalist, rock critic, and pinball fanatic Nik Cohn by hanging out in Old Compton Street in London’s Soho district—a hub for counterculture, the LGBT community, and a nexus of gaming arcades. According to local lore…"
  ],
  [
    "The Global Geography of Cool",
    "Why do Seoul’s Seongsu-dong, Berlin’s Kreutzberg, Mexico City’s Roma Norte, Buenos Aires’ Palermo, and Istanbul’s Cihangir all have such similar “cool,” “Brooklyn” vibes? When the crystallization patterns described…"
  ],
  [
    "At the End of the Silk Road",
    "Take, for example, the Kadikoy outdoor market on the Asian side of Istanbul, across the Bosphorus Strait from Turkey’s majestic Grand Bazaar. Here, at the end of the historical Silk Road, one can see stalls selling quotidian products. There are purses, shoes, food, and knockoff-brand clothes…"
  ],
  [
    "Descending into Punk History",
    "The Reykjavik Punk Museum is set in a once abandoned underground public restroom, where one can literally descend into the history of a subculture, from Björk to Sigur Rös. Visitors, using former toilet stalls for booths, are invited to listen to headphones hanging from the ceiling and play on a set of appropriately decrepit band equipment…"
  ],
  [
    "Street Kitchens and Everyday Culture",
    "Wandering through Hong Kong’s steamy sidewalks, one might encounter a green-painted, open-air street kitchen. These “dai pai dongs” (大牌檔) are surrounded by collapsable tables and stools and are designed for casual, quick, delicious meals of soup, noodles, or congee…"
  ],
  [
    "Audiences as Cultural Producers",
    "The active Bangalore audience–unlike “horrifyingly homogenous” and highly individualized Western audiences–talk to and interact with performers on-screen and perform dance numbers. Sometimes they force the staff to rewind the film and show scenes again. Their consumptive activities shape film production itself: directors, regularly filming quickly and in random locations, often place lengthy musical numbers at the beginning of the film, so stragglers won’t miss important plot points"
  ],
  [
    "An East Village Reimagined",
    "Thousands of miles from Lower Manhattan, in Beijing, a second culturally relevant East Village emerged in the early 1990s when a collection of Chinese artists borrowed the scene ethos from Manhattan’s Lower East Side, especially its artistic 1980s avant garde. So, how did this quintessential countercultural scene become a theme that could be relocalized in a new place?"
  ],
  [
    "The Landscape of Segregation",
    "Cape Town is one of the most extreme political planning projects in its combination of natural ecology and physical infrastructures in relation to racial classification and segregation. Starting with Apartheid in 1948, South African state planning involved a mixture of plans for separation, using “natural landscape features'' and “manmade infrastructures” to create physical barriers between Black and white populations."
  ],
  [
    "The Dabbawala Networks",
    "We can first consider the Mumbai dabbawala. With their all-white clothes, Gandhi caps (white pointed cotton caps invented by Mahatma Gandhi and serving as a symbol of the Indian independence movement), and stacks of metal cans (“tiffins”) balanced on the backs of their bikes or slung over their handlebars, dabbawalas are imminently recognizable figures in Mumbai. Over 5,000 of these delivery men cycle out and distribute tens of thousands of ‘home cooked’ lunches daily"
  ],
  [
    "A Distinctly Local Youth Sound",
    "The evolving physical and social conditions of Nairobi, Kenya—driven by shifting infrastructure and a transforming global cultural economy—acted as the catalyst for a distinctly local youth sound. In the documentary, Nu Nairobi: Inside Nairobi’s Music Scene, an uncredited voice says…"
  ],
  [
    "Politics and Art Underground",
    "Combining politics and art in the current context comes from the underground mixing of parties, dance clubs, and music venues in Brazil’s multiracial and global cosmopolitan cities like São Paulo, where bands often seek out sounds and styles beyond classification."
  ],
  [
    "The Porous City",
    "Naples has often been described as the most chaotic city in Europe. Its bustling streets and alleyways, many cracked and in need of repair, wind and zigzag, cutting into and out of neighborhoods. Through the eyes of Walter Benjamin and Latvian actress Asja Lācis in 1924, cultural ‘porosity’ was…"
  ],
  [
    "Wynwood and the Cycle of Gentrification",
    "While boasting the “largest concentration of street art in the country,” some of it truly astounding, Wynwood actually experienced a quick cycle of gentrification, and by 2018, those 70 conventional galleries had dwindled to just ten. A theme that builds a scene ends up, unsurprisingly, with the same results as many underground cultural scenes…"
  ],
  [
    "Street Vendors and the Dashiki",
    "In New York City, African street vendors would cluster on sidewalks, often selling a hodge-podge of handmade baskets and leather bags, incense, and more. Early West African street vendors were primarily in Midtown, and it was there one could find a dashiki: a unisex, V-necked, thigh length tunic. The name, dashiki, is from the West African word for…"
  ],
  [
    "Reinventing an Urban Cathedral",
    "This changing functionality of the urban ‘cathedral’ isn’t rare. Reading Terminal is comparable to Tokyo’s Tsukiji Market, London’s Covent Garden, and Madrid’s Atocha Station as reinvented places for a different era of connectivity. In the 1990s, the stunning 150-year-old art nouveau Atocha Station, which stands in a cultural district graced by the Prado and Reina Sofia museums, was partially transformed into a lush, Victorian-era botanical greenhouse that is open to the public…"
  ],
  [
    "The Proximity of Differences",
    "Jane Addams, the social reformer leading the Hull House movement in the early 1900s, noticed something profound about the proximity of differences… This ethnic and national diversity–and indeed the uncertainty of difference in food, language, music, and culture and the need to manage and learn from it–is part and parcel of the urban way, a defining characteristic that builds connections as easily as it divides…."
  ],
  [
    "Cosmopolitan Crossroads",
    "In her study about Dubai, Everyday Life in the Spectacular City, ethnographer Rana AlMutawa shows how Emiratis and the (noncitizen) residents who comprise the other 90% of the population find shared culture at a ‘Cosmopolitan Crossroads.’ Dubai, she writes, seeks to mediate between its ‘old’ customs and ‘new’ global urban ways of being, looking toward a future designed to attract Westerners…"
  ],
  [
    "Chinatown and the Politics of Exclusion",
    "Two of the oldest continuous Chinese neighborhoods (outside China, of course) are found in Melbourne, Australia, and San Francisco, California. In Melbourne, Chinese immigrants sought out opportunities in Australia’s gold rush but were quickly repressed. In 1901, the implementation of the “White Australia Policy” further depressed the Chinese population and its business enterprises (the racist policy was reversed in 1947…"
  ],
  [
    "Underground Music Spaces",
    "Yuyintang, for instance, was a Shanghai music venue started in an abandoned warehouse in the early 2000s. According to one of the founders of the club, the beginning brought together only about twenty bands and “every single person knew everyone else.” Mixing rock, pop, and poetry, it was a space to explore original music and lyrics. Another venue was literally underground “in the basement of an old apartment block in the dense residential area of inner-city Shanghai.” The venue, called Basement6, bore the hallmarks of an alternative mode of being: the falling-apart space, a “wet smell,” and a low ceiling in which the lime plaster was decomposing."
  ],
  [
    "Punk Culture Travels",
    "And the iconic CBGB font and framework has been exported time and again. In one case, a Moscow based hot dog cart called ‘Dog Eat Dog’ claims to have been inspired by the music club and New York’s punk scene, while also offering vegan hot dogs to reflect a street culture “where choice, respect and inner freedom are important. Taste remains real - and meaning acquires a new meaning.”"
  ],
  [
    "Order in the Osh Bazaar",
    "The Osh Bazaar is the largest marketplace in central Bishkek, the capital city of Kyrgyzstan, and it is visited by tens of thousands every day. In her study of Osh, political scientist Regine Spector finds sources of order, which she defines in terms of cleanliness, legal rights, state regulation of private businesses, personal discipline and respect, and peace, ranging from the internal organizations of the bazaar marketplace (e.g., trade unions) to the loose regulatory landscape of the post-Soviet government."
  ],
  [
    "The Cultural Travels of Crab Rangoon",
    "Then there’s “Crab Rangoon,” a Chinese American restaurant staple stuffed with crab and cream cheese, named after a Burmese city (that’s actually pronounced “Yangon,” “Rangoon” being the British colonial pronunciation), and originating in a California chain of tiki bars called Trader Vic’s, launched in Oakland back in the 1960s."
  ],
  [
    "The Musical Terroir of Soulsville",
    "Take the Stax Records Museum of American Soul Music in South Memphis, Tennessee. A landmark of “Soulsville, USA,” a neighborhood that was and remains economically impoverished, the building was once a movie theater, but then at the tail end of the 1950s became a record shop that doubled as a recording studio. If Naples' urban culture terroir is its pizza, then South Memphis’s was based on a highly localized system of musical production, characterized by raw talent literally walking straight off the street and into the studio."
  ]
];
function excerptNode(i){const box=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('p'),c=document.createElement('small');h.textContent=cities[i][0]+' / '+excerpts[i][0];p.textContent='“'+excerpts[i][1]+'”';c.textContent='Excerpt from The Urban Way';box.append(h,p,c);return box}
let map=null,markers=[];if(window.L){map=L.map('map',{scrollWheelZoom:false}).setView([20,0],2);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(map)}else{document.querySelector('#map').hidden=true}const cityButtons=document.querySelector('#cityButtons');function selectCity(i){const el=document.querySelector('#cityDisplay');el.replaceChildren(excerptNode(i));animate(el);[...cityButtons.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));if(map){if(innerWidth>700){markers[i].openPopup()}else{map.closePopup();map.panTo(markers[i].getLatLng(),{animate:!reduced.matches})}}}cities.forEach(([n,lat,lon],i)=>{const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed','false');b.onclick=()=>selectCity(i);cityButtons.append(b);if(map){const m=L.marker([lat,lon],{title:n,alt:n,icon:L.divIcon({className:'atlas-marker',html:'<span></span>',iconSize:[14,14],iconAnchor:[7,7]})}).addTo(map).bindPopup(excerptNode(i),{maxWidth:320,maxHeight:220,className:'urban-popup'});m.on('click',()=>selectCity(i));markers.push(m)}});
const indexItems=[...document.querySelectorAll('#indexList li')],terms=indexItems.map(e=>e.textContent),scape=document.querySelector('#wordscape');let deck=[],indexTimer;function refill(){deck=[...terms];for(let i=deck.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[deck[i],deck[k]]=[deck[k],deck[i]]}}let wordLayout=0;function showWords(){const styles=[0,1,2,3].map(x=>(x+wordLayout)%4);wordLayout=(wordLayout+1)%4;const frag=document.createDocumentFragment();for(let i=0;i<4;i++){if(i===0&&deck.length<4)refill();const span=document.createElement('span');span.textContent=deck.pop();span.className='word word-'+styles[i];frag.append(span)}scape.replaceChildren(frag);animate(scape)}function indexLabel(){clearInterval(indexTimer);if(!reduced.matches)indexTimer=setInterval(showWords,14000)}showWords();indexLabel();document.querySelector("#anotherFour").onclick=()=>{showWords();indexLabel()};const search=document.querySelector('#indexSearch');function norm(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}function filterIndex(){let count=0;for(const item of indexItems){item.hidden=!norm(item.textContent).includes(norm(search.value.trim()));if(!item.hidden)count++}document.querySelector('#indexCount').textContent=`${count} of ${terms.length} entries`}search.oninput=filterIndex;filterIndex();

// Editorial hero: rotate only after the next photograph loads.
(()=>{const slides=[...document.querySelectorAll('.hero-slides img')];if(slides.length<2)return;let active=0,timer;const stop=()=>clearInterval(timer);function start(){stop();if(reduced.matches)return;timer=setInterval(()=>{const next=(active+1)%slides.length;if(!slides[next].complete||!slides[next].naturalWidth)return;slides[next].classList.add('active');slides[active].classList.remove('active');active=next},6500)}const toggle=document.querySelector('#heroToggle');let paused=false;toggle.onclick=()=>{paused=!paused;toggle.textContent=paused?'Play photographs':'Pause photographs';if(paused)stop();else start()};reduced.addEventListener('change',()=>{if(!paused)start()});start()})();
