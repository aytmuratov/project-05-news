const newsData=[
{id:1,title:"Tech Giants Report Record Earnings",category:"tech",excerpt:"Major technology companies have reported unprecedented quarterly profits, driven by AI investments.",content:"The world's largest technology companies have reported record-breaking earnings for Q2 2026. AI-driven products and services have been the primary growth catalyst, with cloud computing and enterprise AI solutions leading the charge.",date:"2026-08-18",color:"#0984e3"},
{id:2,title:"Mars Colony Project Advances",category:"science",excerpt:"New developments in the international Mars colonization effort have been announced.",content:"Scientists and engineers from multiple countries have announced significant breakthroughs in life support systems for long-duration Mars missions. The project aims to establish a permanent research station by 2035.",date:"2026-08-17",color:"#6c5ce7"},
{id:3,title:"Global Markets Rally on Trade Deal",category:"business",excerpt:"Stock markets worldwide surge following announcement of major trade agreement.",content:"Global financial markets experienced their strongest rally in months after world leaders signed a comprehensive trade agreement covering technology, agriculture, and renewable energy sectors.",date:"2026-08-17",color:"#00b894"},
{id:4,title:"Champions League Draw Results",category:"sports",excerpt:"The Champions League group stage draw has produced some exciting matchups.",content:"Football fans around the world are buzzing after the Champions League draw produced several blockbuster group stage matchups. Defending champions face tough opposition in what promises to be an thrilling tournament.",date:"2026-08-16",color:"#e17055"},
{id:5,title:"Breakthrough in Quantum Computing",category:"tech",excerpt:"Researchers achieve new milestone in quantum computing stability.",content:"A team of physicists has achieved a major breakthrough in quantum error correction, making practical quantum computing significantly more achievable. This could revolutionize cryptography, drug discovery, and optimization problems.",date:"2026-08-16",color:"#0984e3"},
{id:6,title:"New Climate Agreement Signed",category:"world",excerpt:"195 nations commit to ambitious new carbon reduction targets.",content:"In a historic move, 195 countries have signed an enhanced climate agreement committing to net-zero emissions by 2045. The agreement includes binding targets and a $500 billion annual fund for developing nations.",date:"2026-08-15",color:"#2ecc71"},
{id:7,title:"AI Revolution in Healthcare",category:"health",excerpt:"New AI diagnostic tools show 99% accuracy in early disease detection.",content:"Revolutionary AI-powered diagnostic systems are being deployed in hospitals worldwide, showing remarkable accuracy in detecting cancers and other diseases at their earliest stages, potentially saving millions of lives.",date:"2026-08-15",color:"#fd79a8"},
{id:8,title:"Electric Vehicles Outsell Gas Cars",category:"business",excerpt:"For the first time, electric vehicle sales exceed traditional cars globally.",content:"In a landmark moment for the automotive industry, electric vehicle sales have surpassed internal combustion engine vehicles for the first time in global monthly sales figures.",date:"2026-08-14",color:"#00b894"}
];

const categories=['All','tech','science','business','sports','world','health'];
let currentCat='All';

function renderCategories(){
    document.getElementById('categories').innerHTML=categories.map(c=>`<button class="cat-btn ${c===currentCat?'active':''}" onclick="filterNews('${c}')">${c.toUpperCase()}</button>`).join('');
}

function renderTicker(){
    document.getElementById('ticker').textContent=newsData.map(n=>'breaking: '+n.title+'  ★  ').join('');
}

function renderNews(search=''){
    const filtered=newsData.filter(n=>{
        const matchCat=currentCat==='All'||n.category===currentCat;
        const matchSearch=n.title.toLowerCase().includes(search.toLowerCase());
        return matchCat&&matchSearch;
    });
    document.getElementById('mainNews').innerHTML=filtered.map(n=>`
        <div class="news-card" onclick="openNews(${n.id})">
            <div class="news-thumb" style="background:${n.color}">${n.category.toUpperCase()}</div>
            <div class="news-info">
                <div class="meta">${n.date} · ${n.category}</div>
                <h3>${n.title}</h3>
                <p class="excerpt">${n.excerpt}</p>
            </div>
        </div>`).join('');
    renderSidebar(filtered);
}

function renderSidebar(items){
    const trending=items.slice(0,5);
    document.getElementById('sidebar').innerHTML='<h3>Trending</h3>'+trending.map((n,i)=>`
        <div class="trending-item" onclick="openNews(${n.id})">
            <div class="trending-num">0${i+1}</div>
            <div class="trending-info"><h4>${n.title}</h4><span>${n.date}</span></div>
        </div>`).join('');
}

function openNews(id){
    const n=newsData.find(x=>x.id===id);
    document.getElementById('modalContent').innerHTML=`
        <div class="meta" style="margin-bottom:1rem;color:#636e72">${n.date} · ${n.category}</div>
        <h2 style="margin-bottom:1rem">${n.title}</h2>
        <p style="line-height:1.8;color:#636e72">${n.content}</p>`;
    document.getElementById('newsModal').classList.add('active');
}

function closeModal(){document.getElementById('newsModal').classList.remove('active')}
document.getElementById('newsModal').onclick=(e)=>{if(e.target===document.getElementById('newsModal'))closeModal()};

function filterNews(cat){currentCat=cat;renderCategories();renderNews()}

document.getElementById('searchInput').oninput=(e)=>renderNews(e.target.value);

renderCategories();renderTicker();renderNews();
