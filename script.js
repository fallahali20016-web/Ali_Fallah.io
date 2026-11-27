/* ===== PROJECT DATA — edit text or swap image paths here ===== */
const A='assets/images/';
const P=[
{s:'GIS Land-Use Suitability',t:'GIS-Based Multi-Criteria Spatial Analysis for Urban Land-Use Suitability',r:'5/7',
 meta:[['Location','Tabriz, Iran — District 8 / Northern Taleghani Street, in front of the Faculty of Architecture and Urban Planning, Tabriz Islamic Art University'],['Year','September 2022'],['Type','GIS Course Project'],['Format','Collaborative — my teammate collected the spatial datasets; I was responsible for GIS mapping and spatial analysis']],
 sec:[['Objectives','Identify suitable locations for different urban land uses through spatial analysis and multi-criteria evaluation, assessing the distribution of urban facilities and environmental, demographic and accessibility-related factors to support land-use decisions.'],
 ['Analysis & Process','Land-use maps, neighborhood population data and elevation data were prepared. Existing healthcare facilities were extracted from the land-use layer by attribute query and a 500 m service-distance raster was generated. Population polygons were converted to points and interpolated into a continuous density surface, and a slope raster was derived from the DEM. The three rasters were reclassified and combined with weighted Index Overlay.'],
 ['Methodology','GIS-based spatial analysis, rasterization, spatial interpolation, slope analysis, raster reclassification and weighted Index Overlay.'],
 ['Tools','GIS software, spatial datasets, raster analysis and digital mapping tools.']],
 m:[[A+'project-01/sheet-01.jpg','Sheet 01 — Public Library Site Suitability Analysis','A multi-criteria spatial assessment of accessibility, population distribution, centrality, compatible adjacencies, environmental conditions, and site capacity to identify suitable locations for public libraries.'],
 [A+'project-01/sheet-02.jpg','Sheet 02 — Sense of Place and Place Attachment Assessment','Place attachment evaluated through perceptual, social, environmental and physical-spatial indicators.']]},
{s:'Rasteh-Koochah Street',t:'Urban Design and Regeneration of a Historic Urban Corridor: Rasteh-Koochah Street, Tabriz',r:'5/7',
 meta:[['Location','Rasteh-Koochah Street, between Chay Kenar Street and Namaz Square, Tabriz, Iran'],['Year','2023 (Second Semester, 2022–2023)'],['Type','Urban Design Studio II'],['Format','Individual project']],
 sec:[['Objectives','Develop an urban design strategy for Rasteh-Koochah Street, a historic corridor in central Tabriz: improving public-realm quality, strengthening historical identity, enhancing pedestrian accessibility and addressing functional, environmental and visual deficiencies.'],
 ['Analysis & Process','A study of land use, urban morphology, transportation and accessibility, environmental conditions and the historical and visual character of the area, followed by a SWOT analysis. The findings informed strategies for pedestrian connectivity, traffic management, functional diversity, heritage conservation, public-space quality and the integration of the Mehranrud River and its green corridor.'],
 ['Methodology','Contextual urban analysis, SWOT analysis, urban design strategy development, and spatial and functional assessment.'],
 ['Tools','Field observation and on-site documentation; AutoCAD and GIS; SWOT analysis; PowerPoint for the analysis phase; SketchUp for 3D modelling; Lumion and Adobe Photoshop for visualization and presentation.']],
 m:[[A+'project-02/sheet-01.jpg','Sheet 01 — Urban Context Analysis and SWOT Assessment',''],[A+'project-02/sheet-02.jpg','Sheet 02 — Urban Design Proposal and Spatial Interventions','']],
 gif:['assets/gifs/project-02/urban-design-model.gif','Animated visualization of the 3D urban design model']},
{s:'Place Attachment Research',t:'A Qualitative Phenomenological Study of Sense of Place and University Belonging among Non-Local Students: A Case Study of Tabriz University and Tabriz Islamic Art University',r:'16/10',
 meta:[['Location','Tabriz University and Tabriz Islamic Art University, Tabriz, Iran'],['Year','2023 (Third Semester, Master’s Program; April 21, 2023)'],['Type','Qualitative Research Paper — Urban Planning'],['Format','Collaborative research project']],
 sec:[['Abstract',`Students enter the higher education context with their own unique narratives, influenced by history, culture and language. The sense of place attachment on a diverse campus is inherently linked to the intersections of race, ethnicity, gender, and language. The aim of this paper is to explore the factors influencing student life. Our research question is: what are the components and structures of the phenomenon of sense of university belonging, experienced by non-local students at Tabriz universities? Hence, a qualitative research method was adopted for the present study with the main aim of arriving at a more thorough comprehension of the phenomenon of sense of university belonging. The data were analyzed qualitatively using content analysis based on a phenomenological research approach. That is why the experiences of students currently studying in urban planning related disciplines at the University of Tabriz and Tabriz Islamic Art University, selected by purposive sampling, were collected through in-depth semi-structured interviews and then coded and analyzed by MAXQDA software. Finally, based on the analysis of their narratives, the factors affecting the sense of belonging of non-local students were classified into five categories, including interracial contacts, individual differences among students, host city (Tabriz), social relations within the university, and attachment to campus space, which include both objective and subjective factors and each of which is defined and elaborated in detail.`],['Objectives','Explore the factors influencing the sense of belonging among non-local students in Tabriz and how students from different cultural, ethnic and linguistic backgrounds develop attachment to their academic environment, with attention to intercultural interaction, individual differences, the host city, social relationships and attachment to university spaces.'],
 ['Research & Analysis','A qualitative phenomenological approach. Data came from in-depth, semi-structured interviews with 23 students selected by purposive sampling. Transcripts were analyzed in MAXQDA following Colaizzi’s seven-step method. Five dimensions emerged: intercultural and interethnic interactions, individual differences, the host city, social relationships within the university, and attachment to university spaces, examined through objective and subjective factors.'],
 ['Methodology','Qualitative research, phenomenological approach, purposive sampling, semi-structured interviews, Colaizzi’s seven-step analysis, thematic coding and interpretation.'],
 ['Tools','MAXQDA for coding and interpretation; Microsoft Word for transcription and documentation; audio recording of interviews.'],
 ['Individual Contribution','My primary responsibility was the qualitative data analysis: coding, categorization, interpretation and organization of interview data in MAXQDA following Colaizzi’s framework. Data collection and interviews were carried out collaboratively with a research colleague.']],
 m:[[A+'project-03/image-01.jpg','Project image — research context','']]},
{s:'Dourchi 2 Cultural-Historical Loop',t:'Urban Design and Regeneration of a Cultural-Historical Loop in Dourchi 2 Neighborhood, Tabriz',r:'16/10',
 meta:[['Location','Dourchi 2 Neighborhood, District 10, Tabriz, Iran — a loop connecting Qari Bridge, Maqbarat-o-Shoara, Sarxāb Gate and Sahib al-Amr Mosque'],['Year','2023 (Third Semester, 2022–2023)'],['Type','Urban Design Studio III — Design Phase'],['Format','Individual project']],
 sec:[['Objectives','Develop an integrated proposal for the historic fabric of Dourchi 2 through a 1.99-kilometer cultural-historical loop that strengthens historical identity, improves pedestrian connectivity, enhances public-space quality and links major landmarks to the surrounding fabric, adopting the compact city approach for social interaction, efficient land use and lower energy consumption.'],
 ['Analysis & Design Process','Analysis of land use, morphology, density, transport, pedestrian accessibility, public spaces, landmarks and environmental conditions, then a SWOT analysis, urban design principles and site-specific guidelines. The loop begins at Qari Bridge on the Chaykenar Expressway, continues to Maqbarat-o-Shoara, passes through Salimi Alley and Sarxāb Gate, connects to Madani 2 Street and Sahib al-Amr Mosque, and returns to Qari Bridge.'],
 ['Methodology','Contextual urban analysis, land-use and morphology assessment, SWOT analysis, compact city approach, design guideline development, pedestrian network analysis, and spatial and functional design.'],
 ['Tools','Field observation; AutoCAD and GIS; PowerPoint; SketchUp for 3D modelling; Lumion and Adobe Photoshop for visualization.']],
 m:[[A+'project-04/render-01.jpg','Rendered view of the proposed design, 1',''],[A+'project-04/render-02.jpg','Rendered view of the proposed design, 2',''],[A+'project-04/render-03.jpg','Rendered view of the proposed design, 3',''],[A+'project-04/render-04.jpg','Rendered view of the proposed design, 4','']]},
{s:'The Persian Garden as Urban Space',t:'The Persian Garden as an Urban Space: A Low-Carbon Pattern for the Sustainable Regeneration of Urban Fabric',r:'16/10',
 meta:[['Location','Historic urban fabric of District 8, Tabriz, Iran'],['Year','2024 (Master’s Thesis, September 2024)'],['Type','Master’s Thesis — Urban Design'],['Format','Individual research and design project'],['Supervisor','Dr. Asghar Molaei'],['Advisor','Dr. Masoumeh Ayashm']],
 sec:[['Objectives','Reinterpret the Persian Garden as a culturally rooted, environmentally responsive model for contemporary urban public space, and derive design criteria that combine its spatial, functional, environmental and cultural principles with low-carbon urban design, applied to the historic fabric of District 8 to identify opportunities for sustainable regeneration.'],
 ['Research & Design Process','A theoretical study of the Persian Garden (built–natural relationship, spatial organization, water, vegetation, climatic adaptation, functional diversity), alongside low-carbon design approaches and Iranian and international precedents. A contextual analysis of District 8, using field observation, document analysis and issue–needs–potential matrices, located intervention opportunities. The garden principles were then integrated with the low-carbon framework into context-sensitive strategies: balancing green and built space, regulating the microclimate, productive trees and vegetation, pedestrian-oriented environments and efficient use of natural resources.'],
 ['Methodology','Research through design, case study, qualitative and contextual analysis, literature review, field observation, document analysis, comparative analysis of precedents, issue–needs–potential assessment and development of integrated design criteria and strategies.'],
 ['Tools','Field observation; documentary and literature analysis; analytical matrices; spatial analysis and urban design visualization tools.']],
 m:[[A+'project-05/render-01.jpg','Rendered view of the proposed design, 1',''],[A+'project-05/render-02.jpg','Rendered view of the proposed design, 2',''],[A+'project-05/render-03.jpg','Rendered view of the proposed design, 3',''],[A+'project-05/render-04.jpg','Rendered view of the proposed design, 4','']]},
{s:'ENVI-met Microclimate Analysis',t:'Urban Microclimate Analysis in Tabriz: ENVI-met Simulation and Assessment of Outdoor Thermal Conditions',r:'5/7',
 meta:[['Location','Historic urban fabric of Tabriz, District 8, Tabriz, Iran'],['Year','2026'],['Type','Urban Microclimate Analysis and Environmental Simulation'],['Format','Individual project'],['Program','M.A. in Urban Design'],['Course','Urban Microclimate and Thermal Comfort Analysis Using ENVI-met']],
 sec:[['Objectives','<ul><li>Investigate microclimatic conditions and outdoor thermal environments in the historic fabric of Tabriz.</li><li>Build a three-dimensional ENVI-met model of buildings, surface materials and vegetation.</li><li>Simulate atmospheric conditions and assess how urban form interacts with outdoor thermal conditions.</li><li>Establish a framework for evaluating microclimate under a hot-day scenario.</li></ul>'],
 ['Modeling & Simulation','Building footprints, ground surfaces and vegetation were prepared as GIS vector data and converted into an ENVI-met raster model (INX). The domain used a 2 × 2 m horizontal grid with vertical telescoping, and meteorological forcing came from a FOX file based on EPW data. The simulation covered July 15, 2026, the hottest day of the year, from 12:00 to 17:00, with air temperature, radiation/cloud cover and humidity as forcing and a constant inflow wind.'],
 ['Methodology','<ul><li>GIS-based preparation of building, surface and vegetation data</li><li>Conversion of vector data into an ENVI-met grid</li><li>3D model construction and domain configuration</li><li>Horizontal and vertical grid definition</li><li>EPW-based meteorological forcing</li><li>Wind and surface-roughness configuration</li><li>ENVI-met simulation of urban microclimate</li></ul>'],
 ['Key Simulation Settings','<ul><li>Model grid: 114 × 125 × 20 cells · horizontal resolution 2 × 2 m · base vertical size 1.5 m</li><li>Period: 12:00–17:00 (5 hours) · EPW-based FOX forcing</li><li>Wind: 6.7 m/s at 65° · surface roughness 0.01 m</li></ul>'],
 ['Tools','ENVI-met for 3D microclimate modeling and simulation; GIS for spatial data preparation and conversion into the ENVI-met format.']],
 m:[[A+'project-06/sheet-01.jpg','Sheet 01 — Urban Microclimate Analysis in Tabriz','Modeling process, simulation configuration and environmental assessment.'],[A+'project-06/sheet-02.jpg','Sheet 02','Modeling process, simulation configuration and environmental assessment.'],[A+'project-06/sheet-03.jpg','Sheet 03','Modeling process, simulation configuration and environmental assessment.']]}
];

