const STATE_KEY = 'space-exploration-mission-v1';
const MATERIAL_TYPES = ['R', 'SR', 'SSR'];
const QUIZ_LENGTH = 10;
const GUIDE_TOPICS = new Set([
    'sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune',
    'moon', 'sirius', 'polaris', 'andromeda', 'orion', 'ursa-major', 'cassiopeia',
    'scorpius', 'cygnus', 'milky-way', 'black-hole', 'exoplanet', 'supernova',
    'space-exploration', 'space-expansion', 'cosmological-redshift', 'hubble-law',
    'big-bang', 'cmb', 'astronomy-basics'
]);

const DIFFICULTIES = {
    elementary: { label: '小学生', rates: { R: 85, SR: 15, SSR: 0 } },
    middle: { label: '中学生', rates: { R: 85, SR: 15, SSR: 0 } },
    high: { label: '高校生', rates: { R: 15, SR: 80, SSR: 5 } },
    university: { label: '大学生以上', rates: { R: 10, SR: 40, SSR: 50 } }
};

const REPAIR_TARGETS = [
    {
        id: 'ai-eye', mode: 'ai', label: 'アイの目', icon: '👁️',
        description: '周囲を認識する光学センサーを復旧します。',
        equipment: '光学センサー修理ユニット',
        recipe: { R: 5, SR: 0, SSR: 0 }
    },
    {
        id: 'ai-brain', mode: 'ai', label: 'アイの脳', icon: '🧠',
        description: '情報を処理する演算コアを復旧します。',
        equipment: '演算コア修復ユニット',
        recipe: { R: 7, SR: 2, SSR: 0 }
    },
    {
        id: 'ship-power', mode: 'ship', label: '電源装置', icon: '🔋',
        description: '船内へ電力を送る装置を修理します。',
        equipment: '電源制御モジュール',
        recipe: { R: 7, SR: 5, SSR: 0 }
    },
    {
        id: 'ship-propulsion', mode: 'ship', label: '推進機', icon: '🚀',
        description: '宇宙船の進路を保つ推進機を修理します。',
        equipment: '推進機調整キット',
        recipe: { R: 10, SR: 15, SSR: 1 }
    },
    {
        id: 'ship-communications', mode: 'ship', label: '通信アンテナ', icon: '📡',
        description: '仲間や地上管制室との通信を復旧します。',
        equipment: '通信アンテナ再生装置',
        recipe: { R: 13, SR: 13, SSR: 5 }
    },
    {
        id: 'ship-navigation', mode: 'ship', label: '航法センサー', icon: '🧭',
        description: '船の位置と周囲の天体を測るセンサーを修理します。',
        equipment: '航法センサー校正器',
        recipe: { R: 5, SR: 10, SSR: 10 }
    },
    {
        id: 'ship-life-support', mode: 'ship', label: '生命維持装置', icon: '🫧',
        description: '船内の空気や温度を保つ装置を修理します。',
        equipment: '生命維持装置再起動キット',
        recipe: { R: 0, SR: 10, SSR: 15 }
    }
];

const AI_TARGETS = REPAIR_TARGETS.filter(target => target.mode === 'ai');
const SHIP_TARGETS = REPAIR_TARGETS.filter(target => target.mode === 'ship');

let state = loadState();
let currentMode = 'ai';
let currentDifficulty = 'elementary';
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;
let runMaterials = { R: 0, SR: 0, SSR: 0 };
let selectedTargetId = null;

document.addEventListener('DOMContentLoaded', initializeMission);

function initializeMission() {
    document.body.addEventListener('click', handleAction);
    renderInventory();
    renderMainMenu();
    showScreen('mainScreen');
}

