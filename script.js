const articles = [
    {id:1,title:"Global Climate Summit Reaches Historic Agreement",category:"world",author:"Maria Santos",time:"2 hours ago",excerpt:"World leaders from 195 nations have signed a landmark agreement to reduce carbon emissions by 60% before 2035.",content:"<p>In what is being hailed as the most significant climate agreement since the Paris Accord, representatives from 195 nations concluded two weeks of intense negotiations with a binding commitment to slash carbon emissions.</p><p>The agreement includes mandatory emissions targets for all signatory nations, a $500 billion green energy fund for developing countries, and provisions for enforcement through trade penalties.</p><p>Environmental groups have cautiously welcomed the deal, noting that while the targets are ambitious, the enforcement mechanisms represent a significant step forward from previous agreements.</p>",imgGrad:"linear-gradient(135deg,#2d3436,#636e72)",icon:"&#127758;",breaking:true},
    {id:2,title:"AI Breakthrough: New Model Solves Complex Math Problems",category:"tech",author:"David Kim",time:"3 hours ago",excerpt:"Researchers announce an AI system capable of solving previously unsolved mathematical conjectures with 94% accuracy.",content:"<p>A team of researchers at Stanford and DeepMind have unveiled a new AI system that has made headlines for its ability to solve complex mathematical problems that have stumped mathematicians for decades.</p><p>The system, called MathForge, uses a novel architecture that combines large language models with formal verification systems, ensuring that its solutions are not just plausible but provably correct.</p><p>In testing, MathForge successfully solved 47 out of 50 benchmark problems from the Clay Mathematics Institute's Millennium Prize collection, a success rate that has stunned the mathematical community.</p>",imgGrad:"linear-gradient(135deg,#6c5ce7,#a29bfe)",icon:"&#129302;"},
    {id:3,title:"Senate Passes Bipartisan Infrastructure Bill",category:"politics",author:"Jennifer Walsh",time:"4 hours ago",excerpt:"The $1.2 trillion infrastructure package received strong bipartisan support with a 72-28 vote.",content:"<p>The U.S. Senate passed a sweeping infrastructure package today with broad bipartisan support, sending the $1.2 trillion bill to the House for consideration.</p><p>The legislation includes $550 billion in new spending on roads, bridges, broadband internet, electric vehicle charging stations, and public transit systems.</p><p>Both Republican and Democratic leaders praised the bill as a rare example of productive bipartisan governance, though some progressive members of the House have signaled they want larger investments in social programs.</p>",imgGrad:"linear-gradient(135deg,#e17055,#fdcb6e)",icon:"&#127963;"},
    {id:4,title:"Stock Markets Hit Record Highs on Economic Data",category:"business",author:"Robert Chen",time:"5 hours ago",excerpt:"Major indices surge as employment data exceeds expectations and inflation shows signs of cooling.",content:"<p>Wall Street celebrated today as all three major stock indices closed at record highs, buoyed by better-than-expected employment figures and encouraging inflation data.</p><p>The S&P 500 gained 2.3%, while the Dow Jones Industrial Average rose 580 points. The tech-heavy Nasdaq composite climbed 2.8%, led by gains in semiconductor and AI-related stocks.</p><p>Economists noted that the Consumer Price Index showed a 0.2% decrease month-over-month, the first decline in over two years, suggesting that the Federal Reserve's rate strategy is having the desired effect.</p>",imgGrad:"linear-gradient(135deg,#00b894,#00cec9)",icon:"&#128200;"},
    {id:5,title:"Scientists Discover New Species in Deep Ocean Trench",category:"science",author:"Dr. Lisa Park",time:"6 hours ago",excerpt:"Marine biologists document 23 never-before-seen species in the Mariana Trench during deep-sea expedition.",content:"<p>A joint expedition by NOAA and the Schmidt Ocean Institute has returned from the Mariana Trench with stunning discoveries, including 23 species new to science.</p><p>Among the most remarkable finds is a translucent snailfish living at depths exceeding 8,200 meters, making it the deepest-living fish ever documented. The creature has evolved unique proteins that prevent its cells from being crushed under extreme pressure.</p><p>The expedition also captured footage of bioluminescent jellyfish displaying never-before-seen light patterns, suggesting a complex visual communication system among deep-sea organisms.</p>",imgGrad:"linear-gradient(135deg,#0984e3,#74b9ff)",icon:"&#128038;"},
    {id:6,title:"Major Healthcare Reform Bill Introduced in Congress",category:"health",author:"Amanda Foster",time:"7 hours ago",excerpt:"New legislation aims to cap prescription drug prices and expand mental health coverage for 40 million Americans.",content:"<p>A bipartisan group of senators introduced comprehensive healthcare legislation today that would cap out-of-pocket prescription drug costs at $2,000 per year for all Americans.</p><p>The bill also mandates that insurance companies cover mental health services at parity with physical health, a provision that advocates say could help bridge the significant gap in mental health access.</p><p>Health policy experts estimate the legislation could save the average American family $1,200 annually on healthcare costs while extending coverage to an estimated 4 million currently uninsured individuals.</p>",imgGrad:"linear-gradient(135deg,#fd79a8,#e84393)",icon:"&#129657;"},
    {id:7,title:"Championship Finals Set After Dramatic Semifinals",category:"sports",author:"Mike Thompson",time:"8 hours ago",excerpt:"Underdog team advances to finals with stunning overtime victory against defending champions.",content:"<p>In one of the most dramatic playoff performances in recent memory, the Portland Storm defeated the defending champion Austin Titans 108-104 in overtime to advance to the league championship finals.</p><p>Trailing by 15 points with four minutes remaining in regulation, the Storm mounted a furious comeback led by point guard Marcus Williams, who scored 18 of his 38 points in the final minutes of the fourth quarter and overtime.</p><p>The Storm will face the Miami Surge in the best-of-seven finals beginning Saturday, with both teams seeking their first championship title.</p>",imgGrad:"linear-gradient(135deg,#fdcb6e,#e17055)",icon:"&#9917;"},
    {id:8,title:"Summer Blockbuster Breaks Opening Weekend Records",category:"entertainment",author:"Sophie Martin",time:"9 hours ago",excerpt:"Sci-fi epic 'Stellar Horizons' earns $380 million worldwide in its debut weekend.",content:"<p>The highly anticipated sci-fi epic 'Stellar Horizons' shattered opening weekend records, earning an estimated $380 million worldwide, including $165 million domestically.</p><p>The film, directed by acclaimed filmmaker James Nakamura and featuring an ensemble cast, has been praised by critics for its groundbreaking visual effects and emotionally resonant storytelling.</p><p>Studio executives are already fast-tracking a sequel, with Nakamura confirmed to return as director. Industry analysts project the film could gross over $1.5 billion globally, which would place it among the top 10 highest-grossing films of all time.</p>",imgGrad:"linear-gradient(135deg,#e84393,#fd79a8)",icon:"&#127916;"},
    {id:9,title:"Quantum Computing Reaches New Milestone",category:"tech",author:"David Kim",time:"10 hours ago",excerpt:"IBM demonstrates quantum computer solving real-world optimization problem faster than any classical supercomputer.",content:"<p>IBM has announced a breakthrough in practical quantum computing, demonstrating that its latest 1,121-qubit Condor processor can solve complex logistics optimization problems significantly faster than the world's most powerful classical supercomputers.</p><p>The benchmark test involved optimizing delivery routes for a fleet of 10,000 vehicles across 50 cities, a problem that would take classical computers approximately 10,000 years to solve optimally. The quantum system completed the task in just 47 minutes.</p><p>This milestone marks the first time a quantum computer has demonstrated clear superiority on a practical business problem, potentially heralding a new era in computational capabilities.</p>",imgGrad:"linear-gradient(135deg,#a29bfe,#6c5ce7)",icon:"&#9889;"},
    {id:10,title:"European Union Proposes New Digital Privacy Regulations",category:"politics",author:"Jennifer Walsh",time:"11 hours ago",excerpt:"Sweeping new rules would require tech companies to provide full data transparency and user control.",content:"<p>The European Union has proposed the most comprehensive digital privacy regulations to date, requiring technology companies to provide users with complete transparency about how their data is collected, processed, and shared.</p><p>Key provisions include the right to a complete data audit, mandatory algorithmic transparency for recommendation systems, and prohibitions on cross-platform data sharing without explicit consent.</p><p>Industry groups have expressed concern about compliance costs, while privacy advocates have praised the proposals as a necessary evolution of digital rights protection.</p>",imgGrad:"linear-gradient(135deg,#636e72,#2d3436)",icon:"&#128220;"},
    {id:11,title:"Renewable Energy Now Cheaper Than Fossil Fuels Worldwide",category:"science",author:"Dr. Lisa Park",time:"12 hours ago",excerpt:"New IRENA report confirms solar and wind energy are now the most affordable power sources in 90% of the world.",content:"<p>The International Renewable Energy Agency (IRENA) has released a landmark report confirming that solar and wind energy are now cheaper than fossil fuels for electricity generation in 90% of the world's countries.</p><p>The report attributes the cost reduction to dramatic improvements in solar panel efficiency, advances in wind turbine design, and breakthroughs in battery storage technology that have made renewable energy reliable around the clock.</p><p>This finding has significant implications for global energy policy, with several major oil-producing nations announcing accelerated timelines for transitioning to renewable energy sources.</p>",imgGrad:"linear-gradient(135deg,#00b894,#55efc4)",icon:"&#9728;"},
    {id:12,title:"Global Supply Chain Crisis Shows Signs of Easing",category:"business",author:"Robert Chen",time:"13 hours ago",excerpt:"Shipping costs decline 40% as port congestion clears and new trade routes open.",content:"<p>The global supply chain disruptions that have plagued businesses and consumers for over two years are showing significant signs of improvement, according to new data from major shipping indices.</p><p>Container shipping costs have dropped 40% from their peak, port congestion has been reduced by 60%, and delivery times are returning to pre-pandemic norms for most consumer goods.</p><p>Economists credit the improvement to a combination of factors including new port infrastructure investments, diversification of shipping routes, and the adoption of AI-powered logistics management systems.</p>",imgGrad:"linear-gradient(135deg,#0984e3,#00cec9)",icon:"&#128666;"}
];