/* ===== ABOUT MODALS ===== */
const li=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
const M={
research:['Research Interests',li(['Climate-responsive urban design and bioclimatic spatial systems','Historic urban fabric regeneration and heritage-sensitive design','Urban landscape, traditional garden typologies, and nature-based solutions','Low-carbon and energy-efficient urban form','Urban morphology and spatial analysis of historic cities','Pedestrian-oriented public space design in historic-cultural contexts'])],
pubs:['Publications & Research',`<h4>Journal Articles</h4>
<p class="cite">Imani Shamloo, J., Alipour Aghdam Takmehdash, N., &amp; Falah, A. (2024). The effect of place attachment on the participation of citizens in ancient and historical fabric spaces: The case study of Maghsudieh neighborhood of Tabriz. <em>Geographical Space Quarterly Journal, 14</em>(2), 117–135. (In Persian). <a href="https://doi.org/10.30488/gps.2024.397333.3644" target="_blank" rel="noopener">https://doi.org/10.30488/gps.2024.397333.3644</a> <small>Published</small></p>
<p class="cite">Falah, A., &amp; Molaei, A. (2026). Integrating Persian garden principles into low-carbon urban landscape design: A case study of Tabriz historic fabric. [Manuscript submitted for publication]. <em>Journal of Urbanism: International Research on Placemaking and Urban Sustainability</em>. Manuscript ID: RJOU-2026-0186. <small>Submitted</small></p>
<h4>Conference Papers</h4>
<p class="cite">Falah, A., &amp; Imani Shamloo, J. (2026). Investigating the sense of belonging to place among non-native students (Case study: University of Tabriz and Tabriz Islamic Art University, Faculty of Architecture and Urban Planning). [Manuscript in preparation]. <small>In preparation</small></p>
<p class="cite">Falah, A., Molaei, A., &amp; Ayashm, M. (2025). Regeneration of the Persian garden pattern in contemporary urban space design. <em>The Fourth International Conference on Architecture, Civil Engineering, Urban Development, Environment and Horizons of Islamic Art in the Declaration of the Second Step of the Revolution</em>. Civilica. <a href="https://civilica.com/doc/2429114" target="_blank" rel="noopener">https://civilica.com/doc/2429114</a> (In Persian). <small>Published</small></p>
<p class="cite">Falah, A., Molaei, A., &amp; Ayashm, M. (2025). Design and planning strategies for low-carbon green spaces to reduce pollution and enhance urban sustainability. <em>The Fourth International Conference on Architecture, Civil Engineering, Urban Development, Environment and Horizons of Islamic Art in the Declaration of the Second Step of the Revolution</em>. Civilica. <a href="https://civilica.com/doc/2429113" target="_blank" rel="noopener">https://civilica.com/doc/2429113</a> (In Persian). <small>Published</small></p>
<p class="cite">Alipour Aghdam Takmehdash, N., &amp; Falah, A. (2023). The effect of urban planning of neighborhoods on place attachment and memorability in newly built neighborhoods (Case study: Manzarieh neighborhood, Tabriz). <em>The Second International Conference on Architecture, Civil Engineering, Urban Planning, Environment and Horizons of Islamic Art</em>. Civilica. (In Persian). <small>Published</small></p>`],
awards:['Awards & Honors',li(['<b>October 2024:</b> Graduated as the top-ranked student in the Master’s degree and received a certificate of appreciation.','<b>August 2022:</b> Admitted to the Master’s program through the Exceptional Talent (Estedad-e Kheish) quota, without participating in the entrance examination.','<b>September 2022:</b> Graduated as the third top student in the Bachelor’s degree.','<b>August 2018 – September 2022:</b> Received a full scholarship for both the B.Sc. and M.A. degrees at Tabriz Islamic Art University.'])],
skills:['Software, Skills & Languages',`<h4>Software Skills</h4><p>AutoCAD · ArcGIS · Photoshop · ENVI-met · Lumion · MaxQDA · 3ds Max · SPSS · Microsoft Word · Microsoft Excel · Microsoft PowerPoint · SketchUp</p><h4>Other Skills</h4>${li(['Office Management &amp; Administration','Client Account Management &amp; Invoicing','Accounting &amp; Financial Record-Keeping','Inventory &amp; Warehouse Management'])}<h4>Languages</h4>${li(['Azerbaijani: Native (self-assessed)','Persian: Fluent','English: Upper Intermediate (CEFR B2)','Turkish: Elementary (CEFR A2, self-assessed)'])}`],
courses:['Selected Courses',li(['Advanced Scientific Research Methods (Thesis Development): 3.90 / 4.00 (19.50 / 20)','Theoretical Foundations of Urban Design: 3.90 / 4.00 (19.50 / 20)','Urban Design Methods and Techniques: 3.65 / 4.00 (18.25 / 20)','3D GIS: 4.00 / 4.00 (20 / 20)','Fundamentals of Urban Planning for Designers: 3.85 / 4.00 (19.25 / 20)','Urban Design Studio I: 3.80 / 4.00 (19 / 20)','Master’s Thesis: 3.96 / 4.00 (19.80 / 20)'])],
hobbies:['Hobbies & Interests',li(['Playing Guitar','Chess','Reading Literary Works and Exploring Literary Podcasts','Psychology (Reading and Exploring Topics in Human Behavior)'])],
refs:['References',`<p><b>Dr. Asghar Molaei</b><br>Associate Professor, Department of Architecture and Urban Planning<br><a href="mailto:a.molaei@tabriziau.ac.ir">a.molaei@tabriziau.ac.ir</a></p><p><b>Dr. Javad Imani Shamloo</b><br>Assistant Professor, Department of Architecture and Urban Planning<br><a href="mailto:j.imani@tabriziau.ac.ir">j.imani@tabriziau.ac.ir</a></p><p><b>Dr. Masoumeh Ayashm</b><br>Assistant Professor, Department of Architecture and Urban Planning<br><a href="mailto:m.ayashm@tabriziau.ac.ir">m.ayashm@tabriziau.ac.ir</a></p>`]
};

