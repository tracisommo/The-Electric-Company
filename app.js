
const defaultAd = `⚠️ JCP&L is upgrading to smart meters!

If you've received a notice about "loose jaw," "meter strain," or a 40-day repair deadline — you're not alone.

🛠️ Contact Tom Sommo of The Electric Company LLC — specializing in vintage home wiring upgrades and safe repairs.

📞 Call/Text: 908-328-4196
🌐 Website: http://www.the-electric-company-llc.site
👍 Facebook: https://www.facebook.com/share/15tyL3JjQv/
💬 Check our Google and Facebook reviews!`;

const groupLinks = [
  "https://www.facebook.com/groups/alexandriatownship/",
  "https://www.facebook.com/groups/572845560421898/",
  "https://www.facebook.com/groups/1261368621347816/",
  "https://www.facebook.com/groups/959903464141380/",
  "https://www.facebook.com/groups/bloomsburynewjersey/",
  "https://www.facebook.com/groups/4148859535240957/",
  "https://www.facebook.com/groups/130375780398540/",
  "https://www.facebook.com/groups/136500494066/",
  "https://www.facebook.com/groups/300331413479699/",
  "https://www.facebook.com/groups/361685054417081/",
  "https://www.facebook.com/groups/2165061873659225/",
  "https://www.facebook.com/groups/1434388290188961/",
  "https://www.facebook.com/groups/1574137762900966/",
  "https://www.facebook.com/groups/132454096890297/",
  "https://www.facebook.com/groups/296398004148403/",
  "https://www.facebook.com/groups/FlemingtonUnited/",
  "https://www.facebook.com/groups/514509261942140/",
  "https://www.facebook.com/groups/529778860521872/",
  "https://www.facebook.com/groups/288451998453627/",
  "https://www.facebook.com/groups/frenchtown/",
  "https://www.facebook.com/groups/FriendsofHollandTownshipNJUSA/",
  "https://www.facebook.com/groups/2312470049027231/",
  "https://www.facebook.com/groups/283131938554728/",
  "https://www.facebook.com/groups/479050742131113/",
  "https://www.facebook.com/groups/RiverTowns/",
  "https://www.facebook.com/groups/1004122866284084/",
  "https://www.facebook.com/groups/1750464075165345/",
  "https://www.facebook.com/groups/623986907787972/",
  "https://www.facebook.com/groups/hunterdoncountybuyselltradeandadvertise/",
  "https://www.facebook.com/groups/Hunterdoncounty/",
  "https://www.facebook.com/groups/kingwoodtownship/",
  "https://www.facebook.com/groups/617895146890150/",
  "https://www.facebook.com/groups/ladiesofhunterdoncounty/",
  "https://www.facebook.com/groups/LambertvilleNewHopeLocalBusiness/",
  "https://www.facebook.com/groups/109142462438644/",
  "https://www.facebook.com/groups/1218141448787238/",
  "https://www.facebook.com/groups/lambertville/",
  "https://www.facebook.com/groups/606560766098943/",
  "https://www.facebook.com/groups/lebanontownshipcommunity/",
  "https://www.facebook.com/groups/181376937524020/",
  "https://www.facebook.com/groups/2126967427329253/",
  "https://www.facebook.com/groups/milfordcommunity/",
  "https://www.facebook.com/groups/656099024512698/",
  "https://www.facebook.com/groups/2308173582579620/",
  "https://www.facebook.com/groups/799006436885006/",
  "https://www.facebook.com/groups/1784137715151044/",
  "https://www.facebook.com/groups/496053931062636/",
  "https://www.facebook.com/groups/576639794678099/",
  "https://www.facebook.com/groups/344278045744276/",
  "https://www.facebook.com/groups/1018031028284367/",
  "https://www.facebook.com/groups/1018124154914979/",
  "https://www.facebook.com/groups/48034864679/",
  "https://www.facebook.com/groups/SPFNeighbors/",
  "https://www.facebook.com/groups/sergeantsvilleneighbors/",
  "https://www.facebook.com/groups/1067045341112718/",
  "https://www.facebook.com/groups/somervillenjcommunitypage/",
  "https://www.facebook.com/groups/315988075230200/",
  "https://www.facebook.com/groups/Stockton.NJ/",
  "https://www.facebook.com/groups/383298710573859/",
  "https://www.facebook.com/groups/thereallambertville/",
  "https://www.facebook.com/groups/1604124746506219/",
  "https://www.facebook.com/groups/525500844275954/",
  "https://www.facebook.com/groups/wccforumnj/",
  "https://www.facebook.com/groups/1007228463603883/",
  "https://www.facebook.com/groups/1088745128986383/",
  "https://www.facebook.com/groups/2516700888631715/",
  "https://www.facebook.com/groups/1190643944289309/"
];

let currentIndex = parseInt(localStorage.getItem('currentIndex')||'0',10);

function saveState(){
  localStorage.setItem('currentIndex', String(currentIndex));
}

function renderGroups(){
  const container = document.getElementById('groupsList');
  container.innerHTML='';
  groupLinks.forEach((g, idx)=>{
    const div = document.createElement('div');
    div.className='group';
    const title = document.createElement('div');
    title.innerHTML = `<a href="${g}" target="_blank" rel="noopener noreferrer">Group ${idx+1}</a>`;
    const right = document.createElement('div');
    const posted = localStorage.getItem('posted_' + idx);
    const btn = document.createElement('button');
    btn.textContent = posted ? 'Posted' : 'Open';
    btn.className = posted ? 'secondary' : '';
    btn.onclick = ()=>{ window.open(g, '_blank'); currentIndex = idx; saveState(); updateUI(); };
    const mark = document.createElement('button');
    mark.textContent = 'Mark Posted';
    mark.onclick = ()=>{ localStorage.setItem('posted_' + idx, new Date().toISOString()); updateUI(); renderLog(); };
    right.appendChild(btn);
    right.appendChild(mark);
    div.appendChild(title);
    div.appendChild(right);
    container.appendChild(div);
  });
}

function updateUI(){
  const adText = document.getElementById('adText');
  adText.value = localStorage.getItem('adText') || defaultAd;
  document.getElementById('copyBtn').onclick = async ()=>{
    try{
      await navigator.clipboard.writeText(adText.value);
      localStorage.setItem('adText', adText.value);
      alert('Ad copied to clipboard!');
    }catch(e){
      alert('Copy failed — select the text and copy manually.');
    }
  };
  document.getElementById('openNextBtn').onclick = ()=>{
    if(currentIndex >= groupLinks.length) currentIndex = 0;
    window.open(groupLinks[currentIndex], '_blank');
    saveState();
    currentIndex++;
    saveState();
  };
  document.getElementById('markPostedBtn').onclick = ()=>{
    const idx = Math.max(0, currentIndex-1);
    if(idx < groupLinks.length){
      localStorage.setItem('posted_' + idx, new Date().toISOString());
      renderLog();
      renderGroups();
    }
  };
  adText.oninput = ()=> localStorage.setItem('adText', adText.value);
  renderGroups();
  renderLog();
}

function renderLog(){
  const log = document.getElementById('log');
  log.innerHTML = '';
  for(let i=0;i<groupLinks.length;i++){
    const ts = localStorage.getItem('posted_' + i);
    if(ts){
      const d = new Date(ts);
      const div = document.createElement('div');
      div.className='log-item';
      div.textContent = `Group ${i+1} — posted on ${d.toLocaleString()}`;
      log.appendChild(div);
    }
  }
}

updateUI();
