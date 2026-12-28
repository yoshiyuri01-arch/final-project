const NASA_REDSHIFT = {
    label: 'NASA Science: Hubble Cosmological Redshift',
    href: 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-cosmological-redshift/'
};
const NASA_COSMOLOGY = {
    label: 'NASA Science: Big Bang and the Evolution of the Universe',
    href: 'https://science.nasa.gov/astrophysics/programs/physics-of-the-cosmos/big-bang-and-the-evolution-of-the-universe/'
};

const DETAILS_BY_ID = {
    sun: {
        paragraphs: ['太陽の中心部では、水素の原子核が結びついてヘリウムになる核融合が起きています。その過程で生まれたエネルギーが光や熱となり、地球の気候や生命を支えています。', '太陽光が地球に届くまで約8分20秒かかるため、私たちが見る太陽は約8分前の姿です。']
    },
    mercury: {
        paragraphs: ['水星は太陽に近く、公転周期は約88日です。自転と公転には3対2の共鳴関係があり、太陽を2周する間に自転を3回します。', '大気がほとんどないため熱を保ちにくく、昼と夜で表面温度が大きく変化します。']
    },
    venus: {
        paragraphs: ['金星の大気の大部分は二酸化炭素です。厚い大気が地表から出る赤外線を吸収する強い温室効果により、太陽に近い水星よりも表面が高温になります。', '金星は自転が非常にゆっくりで、多くの惑星とは逆向きに回っています。']
    },
    earth: {
        paragraphs: ['地球には液体の水が長期間存在できる温度と気圧があり、大気や磁場も地表環境に影響しています。現在のところ、生命が確認されている天体は地球だけです。', '地球は太陽の周りを約1年で公転し、自転軸の傾きが季節の変化を生みます。']
    },
    mars: {
        paragraphs: ['火星の赤い色は、地表の岩石やちりに含まれる酸化鉄によるものです。現在の大気は薄く、主成分は二酸化炭素です。', '地形には過去に水が流れたと考えられる跡があります。探査機は岩石や土壌を調べ、火星の環境がどう変化したかを探っています。']
    },
    jupiter: {
        paragraphs: ['木星は主に水素とヘリウムからなる巨大ガス惑星です。地球のような固い地表はありません。', '大赤斑は木星の大気にある巨大な嵐です。木星の衛星エウロパなどは、地下の海がある可能性から探査対象になっています。']
    },
    saturn: {
        paragraphs: ['土星の環は一枚の固い板ではなく、氷や岩石の無数の粒が土星の周りを公転してできています。粒の大きさは細かなちりから大きな塊までさまざまです。', '土星の衛星の重力は環の粒の軌道に影響し、環にすき間や波のような構造を作ることがあります。']
    },
    uranus: {
        paragraphs: ['天王星の自転軸は公転面に対して大きく傾いています。そのため、長い公転周期のあいだに極地方が長期間太陽を向く季節があります。', '大気中のメタンが赤い光を吸収するため、天王星は青緑色に見えます。']
    },
    neptune: {
        paragraphs: ['海王星は太陽から非常に遠く、太陽の周りを一周するのに約165年かかります。', '遠くて冷たい惑星ですが、大気には強い風や嵐が見られます。内部から放出される熱も、大気の活動に関係しています。']
    },
    moon: {
        paragraphs: ['月は地球の周りを公転する間にほぼ1回自転するため、地球からはいつもほぼ同じ面が見えます。これは潮汐固定と呼ばれる状態です。', '月の満ち欠けは、月が地球の影に入るためではありません。太陽に照らされた月を地球から見る角度が変わることで起きます。']
    },
    sirius: {
        paragraphs: ['シリウスは地球から比較的近く、明るく輝くため、夜空で最も明るく見える恒星です。', 'シリウスはシリウスAと白色矮星シリウスBからなる連星系です。白色矮星は、太陽程度の質量を小さな体積に詰め込んだ恒星の残骸です。']
    },
    polaris: {
        paragraphs: ['北極星は天の北極のすぐ近くに見えるため、北の方角を知る目印として利用されてきました。北極星が完全に天の北極にあるわけではありません。', '地球の自転軸は長い時間をかけて向きを変えるため、何千年という時間尺度では北極星の位置づけも変わります。']
    },
    andromeda: {
        paragraphs: ['アンドロメダ銀河は天の川銀河に近い大型銀河で、約250万光年先にあります。夜空ではぼんやりした光の帯として見えます。', '宇宙全体は膨張していますが、近くの銀河同士では重力による運動が膨張の影響を上回ることがあります。アンドロメダ銀河は天の川銀河に近づいています。']
    },
    orion: {
        paragraphs: ['オリオン座は冬の夜空で見つけやすく、三つ星が目印です。ベテルギウスは赤色超巨星、リゲルは青白く輝く高温の恒星です。', '星座は地球から見た星の並びに名前を付けたものです。ひとつの星座を形作る星々が、実際に近くに集まっているとは限りません。']
    },
    'ursa-major': {
        paragraphs: ['北斗七星は星座そのものではなく、おおぐま座の中に見える星の並びです。このように、星座の一部として知られる形をアステリズムと呼びます。', '北斗七星の柄と反対側にある二つの星を結んで延ばすと、北極星を見つける目安になります。']
    },
    cassiopeia: {
        paragraphs: ['カシオペヤ座は、明るい星がW字またはM字の形に並んで見える星座です。北の空にあり、北極星を探す目印にもなります。', '星の並びは地球から見た方向による見かけの形です。星々はそれぞれ異なる距離にあります。']
    },
    scorpius: {
        paragraphs: ['さそり座のアンタレスは赤色超巨星です。表面温度が太陽より低いため、赤みを帯びて見えます。', 'さそり座は夏の南の空に見つけやすい星座です。アンタレスという名前は、赤い色が火星に似ていることに由来します。']
    },
    cygnus: {
        paragraphs: ['はくちょう座は、夏の夜空で十字形に並ぶ星々から北十字とも呼ばれます。尾にあたるデネブは、夏の大三角を作る星の一つです。', 'はくちょう座の方向には天の川が通っています。天の川は、私たちが銀河円盤の内側から星の多い方向を見た姿です。']
    }
};