function loadState() {
    const emptyState = {
        inventory: { R: 0, SR: 0, SSR: 0 },
        repaired: [],
        equipment: {},
        seenQuestions: []
    };

    try {
        const saved = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
        if (!saved || typeof saved !== 'object') return emptyState;

        const repairedIds = REPAIR_TARGETS.map(target => target.id);
        const inventory = {};
        MATERIAL_TYPES.forEach(type => {
            inventory[type] = Math.max(0, Number(saved.inventory && saved.inventory[type]) || 0);
        });

        const repaired = Array.isArray(saved.repaired)
            ? saved.repaired.filter(id => repairedIds.includes(id))
            : [];
        const equipment = {};
        repairedIds.forEach(id => {
            equipment[id] = Math.max(0, Number(saved.equipment && saved.equipment[id]) || 0);
        });
        const seenQuestions = Array.isArray(saved.seenQuestions)
            ? saved.seenQuestions.filter(question => typeof question === 'string')
            : [];

        return { inventory: inventory, repaired: repaired, equipment: equipment, seenQuestions: seenQuestions };
    } catch (error) {
        return emptyState;
    }
}

function saveState() {
    try {
        localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (error) {
        setStatus('進行状況を保存できませんでした。ブラウザーの保存領域を確認してください。', 'error');
    }
}

function showScreen(screenId) {
    document.querySelectorAll('.game-screen').forEach(screen => {
        screen.hidden = screen.id !== screenId;
    });
}

function setStatus(message, type) {
    const status = document.getElementById('status');
    status.textContent = message;
    status.className = type ? 'status status-' + type : 'status';
}

function renderInventory() {
    const container = document.getElementById('globalInventory');
    container.replaceChildren();
    MATERIAL_TYPES.forEach(type => {
        const item = document.createElement('span');
        item.className = 'material-count ' + type.toLowerCase();
        item.textContent = type + ' × ' + state.inventory[type];
        container.appendChild(item);
    });
}

function renderMainMenu() {
    const aiComplete = AI_TARGETS.every(target => state.repaired.includes(target.id));
    const shipCompleteCount = SHIP_TARGETS.filter(target => state.repaired.includes(target.id)).length;
    const shipButton = document.getElementById('shipModeButton');

    shipButton.disabled = !aiComplete;
    shipButton.classList.toggle('is-locked', !aiComplete);
    document.getElementById('shipLockMessage').hidden = aiComplete;
    document.getElementById('aiCardStatus').textContent = aiComplete
        ? 'アイは復旧しました。クイズや素材集めに戻れます。'
        : 'アイを修理して、宇宙船の検査を再開する';
    document.getElementById('aiProgress').textContent = '修理済み ' +
        AI_TARGETS.filter(target => state.repaired.includes(target.id)).length + ' / ' + AI_TARGETS.length;
    document.getElementById('shipProgress').textContent = '修理済み ' + shipCompleteCount + ' / ' + SHIP_TARGETS.length;
}

function enterMode(mode) {
    if (mode === 'ship' && !AI_TARGETS.every(target => state.repaired.includes(target.id))) {
        setStatus('先にアイの目と脳を修理してください。', 'error');
        return;
    }
    currentMode = mode;
    renderModeHub();
    showScreen('hubScreen');
    setStatus(mode === 'ai' ? 'アイの復旧作業を開始します。' : '宇宙船の復旧作業を開始します。');
}

function renderModeHub() {
    const isAI = currentMode === 'ai';
    document.getElementById('hubKicker').textContent = isAI ? 'STAGE 1 · AI REPAIR' : 'STAGE 2 · SHIP REPAIR';
    document.getElementById('hubTitle').textContent = isAI ? 'アイを復旧しよう' : '宇宙船を復旧しよう';
    document.getElementById('hubDescription').textContent = isAI
        ? 'クイズで材料を集め、作成所でアイの目と脳を修理します。'
        : 'クイズで材料を集め、アイが見つけた5箇所の損傷を修理します。';
    document.getElementById('repairActionLabel').textContent = isAI ? 'アイの修理箇所を選ぶ' : '修理する損傷箇所を選ぶ';
    document.getElementById('repairActionDescription').textContent = isAI
        ? '目または脳を選んで、作成所で機材を作ります。'
        : '5つの損傷箇所から選び、作成所で機材を作ります。';

    const rates = isAI
        ? ['小学生・中学生: R 85% / SR 15% / SSR 0%']
        : [
            '小学生・中学生: R 85% / SR 15% / SSR 0%',
            '高校生: R 15% / SR 80% / SSR 5%',
            '大学生以上: R 10% / SR 40% / SSR 50%'
        ];
    document.getElementById('modeDropRates').textContent = rates.join('　・　');
}

function openDifficultyScreen() {
    renderDifficultyChoices();
    showScreen('difficultyScreen');
    setStatus('難易度を選んでください。');
}

function renderDifficultyChoices() {
    const container = document.getElementById('difficultyChoices');
    container.replaceChildren();
    const available = currentMode === 'ai'
        ? ['elementary', 'middle']
        : ['elementary', 'middle', 'high', 'university'];

    available.forEach(key => {
        const difficulty = DIFFICULTIES[key];
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'difficulty-card';
        button.dataset.action = 'begin-quiz';
        button.dataset.difficulty = key;

        const label = document.createElement('strong');
        label.textContent = difficulty.label;
        const detail = document.createElement('span');
        detail.textContent = difficulty.rates.R + '% R / ' + difficulty.rates.SR + '% SR / ' +
            difficulty.rates.SSR + '% SSR';
        button.append(label, detail);
        container.appendChild(button);
    });
}

function getMissionContext(mode) {
    return mode === 'ai'
        ? '壊れたAIロボット「アイ」の目と脳を直すため、宇宙に関する知識を使って診断や復旧の判断をする。'
        : 'アイが検査した宇宙船の電源装置、推進機、通信アンテナ、航法センサー、生命維持装置を直すため、宇宙に関する知識を使って判断する。';
}

async function beginQuiz(difficultyKey) {
    currentDifficulty = difficultyKey;
    runMaterials = { R: 0, SR: 0, SSR: 0 };
    score = 0;
    currentQuestionIndex = 0;
    showScreen('loadingScreen');
    setStatus('アイが新しい問題を準備しています。');

    try {
        currentQuestions = await generateUniqueQuestions();
        state.seenQuestions.push(...currentQuestions.map(question => question.sourceQuestion || question.question));
        saveState();
        showScreen('quizScreen');
        renderQuestion();
        setStatus('ミッション問題がそろいました。');
    } catch (error) {
        renderDifficultyChoices();
        showScreen('difficultyScreen');
        setStatus(error.message || 'クイズを準備できませんでした。', 'error');
    }
}

async function generateUniqueQuestions() {
    const accepted = [];
    const usedKeys = new Set(state.seenQuestions.map(normalizeQuestion));
    let requestCount = 0;

    while (accepted.length < QUIZ_LENGTH && requestCount < 5) {
        requestCount++;
        const remaining = QUIZ_LENGTH - accepted.length;
        const exclusions = state.seenQuestions.concat(accepted.map(question => question.sourceQuestion || question.question));
        const response = await fetch('/api/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: currentMode === 'ai' ? 'アイの復旧クイズ' : '宇宙船の修理クイズ',
                count: remaining,
                mode: currentMode === 'ai' ? 'アイの修理' : '宇宙船の修理',
                mission: getMissionContext(currentMode),
                difficulty: DIFFICULTIES[currentDifficulty].label,
                previousQuestions: JSON.stringify(exclusions)
            })
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.error || 'クイズを生成できませんでした。');
        }

        const result = await response.json();
        if (!Array.isArray(result.data)) {
            throw new Error('クイズのデータ形式が正しくありません。');
        }

        let addedThisRequest = 0;
        result.data.forEach(question => {
            if (accepted.length >= QUIZ_LENGTH) return;
            if (!isValidQuestion(question)) return;
            const key = normalizeQuestion(question.question);
            if (usedKeys.has(key)) return;
            usedKeys.add(key);
            accepted.push({
                ...question,
                guideTopic: resolveGuideTopic(question),
                sourceQuestion: question.question,
                question: formatAiSpeech(question.question),
                explanation: formatAiSpeech(question.explanation)
            });
            addedThisRequest++;
        });

        if (addedThisRequest === 0 && requestCount >= 3) break;
    }

    if (accepted.length !== QUIZ_LENGTH) {
        throw new Error('重複しない10問を用意できませんでした。もう一度クイズを開始してください。');
    }
    return accepted;
}