/* ===== RENDER ===== */
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0');
$('#pgrid').innerHTML=P.map((p,i)=>`<article class="pc reveal" data-i="${i}" tabindex="0" role="button" aria-label="Open project ${pad(i+1)}"><div class="th"><img loading="lazy" src="${p.m[0][0]}" alt="${p.s}"></div><div class="pm"><span class="num">${pad(i+1)}</span><h3>${p.s}</h3><p>${p.meta[2][1]} · ${p.meta[1][1].split(' (')[0]}</p></div></article>`).join('');

let cur=0,k=0,items=[];
function stage(){const p=P[cur],m=p.m[k],im=$('#st');im.classList.add('f');setTimeout(()=>{im.src=m[0];im.alt=m[1];im.classList.remove('f')},180);
 $('#sc').innerHTML=`<b>${m[1]}</b>${m[2]}`;document.querySelectorAll('.thumbs button').forEach((b,j)=>b.classList.toggle('on',j===k))}
function openP(i,push=1){cur=i;k=0;const p=P[i];
 $('#pdc').innerHTML=`<aside class="side"><span class="num">${pad(i+1)}</span><h2>${p.t}</h2><dl>${p.meta.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl></aside><div class="main"><div class="stage" style="aspect-ratio:${p.r};max-height:78vh;margin:0 auto 10px">${p.m.length>1?'<button class="ar l" id="sp" aria-label="Previous sheet">‹</button><button class="ar r" id="sn" aria-label="Next sheet">›</button>':''}<img id="st" src="${p.m[0][0]}" alt=""></div><p class="cap" id="sc"></p>${p.m.length>1?`<div class="thumbs">${p.m.map((m,j)=>`<button data-k="${j}" aria-label="${m[1]}"><img loading="lazy" src="${m[0]}" alt=""></button>`).join('')}</div>`:''}${p.gif?`<div class="gif"><img loading="lazy" id="gf" src="${p.gif[0]}" alt="${p.gif[1]}"><p>${p.gif[1]}</p></div>`:''}${p.sec.map(s=>`<h4>${s[0]}</h4>${s[1].startsWith('<')?s[1]:`<p>${s[1]}</p>`}`).join('')}</div>`;
 stage();$('#pd').classList.add('on');$('#pd').scrollTop=0;document.body.style.overflow='hidden';if(push)history.pushState({p:i},'','#project-0'+(i+1))}