const ADDITIONAL_TOPICS = [
    {
        id: 'milky-way', category: 'galaxy', categoryLabel: '銀河', title: '天の川銀河',
        keywords: '天の川 天の川銀河 銀河系 ミルキーウェイ 太陽系 銀河円盤',
        summary: '太陽系が属する棒渦巻銀河です。夜空の天の川は、その円盤を内側から見た姿です。',
        paragraphs: ['天の川銀河には、恒星やガス、ちり、暗黒物質などが重力でまとまっています。太陽系は銀河の中心ではなく、渦巻腕の一つにあります。', '夜空の淡い帯は、銀河円盤の方向にある多くの恒星の光が重なって見えるものです。暗い場所では、天の川の濃淡や暗黒星雲も見えます。']
    },
    {
        id: 'black-hole', category: 'phenomenon', categoryLabel: '天文現象', title: 'ブラックホール',
        keywords: 'ブラックホール black hole 重力 事象の地平面 光 恒星',
        summary: '重力が非常に強く、ある境界の内側からは光さえ外へ出られない天体です。',
        paragraphs: ['ブラックホールの境界は事象の地平面と呼ばれます。そこを越えた物質や光は外へ戻れません。ただし、遠くにある物を何でも吸い込む掃除機のような存在ではありません。', 'ブラックホール自体は光らなくても、周囲のガスが落ち込むときに高温になり、強い放射を出すことがあります。天文学者は周囲の物質や星の運動からブラックホールの存在を調べます。']
    },
    {
        id: 'exoplanet', category: 'planet', categoryLabel: '惑星', title: '系外惑星',
        keywords: '系外惑星 太陽系外 惑星 恒星 トランジット 視線速度',
        summary: '太陽以外の恒星の周りを公転する惑星です。恒星の光や動きを測って発見します。',
        paragraphs: ['惑星が恒星の前を横切ると、恒星の明るさがわずかに下がります。この変化を測るトランジット法は、惑星の大きさを推定する手がかりになります。', '惑星の重力で恒星が小さく揺れる様子を光のスペクトルから測る視線速度法もあります。観測方法によって分かる情報が異なります。']
    },
    {
        id: 'supernova', category: 'phenomenon', categoryLabel: '天文現象', title: '超新星',
        keywords: '超新星 星の爆発 白色矮星 重元素 中性子星',
        summary: '恒星が最期に起こす大規模な爆発現象です。異なる仕組みの超新星があります。',
        paragraphs: ['大質量星は中心部の燃料を使い切ると、重力に耐えられず中心核が崩壊し、超新星爆発を起こすことがあります。残された中心部は中性子星やブラックホールになる場合があります。', '別の種類では、白色矮星が連星の相手から物質を受け取るなどして熱核反応を起こし、爆発します。超新星は宇宙空間に元素を広げる役割もあります。']
    },
    {
        id: 'space-exploration', category: 'exploration', categoryLabel: '宇宙探査', title: '宇宙探査',
        keywords: '宇宙探査 探査機 ローバー 人工衛星 望遠鏡 電波',
        summary: '望遠鏡や探査機を使い、遠くの天体や宇宙環境を観測する活動です。',
        paragraphs: ['探査機はカメラや分光器などの機器で、天体の地形・大気・組成を調べます。地上から見えにくい場所では、周回機や着陸機、ローバーが異なる役割を担います。', '宇宙から届く電波や光には、天体の温度・組成・運動などの手がかりが含まれています。観測データを複数の方法で確かめることで、より確かな結論につながります。']
    },
    {
        id: 'space-expansion', category: 'cosmology', categoryLabel: '宇宙物理', title: '宇宙の膨張',
        keywords: '宇宙膨張 膨張する宇宙 銀河 距離 宇宙論 expansion expanding universe',
        summary: '宇宙の大きなスケールでは、銀河同士の平均的な距離が時間とともに広がっています。',
        paragraphs: ['宇宙膨張は、銀河が宇宙の中心から爆発して飛び散ることではありません。大きなスケールで空間そのものが広がり、遠方の銀河同士の距離が増す現象です。', '銀河や太陽系のように重力などで強く結び付いた天体のまとまりは、宇宙膨張に合わせて同じように大きくなるわけではありません。遠方の銀河の光を調べると、膨張の歴史を探れます。'],
        source: NASA_REDSHIFT
    },
    {
        id: 'cosmological-redshift', category: 'cosmology', categoryLabel: '宇宙物理', title: '宇宙論的赤方偏移',
        keywords: '赤方偏移 宇宙論的赤方偏移 波長 スペクトル 光 銀河 redshift',
        summary: '宇宙が膨張する間に光の波長が伸び、より長い波長側へずれる現象です。',
        paragraphs: ['光の波長が長くなると、スペクトルの線は赤い側へずれます。遠方の銀河のスペクトルを調べ、既知の線がどれだけずれたかを測ることで、光が旅した間の宇宙の膨張を推定できます。', '宇宙論的赤方偏移は、光が広がる空間を進む間に波長が伸びることで起きます。天体の局所的な運動によるドップラー効果とは、原因を区別して考えます。'],
        source: NASA_REDSHIFT
    },
    {
        id: 'hubble-law', category: 'cosmology', categoryLabel: '宇宙物理', title: 'ハッブル・ルメートルの法則',
        keywords: 'ハッブルの法則 ハッブル・ルメートル ハッブルルメートル 法則 距離 後退速度 赤方偏移 hubble law hubble-lemaitre hubble lemaitre',
        summary: '遠方の銀河ほど速く遠ざかる傾向があり、距離と後退速度の関係を表します。',
        paragraphs: ['近い宇宙を大まかに見ると、銀河の後退速度 v は距離 d に比例し、v = H₀d と表せます。H₀はハッブル定数で、宇宙の現在の膨張率を表す量です。', 'この関係は、銀河が特別な中心から飛び去っているという意味ではありません。大きなスケールで空間が広がる宇宙では、より遠い銀河ほど間の空間が広がる効果が大きくなります。'],
        source: NASA_REDSHIFT
    },
    {
        id: 'big-bang', category: 'cosmology', categoryLabel: '宇宙物理', title: 'ビッグバン',
        keywords: 'ビッグバン 宇宙初期 高温 高密度 膨張 宇宙の始まり big bang bigbang',
        summary: '宇宙が高温・高密度の状態から膨張し、冷えてきたという宇宙の進化モデルです。',
        paragraphs: ['ビッグバンは、何もない空間の一点で起きた爆発というより、宇宙全体が非常に高温・高密度だった初期状態から膨張してきたという説明です。現在の宇宙も膨張を続けています。', '遠方銀河の赤方偏移や宇宙マイクロ波背景放射など、異なる観測結果がこのモデルを支えています。宇宙の初期に何が起きたかは、今も観測と理論で調べられています。'],
        source: NASA_COSMOLOGY
    },
    {
        id: 'cmb', category: 'cosmology', categoryLabel: '宇宙物理', title: '宇宙マイクロ波背景放射',
        keywords: '宇宙マイクロ波背景放射 CMB ビッグバン 初期宇宙 光',
        summary: '初期宇宙から届く光の名残です。宇宙全体をほぼ一様に満たしています。',
        paragraphs: ['宇宙マイクロ波背景放射（CMB）は、ビッグバンから約38万年後、宇宙が冷えて光が遠くまで進めるようになった頃の光です。', 'その後、宇宙膨張によって光の波長が伸び、現在はマイクロ波として観測されます。CMBのごく小さな温度むらは、後の銀河や銀河団の形成を理解する手がかりになります。'],
        source: NASA_COSMOLOGY
    },
    {
        id: 'astronomy-basics', category: 'basics', categoryLabel: '天文学の基礎', title: '天文学の基礎',
        keywords: '天文学 観測 光 電波 スペクトル 距離 温度 組成 astronomy basics',
        summary: '天体から届く光や電波を観測し、宇宙の距離・温度・組成・運動などを調べます。',
        paragraphs: ['望遠鏡は遠くの天体から届く光を集めます。光を波長ごとに分けたスペクトルには、天体の温度や元素、運動についての手がかりが含まれています。', '観測では、ひとつの写真だけで結論を出すのではなく、複数の波長や観測方法を組み合わせます。そこから作られる説明は、新しい観測結果によって確かめられます。']
    }
];