function isValidQuestion(question) {
    if (!question || typeof question.question !== 'string' || !question.question.trim()) return false;
    if (!Array.isArray(question.selections) || question.selections.length !== 4) return false;
    if (question.selections.some(choice => typeof choice !== 'string' || !choice.trim())) return false;
    const distinctSelections = new Set(question.selections.map(normalizeQuestion));
    if (distinctSelections.size !== 4) return false;
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3) return false;
    return typeof question.explanation === 'string' && question.explanation.trim().length > 0;
}

function normalizeQuestion(question) {
    return String(question || '')
        .normalize('NFKC')
        .toLocaleLowerCase('ja')
        .replace(/^アイ:?/, '')
        .replace(/ぽ/g, '')
        .replace(/[\s、。？！!?「」『』（）()・:：]/g, '');
}

function resolveGuideTopic(question) {
    const declaredTopic = typeof question.guideTopic === 'string'
        ? question.guideTopic.trim().toLowerCase()
        : '';
    if (GUIDE_TOPICS.has(declaredTopic)) return declaredTopic;

    const content = normalizeQuestion([
        question.question,
        question.explanation,
        ...(Array.isArray(question.selections) ? question.selections : [])
    ].join(' '));
    const topicRules = [
        ['cmb', /宇宙マイクロ波背景放射|宇宙背景放射|cmb/],
        ['hubble-law', /ハッブル|ルメートル|hubble|lemaitre/],
        ['cosmological-redshift', /赤方偏移|redshift/],
        ['big-bang', /ビッグバン|bigbang/],
        ['space-expansion', /宇宙膨張|膨張する宇宙|膨張率|expansion/],
        ['black-hole', /ブラックホール|事象の地平面|blackhole/],
        ['exoplanet', /系外惑星|太陽系外惑星|exoplanet/],
        ['supernova', /超新星|supernova/],
        ['milky-way', /天の川銀河|天の川|銀河系|milkyway/],
        ['andromeda', /アンドロメダ/],
        ['space-exploration', /宇宙探査|探査機|ローバー|探査ミッション/],
        ['sirius', /シリウス/],
        ['polaris', /北極星/],
        ['orion', /オリオン座/],
        ['ursa-major', /おおぐま座|北斗七星/],
        ['cassiopeia', /カシオペヤ座|カシオペア座/],
        ['scorpius', /さそり座|アンタレス/],
        ['cygnus', /はくちょう座|デネブ/],
        ['moon', /月|衛星|moon/],
        ['mercury', /水星/],
        ['venus', /金星/],
        ['earth', /地球/],
        ['mars', /火星/],
        ['jupiter', /木星|大赤斑/],
        ['saturn', /土星/],
        ['uranus', /天王星/],
        ['neptune', /海王星/],
        ['sun', /太陽/],
        ['milky-way', /銀河/]
    ];
    const match = topicRules.find(rule => rule[1].test(content));
    return match ? match[0] : 'astronomy-basics';
}