function lb(n,l){items=l||P[cur].m.map(m=>[m[0],m[1]]).concat(P[cur].gif?[[P[cur].gif[0],P[cur].gif[1]]]:[]);k2=n;showLb();$('#lb').classList.add('on')}
let k2=0;function showLb(){$('#lbs').classList.remove('z');$('#lbi').src=items[k2][0];$('#lbc').textContent=`${k2+1} / ${items.length} — ${items[k2][1]}`;$('#lbp').style.display=$('#lbn').style.display=items.length>1?'':'none'}
function step(d){k=(k+d+P[cur].m.length)%P[cur].m.length;stage()}
function closeAll(){['#mm','#pd','#lb'].forEach(s=>$(s).classList.remove('on'));if(!$('#pd').classList.contains('on'))document.body.style.overflow=''}

document.addEventListener('click',e=>{const t=e.target;
 const pc=t.closest('.pc');if(pc)return openP(+pc.dataset.i);
 const c=t.closest('[data-m]');if(c){$('#mt').textContent=M[c.dataset.m][0];$('#mc').innerHTML=M[c.dataset.m][1];$('#mm').classList.add('on');return}
 if(t.closest('#sp'))return step(-1);if(t.closest('#sn'))return step(1);
 const th=t.closest('.thumbs button');if(th){k=+th.dataset.k;return stage()}
 const xi=t.closest('.xph img,.rl img');if(xi){const l=[...xi.closest('.xph,.rl').querySelectorAll('img')].map(i=>[i.getAttribute('src'),i.alt]);return lb(l.findIndex(a=>a[0]===xi.getAttribute('src')),l)}
 if(t.id==='st')return lb(k);if(t.id==='gf')return lb(P[cur].m.length);
 if(t.closest('#lbp')){k2=(k2-1+items.length)%items.length;return showLb()}
 if(t.closest('#lbn')){k2=(k2+1)%items.length;return showLb()}
 if(t.id==='lbi')return $('#lbs').classList.toggle('z');
 if(t.closest('[data-x]')){const l=t.closest('#lb'),p=t.closest('#pd');if(l)l.classList.remove('on');else if(p)closeProject();else $('#mm').classList.remove('on');return}
 if(t.id==='mm')$('#mm').classList.remove('on')});