const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('objectSearch');
const searchSuggestions = document.getElementById('searchSuggestions');
const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
const grid = document.getElementById('objectGrid');
const resultCount = document.getElementById('resultCount');
const emptyMessage = document.getElementById('emptyMessage');
let objectCards = [];
let activeFilter = 'all';
let submittedQuery = '';
let currentSuggestions = [];
let activeSuggestionIndex = -1;

initializeGuide();

function initializeGuide() {
    addDetailsToExistingCards();
    ADDITIONAL_TOPICS.forEach(topic => grid.appendChild(createTopicCard(topic)));
    objectCards = Array.from(grid.querySelectorAll('.object-card'));

    searchForm.addEventListener('submit', submitSearch);
    searchInput.addEventListener('input', updateSuggestions);
    searchInput.addEventListener('keydown', handleSuggestionKeys);
    searchSuggestions.addEventListener('click', event => {
        const option = event.target.closest('[data-suggestion-topic]');
        if (option) focusTopic(option.dataset.suggestionTopic, true);
    });
    document.addEventListener('click', event => {
        if (!searchForm.contains(event.target)) closeSuggestions();
    });
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            activeFilter = button.dataset.filter;
            filterButtons.forEach(item => {
                const isActive = item === button;
                item.classList.toggle('is-active', isActive);
                item.setAttribute('aria-pressed', String(isActive));
            });
            updateCatalog();
            closeSuggestions();
        });
    });

    updateCatalog();
    openLinkedTopic();
}