function formatAiSpeech(text) {
    let speech = String(text || '')
        .trim()
        .replace(/^アイ\s*[：:]\s*[「『]?/, '')
        .replace(/[」』]\s*$/, '')
        .trim()
        .replace(/([。！？!?])ぽ(?=$|[。！？!?])/g, 'ぽ$1');

    speech = speech.replace(/([^。！？!?]+)([。！？!?])/g, (match, sentence, punctuation) => {
        const spokenSentence = sentence.trimEnd();
        return spokenSentence.endsWith('ぽ')
            ? spokenSentence + punctuation
            : spokenSentence + 'ぽ' + punctuation;
    });
    if (!/[。！？!?]$/.test(speech)) {
        speech = speech.trimEnd();
        if (!speech.endsWith('ぽ')) speech += 'ぽ';
    }
    return 'アイ：「' + speech + '」';
}

function renderQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    hasAnswered = false;
    document.getElementById('quizProgress').textContent =
        '問題 ' + (currentQuestionIndex + 1) + ' / ' + QUIZ_LENGTH + '　・　正解 ' + score;
    document.getElementById('progressFill').style.width =
        ((currentQuestionIndex / QUIZ_LENGTH) * 100) + '%';
    document.getElementById('quizModeLabel').textContent =
        (currentMode === 'ai' ? 'アイの修理' : '宇宙船の修理') + '　／　' + DIFFICULTIES[currentDifficulty].label;
    document.getElementById('quizTitleDisplay').textContent =
        currentMode === 'ai' ? 'アイのシステムを診断しよう' : '宇宙船の異常を読み解こう';
    document.getElementById('currentQuestion').textContent = question.question;

    const selections = document.getElementById('selections');
    selections.replaceChildren();
    question.selections.forEach((choice, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'selection-item';
        button.textContent = String.fromCharCode(65 + index) + '　' + choice;
        button.dataset.action = 'answer';
        button.dataset.answer = String(index);
        selections.appendChild(button);
    });

    document.getElementById('answerFeedback').hidden = true;
    document.getElementById('nextBtn').hidden = true;
    document.getElementById('finishBtn').hidden = true;
}