const categoryColors = {
    world:'#636e72',politics:'#e17055',tech:'#6c5ce7',business:'#00b894',
    science:'#0984e3',health:'#e84393',sports:'#fdcb6e',entertainment:'#fd79a8'
};

let currentCat = 'all';
let displayCount = 8;
let searchQuery = '';

function init() {
    const d = new Date();
    document.getElementById('currentDate').textContent = d.toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

    renderTicker();
    renderFeatured();
    renderArticles();
    renderTrending();
    renderCategories();
}

function renderTicker() {
    const breaking = articles.filter(a => a.breaking).concat(articles.slice(0, 3));
    const text = breaking.map(a => `<span>&#9889; ${a.title}</span>`).join('');
    document.getElementById('tickerContent').innerHTML = text + text;
}

function getFiltered() {
    let filtered = currentCat === 'all' ? [...articles] : articles.filter(a => a.category === currentCat);
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(a => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.author.toLowerCase().includes(q));
    }
    return filtered;
}

function renderFeatured() {
    const filtered = getFiltered();
    if (filtered.length === 0) { document.getElementById('featuredStory').innerHTML = ''; return; }
    const a = filtered[0];
    document.getElementById('featuredStory').innerHTML = `
        <div class="featured" onclick="openArticle(${a.id})">
            <div class="featured-img" style="background:${a.imgGrad}"><span>${a.icon}</span></div>
            <div class="featured-body">
                <span class="cat-tag" style="background:${categoryColors[a.category]}">${a.category}</span>
                <h2>${a.title}</h2>
                <p>${a.excerpt}</p>
                <div class="featured-meta">${a.author} &bull; ${a.time}</div>
            </div>
        </div>
    `;
}