document.addEventListener('keydown',e=>{const l=$('#lb').classList.contains('on'),p=$('#pd').classList.contains('on');
 if(e.key==='Escape'){if(l)$('#lb').classList.remove('on');else if(p)closeProject();else $('#mm').classList.remove('on')}
 if(e.key==='ArrowRight'){if(l){k2=(k2+1)%items.length;showLb()}else if(p&&P[cur].m.length>1)step(1)}
 if(e.key==='ArrowLeft'){if(l){k2=(k2-1+items.length)%items.length;showLb()}else if(p&&P[cur].m.length>1)step(-1)}
 if(e.key==='Enter'){const f=document.activeElement;if(f&&(f.classList.contains('pc')||f.dataset.m))f.click()}});
document.querySelectorAll('.clickable[data-m]').forEach(c=>c.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();c.click()}}));

/* reveal + nav highlight */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const links=[...document.querySelectorAll('.menu a')],secs=links.map(a=>$(a.getAttribute('href')));
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>s&&so.observe(s));

/* subtle 3D wave-line field behind the About cards */
(function(){const c=document.getElementById('wv');if(!c)return;const x=c.getContext('2d'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let w,h,t=0,vis=true;
function fit(){const d=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)}
function draw(){x.clearRect(0,0,w,h);const R=15;for(let r=0;r<R;r++){const z=r/(R-1),y0=h*.12+z*z*h*.8,a=5+z*26;x.beginPath();for(let px=0;px<=w;px+=14){const y=y0+Math.sin(px*.006+t+r*.55)*a+Math.cos(px*.0035-t*.6+r)*a*.45;px?x.lineTo(px,y):x.moveTo(px,y)}x.strokeStyle=r%4==0?`rgba(140,203,235,${.2+z*.3})`:`rgba(129,134,110,${.08+z*.22})`;x.lineWidth=.6+z*1.1;x.stroke()}
for(let i=-10;i<=10;i++){x.beginPath();x.moveTo(w/2+i*w*.012,h*.12);x.lineTo(w/2+i*w*.09,h);x.strokeStyle='rgba(184,183,176,.22)';x.lineWidth=1;x.stroke()}}
function loop(){if(vis){t+=.012;draw()}if(!rm)requestAnimationFrame(loop)}
fit();addEventListener('resize',fit);new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(c);draw();loop()})();