function answerQuestion(index) {
    if (hasAnswered) return;
    hasAnswered = true;

    const question = currentQuestions[currentQuestionIndex];
    const isCorrect = index === question.answer;
    let reward = null;
    if (isCorrect) {
        score++;
        reward = rollMaterial(currentDifficulty);
        runMaterials[reward]++;
        state.inventory[reward]++;
        renderInventory();
        saveState();
    }

    document.querySelectorAll('.selection-item').forEach((button, choiceIndex) => {
        button.disabled = true;
        if (choiceIndex === question.answer) button.classList.add('correct');
        else if (choiceIndex === index) button.classList.add('incorrect');
    });

    const feedback = document.getElementById('answerFeedback');
    feedback.className = 'answer-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    feedback.replaceChildren();
    const resultLabel = document.createElement('strong');
    resultLabel.textContent = isCorrect
        ? '正解！ ' + reward + '素材を1個獲得しました。'
        : '不正解。材料は手に入りません。正解は「' + question.selections[question.answer] + '」です。';
    feedback.appendChild(resultLabel);
    if (question.explanation) {
        const explanation = document.createElement('span');
        explanation.textContent = question.explanation;
        feedback.appendChild(explanation);
    }
    if (!isCorrect) {
        const guideLink = document.createElement('a');
        guideLink.className = 'guide-reference-link';
        guideLink.href = 'astronomy.html?topic=' + encodeURIComponent(question.guideTopic);
        guideLink.textContent = '宇宙図鑑で関連テーマを読む →';
        feedback.appendChild(guideLink);
    }
    feedback.hidden = false;
    document.getElementById('quizProgress').textContent =
        '問題 ' + (currentQuestionIndex + 1) + ' / ' + QUIZ_LENGTH + '　・　正解 ' + score;

    if (currentQuestionIndex < QUIZ_LENGTH - 1) {
        document.getElementById('nextBtn').hidden = false;
    } else {
        document.getElementById('progressFill').style.width = '100%';
        document.getElementById('finishBtn').hidden = false;
    }
}

function rollMaterial(difficultyKey) {
    const rates = DIFFICULTIES[difficultyKey].rates;
    const roll = Math.random() * 100;
    if (roll < rates.R) return 'R';
    if (roll < rates.R + rates.SR) return 'SR';
    return 'SSR';
}

function nextQuestion() {
    currentQuestionIndex++;
    renderQuestion();
}

function showResults() {
    showScreen('resultsScreen');
    const percentage = Math.round((score / QUIZ_LENGTH) * 100);
    document.getElementById('finalScore').textContent =
        score + ' / ' + QUIZ_LENGTH + ' 問正解 (' + percentage + '%)';
    document.getElementById('resultMessage').textContent = score === QUIZ_LENGTH
        ? 'すばらしい観測判断です。集めた材料で修理を進めましょう。'
        : '解説を読み返し、材料を集めながら修理を進めましょう。';
    renderMaterialList(document.getElementById('runMaterials'), runMaterials);
    renderMaterialList(document.getElementById('inventoryAfterQuiz'), state.inventory);
    setStatus('10問終了。今回の材料と所持数を確認してください。');
}