function addDetailsToExistingCards() {
    grid.querySelectorAll('.object-card').forEach(card => {
        const topic = DETAILS_BY_ID[card.dataset.guideId];
        if (!topic) return;
        const summary = card.querySelector('p');
        if (summary) summary.classList.add('guide-summary');
        appendDetails(card, topic);
        updateSearchTerms(card, topic.paragraphs);
    });
}

function createTopicCard(topic) {
    const card = document.createElement('article');
    card.className = 'object-card';
    card.dataset.guideId = topic.id;
    card.dataset.category = topic.category;
    card.dataset.search = topic.keywords;

    const type = document.createElement('span');
    type.className = 'object-type';
    type.textContent = topic.categoryLabel;
    const title = document.createElement('h3');
    title.textContent = topic.title;
    const summary = document.createElement('p');
    summary.className = 'guide-summary';
    summary.textContent = topic.summary;
    card.append(type, title, summary);
    appendDetails(card, topic);
    updateSearchTerms(card, topic.paragraphs);
    return card;
}

function appendDetails(card, topic) {
    const details = document.createElement('details');
    details.className = 'guide-detail';
    const summary = document.createElement('summary');
    summary.textContent = '詳細';
    details.appendChild(summary);

    topic.paragraphs.forEach(text => {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        details.appendChild(paragraph);
    });

    if (topic.source) {
        const source = document.createElement('a');
        source.className = 'guide-source';
        source.href = topic.source.href;
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        source.textContent = '参考資料: ' + topic.source.label;
        details.appendChild(source);
    }
    card.appendChild(details);
}

function updateSearchTerms(card, detailParagraphs) {
    const current = card.dataset.search || '';
    card.dataset.search = current + ' ' + detailParagraphs.join(' ');
}

function updateCatalog() {
    let visibleCount = 0;
    objectCards.forEach(card => {
        const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
        const searchableText = normalizeSearch((card.dataset.search || '') + ' ' + card.textContent);
        const matchesSearch = !submittedQuery || searchableText.includes(submittedQuery);
        const visible = matchesFilter && matchesSearch;
        card.hidden = !visible;
        if (visible) visibleCount++;
    });

    resultCount.textContent = visibleCount + '件を表示';
    emptyMessage.hidden = visibleCount > 0;
}