function renderArticles() {
    const filtered = getFiltered();
    const grid = document.getElementById('articleGrid');
    const empty = document.getElementById('emptyState');
    const loadMore = document.getElementById('loadMore');

    if (filtered.length === 0) {
        grid.innerHTML = '';
        empty.style.display = 'block';
        loadMore.style.display = 'none';
        return;
    }
    empty.style.display = 'none';

    const toShow = filtered.slice(1, displayCount);
    grid.innerHTML = toShow.map(a => `
        <div class="article-card" onclick="openArticle(${a.id})">
            <div class="article-card-img" style="background:${a.imgGrad}"><span>${a.icon}</span></div>
            <div class="article-card-body">
                <span class="cat-tag" style="color:${categoryColors[a.category]}">${a.category}</span>
                <h3>${a.title}</h3>
                <p>${a.excerpt}</p>
                <div class="article-meta"><span>${a.author}</span><span>${a.time}</span></div>
            </div>
        </div>
    `).join('');

    loadMore.style.display = filtered.length > displayCount ? 'block' : 'none';
}

function renderTrending() {
    const list = document.getElementById('trendingList');
    list.innerHTML = articles.slice(0, 5).map((a, i) => `
        <div class="trending-item" onclick="openArticle(${a.id})">
            <div class="trending-num">${String(i + 1).padStart(2, '0')}</div>
            <div>
                <h4>${a.title}</h4>
                <div class="trending-meta">${a.category.toUpperCase()} &bull; ${a.time}</div>
            </div>
        </div>
    `).join('');
}