function renderMaterialList(container, amounts) {
    container.replaceChildren();
    const list = document.createElement('div');
    list.className = 'reward-material-list';
    MATERIAL_TYPES.forEach(type => {
        const item = document.createElement('span');
        item.className = 'material-count ' + type.toLowerCase();
        item.textContent = type + ' × ' + amounts[type];
        list.appendChild(item);
    });
    container.appendChild(list);
}

function openRepairSelection() {
    const isAI = currentMode === 'ai';
    document.getElementById('repairTitle').textContent = isAI ? 'アイの修理箇所' : '宇宙船の損傷箇所';
    document.getElementById('repairIntro').textContent = isAI
        ? '目と脳をそれぞれ直してください。機材は作成所で合成します。'
        : 'アイが検査した5箇所です。修理する箇所を選び、作成所で機材を合成します。';

    const container = document.getElementById('repairTargets');
    container.replaceChildren();
    const targets = isAI ? AI_TARGETS : SHIP_TARGETS;
    targets.forEach(target => {
        const repaired = state.repaired.includes(target.id);
        const hasEquipment = (state.equipment[target.id] || 0) > 0;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'repair-target-card' + (repaired ? ' is-complete' : '');
        button.dataset.action = 'open-workshop';
        button.dataset.target = target.id;
        button.disabled = repaired;

        const topLine = document.createElement('span');
        topLine.className = 'target-topline';
        const icon = document.createElement('span');
        icon.className = 'target-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = target.icon;
        const status = document.createElement('span');
        status.className = 'target-status';
        status.textContent = repaired ? '修理完了' : (hasEquipment ? '機材あり' : '未修理');
        topLine.append(icon, status);

        const title = document.createElement('strong');
        title.textContent = target.label;
        const description = document.createElement('span');
        description.textContent = target.description;
        const recipePreview = document.createElement('span');
        recipePreview.className = 'recipe-preview';
        recipePreview.textContent = formatRecipe(target.recipe);
        button.append(topLine, title, description, recipePreview);
        container.appendChild(button);
    });

    showScreen('repairScreen');
    setStatus(isAI ? 'アイの修理箇所を選んでください。' : '宇宙船の損傷箇所を選んでください。');
}

function openWorkshop(targetId) {
    const target = REPAIR_TARGETS.find(item => item.id === targetId);
    if (!target || target.mode !== currentMode || state.repaired.includes(targetId)) return;
    selectedTargetId = targetId;
    renderWorkshop();
    showScreen('workshopScreen');
    setStatus(target.label + 'の作成所です。必要な材料を確認してください。');
}

function renderWorkshop() {
    const target = REPAIR_TARGETS.find(item => item.id === selectedTargetId);
    if (!target) return;
    const ownedEquipment = state.equipment[target.id] || 0;
    const isRepaired = state.repaired.includes(target.id);

    document.getElementById('workshopTitle').textContent = target.label + 'の作成所';
    document.getElementById('workshopIntro').textContent =
        '必要な材料を合成して「' + target.equipment + '」を作り、' + target.label + 'を修理します。';
    document.getElementById('recipeName').textContent = target.equipment;
    document.getElementById('recipeDescription').textContent = target.description;

    const materials = document.getElementById('recipeMaterials');
    materials.replaceChildren();
    MATERIAL_TYPES.forEach(type => {
        const required = target.recipe[type] || 0;
        const owned = state.inventory[type];
        const line = document.createElement('div');
        line.className = 'recipe-line ' + (owned >= required ? 'is-ready' : 'is-missing');
        const requirement = document.createElement('span');
        requirement.textContent = type + ' 必要 ' + required;
        const balance = document.createElement('strong');
        balance.textContent = '所持 ' + owned;
        line.append(requirement, balance);
        materials.appendChild(line);
    });

    const canCraft = MATERIAL_TYPES.every(type => state.inventory[type] >= target.recipe[type]) &&
        !ownedEquipment && !isRepaired;
    const craftButton = document.getElementById('craftButton');
    craftButton.disabled = !canCraft;
    craftButton.hidden = Boolean(ownedEquipment || isRepaired);
    document.getElementById('useEquipmentButton').hidden = !ownedEquipment || isRepaired;

    let message = '';
    if (isRepaired) message = 'この箇所は修理済みです。';
    else if (ownedEquipment) message = '機材を作成済みです。修理に使えます。';
    else if (canCraft) message = '材料がそろっています。機材を合成できます。';
    else message = '材料が足りません。クイズで材料を集めてください。';
    document.getElementById('craftStatus').textContent = message;
}

