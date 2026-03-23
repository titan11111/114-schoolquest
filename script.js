(function () {
  'use strict';

  // ---------- 定数・データ ----------
  const TILE = { FLOOR: 0, WALL: 1, WATER: 2, HOME: 3, SCHOOL: 9 };
  const MAP_NAMES = ['学校周辺', '通学路 (林)', '通学路 (大通り)', '住宅街', '家の中', '学校の中'];

  const worldMaps = [
    [
      [1,1,1,1,1,1,1,1,1,1],
      [1,9,0,0,1,0,0,0,0,0],
      [1,0,1,0,1,0,1,1,0,1],
      [1,0,1,0,0,0,1,0,0,1],
      [1,0,1,1,1,1,1,0,1,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,1,1,0,1,1,1,1,0,1],
      [1,2,0,0,0,0,0,1,0,1],
      [1,1,1,1,1,0,0,0,0,0],
      [1,1,1,1,1,1,1,1,1,1],
    ],
    [
      [1,1,1,1,1,1,1,1,1,1],
      [0,0,0,0,0,1,0,0,0,0],
      [1,1,1,1,0,1,0,1,1,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,1,1,1,1,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,0,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,1],
      [0,0,1,1,1,1,1,0,0,0],
      [1,1,1,1,1,1,1,1,1,1],
    ],
    [
      [1,1,1,1,1,1,1,1,1,1],
      [0,0,1,0,0,0,0,0,0,0],
      [1,0,1,0,1,1,1,1,0,1],
      [1,0,0,0,1,0,0,0,0,1],
      [1,1,1,0,1,0,1,1,0,1],
      [1,2,0,0,0,0,1,0,0,1],
      [1,1,1,1,1,0,1,0,1,1],
      [1,0,0,0,0,0,1,0,0,1],
      [0,0,1,1,1,0,0,0,0,0],
      [1,1,1,1,1,1,1,1,1,1],
    ],
    [
      [1,1,1,1,1,1,1,1,1,1],
      [0,0,0,0,0,0,1,3,0,1],
      [1,0,1,1,1,0,1,1,0,1],
      [1,0,0,0,1,0,0,0,0,1],
      [1,1,1,0,1,1,1,1,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,1,0,1,1,0,1],
      [1,0,1,3,1,0,0,0,0,1],
      [0,0,0,0,0,0,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1],
    ],
    // Map 4: 家の中
    [
      [1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,0,0,1,1,0,1],
      [1,0,1,0,0,0,0,1,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,1,0,0,0,0,1,0,1],
      [1,0,1,1,0,0,1,1,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1],
    ],
    // Map 5: 学校の中
    [
      [1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,0,0,1,1,0,1],
      [1,0,1,0,0,0,0,1,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,0,1,0,0,0,0,1,0,1],
      [1,0,1,1,0,0,1,1,0,1],
      [1,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1],
    ],
  ];

  const enemiesList = [
    { id: 0, name: 'わすれもの', hp: 10, maxHp: 10, atk: 3, exp: 5, gold: 10, emoji: '🎒', text: 'わすれものが あらわれた！', minLvl: 0 },
    { id: 1, name: '給食のピーマン', hp: 20, maxHp: 20, atk: 4, exp: 12, gold: 5, emoji: '🫑', text: '給食のピーマンが お皿に残っている！', minLvl: 0 },
    { id: 2, name: '漢字ドリル', hp: 35, maxHp: 35, atk: 8, exp: 20, gold: 20, emoji: '📘', text: '漢字ドリルが とびだしてきた！', minLvl: 1 },
    { id: 3, name: '野良犬', hp: 50, maxHp: 50, atk: 12, exp: 30, gold: 10, emoji: '🐕', text: '野良犬が 吠えている！', minLvl: 1 },
    { id: 4, name: '不審な車', hp: 80, maxHp: 80, atk: 15, exp: 50, gold: 50, emoji: '🚙', text: '不審な車が 近づいてきた！', minLvl: 2 },
    { id: 5, name: '体育の先生', hp: 100, maxHp: 100, atk: 18, exp: 80, gold: 100, emoji: '🏃', text: '体育の先生が 竹刀を持って立っている！', minLvl: 2 },
    { id: 6, name: '校長先生の話', hp: 200, maxHp: 200, atk: 10, exp: 300, gold: 500, emoji: '👴', text: '校長先生の 長い話が 始まった！', minLvl: 3 },
    { id: 7, name: '母', hp: 150, maxHp: 150, atk: 20, exp: 200, gold: 300, emoji: '👩', text: '母が 待っていた！', minLvl: 0, isMother: true },
  ];

  const spells = [
    { name: '早弁', cost: 4, type: 'heal', val: 15, desc: '給食前にパンを食べる。HP回復' },
    { name: 'カンニング', cost: 5, type: 'atk', val: 25, desc: '卑怯な攻撃。大ダメージ' },
    { name: '言い訳', cost: 2, type: 'def', val: 0, desc: '先生に怒られるのを防ぐ。防御力UP' },
    { name: '仮病', cost: 8, type: 'heal', val: 50, desc: '保健室へ逃げ込む。HP大回復' },
  ];

  // ---------- 状態 ----------
  let gameState = 'TITLE';
  let log = ['小学校へようこそ...'];
  let player = {
    name: 'しょうがくせい',
    maxHp: 30, hp: 30,
    maxMp: 10, mp: 10,
    lvl: 1, exp: 0, gold: 50,
  };
  let currentMapId = 0;
  let playerPos = { x: 1, y: 1 };
  let enemy = null;
  let turn = 0;
  let flash = false;
  let day = 1;
  let motherHpInterval = null; // 母のHP増加用のインターバル
  let previousMapId = 0; // 家マップに入る前のマップIDを保存

  // ---------- DOM ----------
  const el = {
    main: document.getElementById('main'),
    playerName: document.getElementById('player-name'),
    playerLv: document.getElementById('player-lv'),
    playerDay: document.getElementById('player-day'),
    playerHp: document.getElementById('player-hp'),
    playerMp: document.getElementById('player-mp'),
    playerGold: document.getElementById('player-gold'),
    stateLabel: document.getElementById('state-label'),
    bgLines: document.getElementById('bg-lines'),
    screenTitle: document.getElementById('screen-title'),
    screenExplore: document.getElementById('screen-explore'),
    screenBattle: document.getElementById('screen-battle'),
    screenGameover: document.getElementById('screen-gameover'),
    btnStart: document.getElementById('btn-start'),
    mapInfo: document.getElementById('map-info'),
    mapGrid: document.getElementById('map-grid'),
    log: document.getElementById('log'),
    commands: document.getElementById('commands'),
    cmdAttack: document.getElementById('cmd-attack'),
    cmdSpell: document.getElementById('cmd-spell'),
    spellMenu: document.getElementById('spell-menu'),
    cmdRun: document.getElementById('cmd-run'),
    enemyEmoji: document.getElementById('enemy-emoji'),
    enemyName: document.getElementById('enemy-name'),
    enemyHpBar: document.getElementById('enemy-hp-bar'),
    btnGameoverTitle: document.getElementById('btn-gameover-title'),
  };

  const btnUp = document.getElementById('btn-up');
  const btnDown = document.getElementById('btn-down');
  const btnLeft = document.getElementById('btn-left');
  const btnRight = document.getElementById('btn-right');

  // ---------- ユーティリティ ----------
  function addLog(text) {
    log = [...log.slice(-4), text];
    renderLog();
  }

  function renderLog() {
    el.log.innerHTML = log.map(function (line) {
      return '<div class="line">' + escapeHtml(line) + '</div>';
    }).join('');
    el.log.scrollTop = el.log.scrollHeight;
  }

  function escapeHtml(s) {
    const div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function setFlash(on) {
    flash = on;
    el.main.classList.toggle('flash', on);
    if (on) setTimeout(function () { setFlash(false); }, 200);
  }

  function hpClass(hp, maxHp) {
    const r = hp / maxHp;
    if (r < 0.3) return 'low';
    if (r < 0.6) return 'mid';
    return '';
  }

  function renderHeader() {
    el.playerName.textContent = player.name;
    el.playerLv.textContent = 'Lv.' + player.lvl;
    el.playerDay.textContent = day + '日目';
    el.playerHp.textContent = 'H:' + player.hp + '/' + player.maxHp;
    el.playerHp.className = 'hp ' + hpClass(player.hp, player.maxHp);
    el.playerMp.textContent = 'M:' + player.mp + '/' + player.maxMp;
    el.playerGold.textContent = 'G:' + player.gold;

    el.stateLabel.textContent = '';
    el.stateLabel.className = 'state-label';
    if (gameState === 'EXPLORE') {
      el.stateLabel.textContent = 'マップ ' + (currentMapId + 1) + '\n移動中...';
      el.stateLabel.className = 'state-label explore';
      el.stateLabel.classList.remove('hidden');
    } else if (gameState === 'BATTLE') {
      el.stateLabel.textContent = '戦闘中!';
      el.stateLabel.className = 'state-label battle';
      el.stateLabel.classList.remove('hidden');
    } else {
      el.stateLabel.classList.add('hidden');
    }
  }

  function showScreen(id) {
    el.screenTitle.classList.add('hidden');
    el.screenExplore.classList.add('hidden');
    el.screenBattle.classList.add('hidden');
    el.screenGameover.classList.add('hidden');
    if (id === 'title') { el.screenTitle.classList.remove('hidden'); el.bgLines.classList.remove('hidden'); }
    if (id === 'explore') { el.screenExplore.classList.remove('hidden'); el.bgLines.classList.add('hidden'); }
    if (id === 'battle') { el.screenBattle.classList.remove('hidden'); el.bgLines.classList.remove('hidden'); }
    if (id === 'gameover') { el.screenGameover.classList.remove('hidden'); el.bgLines.classList.remove('hidden'); }
  }

  function setBgLinesVisible(visible) {
    el.bgLines.classList.toggle('hidden', !visible);
  }

  // ---------- マップ描画 ----------
  function renderMap() {
    const map = worldMaps[currentMapId];
    el.mapInfo.textContent = MAP_NAMES[currentMapId];
    let html = '';
    for (let y = 0; y < map.length; y++) {
      for (let x = 0; x < map[y].length; x++) {
        const cell = map[y][x];
        let content = '';
        let cls = 'map-cell';
        if (cell === TILE.WALL) cls += ' wall';
        else if (cell === TILE.WATER) { cls += ' water'; content = '🚰'; }
        else if (cell === TILE.HOME) { cls += ' home'; content = '🏠'; }
        else if (cell === TILE.SCHOOL) { cls += ' school'; content = '🏫'; }
        if (playerPos.x === x && playerPos.y === y) { cls += ' player'; content = '🏃'; }
        html += '<div class="' + cls + '" data-x="' + x + '" data-y="' + y + '">' + content + '</div>';
      }
    }
    el.mapGrid.innerHTML = html;
  }

  // ---------- ゲームロジック ----------
  function startGame() {
    player.hp = player.maxHp;
    player.mp = player.maxMp;
    gameState = 'EXPLORE';
    currentMapId = 0;
    playerPos = { x: 1, y: 1 };
    day = 1;
    log = ['冒険が 始まった！ マップ右端を目指して進もう！'];
    renderLog();
    showScreen('explore');
    renderMap();
    renderHeader();
  }

  function movePlayer(dx, dy) {
    if (gameState !== 'EXPLORE') return;
    const map = worldMaps[currentMapId];
    const newX = playerPos.x + dx;
    const newY = playerPos.y + dy;

    // マップ切り替え（右端）
    if (newX >= map[0].length) {
      // 家マップ（4）や学校マップ（5）から出る場合は前のマップに戻る
      if (currentMapId === 4 || currentMapId === 5) {
        currentMapId = previousMapId;
        playerPos = { x: map[0].length - 1, y: newY };
        addLog('外に 出た！');
        renderMap();
        renderHeader();
        return;
      }
      if (currentMapId < worldMaps.length - 1) {
        currentMapId++;
        playerPos = { x: 0, y: newY };
        addLog('エリア ' + (currentMapId + 1) + ' に移動した！');
        renderMap();
        renderHeader();
        return;
      }
    }
    // マップ切り替え（左端）
    if (newX < 0) {
      // 家マップ（4）や学校マップ（5）から出る場合は前のマップに戻る
      if (currentMapId === 4 || currentMapId === 5) {
        currentMapId = previousMapId;
        playerPos = { x: worldMaps[previousMapId][0].length - 1, y: newY };
        addLog('外に 出た！');
        renderMap();
        renderHeader();
        return;
      }
      if (currentMapId > 0) {
        currentMapId--;
        playerPos = { x: map[0].length - 1, y: newY };
        addLog('エリア ' + (currentMapId + 1) + ' に戻った。');
        renderMap();
        renderHeader();
        return;
      }
    }

    if (newY < 0 || newY >= map.length || newX < 0 || newX >= map[0].length || map[newY][newX] === TILE.WALL) {
      return;
    }

    playerPos = { x: newX, y: newY };
    const tile = map[newY][newX];

    if (tile === TILE.HOME) {
      // 家マップ（Map 4）に移動
      previousMapId = currentMapId;
      currentMapId = 4;
      playerPos = { x: 5, y: 5 }; // 家マップの中央
      addLog('家に 到着した！');
      addLog('母が 待っていた！');
      renderMap();
      renderHeader();
      // 母との戦闘を開始
      setTimeout(function () {
        encounterMother();
      }, 1000);
      return;
    }

    if (tile === TILE.SCHOOL) {
      // 学校マップ（Map 5）に移動
      previousMapId = currentMapId;
      currentMapId = 5;
      playerPos = { x: 5, y: 5 }; // 学校マップの中央
      addLog('学校に 入った！');
      renderMap();
      renderHeader();
      return;
    }

    if (tile === TILE.WATER) {
      addLog('公園の水飲み場だ。');
      addLog('HPとMPが 少し回復した。');
      player.hp = Math.min(player.maxHp, player.hp + 5);
      player.mp = Math.min(player.maxMp, player.mp + 5);
      renderMap();
      renderHeader();
      return;
    }

    // エンカウント判定（マップIDが高いほど確率上昇）
    if (Math.random() > (0.90 - currentMapId * 0.05)) {
      encounterEnemy();
    } else {
      renderMap();
      renderHeader();
    }
  }

  function encounterEnemy() {
    let list = enemiesList.filter(function (e) {
      if (currentMapId === 0) return e.minLvl <= 1;
      if (currentMapId === 1) return e.minLvl >= 0 && e.minLvl <= 2;
      if (currentMapId === 2) return e.minLvl >= 1 && e.minLvl <= 2;
      if (currentMapId === 3) return e.minLvl >= 2;
      if (currentMapId === 4 || currentMapId === 5) return false; // 家・学校マップでは通常エンカウントなし
      return true;
    });
    if (list.length === 0) list = [enemiesList[0]];
    const data = list[Math.floor(Math.random() * list.length)];
    enemy = { ...data };
    gameState = 'BATTLE';
    turn = 0;
    addLog(data.text);
    showScreen('battle');
    renderBattle();
    renderHeader();
    el.commands.classList.remove('hidden');
    renderSpellMenu();
    closeSpellMenu();
    updateCommandButtons();
  }

  function encounterMother() {
    // 母との戦闘を開始
    const motherData = enemiesList.find(function (e) { return e.isMother; });
    if (!motherData) return;
    enemy = { ...motherData };
    gameState = 'BATTLE';
    turn = 0;
    addLog('母が 怒っている！');
    showScreen('battle');
    renderBattle();
    renderHeader();
    el.commands.classList.remove('hidden');
    renderSpellMenu();
    closeSpellMenu();
    updateCommandButtons();
    
    // 0.1秒ごとに母のHP+2
    if (motherHpInterval) clearInterval(motherHpInterval);
    motherHpInterval = setInterval(function () {
      if (enemy && enemy.isMother && enemy.hp > 0) {
        enemy.hp += 2;
        enemy.maxHp = Math.max(enemy.maxHp, enemy.hp); // 最大HPも更新
        renderBattle();
      }
    }, 100);
  }

  function renderBattle() {
    if (!enemy) return;
    el.enemyEmoji.textContent = enemy.emoji;
    el.enemyName.textContent = enemy.name;
    const pct = Math.max(0, (enemy.hp / enemy.maxHp) * 100);
    el.enemyHpBar.style.width = pct + '%';
  }

  function renderSpellMenu() {
    el.spellMenu.innerHTML = spells.map(function (s) {
      return '<button type="button" class="spell-btn" data-name="' + escapeHtml(s.name) + '">' +
        escapeHtml(s.name) + ' <span class="cost">(' + s.cost + ')</span></button>';
    }).join('');
    var btns = el.spellMenu.querySelectorAll('.spell-btn');
    for (var i = 0; i < btns.length; i++) {
      (function (spell) {
        btns[i].addEventListener('click', function () { castSpell(spell); });
      })(spells[i]);
    }
  }

  function openSpellMenu() { el.spellMenu.classList.add('open'); }
  function closeSpellMenu() { el.spellMenu.classList.remove('open'); }
  function toggleSpellMenu() { el.spellMenu.classList.toggle('open'); }

  function playerAttack() {
    if (turn !== 0) return;
    closeSpellMenu();
    var dmg = Math.floor(player.lvl * 4 + Math.random() * 5);
    var isCrit = Math.random() > 0.9;
    var finalDmg = isCrit ? dmg * 2 : dmg;
    setFlash(true);
    enemy.hp -= finalDmg;
    addLog(player.name + 'の 攻撃！');
    if (isCrit) addLog('かいしんの 一撃！');
    addLog(enemy.name + 'に ' + finalDmg + 'の ダメージ！');
    renderBattle();
    if (enemy.hp <= 0) {
      winBattle();
    } else {
      turn = 1;
      updateCommandButtons();
      setTimeout(enemyTurn, 1000);
    }
  }

  function castSpell(spell) {
    if (turn !== 0) return;
    if (player.mp < spell.cost) {
      addLog('やる気(MP)が 足りない！');
      return;
    }
    player.mp -= spell.cost;
    addLog(player.name + 'は ' + spell.name + 'を 唱えた！');
    closeSpellMenu();

    if (spell.type === 'heal') {
      var healAmount = spell.val;
      player.hp = Math.min(player.maxHp, player.hp + healAmount);
      addLog('HPが ' + healAmount + ' 回復した！');
      renderHeader();
      turn = 1;
      updateCommandButtons();
      setTimeout(enemyTurn, 1000);
    } else if (spell.type === 'atk') {
      var dmg = spell.val + player.lvl * 2;
      setFlash(true);
      enemy.hp -= dmg;
      addLog(enemy.name + 'に ' + dmg + 'の ダメージ！');
      renderBattle();
      renderHeader();
      if (enemy.hp <= 0) {
        winBattle();
      } else {
        turn = 1;
        updateCommandButtons();
        setTimeout(enemyTurn, 1000);
      }
    } else {
      addLog('先生に 言い訳をした！');
      addLog('ダメージを少し軽減できる気がする。');
      turn = 1;
      updateCommandButtons();
      setTimeout(enemyTurn, 1000);
    }
  }

  function runAway() {
    if (turn !== 0) return;
    closeSpellMenu();
    addLog(player.name + 'は 逃げ出した！');
    if (Math.random() > 0.4) {
      gameState = 'EXPLORE';
      enemy = null;
      el.commands.classList.add('hidden');
      closeSpellMenu();
      showScreen('explore');
      renderMap();
      renderHeader();
    } else {
      addLog('しかし 回り込まれてしまった！');
      turn = 1;
      updateCommandButtons();
      setTimeout(enemyTurn, 1000);
    }
  }

  function enemyTurn() {
    var baseDmg = enemy.atk;
    var variance = Math.floor(Math.random() * 5);
    var dmg = Math.max(1, baseDmg - Math.floor(player.lvl / 2) + variance);
    addLog((enemy && enemy.name) ? enemy.name : '敵' + 'の 攻撃！');
    addLog(player.name + 'は ' + dmg + 'の ダメージを 受けた！');
    player.hp -= dmg;
    renderHeader();
    if (player.hp <= 0) {
      gameState = 'GAMEOVER';
      el.commands.classList.add('hidden');
      // 母のHP増加インターバルを停止
      if (motherHpInterval) {
        clearInterval(motherHpInterval);
        motherHpInterval = null;
      }
      showScreen('gameover');
    } else {
      turn = 0;
      updateCommandButtons();
    }
  }

  function winBattle() {
    el.commands.classList.add('hidden');
    // 母のHP増加インターバルを停止
    if (motherHpInterval) {
      clearInterval(motherHpInterval);
      motherHpInterval = null;
    }
    
    const wasMother = enemy && enemy.isMother;
    const enemyName = enemy ? enemy.name : '敵';
    addLog(enemyName + 'を 倒した！');
    const enemyExp = enemy ? enemy.exp : 0;
    const enemyGold = enemy ? enemy.gold : 0;
    addLog('経験値 ' + enemyExp + ' と ' + enemyGold + '円 を手に入れた！');
    player.exp += enemyExp;
    player.gold += enemyGold;
    var need = player.lvl * 30;
    if (player.exp >= need) {
      player.lvl++;
      player.maxHp += 8;
      player.maxMp += 4;
      player.hp = player.maxHp;
      player.mp = player.maxMp;
      addLog('レベルが ' + player.lvl + ' に 上がった！');
      addLog('最大HP+8, 最大MP+4');
    }
    renderHeader();
    
    setTimeout(function () {
      gameState = 'EXPLORE';
      enemy = null;
      
      // 母を倒した場合、学校マップ（Map 5）に戻る（学校がまだ残っている場合）
      if (wasMother) {
        // 学校マップに移動
        currentMapId = 5;
        playerPos = { x: 5, y: 5 };
        addLog('学校に 戻った！');
      }
      
      showScreen('explore');
      renderMap();
      renderHeader();
    }, 2000);
  }

  // ---------- コマンドの有効/無効 ----------
  function updateCommandButtons() {
    var disabled = turn !== 0;
    el.cmdAttack.disabled = disabled;
    el.cmdSpell.disabled = disabled;
    el.cmdRun.disabled = disabled;
  }

  // ---------- キーボード ----------
  function onKeyDown(e) {
    if (gameState !== 'EXPLORE') return;
    if (e.key === 'ArrowUp') { e.preventDefault(); movePlayer(0, -1); }
    if (e.key === 'ArrowDown') { e.preventDefault(); movePlayer(0, 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); movePlayer(-1, 0); }
    if (e.key === 'ArrowRight') { e.preventDefault(); movePlayer(1, 0); }
  }

  // ---------- 初期表示 ----------
  function init() {
    showScreen('title');
    setBgLinesVisible(true);
    renderHeader();
    renderLog();

    el.btnStart.addEventListener('click', startGame);
    el.btnGameoverTitle.addEventListener('click', function () {
      gameState = 'TITLE';
      log = ['小学校へようこそ...'];
      player = { name: 'しょうがくせい', maxHp: 30, hp: 30, maxMp: 10, mp: 10, lvl: 1, exp: 0, gold: 50 };
      currentMapId = 0;
      playerPos = { x: 1, y: 1 };
      enemy = null;
      day = 1;
      renderLog();
      renderHeader();
      showScreen('title');
      el.commands.classList.add('hidden');
    });

    btnUp.addEventListener('click', function () { movePlayer(0, -1); });
    btnDown.addEventListener('click', function () { movePlayer(0, 1); });
    btnLeft.addEventListener('click', function () { movePlayer(-1, 0); });
    btnRight.addEventListener('click', function () { movePlayer(1, 0); });

    el.cmdAttack.addEventListener('click', playerAttack);
    el.cmdSpell.addEventListener('click', toggleSpellMenu);
    el.cmdRun.addEventListener('click', runAway);

    window.addEventListener('keydown', onKeyDown);

    // 戦闘中のボタン状態を定期的に更新
    setInterval(function () {
      if (gameState === 'BATTLE') updateCommandButtons();
    }, 100);
  }

  init();
})();