function renderCategories() {
    const cats = {};
    articles.forEach(a => { cats[a.category] = (cats[a.category] || 0) + 1; });
    const list = document.getElementById('categoryList');
    list.innerHTML = Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([cat, count]) => `
        <div class="cat-count" onclick="filterCategory('${cat}')">
            <span style="color:${categoryColors[cat]}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
            <span>${count}</span>
        </div>
    `).join('');
}

function filterCategory(cat) {
    currentCat = cat;
    displayCount = 8;
    searchQuery = '';
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.cat-link').forEach(l => l.classList.toggle('active', l.dataset.cat === cat));
    renderFeatured();
    renderArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openArticle(id) {
    const a = articles.find(x => x.id === id);
    if (!a) return;
    document.getElementById('modalContent').innerHTML = `
        <span class="cat-tag" style="background:${categoryColors[a.category]}">${a.category}</span>
        <h1>${a.title}</h1>
        <div class="modal-meta">
            <span>By <strong>${a.author}</strong></span>
            <span>${a.time}</span>
        </div>
        <div class="article-body">${a.content}</div>
    `;
    document.getElementById('modalOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

// Event Listeners
document.querySelectorAll('.cat-link').forEach(l => {
    l.addEventListener('click', e => {
        e.preventDefault();
        filterCategory(l.dataset.cat);
    });
});

document.getElementById('searchBtn').addEventListener('click', () => {
    searchQuery = document.getElementById('searchInput').value.trim();
    displayCount = 8;
    renderFeatured();
    renderArticles();
});

document.getElementById('searchInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') {
        searchQuery = e.target.value.trim();
        displayCount = 8;
        renderFeatured();
        renderArticles();
    }
});

document.getElementById('loadMoreBtn').addEventListener('click', () => {
    displayCount += 6;
    renderArticles();
});

document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
});
document.getElementById('modalClose').addEventListener('click', closeModal);

document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('categoryNav').classList.toggle('open');
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

init();