function craftEquipment() {
    const target = REPAIR_TARGETS.find(item => item.id === selectedTargetId);
    if (!target) return;
    const canCraft = MATERIAL_TYPES.every(type => state.inventory[type] >= target.recipe[type]);
    if (!canCraft) {
        setStatus('必要な材料が足りません。クイズで集めてください。', 'error');
        return;
    }

    MATERIAL_TYPES.forEach(type => {
        state.inventory[type] -= target.recipe[type];
    });
    state.equipment[target.id] = (state.equipment[target.id] || 0) + 1;
    saveState();
    renderInventory();
    renderWorkshop();
    setStatus(target.equipment + 'を合成しました。');
}

function useEquipment() {
    const target = REPAIR_TARGETS.find(item => item.id === selectedTargetId);
    if (!target || (state.equipment[target.id] || 0) < 1) return;

    state.equipment[target.id]--;
    if (!state.equipment[target.id]) delete state.equipment[target.id];
    const hadUnlockedShip = AI_TARGETS.every(item => state.repaired.includes(item.id));
    state.repaired.push(target.id);
    const hasUnlockedShip = AI_TARGETS.every(item => state.repaired.includes(item.id));
    saveState();
    renderInventory();

    if (currentMode === 'ai' && !hadUnlockedShip && hasUnlockedShip) {
        renderMainMenu();
        showScreen('mainScreen');
        setStatus('アイが復旧しました。船を検査し、5箇所の損傷を特定しました。宇宙船ミッションが解放されました。');
        return;
    }

    const targets = currentMode === 'ai' ? AI_TARGETS : SHIP_TARGETS;
    const modeComplete = targets.every(item => state.repaired.includes(item.id));
    if (currentMode === 'ship' && modeComplete) {
        renderMainMenu();
        showScreen('mainScreen');
        setStatus('宇宙船の修理が完了しました。探査チームはミッションを続けられます。');
        return;
    }

    openRepairSelection();
    setStatus(target.label + 'を修理しました。');
}

function formatRecipe(recipe) {
    return MATERIAL_TYPES
        .filter(type => recipe[type] > 0)
        .map(type => type + ' × ' + recipe[type])
        .join('　・　');
}

function handleAction(event) {
    const button = event.target.closest('button[data-action]');
    if (!button || button.disabled) return;

    switch (button.dataset.action) {
        case 'enter-mode':
            enterMode(button.dataset.mode);
            break;
        case 'main-menu':
            renderMainMenu();
            showScreen('mainScreen');
            setStatus('ミッションを選んでください。');
            break;
        case 'mode-hub':
            renderModeHub();
            showScreen('hubScreen');
            break;
        case 'difficulty':
            openDifficultyScreen();
            break;
        case 'begin-quiz':
            beginQuiz(button.dataset.difficulty);
            break;
        case 'answer':
            answerQuestion(Number(button.dataset.answer));
            break;
        case 'next-question':
            nextQuestion();
            break;
        case 'show-results':
            showResults();
            break;
        case 'repeat-quiz':
            beginQuiz(currentDifficulty);
            break;
        case 'repair-select':
            openRepairSelection();
            break;
        case 'open-workshop':
            openWorkshop(button.dataset.target);
            break;
        case 'craft-equipment':
            craftEquipment();
            break;
        case 'use-equipment':
            useEquipment();
            break;
        case 'quiz-from-workshop':
            openDifficultyScreen();
            break;
        case 'confirm-quit':
            if (window.confirm('このクイズを中断してメニューに戻りますか？')) {
                renderModeHub();
                showScreen('hubScreen');
            }
            break;
        default:
            break;
    }
}