function submitSearch(event) {
    event.preventDefault();
    submittedQuery = normalizeSearch(searchInput.value);
    closeSuggestions();
    updateCatalog();
}

function updateSuggestions() {
    const query = normalizeSearch(searchInput.value);
    activeSuggestionIndex = -1;
    searchInput.removeAttribute('aria-activedescendant');
    searchSuggestions.replaceChildren();

    if (!query) {
        currentSuggestions = [];
        closeSuggestions();
        return;
    }

    currentSuggestions = objectCards
        .map(card => {
            const title = card.querySelector('h3').textContent;
            const normalizedTitle = normalizeSearch(title);
            const searchText = normalizeSearch((card.dataset.search || '') + ' ' + card.textContent);
            return {
                card: card,
                title: title,
                titleMatch: normalizedTitle.startsWith(query),
                match: normalizedTitle.includes(query) || searchText.includes(query)
            };
        })
        .filter(item => item.match)
        .sort((a, b) => Number(b.titleMatch) - Number(a.titleMatch))
        .slice(0, 7)
        .map(item => item.card);

    if (!currentSuggestions.length) {
        const empty = document.createElement('div');
        empty.className = 'suggestion-empty';
        empty.setAttribute('role', 'option');
        empty.setAttribute('aria-selected', 'false');
        empty.textContent = '候補がありません';
        searchSuggestions.appendChild(empty);
    } else {
        currentSuggestions.forEach((card, index) => {
            const option = document.createElement('button');
            option.type = 'button';
            option.className = 'suggestion-option';
            option.id = 'search-suggestion-' + index;
            option.dataset.suggestionTopic = card.dataset.guideId;
            option.setAttribute('role', 'option');
            option.setAttribute('aria-selected', 'false');

            const title = document.createElement('strong');
            title.textContent = card.querySelector('h3').textContent;
            const category = document.createElement('span');
            category.textContent = card.querySelector('.object-type').textContent;
            option.append(title, category);
            searchSuggestions.appendChild(option);
        });
    }

    searchSuggestions.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
}

function handleSuggestionKeys(event) {
    if (event.key === 'Escape') {
        closeSuggestions();
        return;
    }
    if (event.key === 'ArrowDown' && currentSuggestions.length) {
        event.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex + 1) % currentSuggestions.length;
        updateActiveSuggestion();
        return;
    }
    if (event.key === 'ArrowUp' && currentSuggestions.length) {
        event.preventDefault();
        activeSuggestionIndex = activeSuggestionIndex <= 0
            ? currentSuggestions.length - 1
            : activeSuggestionIndex - 1;
        updateActiveSuggestion();
        return;
    }
    if (event.key === 'Enter' && activeSuggestionIndex >= 0) {
        event.preventDefault();
        const selected = currentSuggestions[activeSuggestionIndex];
        if (selected) focusTopic(selected.dataset.guideId, true);
    }
}

function updateActiveSuggestion() {
    searchSuggestions.querySelectorAll('[role="option"]').forEach((option, index) => {
        const isActive = index === activeSuggestionIndex;
        option.setAttribute('aria-selected', String(isActive));
        if (isActive) searchInput.setAttribute('aria-activedescendant', option.id);
    });
}

function closeSuggestions() {
    searchSuggestions.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
    currentSuggestions = [];
    activeSuggestionIndex = -1;
}

function normalizeSearch(value) {
    return String(value || '')
        .normalize('NFKC')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('ja')
        .replace(/[\u30a1-\u30f6]/g, character =>
            String.fromCharCode(character.charCodeAt(0) - 0x60))
        .replace(/[\s\u00a0・･=＝‐‑‒–—−\-ー_.,，。:：/／「」『』【】]/g, '');
}

function openLinkedTopic() {
    const topicId = new URLSearchParams(window.location.search).get('topic');
    if (!topicId) return;
    focusTopic(topicId, false);
}

function focusTopic(topicId, setSearchText) {
    const target = objectCards.find(card => card.dataset.guideId === topicId);
    if (!target) return;
    activeFilter = 'all';
    filterButtons.forEach(button => {
        const isActive = button.dataset.filter === 'all';
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
    searchInput.value = setSearchText ? target.querySelector('h3').textContent : '';
    submittedQuery = setSearchText ? normalizeSearch(searchInput.value) : '';
    currentSuggestions = [];
    closeSuggestions();
    updateCatalog();

    const details = target.querySelector('details');
    if (details) details.open = true;
    target.classList.add('is-highlighted');
    target.tabIndex = -1;
    window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
    });
}
