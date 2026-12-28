const designs=[
['FINRECAP',24,'Small business finance','I designed a receipt scanner that uses optical character recognition (OCR) and a dashboard for tracking cash flow, profit and cost of goods sold. The design targets a 75% reduction in manual bookkeeping time. We have yet to test that target.','https://afar-waltz-24537882.figma.site/','National finalist, Biznovation Challenge Program 2026'],
['AgriPredict',32,'Fertilizer distribution','I analyzed delivery bottlenecks and forecast fertilizer demand based on what farmers needed. Our team proposed a distribution strategy and mapped it out in a Business Model Canvas.','https://skit-dun-54443521.figma.site/','National top 20, PT Pupuk Indonesia AI Proposal Competition'],
['Carbon+',35,'Emissions tracking','I led a multidisciplinary team designing an emissions tracker for small businesses. We paired emissions reporting with incentives to switch to renewable energy.','https://expert-gush-20148163.figma.site/','Design thinking · ESG · Business strategy'],
['Karimunjawa Tour & Travel',38,'Travel booking','I designed the navigation and built a responsive WordPress site where travelers can compare tour packages, add a trip to their cart and check out.','','WordPress · December 2025'],
['Sobat Skripsi',39,'Thesis supervision','I mapped the needs of final-year students, designed the sign-in page and demonstrated a local prototype for managing thesis supervision. This was an independent student project outside the official UNESA platform.','','Requirements analysis · December 2025']
];
const other=[
['DocLens','Document auditing tool','I built a tool that checks reports and proposals against your own requirements, compares fields across two files and reviews citations. It comes as a browser extension, with experimental packages for AI assistants.','December 2026','https://github.com/iqyanrosyadi/DocLens'],
['AeroVise','Air quality monitoring','Our nine-person team built a device that displays temperature, humidity and air quality in real time. I managed the budget, wrote the proposal and prepared the report and presentation.','April–June 2026'],
['FeedPaw','IoT and ESP32 simulation','I led a team of five and wrote the software requirements, drew UML diagrams and designed the database. In our simulation, a sensor detects an approaching pet and a servo motor opens the feeder.','April 2026',42],
['Cinema Ticketing App','Python and Tkinter','Our desktop app checks booking details, applies weekend rates and discounts, assigns seats, issues tickets and prints a transaction summary.','May–June 2025'],
['Circular DropPoint','Nestlé Indonesia case study','We proposed using local shops as packaging return points. After studying customer habits and gaps in collection infrastructure, we modeled a rise in collection rates from 10% to 40%. This was a projection for a student competition.','Business competition 2025',27]
];
const $=id=>document.getElementById(id);
const link=(url,label)=>'<a class="btn blue" href="'+url+'" target="_blank" rel="noopener">'+label+'</a>';
const art=(n,t)=>'<div class="screen s'+n+'"><img src="'+n+'.png" alt="'+t+'" loading="lazy"></div>';
const proofs=[
 ['FINRECAP demo','1_xLDsTbt-6d_CrYZ9sZz_oR58E6CK5sq'],
 ['AgriPredict proposal','1wIvHhhvEiAr4wNewkb9E8oer29F_G0RA'],
 ['User flow','https://canva.link/9eim3tcmuo0m1gr'],
 ['Watch demo','1UfDGpI2u0U3XQIcXstCbC6lbmzEB5xpl'],
 ['Watch demo','1NeKodopsZW2euWqa7FTFqVIrQ0PBj-r9']
];
const drive=id=>id.startsWith('https:')?id:'https://drive.google.com/file/d/'+id+'/view';
const proof=(label,id)=>'<a class="ref" href="'+drive(id)+'" target="_blank" rel="noopener">'+label+'</a>';
function selectDesign(i){
 const [t,n,k,p,url,meta]=designs[i];
 $('screens').innerHTML=art(n,t)+'<div class="copy"><b>'+k+'</b><h3>'+t+'</h3><p>'+p+'</p><p class="meta">'+meta+'</p>'+'<div class="demo-links">'+(url?link(url,'Try in Figma')+proof(...proofs[i]):link(drive(proofs[i][1]),proofs[i][0]))+'</div></div>';
 [...$('choices').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
designs.forEach(([t,n],i)=>{const b=document.createElement('button');b.innerHTML=art(n,t)+'<strong>'+t+'</strong>';b.onclick=()=>selectDesign(i);$('choices').append(b)});
selectDesign(0);
other.forEach(([t,k,p,d,n])=>{const row=document.createElement('details');row.innerHTML='<summary><strong>'+t+'</strong><span>'+k+'</span></summary><div>'+(typeof n==='number'?'<img alt="Project cover for '+t+'" src="'+n+'.png" loading="lazy">':'')+'<div><b>'+d+'</b><p>'+p+'</p>'+(typeof n==='string'?proof('View on GitHub',n):n===42?proof('Read specifications','1URHmo1bxgwZTsWuNsaOHp4rttantOU8j'):n===27?proof('View proposal','1_cyXuEG66IRabVeQ25xuA5vu2Ev2jTxv'):'')+'</div></div>';$('moreWork').append(row)});