if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('animateMotion').forEach(e=>e.remove());

/* project exit: close button and browser Back both return to the portfolio; #project-01…06 links open a project directly */
function closeProject(pop){const d=$('#pd');if(!d.classList.contains('on'))return;d.classList.remove('on');document.body.style.overflow='';
 if(!pop){if(history.state&&history.state.p!==undefined)history.back();else history.replaceState(null,'',location.pathname+location.search)}scrollTo({top:0})}
addEventListener('popstate',()=>closeProject(true));
const hp=location.hash.match(/^#project-0([1-6])$/);if(hp)openP(+hp[1]-1,0);


/* ===== Selected Projects: one continuous animated background (animation 1 = GIS grid + moving points, animation 2 = street network + fading blocks) ===== */
function pbgSvg(W,H){
 const nb=Math.max(1,Math.round(H/650)),bh=H/nb,f=v=>v.toFixed(1);
 let a='<defs><pattern id="pg1" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#8CCBEB" stroke-width=".7"/></pattern></defs><rect class="gm" x="-28" y="-28" width="'+(W+56)+'" height="'+(H+56)+'" fill="url(#pg1)"/>';
 for(let i=0;i<nb;i++){const y0=i*bh,X=v=>f(v/400*W),Y=v=>f(y0+v/300*bh);
  const d='M'+X(0)+' '+Y(250)+'C'+X(90)+' '+Y(205)+' '+X(150)+' '+Y(275)+' '+X(235)+' '+Y(215)+'S'+X(350)+' '+Y(150)+' '+X(400)+' '+Y(70);
  a+='<path class="fl" d="'+d+'" fill="none" stroke="#81866E" stroke-width="1.4"/><circle class="mv" r="4.5" fill="#7EE9CE" style="offset-path:path(\''+d+'\');animation-delay:-'+(i*3.1)+'s"/>';
  [[60,60,0],[345,245,1.8]].forEach(p=>{a+='<circle class="rp" style="animation-delay:-'+p[2]+'s" cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="10" fill="none" stroke="#81866E"/><circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="2.5" fill="#81866E"/>'})}
 const xs=[0];for(let x=70;x<W-40;x+=120+((x*7)%5)*10)xs.push(x);xs.push(W);
 const ys=[0];for(let y=70;y<H-40;y+=90)ys.push(y);ys.push(H);
 let b='<path d="'+xs.slice(1,-1).map(x=>'M'+x+' -10V'+(H+10)).join('')+ys.slice(1,-1).map(y=>'M-10 '+y+'H'+(W+10)).join('')+'" fill="none" stroke="#81866E" stroke-width="1.1"/>';
 const rnd=(i,j)=>{const t=Math.sin(i*127.1+j*311.7)*43758.5453;return t-Math.floor(t)};
 b+='<g fill="#81866E">';
 for(let i=0;i<xs.length-1;i++)for(let k=0;k<ys.length-1;k++){const r=rnd(i,k);if(r>.55)b+='<rect class="fg" style="animation-delay:-'+f(r*9)+'s" x="'+(xs[i]+8)+'" y="'+(ys[k]+8)+'" width="'+(xs[i+1]-xs[i]-16)+'" height="'+(ys[k+1]-ys[k]-16)+'" rx="2"/>'}
 b+='</g>';
 for(let i=0;i<nb;i++){const y0=i*bh;b+='<path class="fl" d="M-10 '+f(y0+bh)+'L'+f(.35*W)+' '+f(y0+.53*bh)+' '+f(.65*W)+' '+f(y0+.3*bh)+' '+(W+10)+' '+f(y0-10)+'" fill="none" stroke="#8CCBEB" stroke-width="1.6"/>'}
 const o='viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" focusable="false"';
 return '<svg class="la" '+o+'>'+a+'</svg><svg class="lb" '+o+'>'+b+'</svg>'}
(function(){const sec=document.getElementById('projects'),host=document.getElementById('pbg');if(!sec||!host)return;let lw=0,lh=0,t;
 function build(){const W=Math.round(sec.clientWidth),H=Math.round(sec.clientHeight);if(!W||!H||(Math.abs(W-lw)<2&&Math.abs(H-lh)<2))return;lw=W;lh=H;host.innerHTML=pbgSvg(W,H)}
 new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(build,200)}).observe(sec);build();
 new IntersectionObserver(e=>sec.classList.toggle('in',e[0].isIntersecting),{rootMargin:'150px'}).observe(sec)})();
