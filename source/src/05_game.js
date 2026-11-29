/* ================= 遊戲邏輯 ================= */
const STEP = .45, RAD = .22, GRAV = 22, EYE = 1.62;
const isDM = () => G.mode === 'dm' || G.mode === 'hunt' || G.mode === 'kof';
const VIS_OUTFITS = OUTFITS.map((o, i) => o.hidden ? -1 : i).filter(i => i >= 0);
// 舊存檔若還留著已移除的英雄，一律清掉，避免選到隱藏角色
if (!VIS_OUTFITS.includes(S.outfit)) S.outfit = VIS_OUTFITS[0];
if (Array.isArray(S.fav)) S.fav = S.fav.filter(i => VIS_OUTFITS.includes(i));
if (S.multi) for (const k in S.multi) if (!VIS_OUTFITS.includes(+k)) delete S.multi[k];
if (typeof S.pref === 'number' && !VIS_OUTFITS.includes(S.pref)) S.pref = undefined;
const NAMES = ['Honda', '小明', '阿杰', 'Mia', 'Ken', 'Luna', 'Jay', 'Yuki', '小美', 'Leo', '阿宏', 'Nina', 'Ray', '小雨', 'Zoe', 'Max', '阿德', 'Coco', 'Tom', 'Eli'];
/* 新增模式只要在這裡加一筆；demo:false 代表電腦無法示範（需真人操作），示範選單會自動排除並提示 */
const MODES = {
  dm: { name: '個人死鬥', sub: '人人為敵', desc: '所有人互相淘汰，最先達到 15 次淘汰者獲勝', time: 300, limit: 15, short: '人人為敵，先淘汰 15 人者獲勝' },
  tdm: { name: '團隊死鬥', sub: '紅 vs 藍', desc: '紅藍兩隊對戰，隊伍先累積 30 次淘汰者獲勝', time: 360, limit: 30, short: '紅藍對戰，隊伍先累積 30 次淘汰者獲勝' },
  hunt: { name: '激鬥追捕', sub: '追殺電腦玩家', desc: '玩家頭上沒有號碼，只能追殺電腦玩家，連殺積分更高；時間到積分最高或最先 100 分者獲勝', time: 300, limit: 100, demo: false, short: '只追殺電腦、連殺加分，100 分或時間到積分最高者勝' },
  arena: { name: '擂台逃殺', sub: '關卡生存・無限挑戰', desc: '玩家（可多人合作）對抗一關比一關強的電腦軍團，電腦之間不會互相攻擊；真人全數被殲滅即結束，看你能撐到第幾關。', time: 0, limit: 0, demo: false, short: '闖關生存，電腦軍團一關比一關多、一關比一關強' },
  kof: { name: 'KOF大賽', sub: '五人車輪戰・1 對 1', desc: '雙方各選 5 位英雄以車輪戰一對一單挑，倒下後再選下一位出戰，先耗盡 5 位英雄者落敗。僅限單人（對電腦）或 2 位玩家。', time: 0, limit: 0, demo: false, short: '五人車輪戰，先用完 5 位英雄者落敗' },
  prac: { name: '練習場', sub: '無限制單人練習', desc: '沒有勝負、沒有時間限制的練習場；可用「練習場小幫手」生成站樁英雄、調整電腦難度與冷卻。', time: 0, limit: 0, demo: false, prac: true, short: '不限時間・不分勝負，自由練習技能與讀碼' },
  ctf: { name: '奪旗', sub: '搶旗帶回基地', desc: '搶走敵方旗幟帶回己方基地得分，先得 3 分獲勝', time: 480, limit: 3, short: '搶走敵方旗幟帶回己方基地，先得 3 分獲勝' }
};
const ITEMS = { cam: { ico: '📷', name: '相機' }, quake: { ico: '🌋', name: '地牛控制器' }, scope: { ico: '🔍', name: '偵查鏡' }, fake: { ico: '🎫', name: '假號碼牌' }, spring: { ico: '⛲', name: '神仙泉水' }, poker: { ico: '🃏', name: '賭一把撲克' } };
const DIFF = [{ base: 1.9, type: 1.5, name: '輕鬆', desc: '電腦讀碼慢、出手遲鈍，適合新手練習' }, { base: 1.25, type: 1.0, name: '普通', desc: '電腦速度與反應適中，標準對戰' }, { base: .85, type: .7, name: '困難', desc: '電腦讀碼快、輸入迅速，考驗反應力' }, { base: 1.25, type: 1.0, name: '干擾者', troll: true, desc: '機器人不殺人，只四處亂跑丟道具搗亂' }, { base: 1.25, type: 1.0, name: 'No AI', noai: true, prac: true, desc: '電腦玩家完全不會動，定在原地（僅練習模式）' }];

const G = {
  state: 'menu', mode: 'dm', time: 0, tleft: 300, limit: 15, actors: [], player: null, scores: [0, 0], grenades: [], webs: [], smokes: [], lures: [], pickups: [], flags: [], fx: [], feed: [],
  typed: '', lock: 0, slots: [null, null], itemCd: 0, bino: false, binK: 0, energy: 1, stam: 1, stamDelay: 0, flashT: 0, flashMax: 1, photoReq: false, fp: { k: 0, throwT: 0, camT: 0 },
  camY: 1.6, camBob: 0, fov: 1.3, threat: null, endInfo: null, step: 0, preview: null, shake: 0, endT: 0, winner: ''
};
let _id = 0;
const FWD = (yaw) => [-Math.sin(yaw), -Math.cos(yaw)];

/* ---------- 英雄 ---------- */
function freeActors(list) { for (const a of list || []) { R.freeTex(a.plateTex); R.freeTex(a.nameTex); a.plateTex = null; a.nameTex = null; } }
function newActor(name, outfit, isPlayer) {
  const a = {
    id: _id++, name, isPlayer, outfit, av: createAvatar(outfit), team: -1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0, alive: false, onGround: true, number: '0000', kills: 0, deaths: 0,
    animT: Math.random() * 6, sp: 0, fall: 0, deadT: 0, respawnT: 0, protect: 0, blind: 0, fx: 0, fz: -1, gy: 0, carry: null, armUp: 0,
    read: {}, typing: null, tgt: null, tgtT: 0, path: [], pi: 0, goal: null, goalT: 0, scanAcc: 0, scanInt: .15, stuckT: 0, lx: 0, lz: 0, item: null, cd: 3 + Math.random() * 5, lure: null, role: 0, strafe: 1, strafeT: 0, repT: 0,
    remote: false, peer: '', slots: null, rsC: 0, net: null, lastSeq: 0, missT: 0, speed: (4.0 + Math.random() * .7) * 1.3, smart: false, mode: 'roam', modeT: 0, evadeCd: 0, threatT: 0, reader: null, ambushFace: null, lastKillT: -99, range: 36, scaleBase: 1, killedBy: null, nameTex: null, lo: 0, lean: 0, skCd: 0, shieldT: 0, say: null
  };
  makePlate(a); return a;
}
function assignNumber(a) {
  /* 激鬥追捕：真人玩家頭上一律沒有號碼，所以真人之間無法互相擊殺，只能追殺電腦英雄 */
  if (G.mode === 'hunt' && (a.isPlayer || a.remote)) { a.realNum = undefined; a.number = ''; a.fake = null; drawPlate(a); return; }
  const mix = !G.codeLen, L = G.codeLen || randi(3, 6); let n; do { n = String(randi(Math.pow(10, L - 1), Math.pow(10, L) - 1)); } while (G.actors.some(o => o !== a && (o.number === n || (mix && o.number && (o.number.startsWith(n) || n.startsWith(o.number))))) || (G.clones && G.clones.some(c => c.number === n)));
  if (G.sk && G.sk.gis && G.sk.gis.t > 0) { a.realNum = n; a.number = repdigit(n.length); } else a.number = n; drawPlate(a);
}
function spawnActor(a, fixed) {
  const avoid = G.actors.filter(o => o !== a && o.alive);
  const p = fixed || World.pickSpawn(isDM() ? -1 : a.team, avoid) || [0, 0];
  a.x = p[0] + (fixed ? 0 : rand(-.4, .4)); a.z = p[1] + (fixed ? 0 : rand(-.4, .4)); a.y = (fixed ? fixed[3] : p[2]) ? World.mezz.h : 0; a.vx = a.vy = a.vz = 0; a.alive = true; a.fake = null; a.fakeT = 0; a.dashT = 0; a.dashReady = false; a.fall = 0; a.windowT = 3; a.frz = 0; a.chant = null; a.fk = null; a.protect = (G.time > .5 && isOut(a, 33)) ? 8 : 1.8; a.amulet = false; a.amT = 0; a.freeEn = (G.time > .5 && isOut(a, 38)) ? 20 : 0; a.wdT = 0; a.wd = false;
  if (G.time > .5 && isOut(a, 33)) { for (const o of G.actors) if (o !== a && o.alive && !enemyOf(a, o)) o.skCd = 0; UI.msg('重生祝福：友軍技能冷卻已刷新', 'item'); } a.blind = 0; a.carry = null; a.read = {}; a.typing = null; a.tgt = null; a.path = []; a.goal = null; a.lure = null; a.deadT = 0;
  const c = a.team === 0 ? World.cur.faceRed : a.team === 1 ? World.cur.faceBlue : [0, 0]; a.yaw = fixed ? fixed[2] : Math.atan2(-(c[0] - a.x), -(c[1] - a.z)) + rand(-.4, .4); a.pitch = 0; a.sp = 0; a.redT = 0;
  if (a.remote) { a.rsC = (a.rsC || 0) + 1; a.net = null; }
  { const nog = GKEY_HEROES.includes(a.av.outfitIdx); if (a.slots) a.slots.noG = nog; if (a.isPlayer) G.slots.noG = nog; if (nog && a.isPlayer) G.slots[1] = null; }
  assignNumber(a);
  if (a.decForm != null) { a.decForm = null; setForm(a, DECADE_IDX); } a.miniT = 0; a.chamT = 0; a.fdT = 0; a.vdT = 0; a.vdHold = 0; if (a.vdKeep && !G.actors.some(o => o !== a && o.number === a.vdKeep)) { a.number = a.vdKeep; drawPlate(a); a.vdHold = 10; } a.vdKeep = null; a.vdShowAt = a.vdKiller ? G.time + 3 : undefined;
  if (!a.isPlayer && !a.remote) {
    a.slots = [null, null]; a.mode = 'roam'; a.threatT = 0; a.reader = null;
  }
}
/* 開場：所有人平均散布在地圖各處（最遠點取樣），且每人的視野內看不到任何其他英雄 */
function spawnAll() {
  const A = G.actors, n = A.length, cells = World.walkCells, pts = [pick(cells)], MH = World.mezz ? World.mezz.h : 0, ey = p => 1.62 + (p[2] ? MH : 0), dxz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) + ((p[2] | 0) !== (q[2] | 0) ? 4 : 0);
  while (pts.length < n) {
    let best = null, bd = -1;
    for (let k = 0; k < 90; k++) { const c = pick(cells); let md = 1e9; for (const q of pts) md = Math.min(md, dxz(c, q)); md += Math.random() * 5; if (md > bd) { bd = md; best = c; } }
    pts.push(best);
  }
  pts.sort(() => Math.random() - .5);
  const ang = [], vis = []; for (let i = 0; i < n; i++) { ang.push(new Array(n).fill(0)); vis.push(new Array(n).fill(false)); }
  const calc = i => { for (let j = 0; j < n; j++) { if (j === i) continue; const a = pts[i], b = pts[j], v = los(a[0], ey(a), a[1], b[0], ey(b) + .03, b[1]); vis[i][j] = vis[j][i] = v; ang[i][j] = Math.atan2(-(b[0] - a[0]), -(b[1] - a[1])); ang[j][i] = Math.atan2(-(a[0] - b[0]), -(a[1] - b[1])); } };
  for (let i = 0; i < n; i++) calc(i);
  const yawFor = i => {
    const st = Math.random() * TAU; let by = st, bc = 1e9, bo = false; const p = pts[i];
    for (let k = 0; k < 72; k++) {
      const yaw = st + k * TAU / 72; let seen = 0;
      for (let j = 0; j < n; j++) if (j !== i && vis[i][j] && Math.abs(angDiff(yaw, ang[i][j])) < 1.1) seen++;
      if (seen > bc) continue;
      const open = seen === 0 && los(p[0], ey(p), p[1], p[0] - Math.sin(yaw) * 9, ey(p), p[1] - Math.cos(yaw) * 9);
      if (seen < bc || (open && !bo)) { bc = seen; by = yaw; bo = open; if (seen === 0 && open) break; }
    }
    return [by, bc];
  };
  for (let pass = 0; pass < 40; pass++) {
    let bad = 0;
    for (let i = 0; i < n; i++) {
      const r = yawFor(i); if (r[1] === 0) continue; bad++;
      let best = null, bd = -1;
      for (let k = 0; k < 60; k++) { const c = pick(cells); let md = 1e9; for (let j = 0; j < n; j++) if (j !== i) md = Math.min(md, dxz(c, pts[j])); md += Math.random() * 3 + (Math.abs(c[0]) / World.bounds.x1 + Math.abs(c[1]) / World.bounds.z1) * 5; if (md > bd) { bd = md; best = c; } }
      pts[i] = best; calc(i);
    }
    if (!bad) break;
  }
  for (let i = 0; i < n; i++) spawnActor(A[i], [pts[i][0], pts[i][1], yawFor(i)[0], pts[i][2] | 0]);
}
/* ---------- 英雄技能 ---------- */
const SKILL_OF = ['rev', 'shield', 'scr', null, 'cloak', null, 'ink', 'eagle', null, 'lydia', 'mind', null, null, null, null, 'steal', 'dack', 'nox', 'charge', null, null, 'rel', 'revert', 'gis', null, 'neg', 'quick', 'ange', null, 'peace', null, null, 'ward', null, null, 'frost', 'beacon', 'drum', 'guard', 'vocal', null, null, null, null, 'medi', 'mirror', 'cham', 'lian', 'mini', 'voodoo', 'enigma', 'decoy', null, 'decade', 'soom', 'math', null, 'radar', null, null, null, null];
const PASSIVE_IDX = [3, 5, 8, 11, 12, 13, 19, 20, 24, 28, 30, 31, 33, 34, 40, 41, 52, 56, 58, 59, 60, 61];
const GKEY_HEROES = [18, 26]; // 沒有 G 道具格、G 鍵改為技能鍵的英雄
const HERO_CLASSES = [['先手型', '#ff9a3c', [39, 1, 11, 18, 24, 16, 17, 30, 31, 34, 40, 42, 43, 54, 56]], ['輔助型', '#4fd38a', [29, 26, 27, 32, 33, 35, 36, 37, 38, 41, 44, 57, 60]], ['偽裝型', '#b48cff', [25, 21, 4, 22, 45, 46, 47, 48, 50, 51, 58]], ['突進型', '#ff5a5a', [9, 19, 8, 52, 59, 61]], ['把戲型', '#ffd24a', [0, 2, 6, 10, 15, 20, 49, 53, 55]], ['進攻型', '#4fb0ff', [7, 23, 12, 5, 3, 13, 28]]]; // 英雄分類
// 選角畫面「依主動 / 被動區分」：各自再依 S → A → B → C 由上往下排
function HERO_ACT() {
  const rank = i => HERO_TIERS.findIndex(t => t[2].includes(i)), ord = l => l.slice().sort((x, y) => (rank(x) < 0 ? 9 : rank(x)) - (rank(y) < 0 ? 9 : rank(y)));
  const act = [], pas = [];
  for (let i = 0; i < OUTFITS.length; i++) { if (OUTFITS[i].hidden) continue; (SKILL_OF[i] && !PASSIVE_IDX.includes(i) ? act : pas).push(i); }
  return [['主動技能', '#ff9a3c', ord(act)], ['被動技能', '#4fd38a', ord(pas)]];
}
const HERO_TIERS = [['S 級', '#ff4d6d', [15, 39, 53]], ['A 級', '#ffb020', [18, 17, 4, 21, 0, 6, 10, 7, 23, 28, 42, 43, 51, 55, 56, 59]], ['B 級', '#4fb0ff', [16, 29, 26, 27, 32, 35, 36, 25, 9, 19, 8, 2, 12, 13, 40, 41, 47, 48, 49, 54, 57, 58, 60, 61]], ['C 級', '#9aa3b2', [1, 11, 24, 30, 31, 34, 33, 37, 38, 22, 20, 5, 3, 44, 45, 46, 50, 52]]]; // 英雄等級
const CHANT = { soom: 1, cham: 1, revert: .5, gis: 1, neg: 1.5 }; // 吟唱秒數
const isOut = (a, i) => skOn() && a.av && (a.av.outfitIdx === i || a.passIdx === i); // 對應 OUTFITS：蘇蘇／艾迪／駭客特／蘇米(被動)／艾瑞克／麥克(被動)
const skOn = () => G.skillsOn !== false && !(G.sk && G.sk.ban && G.sk.ban.t > 0) && !frozenAll(); // 停戰宣告／暫時的休止符期間：全場技能停用
const frozenAll = () => !!(G.sk && G.sk.frz && G.sk.frz.t > 0); // 暫時的休止符：全場動作停滯
const isSumi = a => isOut(a, 3);
const jumpMul = a => isSumi(a) ? 1.285 : 1; // 高度 1.65 倍 → 初速 √1.65 倍
const speedMul = a => isOut(a, 5) ? 2.5 : isOut(a, 13) ? .7 : isOut(a, 52) ? 1.5 : 1;
const SKILLS = { decade: { name: '假面變身', cd: 30, ico: '🎭' }, math: { name: '精算師', cd: 15, t: 20, ico: '🧮' }, radar: { name: '紅野掃視', cd: 10, t: 8, ico: '📡' }, soom: { name: '無影瞬蹤', cd: 8, ico: '🌀' }, medi: { name: '暫時的休止符', cd: 15, ico: '🕊️' }, mirror: { name: '鏡像混亂', cd: 15, ico: '🪞' }, cham: { name: '半透明視線', cd: 15, ico: '🦎' }, lian: { name: '死胡同', cd: 20, ico: '⚰️' }, mini: { name: '超級縮小', cd: 20, ico: '🔬' }, voodoo: { name: '巫毒反殺', cd: 20, ico: '🪆' }, enigma: { name: '亂碼術', cd: 18, ico: '❓' }, decoy: { name: '影子突進', cd: 10, ico: '👥' }, vocal: { name: '聲波咒術', cd: 0, ico: '🎤' }, ward: { name: '警戒結界', cd: 20, ico: '☯️' }, frost: { name: '冰封領域', cd: 20, ico: '❄️' }, beacon: { name: '通天視野', cd: 15, ico: '🔴' }, drum: { name: '戰鼓鼓舞', cd: 15, ico: '🥁' }, guard: { name: '替身契約', cd: 15, ico: '🤝' }, revert: { name: '逆流術士', cd: 0, ico: '⏪' }, gis: { name: '連號甜心', cd: 15, ico: '💖' }, neg: { name: '負領域展開', cd: 10, ico: '🎞️' }, quick: { name: '瞬影瞬行', cd: .5, ico: '🏃🏻‍♂️‍➡️' }, ange: { name: '天使之息', cd: 3, ico: '🧚🏻‍♀️' }, peace: { name: '停戰宣告', cd: 10, ico: '🕊️' }, rel: { name: '相對論', cd: 30, ico: '🔀' }, charge: { name: '衝鋒陷陣', cd: 10, ico: '🏃🏻' }, steal: { name: '命運拷貝', cd: 1, ico: '🔮' }, dack: { name: '生化操作', cd: 15, ico: '🧪' }, nox: { name: '夜間戰術', cd: 30, ico: '🌑' }, ink: { name: '烏賊戲法', cd: 25, ico: '🦑' }, eagle: { name: '靶靶命中', cd: 15, ico: '🎯' }, lydia: { name: '幻影蹤跡', cd: 8, ico: '🐱' }, mind: { name: '心靈控制', cd: 12, ico: '🌀' }, cloak: { name: '幻影易容', cd: 25, ico: '🎭' }, rev: { name: '顛倒乾坤', cd: 20, ico: '🔄' }, shield: { name: '銅牆鐵壁', cd: 15, ico: '🛡️' }, scr: { name: '紫電干擾', cd: 25, ico: '⚡' } };
const DACK_T = 21; // 濃霧：1 秒戴鏡 + 20 秒噴發
const immune = a => a.alive && ((isOut(a, 11) && (a.cleanW || 0) > 0) || (a.imm || 0) > 0); // 潔淨 Jessie 的淨化窗口：無效化一切攻擊與技能
const REL_WARN = 2, REL_DUR = 20; // 相對論：2 秒警笛 + 20 秒左右互換
const relPhase2 = a => !!G.sk && !!G.sk.rel && G.sk.rel.t >= REL_WARN && G.sk.rel.by !== a && a.clrRel !== G.sk.rel.id;
const relMirror = (a, wx, wz) => { const rx = Math.cos(a.yaw), rz = -Math.sin(a.yaw), l = wx * rx + wz * rz; return [wx - 2 * l * rx, wz - 2 * l * rz]; };
const SCR_FLASH = 0, SCR_TOTAL = 5.0; // 預警閃光 3 秒（4 次短閃 + 1.8 秒長閃）+ 錯亂 5 秒
const skillOf = a => SKILL_OF[a.av.outfitIdx] ? SKILLS[SKILL_OF[a.av.outfitIdx]] : null;
const revActive = a => G.sk && G.sk.rev.t > 0 && G.sk.rev.by !== a && a.clrRev !== G.sk.rev.id;
const visImmune = a => !!(a && a.rdT > 0); // 紅野掃視：免疫一切視線干擾
const inkActive = a => G.sk && G.sk.ink.t > 0 && G.sk.ink.by !== a && a.clrInk !== G.sk.ink.id && !visImmune(a);
const scrPhase2 = a => G.sk && G.sk.scr.t >= SCR_FLASH && G.sk.scr.by !== a && a.clrScr !== G.sk.scr.id;
function skReset() { G.sk = { night: { e: 0, by: null }, quake: { t: 0, by: null }, rev: { t: 0, by: null, id: 0 }, scr: { t: -1, by: null, id: 0 }, ink: { t: 0, by: null, id: 0 }, eagle: { t: 0, by: null }, rel: { t: -1, by: null, id: 0 }, neg: { t: -1, by: null }, ban: { t: 0, by: null }, frz: { t: 0, by: null }, math: { t: 0, by: null }, gis: { t: 0, by: null }, beacon: { t: 0, by: null }, guard: { t: 0, by: null } }; G.skId = 0; G.zones = []; giveFelixCam(); for (const a of G.actors) { a.amInit = 0; a.amT = 0; a.amulet = false; a.gdInv = false; a.gdFade = 0; a.mkT = 0; a.mkD = 0; a.skCd = 0; a.shieldT = 0; a.say = null; a.cloak = false; a.invis = false; a.dackE = -1; a.armed = false; a.stolen = null; a.passIdx = -1; a.rayJ = false; a.ctrlT = 0; a.cleanT = 2; a.cleanW = 0; a.binAt = -99; a.chg = null; a.wkT = 0; a.wkPre = 0; a.frz = 0; a.imm = 0; a.chant = null; a.windowT = 0; a.fk = null; a.realNum = undefined; a.revert = null; a.wdT = 0; a.wd = false; a.drumT = 0; a.stillT = 0; a.gdSmall = false; a.amulet = false; a.amT = 0; a.freeEn = 0; a.slowM = 1; a.spdM = 1; a.icy = false; a.wdHit = false; a.clrRev = a.clrScr = a.clrInk = a.clrRel = -1; } }
function cleanse(a, quiet) { a.blind = 0; a.ctrlT = 0; a.redT = 0; a.clrRev = G.sk.rev.id; a.clrScr = G.sk.scr.id; a.clrInk = G.sk.ink.id; a.clrRel = G.sk.rel.id; if (quiet) { if (a.isPlayer) { G.flashT = 0; G.freezeT = 0; G.lock = 0; } return; } a.cleanFx = .7; if (a.isPlayer) { G.flashT = 0; G.freezeT = 0; G.lock = 0; UI.cleanse(); } }
function ericHit(p, code) { // 戲法 Trick 的偽裝號碼被輸入：立即冷卻；若輸入者輸的是自己頭上的號碼則淘汰（不計擊殺／積分）
  const e = G.actors.find(o => o.alive && o !== p && o.fake === code && o.fakeOf); if (!e) return false;
  uncloak(e, true); { const kd = kenKind(p); if (kd === 'asc' || kd === 'desc') { notify(p, '偽裝陷阱 · 免疫', p.number === code ? e.name + ' 偽裝成了你頭上的號碼，你輸入的正是它。因【序列奇蹟】的規則，你不會因此陣亡，對方的偽裝也被識破了。' : '你輸入的是 ' + e.name + ' 偽裝後的號碼，並非真正號碼。因【序列奇蹟】的規則，這次輸入不會受到任何懲罰。', 0); return true; } }
  if (p.number !== code || p.protect > 0 || immune(p)) return false;
  p.streak = 0; const m = p.name + ' 中了戲法Trick 的陷阱，輸入了自己的號碼！'; UI.msg(m, p.isPlayer ? 'bad' : 'item'); netMsg(m, 'item'); G.elimSelf = '你輸入的正是自己頭上的號碼（戲法Trick 的陷阱）'; eliminate(p, p); return true;
}
function skMsg(a, t) { const m = a.name + ' ' + t; UI.msg(m, 'item'); netMsg(m, 'item'); }
function puffFx(a) { for (let i = 0; i < 6; i++) G.fx.push({ k: 'puff', x: a.x + rand(-.4, .4), y: a.y + rand(.6, 1.5), z: a.z + rand(-.4, .4), t: 0, d: .3 + rand(0, .5) }); }
function uncloak(a, smoke) { if (!a.fake) return; if (a.fakeOf && a.av && a.av.outfitIdx === 4 && a.alive) a.skCd = Math.max(a.skCd || 0, SKILLS.cloak.cd); a.fake = null; a.fakeT = 0; a.fakeOf = null; drawPlate(a); if (smoke) puffFx(a); }
const CH_V = 18, CH_T = .155, CH_BV = 9.6, CH_BT = .25;
const faceYaw = (a, t) => Math.atan2(-(t.x - a.x), -(t.z - a.z));
const isStunBy = o => !!o && o.av && (o.av.outfitIdx === 18 || o.av.outfitIdx === 31);
const wardenAffects = a => { for (const o of G.actors) if (o !== a && o.wd && o.alive && enemyOf(o, a) && Math.hypot(o.x - a.x, o.z - a.z) < 5) return true; return false; };
const iceAffects = a => { if (!G.zones || !a.alive) return false; for (const z of G.zones) if (z.k === 'ice' && z.t > 0 && z.by && enemyOf(z.by, a) && Math.hypot(z.x - a.x, z.z - a.z) < z.r) return true; return false; };
function startCharge(a, aim, kind) {
  let dir = FWD(a.yaw);
  if (a.isPlayer) { const f = dir, rx = Math.cos(a.yaw), rz = -Math.sin(a.yaw); let mx = In.mx, my = In.my; if (revActive(a)) { mx = -mx; my = -my; } if (relPhase2(a)) mx = -mx; const l = Math.hypot(mx, my); if (l > .15) dir = [(f[0] * my + rx * mx) / l, (f[1] * my + rz * mx) / l]; } // 依位移鍵方向衝撞
  if (aim && !a.isPlayer && !a.remote) { let best = null, bd = 8; for (const o of G.actors) { if (!enemyOf(a, o) || o.invis) continue; const d = Math.hypot(o.x - a.x, o.z - a.z); if (d < bd) { bd = d; best = o; } } if (best) { dir = [(best.x - a.x) / bd, (best.z - a.z) / bd]; a.yaw = faceYaw(a, best); } }
  if (kind === 'quick') { a.chg = { kind, ph: 0, t: .18, dir, hits: new Set(), vx: dir[0] * 31, vz: dir[1] * 31 }; return; }
  a.chg = { ph: 0, t: CH_T, dir, hit: null, vx: dir[0] * CH_V, vz: dir[1] * CH_V };
  if (a.isPlayer || a === G.view) { Sfx.noise(.2, .2, 1800, 0, true); }
}
function chargeTick(a, dt) {
  const c = a.chg; if (!c) return; if (!a.alive) { a.chg = null; return; }
  c.t -= dt;
  if (c.kind === 'quick') {
    for (const o of G.actors) { if (o === a || !o.alive || !enemyOf(a, o) || c.hits.has(o) || Math.abs(o.y - a.y) > 1.3) continue; if (Math.hypot(o.x - a.x, o.z - a.z) < .95) { c.hits.add(o); if (!G.netClient && !immune(o) && o.protect <= 0) { o.frz = 1.5; a.skCd = 0; skMsg(a, '【瞬影瞬行】穿越並定身了 ' + o.name + '！'); } } }
    if (c.t <= 0) a.chg = null; return;
  }
  if (c.ph === 0) {
    if (!c.hit) for (const o of G.actors) {
      if (o === a || !o.alive || !enemyOf(a, o) || Math.abs(o.y - a.y) > 1.3) continue;
      if (Math.hypot(o.x - a.x, o.z - a.z) < .95) { c.hit = o; break; }
    }
    if (c.hit) {
      const o = c.hit; c.ph = 1; c.t = CH_BT; c.vx = -c.dir[0] * CH_BV; c.vz = -c.dir[1] * CH_BV; if (a.isPlayer) Sfx.kill();
      if (!G.netClient && !immune(o) && o.protect <= 0) { o.ctrlT = 2.5; o.ctrlBy = a; o.typing = null; o.yaw = faceYaw(o, a); o.vx = o.vy * 0; o.vz = 0; skMsg(a, '【衝鋒陷陣】撞暈了 ' + o.name + '！'); }
    } else if (c.t <= 0) a.chg = null;
  } else { if (c.t <= 0) a.chg = null; }
}
function repdigit(n) { return String(randi(0, 9)).repeat(n); }
function gisStart(a) {
  const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - .5); G.sk.gis = { t: 10, by: a };
  for (const o of G.actors) { if (!o.number) continue; if (o.realNum === undefined) o.realNum = o.number; const d = pool.length ? pool.pop() : randi(0, 9); o.number = String(d).repeat(o.realNum.length); drawPlate(o); }
}
function gisEnd() { if (G.sk.gis) G.sk.gis.t = 0; for (const o of G.actors) if (o.realNum !== undefined) { o.number = o.realNum; o.realNum = undefined; drawPlate(o); } }
function finishChant(a, k, ch) {
  if (k === 'revert') {
    const r = a.revert; a.revert = null; a.windowT = 0; if (!r || !r.who || !r.who.alive) { if (a.isPlayer) UI.msg('目標已不在場上，逆流失敗', 'bad'); return; }
    if (G.actors.some(o => o !== r.who && (o.number === r.num || o.realNum === r.num))) { if (a.isPlayer) UI.msg('該組號碼已被他人使用，逆流失敗', 'bad'); return; }
    if (r.who.realNum !== undefined) r.who.realNum = r.num; else { r.who.number = r.num; drawPlate(r.who); }
    for (const o of G.actors) { if (o.read) o.read[r.who.id] = 0; if (o.typing && o.typing.target === r.who) o.typing = null; }
    skMsg(a, '發動【逆流術士】！' + r.who.name + ' 的號碼被回溯成舊的一組');
  }
  else if (k === 'dec') decadeBecome(a, ch && ch.idx);
  else if (k === 'soom') soomWarp(a);
  else if (k === 'cham') { a.chamT = 6; skMsg(a, '發動【半透明視線】！身形變得半透明，8 公尺外看不清號碼 6 秒'); }
  else if (k === 'gis') { gisStart(a); skMsg(a, '發動【連號甜心】！全場號碼變成連號 10 秒'); }
  else if (k === 'neg') { G.sk.neg = { t: 7, by: a }; skMsg(a, '發動【負領域展開】！全場視角負片化 7 秒'); }
}
function angeCast(a) {
  const R2 = 11; let n = 0; a.imm = 1; puffFx(a);
  for (const o of G.actors) {
    if (o === a || !o.alive || enemyOf(a, o) || Math.hypot(o.x - a.x, o.z - a.z) > R2) continue;
    n++; o.imm = 1; o.skCd = (o.skCd || 0) * .5; if (o.isPlayer) { G.stam = 1; G.energy = 1; } else if (o.remote) o.rfC = (o.rfC || 0) + 1;
  }
  skMsg(a, '發動【天使之息】！' + (n ? n + ' 位友軍獲得祝福' : '自身獲得 1 秒免疫'));
}
function endAllSkills() {
  const K = G.sk; K.rev.t = 0; K.scr.t = -1; K.ink.t = 0; K.eagle.t = 0; K.night = { e: 0, by: null }; K.rel.t = -1; K.neg.t = -1; gisEnd();
  for (const a of G.actors) { a.dackE = -1; a.cloak = false; if (a.fake && a.fakeOf) uncloak(a, false); a.shieldT = 0; a.wkT = 0; a.wkPre = 0; a.chg = null; a.chant = null; a.ctrlT = 0; a.frz = 0; a.imm = 0; a.rayJ = false; a.armed = false; a.stolen = null; a.wdT = 0; a.wd = false; a.drumT = 0; a.miniT = 0; a.chamT = 0; a.fdT = 0; a.vdT = 0; a.enT = 0; }
  for (const c of G.clones) c.t = 0;
  K.beacon.t = 0; K.guard.t = 0; G.zones = [];
}
function killByCode(att, code, only) { // 輸入一組號碼，可同時擊殺所有顯示同號的敵方（連號甜心）
  const ts = only || G.actors.filter(o => o !== att && o.alive && o.number && hitsCode(o, code) && enemyOf(att, o) && o.protect <= 0), ks = G.killSeq || 0;
  for (const o of ts) eliminate(att, o); const nk = (G.killSeq || 0) - ks; if (nk > 0) kenBonus(att, code); return nk + (only ? 0 : killClones(att, code));
}
/* ===== 肯尼系列：序列奇蹟／梅開二度／梅開三度 ===== */
const WRONG_STUN = 1.5; // 輸入錯誤的定身秒數
const vocalHero = a => !!(a && a.av && SKILL_OF[a.av.outfitIdx] === 'vocal' && G.skillsOn !== false); // 伏克：只能用語音念號碼（技能整體關閉時才恢復成一般輸入）
// 輸入是否被鎖住。伏克的語音不受其他英雄技能影響（心靈控制、全場停滯、停戰宣告…），但自己輸錯號碼的定身照算
const inLocked = p => (G.lock > 0 && !(G.lockSk && vocalHero(p))) || ((p && p.ctrlT || 0) > 0 && !vocalHero(p));
const kenKind = a => !a || !a.av ? null : isOut(a, 40) ? 'asc' : isOut(a, 41) ? 'desc' : isOut(a, 42) ? 'two' : isOut(a, 43) ? 'three' : null;
const mathOn = () => !!(G.sk && G.sk.math && G.sk.math.t > 0); // 精算師是否生效
const sum2 = n => String([...String(n || '')].reduce((t, c) => t + (+c || 0), 0)).padStart(2, '0'); // 號碼各位數加總，補成兩位數
const shownNum = o => o.fake || o.enShow || o.number; // 對方頭上「看得到」的號碼
const atkCode = o => mathOn() ? sum2(shownNum(o)) : shownNum(o); // 現在要打倒這個人該輸入什麼
const hitsCode = (o, code) => !!o.number && (mathOn() ? sum2(o.number) === code : o.number === code); // 這組輸入能否命中他
const inLen = p => { if (mathOn()) return 2; const k = kenKind(p); return k === 'two' ? 2 : k === 'three' ? 3 : (G.codeLen || 0); }; // 該玩家的輸入欄位數（0＝大亂鬥不定長）
const digSort = (n, dir) => { const a = String(n).split('').sort(); if (dir === 'desc') a.reverse(); return a.join(''); };
const subSeq = (c, n) => { let j = 0; for (const ch of n) if (j < c.length && ch === c[j]) j++; return j === c.length; };
const subBag = (c, n) => { const m = {}; for (const ch of n) m[ch] = (m[ch] || 0) + 1; for (const ch of c) { if (!m[ch]) return false; m[ch]--; } return true; };
function stunSelf(sec) { const p = G.player; if (!p) return; p.streak = 0; p.cloak = false; Sfx.wrong(); G.lock = sec; G.lockSk = true; /* 由其他英雄技能造成 */ G.freezeT = sec; p.redT = sec; UI.shake(); UI.stunFx(sec); setTimeout(() => { G.typed = ''; UI.dirty = true; }, 350); }
function notify(a, title, text, stun) { // 對指定玩家跳出提示框（本機直接顯示，連線訪客經快照傳遞）
  if (a.isPlayer) { UI.popup(title, text); if (stun) stunSelf(stun); }
  else if (a.remote) { a.ntf = { id: (a.ntf ? a.ntf.id : 0) + 1, t: title + '|' + text, s: stun || 0 }; if (stun) { a.redT = stun; a.streak = 0; a.cloak = false; } }
}
function kenDie(a, why) {
  const m = a.name + ' 擊殺失敗而陣亡（' + why + '）'; netMsg(m, 'item'); if (!a.isPlayer) UI.msg(m, 'item');
  notify(a, '擊殺失敗 · 直接陣亡', why, 0); a.protect = 0; G.elimSelf = '輸入的號碼沒有命中任何人'; eliminate(a, a);
}
function kenBonus(att, code) {
  if (!att || !att.alive) return;
  if (isOut(att, 40) && code === digSort(code, 'asc')) { att.freeEn = 15; skMsg(att, '【序列奇蹟】依序列擊殺成功，15 秒內跑步與望遠鏡不消耗能量'); }
  if (isOut(att, 41) && code === digSort(code, 'desc')) {
    let n = 0;
    for (const o of G.actors) {
      if (o !== att && enemyOf(att, o)) continue; const sl = o.isPlayer ? G.slots : o.slots; if (!sl) continue;
      let i = sl.findIndex(x => x && x.type === 'scope');
      if (i >= 0) sl[i].n = Math.max(sl[i].n, 3);
      else { i = !sl[0] ? 0 : (!sl[1] && !sl.noG) ? 1 : (sl.noG ? 0 : (Math.random() < .5 ? 0 : 1)); sl[i] = { type: 'scope', n: 3 }; }
      n++;
    }
    UI.dirty = true; skMsg(att, '【序列奇蹟】依序列擊殺成功，全隊 ' + n + ' 人各獲得 3 個偵查鏡');
  }
}
function pokerTrap(a, code) { // 輸入了「賭一把撲克」的假號碼：直接陣亡，死亡冷卻延長為 5 秒
  const f = a.pkFake; if (!f || f.num !== code || G.time > f.t) return false; a.pkFake = null;
  notify(a, '擊殺錯誤懲罰', '你輸入了「賭一把撲克」中未命中的假號碼。對不存在的目標開火屬於嚴重誤判，需付出代價：當場陣亡，且死亡冷卻延長為 5 秒。', 0);
  const m = a.name + ' 輸入了撲克假號碼而陣亡'; netMsg(m, 'item'); if (!a.isPlayer) UI.msg(m, 'item');
  a.protect = 0; G.elimSelf = '你輸入了「賭一把撲克」的假號碼'; eliminate(a, a); a.respawnT = Math.max(a.respawnT, 5); return true;
}
function pokerCast(a) {
  const en = G.actors.filter(o => o !== a && o.alive && o.number && enemyOf(a, o)); let num; a.pkFake = null;
  if (en.length && Math.random() < .35) num = pick(en).number; // 取真實號碼（不受偽裝／變造影響）
  else { const L = G.codeLen || randi(3, 6); do { num = String(randi(Math.pow(10, L - 1), Math.pow(10, L) - 1)); } while (G.actors.some(o => o.number === num || o.fake === num)); a.pkFake = { num, t: G.time + 25 }; }
  if (a.isPlayer) { UI.poker(num); G.pkCode = num; } else if (a.remote) a.ntf = { id: (a.ntf ? a.ntf.id : 0) + 1, t: '#PK' + num, s: 0 };
}
function kenSubmit(a, code) { // 肯尼系列的輸入判定（本機／主機）。呼叫前已處理過戲法 Trick 的陷阱與撲克假號碼
  const kd = kenKind(a); if (!kd) return;
  const mine = G.actors.filter(o => o !== a && o.alive && o.number && enemyOf(a, o)), dist = o => Math.hypot(o.x - a.x, o.z - a.z), near = l => l.slice().sort((x, y) => dist(x) - dist(y))[0];
  if (kd === 'two' || kd === 'three') {
    const fn = kd === 'two' ? subSeq : subBag, cs = mine.concat(G.clones.filter(c => c.alive && c.owner !== a && (isDM() || c.owner.team !== a.team))).filter(o => fn(code, o.number)); let why = '';
    if (!cs.length) { const dead = G.actors.find(o => o !== a && !o.alive && o.number && enemyOf(a, o) && fn(code, o.number)); if (dead && (dead.deadT || 0) < 3) { notify(a, '慢了一步', '「' + dead.name + '」剛剛已被擊殺，你的輸入沒有錯，不會受到懲罰。', 0); return; } why = dead ? '符合這組數字的玩家「' + dead.name + '」已經被擊殺了' : '場上沒有任何敵方號碼符合你輸入的這 ' + code.length + ' 碼（可能輸入有誤，或目標號碼已更新）'; }
    else {
      // 依距離由近到遠逐一嘗試：只要有任何一個符合的目標被成功擊殺（或擊碎迪的變身），就算成功
      const order = cs.slice().sort((x, y) => dist(x) - dist(y)); let done = false, blocked = null;
      for (const t of order) {
        if (t.isClone) { killClone(a, t); done = true; break; }
        const ks = G.killSeq || 0; eliminate(a, t);
        if ((G.killSeq || 0) > ks || G.elimFail === 'shatter') { done = true; break; }
        if (!blocked) blocked = [t, G.elimFail];
        if (!a.alive) return;
      }
      if (done) return;
      if (blocked) { notify(a, '攻擊被擋下', '你輸入的號碼正確，鎖定了「' + blocked[0].name + '」，但攻擊未生效：' + (blocked[1] || '對方受到保護') + '。輸入沒有錯，不會受到懲罰。', 0); return; }
    }
    if (why) kenDie(a, why); return;
  }
  let hit = mine.filter(o => o.number === code);
  if (!hit.length) { const al = mine.filter(o => digSort(o.number, kd) === code); if (al.length) hit = [near(al)]; }
  if (!hit.length && cloneOf(a, code, true)) { killClones(a, code); return; }
  if (hit.length) { const ok = hit.filter(o => o.protect <= 0); if (!ok.length) { notify(a, '無法擊殺', '對方仍在重生保護中，這次輸入沒有生效。', 0); return; } killByCode(a, code, ok); return; }
  if (G.actors.some(o => o !== a && o.alive && hitsCode(o, code) && !enemyOf(a, o))) { notify(a, '友軍號碼', '這是隊友的號碼，沒有造成任何影響。', 0); return; }
  const fh = G.actors.find(o => o !== a && o.alive && (o.fake === code || o.enShow === code));
  if (fh) { notify(a, '偽裝號碼 · 免受懲罰', '你輸入的是 ' + fh.name + ' 頭上「偽裝或變造後的號碼」，並非他真正的號碼，所以沒有擊殺成功。因【序列奇蹟】的規則，這次輸入不會受到任何懲罰。', 0); return; }
  if (isOut(a, 24)) { notify(a, '藐視罰則', '輸錯號碼，不受懲罰。', 0); return; }
  a.streak = 0; a.cloak = false; notify(a, '號碼錯誤', '場上沒有符合的號碼（序列奇蹟只接受原號碼或其' + (kd === 'asc' ? '由小到大' : '由大到小') + '排序）。定身 ' + WRONG_STUN + ' 秒。', WRONG_STUN);
}

/* ===== 新英雄機制：休止符範圍、分身、巫毒顯示 ===== */
G.clones = []; let _cid = 0;
function peaceBlocks(k, v) { for (const z of G.zones) if (z.k === 'peace' && z.t > 0 && z.by && z.by.alive && Math.hypot(z.by.x - k.x, z.by.z - k.z) <= z.r && Math.hypot(z.by.x - v.x, z.by.z - v.z) <= z.r) return true; return false; }
function cloneSpawn(a, kind) {
  const old = a.realNum !== undefined ? a.realNum : a.number, f = FWD(a.yaw);
  const c = { id: ++_cid, isClone: true, kind, owner: a, av: a.av, team: a.team, x: a.x, y: a.y, z: a.z, yaw: a.yaw, animT: 0, sp: 1, fall: 0, number: old, fake: null, kills: 0, redT: 0, lo: 0, alive: true, t: kind === 'mirror' ? 8 : 12, fx: f[0], fz: f[1], plateScale: 1, moving: true };
  if (kind === 'mirror') { c.cx = a.x; c.cz = a.z; c.ang = Math.random() * TAU; c.x = c.cx + Math.cos(c.ang) * 2; c.z = c.cz + Math.sin(c.ang) * 2; } else { c.dx = f[0]; c.dz = f[1]; c.x = a.x + f[0] * .8; c.z = a.z + f[1] * .8; }
  makePlate(c); G.clones.push(c); puffFx(c);
  if (old !== '') { if (a.realNum !== undefined) a.realNum = undefined; assignNumber(a); for (const o of G.actors) { if (o.read) o.read[a.id] = 0; if (o.typing && o.typing.target === a) o.typing = null; } }
  G.feedVer = (G.feedVer || 0) + 1;
}
function cloneTick(dt) {
  const bn = World.bounds;
  for (let i = G.clones.length - 1; i >= 0; i--) {
    const c = G.clones[i]; c.t -= dt;
    if (c.t <= 0 || !c.alive) { R.freeTex(c.plateTex); G.clones.splice(i, 1); continue; }
    if (c.kind === 'mirror') { c.ang += dt * 1.75; const ox = c.x, oz = c.z; c.x = c.cx + Math.cos(c.ang) * 2; c.z = c.cz + Math.sin(c.ang) * 2; c.yaw = Math.atan2(-(c.x - ox), -(c.z - oz)); c.moving = true; }
    else if (c.moving) { const nx = c.x + c.dx * 8 * dt, nz = c.z + c.dz * 8 * dt; if (nx < bn.x0 + .7 || nx > bn.x1 - .7 || nz < bn.z0 + .7 || nz > bn.z1 - .7) c.moving = false; else { c.x = nx; c.z = nz; } }
    c.sp = c.moving ? 1 : 0; c.gy = groundAt(c.x, c.z, c.y + .6); if (c.kind === 'decoy') c.y = Math.max(0, c.gy);
  }
}
function fxAnim(dt) {
  for (const a of G.actors) { const tg = (a.fdT > 0 || a.fd) ? 1 : 0, v = a.fdLie || 0; a.fdLie = v + clamp(tg - v, -dt * 3, dt * 3); }
  for (const c of G.clones) c.animT += dt * (5 + c.sp * 9) * (c.sp ? 1 : 0);
}
function simpleTick(a, dt) { // 概算師：記住 20 秒內出現在正面、且離自己最近的敵方英雄
  if ((a.spCd || 0) > 0) a.spCd -= dt;
  if (!a.isPlayer && !a.remote) { a.spT = 0; a.spTgt = null; return; } // 只有真人玩家需要鎖定目標（視線判定很花效能）
  if ((a.spBuff || 0) > 0) a.spBuff -= dt;
  const f = FWD(a.yaw); let best = null, bd = 1e9;
  for (const o of G.actors) {
    if (o === a || !o.alive || !o.number || !enemyOf(a, o) || o.invis || o.protect > 0) continue;
    const dx = o.x - a.x, dz = o.z - a.z, d = Math.hypot(dx, dz); if (d > 28 || d < .3) continue;
    if ((dx * f[0] + dz * f[1]) / d < .64) continue; // 必須在正面約 ±50° 內
    if (!los(a.x, a.y + 1.5, a.z, o.x, o.y + 1.5, o.z)) continue;
    if (d < bd) { bd = d; best = o; }
  }
  if (best) { a.spTgt = best; a.spT = 20; }
  else if ((a.spT || 0) > 0) { a.spT -= dt; if (a.spT <= 0 || !a.spTgt || !a.spTgt.alive) { a.spT = 0; a.spTgt = null; } }
}
const simpleReady = a => !!(a && isOut(a, 56) && (a.spT || 0) > 0 && a.spTgt && a.spTgt.alive && !((a.spCd || 0) > 0) && !(a.frz > 0) && !frozenAll());
function simpleGuess(a, odd) { // odd=true 按「奇數」
  if (!simpleReady(a)) { // 按下去沒反應會讓人以為按鍵壞了，所以要講清楚為什麼
    if (a && a.isPlayer && isOut(a, 56)) {
      if ((a.spCd || 0) > 0) UI.msg('【二分法】冷卻中，還要 ' + Math.ceil(a.spCd) + ' 秒', 'bad');
      else if (a.frz > 0 || frozenAll()) UI.msg('【二分法】現在無法使用', 'bad');
      else UI.msg('【二分法】還沒鎖定目標：先讓敵人出現在你正前方（約 28 公尺內）', 'bad');
      Sfx.tone(200, .09, 'square', .07, 150);
    }
    return false;
  }
  const t = a.spTgt, sum = [...String(t.number || '')].reduce((x, c) => x + (+c || 0), 0);
  if ((sum % 2 === 1) === !!odd) { // 猜中：擊殺並取得 120 秒不耗能
    eliminate(a, t); a.spBuff = 120; a.spT = 0; a.spTgt = null;
    if (a.isPlayer) UI.msg('【二分法】命中！總和 ' + sum + '，120 秒內跑步與望遠鏡不耗能量', 'good');
    Sfx.tone(880, .16, 'triangle', .12, 1320); return true;
  }
  // 猜錯：對方立刻換號碼、重新計時，兩顆鍵冷卻 5 秒，既有的不耗能提前結束
  if (t.realNum !== undefined) t.realNum = undefined; assignNumber(t); for (const o of G.actors) { if (o.read) o.read[t.id] = 0; if (o.typing && o.typing.target === t) o.typing = null; }
  a.spT = 20; a.spCd = 5; a.spBuff = 0;
  if (a.isPlayer) UI.msg('【二分法】判斷錯誤：對方已更換號碼，冷卻 5 秒', 'bad');
  if (t.isPlayer) UI.msg('有人對你使用了【二分法】，你的號碼已更換', 'item');
  Sfx.tone(180, .2, 'square', .1, 110); return false;
}
const radarLit = a => G.actors.some(o => o !== a && o.alive && (o.rdT || 0) > 0 && enemyOf(o, a) && Math.hypot(o.x - a.x, o.z - a.z) <= 5); // 5 公尺內有敵方雷達
const cloneOf = (att, code, enemy) => G.clones.some(c => c.alive && c.number === code && c.owner !== att && ((isDM() || c.owner.team !== att.team) === enemy));
function killClone(att, c) { c.alive = false; puffFx(c); const m = att.name + ' 擊毀了 ' + c.owner.name + ' 的分身'; netMsg(m, 'item'); if (att.isPlayer) { Sfx.kill(); UI.msg(m, 'good'); } else UI.msg(m, 'item'); }
function killClones(att, code) { let n = 0; for (const c of G.clones) if (c.alive && c.number === code && c.owner !== att && (isDM() || c.owner.team !== att.team)) { killClone(att, c); n++; } return n; }
function vdShow(a) {
  const kk = a.vdKiller; a.vdShowAt = undefined; a.vdKiller = null; if (!kk) return;
  const num = kk.realNum !== undefined ? kk.realNum : kk.number; if (!num) return;
  for (const o of G.actors) {
    if (o !== a && (isDM() || o.team !== a.team)) continue;
    if (o.isPlayer) UI.vdFlash(kk.name, num); else if (o.remote) o.ntf = { id: (o.ntf ? o.ntf.id : 0) + 1, t: '#VD' + kk.name + '|' + num, s: 0 };
  }
}

/* ===== 練習場小幫手 ===== */
let _dm = 0;
function pracSpawn(team) {
  const p = G.player; if (G.mode !== 'prac' || !p || !p.alive) return; if (G.actors.filter(a => a.dummy).length >= 14) { UI.msg('站樁英雄已達上限（14 位）', 'bad'); return; }
  const f = FWD(p.yaw), a = newActor((team === 0 ? '友方' : '敵方') + '樁' + (++_dm), pick(VIS_OUTFITS), false);
  a.dummy = true; a.dix = 4; a.speed = 0; a.smart = false; a.role = 0; a.scaleBase = 1; a.range = 34; a.slots = [null, null]; a.team = team; a.score = 0; a.streak = 0;
  const x = p.x + f[0] * 1.2, z = p.z + f[1] * 1.2, hi = p.y > 1 ? 1 : 0; a.home = [x, z, p.yaw + PI, hi]; G.actors.push(a); spawnActor(a, a.home); a.protect = .6; a.fx = -f[0]; a.fz = -f[1]; drawPlate(a);
  UI.msg('已生成' + (team === 0 ? '友方' : '敵方') + '站樁英雄：' + OUTFITS[a.outfit].label, 'item');
}
function pracClear() {
  const gone = G.actors.filter(a => a.dummy); if (!gone.length) { UI.msg('場上沒有生成的站樁英雄', 'item'); return; }
  const set = new Set(gone); G.actors = G.actors.filter(a => !set.has(a));
  for (const o of G.actors) { if (set.has(o.tgt)) o.tgt = null; if (set.has(o.reader)) o.reader = null; if (o.typing && set.has(o.typing.target)) o.typing = null; if (set.has(o.killedBy)) o.killedBy = null; for (const g of gone) if (o.read) delete o.read[g.id]; }
  freeActors(gone); G.feedVer = (G.feedVer || 0) + 1; UI.dirty = true; UI.msg('已清除 ' + gone.length + ' 位站樁英雄', 'item');
}
function pracSetDiff(v) { S.pdiff = v; for (const a of G.actors) if (!a.isPlayer && !a.remote && !a.dummy) { a.dix = v; a.typing = null; a.tgt = null; } saveS(); }
function pracChangeHero(idx) {
  const p = G.player; if (!p) return; S.outfit = idx; p.outfit = idx; p.av = createAvatar(idx); resetSkillState(p); p.skCd = 0; p.fake = null; p.chg = null; p.chant = null;
  const nog = GKEY_HEROES.includes(idx); G.slots.noG = nog; if (nog) G.slots[1] = null; G.typed = ''; drawPlate(p); UI.dirty = true; saveS();
}

/* ===== 迪Decade：假面變身；瞬Soom：無影瞬蹤 ===== */
const DECADE_IDX = OUTFITS.findIndex(o => o.key === 'decade');
function startDecade(a, idx) {
  if (!skOn() || !a.alive || a.chant || a.decForm != null || (a.skCd || 0) > 0 || a.av.outfitIdx !== DECADE_IDX) return false;
  idx |= 0; if (idx === DECADE_IDX || !OUTFITS[idx] || OUTFITS[idx].hidden) return false;
  a.chant = { k: 'dec', t: 1, idx }; skMsg(a, '發動【假面變身】！準備變身為 ' + OUTFITS[idx].label); puffFx(a); if (a.isPlayer || a === G.view) Sfx.henshin(); return true;
}
function setForm(a, idx) { a.av = createAvatar(idx); a.outfit = idx; const nog = GKEY_HEROES.includes(idx); if (a.slots) a.slots.noG = nog; if (a.isPlayer) { G.slots.noG = nog; if (nog) G.slots[1] = null; UI.dirty = true; } }
function decadeBecome(a, idx) {
  if (!a.alive || !OUTFITS[idx]) return; setForm(a, idx); a.decForm = idx; resetSkillState(a); a.decForm = idx; a.skCd = 0; puffFx(a); puffFx(a); skMsg(a, '變身完成：【' + OUTFITS[idx].label + '】！');
}
function decadeShatter(v, k) {
  const O = v.av.outfit, cols = [O.gen ? O.gen.top : '#888', O.gen ? O.gen.top2 : '#ccc', O.gen ? O.gen.pants : '#444', O.skin || '#ddd']; const rgb2 = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  for (let i = 0; i < 18; i++) G.fx.push({ k: 'shard', x: v.x, y: v.y + .3 + rand(0, 1.5), z: v.z, vx: rand(-3, 3), vz: rand(-3, 3), vy: rand(1.5, 5), t: 0, d: 3.2, col: rgb2(cols[i % cols.length] || '#888'), g: v.y });
  const lbl = (OUTFITS[v.decForm] || OUTFITS[v.av.outfitIdx] || {}).label || '變身英雄'; /* av.outfit 是組好的模型資料，沒有 label */ setForm(v, DECADE_IDX); v.decForm = null; resetSkillState(v); v.skCd = 30; v.protect = Math.max(v.protect, 1.2); assignNumber(v);
  for (const o of G.actors) { if (o.read) o.read[v.id] = 0; if (o.typing && o.typing.target === v) o.typing = null; }
  const m = v.name + ' 的變身英雄【' + lbl + '】被擊碎！變回迪並免除死亡（冷卻 30 秒）'; UI.msg(m, 'item'); netMsg(m, 'item'); if (v.isPlayer || k.isPlayer) Sfx.glass && Sfx.glass();
}
function soomWarp(a) {
  const foes = G.actors.filter(o => o !== a && o.alive && enemyOf(a, o)); if (!foes.length) { a.skCd = 3; if (a.isPlayer) UI.msg('場上沒有敵人可瞬移', 'bad'); return; }
  let t = null, bd = -1; for (const o of foes) { const d = Math.hypot(o.x - a.x, o.z - a.z); if (d > bd) { bd = d; t = o; } }
  const f = FWD(t.yaw); let px = t.x - f[0], pz = t.z - f[1];
  for (const d of [1, .8, .6, 1.3, .45]) { const q = { x: t.x - f[0] * d, y: t.y, z: t.z - f[1] * d }; collideH(q); if (Math.hypot(q.x - t.x, q.z - t.z) > .3) { px = q.x; pz = q.z; break; } }
  puffFx(a); a.x = px; a.z = pz; a.y = t.y; a.vx = a.vz = a.vy = 0; a.yaw = t.yaw; puffFx(a); a.soomT = 20; a.soomTgt = t;
  if (a.isPlayer) { G.typed = ''; UI.dirty = true; Sfx.tone(300, .25, 'sine', .15, 900); } else if (a.remote) { a.tpq = { id: (a.tpq ? a.tpq.id : 0) + 1, x: px, y: a.y, z: pz, yaw: a.yaw }; a.net = null; }
  skMsg(a, '【無影瞬蹤】瞬移到 ' + t.name + ' 背後！');
}
function soomTick(a, dt) {
  if (!(a.soomT > 0)) return; a.soomT -= dt; const t = a.soomTgt; if (!t || !t.alive || !a.alive) { a.soomT = 0; return; }
  const dx = a.x - t.x, dz = a.z - t.z, d = Math.hypot(dx, dz) || 1, f = FWD(t.yaw);
  if (d < 40 && (f[0] * dx + f[1] * dz) / d > .55 && los(t.x, t.y + 1.62, t.z, a.x, a.y + 1.5, a.z)) { a.skCd = 0; a.soomT = 0; skMsg(a, '【無影瞬蹤】進入 ' + t.name + ' 的視野，技能立即刷新！'); }
}
function castSkill(a) {
  if (!skOn() || !a || !a.alive || G.state !== 'playing' || G.countdown > 0) return false;
  const base = SKILL_OF[a.av.outfitIdx]; if (!base) return false;
  if (base === 'steal') {
    if (a.stolen) { const k = a.stolen; a.stolen = null; return runSkill(a, k, false); }
    if (a.armed) return false; a.armed = true; skMsg(a, '發動【命運拷貝】！等待竊取下一個擊殺對象的技能'); (a.kp || (a.kp = {})).R = G.time + .5; if (a.isPlayer) Sfx.skill(); return true;
  }
  if (a.ctrlT > 0 && isStunBy(a.ctrlBy)) return false;
  if (SKILL_OF[a.av.outfitIdx] === 'vocal') return false; // 聲波咒術由「按住 R」的語音模組處理
  if (base === 'decade') { if ((a.skCd || 0) > 0 || a.chant) return false; if (a.isPlayer || a.remote) return false; const pool = VIS_OUTFITS.filter(i => i !== DECADE_IDX && !OUTFITS[i].hidden && i !== 39); return startDecade(a, pick(pool)); }
  if (base === 'revert') { if (!(a.windowT > 0) || a.chant || !a.revert) return false; }
  else if (a.chant) return false;
  if ((a.skCd || 0) > 0) return false;
  return runSkill(a, base, true);
}
function runSkill(a, k, useCd) {
  if (k === 'cloak' && a.fake) return false; if (useCd) a.skCd = (k === 'cloak' ? 0 : SKILLS[k].cd) + (k === 'dack' ? DACK_T : k === 'nox' ? 31.5 : k === 'rel' ? REL_WARN + REL_DUR : 0);
  if (CHANT[k]) { a.chant = { k, t: CHANT[k] }; skMsg(a, '開始吟唱【' + SKILLS[k].name + '】…'); (a.kp || (a.kp = {})).R = G.time + .5; if (a.isPlayer || a === G.view) Sfx.skill(); return true; }
  if (k === 'rev') { G.sk.rev = { t: 7, by: a, id: ++G.skId }; skMsg(a, '發動【顛倒乾坤】！其他人的移動方向反轉 7 秒'); }
  else if (k === 'scr') { G.sk.scr = { t: 0, by: a, id: ++G.skId }; skMsg(a, '發動【紫電干擾】！其他人的數字鍵錯亂 5 秒'); }
  else if (k === 'math') { // 精算師：全場改以「數字總和」擊殺，輸入欄縮成兩位數
    G.sk.math = { t: SKILLS.math.t, by: a };
    for (const o of G.actors) { o.typing = null; o.read = {}; }
    if (G.player) { G.typed = ''; UI.dirty = true; }
    skMsg(a, '發動【精算師】！20 秒內全場改成「輸入對方號碼的總和」（兩位數）');
  }
  else if (k === 'radar') { a.rdT = SKILLS.radar.t; a.blind = 0; a.inkT = 0; skMsg(a, '發動【紅野掃視】！5 公尺內的隱形敵人現形，8 秒內免疫視線干擾'); }
  else if (k === 'ink') { G.sk.ink = { t: 3, by: a, id: ++G.skId }; for (const o of G.actors) if (o !== a && o.alive && !o.isPlayer && !o.remote && !immune(o)) { o.blind = Math.max(o.blind, 3); o.typing = null; } skMsg(a, '發動【烏賊戲法】！其他人的視野被墨汁遮住'); }
  else if (k === 'eagle') { G.sk.eagle = { t: 7, by: a }; skMsg(a, '發動【靶靶命中】！所有號碼牌轉向放大'); }
  else if (k === 'lydia') { puffFx(a); a.cloak = true; a.cloakE = 0; if (a.isPlayer) UI.msg('隱身 5 秒（擊殺可延長，輸錯號碼會現形）', 'item'); }
  else if (k === 'mind') { let n = 0; for (const o of G.actors) { if (o === a || !o.alive) continue; if (Math.hypot(o.x - a.x, o.z - a.z) <= 3 && !immune(o)) { o.ctrlT = 3.5; o.ctrlBy = a; o.typing = null; n++; } } skMsg(a, '發動【心靈控制】！' + (n ? n + ' 人被控制' : '範圍內無人')); }
  else if (k === 'cloak') {
    puffFx(a); let best = null, bd = 1e9; const fx = FWD(a.yaw);
    for (const o of G.actors) { if (o === a || !o.alive || o.fake) continue; const dx = o.x - a.x, dz = o.z - a.z, d = Math.hypot(dx, dz) || 1, front = (dx * fx[0] + dz * fx[1]) / d; const sc = d + (front > .3 && los(a.x, a.y + 1.6, a.z, o.x, o.y + 1.65, o.z) ? 0 : 40); if (sc < bd) { bd = sc; best = o; } }
    if (best) { a.fake = best.number; a.fakeT = 20; a.fakeOf = best; drawPlate(a); if (a.isPlayer) UI.msg('已偽裝成 ' + best.name + ' 的號碼', 'item'); } else a.skCd = 3;
  }
  else if (k === 'dack') { a.dackE = 0; skMsg(a, '發動【生化操作】！戴上透視鏡，濃霧即將噴發'); }
  else if (k === 'charge') startCharge(a, true, 'derek');
  else if (k === 'quick') startCharge(a, true, 'quick');
  else if (k === 'ange') angeCast(a);
  else if (k === 'ward') { a.wdT = 10; a.wd = true; skMsg(a, '發動【警戒結界】！10 秒內範圍內的敵人被壓制'); }
  else if (k === 'soom') { skMsg(a, '發動【無影瞬蹤】！紫色光芒匯聚中…'); }
  else if (k === 'medi') { // 全場停滯 3 秒：連半空中的人也定格
    G.sk.frz = { t: 3, by: a };
    for (const o of G.actors) { o.typing = null; o.chg = null; if (o.isPlayer) { G.typed = ''; UI.dirty = true; } }
    Sfx.tone(180, .5, 'sine', .14, 90); UI.shake && UI.shake();
    skMsg(a, '發動【暫時的休止符】！全場動作停滯 3 秒');
  }
  else if (k === 'mirror') { cloneSpawn(a, 'mirror'); skMsg(a, '發動【鏡像混亂】！留下一個同號碼的分身，本體換上新號碼'); }
  else if (k === 'decoy') { cloneSpawn(a, 'decoy'); skMsg(a, '發動【影子突進】！替身朝前方奔去，本體換上新號碼'); }
  else if (k === 'lian') { a.fdT = 3; a.protect = Math.max(a.protect, 3.05); a.frz = Math.max(a.frz || 0, 3); a.typing = null; a.chg = null; if (a.isPlayer) { G.lock = 3; G.typed = ''; UI.dirty = true; } else if (a.remote) a.ntf = { id: (a.ntf ? a.ntf.id : 0) + 1, t: '#LK3', s: 0 }; skMsg(a, '發動【死胡同】！假裝被擊殺倒下 3 秒'); }
  else if (k === 'mini') { a.miniT = 8; skMsg(a, '發動【超級縮小】！身形縮小，移動速度提升 8 秒'); }
  else if (k === 'voodoo') { a.vdT = 5; skMsg(a, '發動【' + SKILLS[k].name + '】！接下來 5 秒內的擊殺與被擊殺將觸發反制效果'); }
  else if (k === 'enigma') { let n, L = G.codeLen || (a.number ? a.number.length : 4); do { n = String(randi(Math.pow(10, L - 1), Math.pow(10, L) - 1)); } while (G.actors.some(o => o.number === n || o.fake === n)); a.enFake = n; a.enT = 5; a.enTick = 0; skMsg(a, '發動【亂碼術】！5 秒內號碼會在真假兩組之間隨機跳動'); }
  else if (k === 'frost') { G.zones.push({ k: 'ice', x: a.x, z: a.z, r: 5, t: 6, by: a }); skMsg(a, '發動【冰封領域】！腳下展開 6 秒冰面'); }
  else if (k === 'beacon') { G.sk.beacon = { t: 8, by: a }; skMsg(a, '發動【通天視野】！敵人頭頂射出紅光柱 8 秒'); }
  else if (k === 'drum') { let n = 0; for (const o of G.actors) { if (!o.alive || (o !== a && (enemyOf(a, o) || Math.hypot(o.x - a.x, o.z - a.z) > 12))) continue; o.drumT = 8; n++; } skMsg(a, '發動【戰鼓鼓舞】！' + n + ' 人移動速度 +45% 8 秒'); }
  else if (k === 'guard') { G.sk.guard = { t: 6, by: a }; skMsg(a, '發動【替身契約】！6 秒內我方受到的輸入攻擊由 ' + a.name + ' 承擔'); }
  else if (k === 'peace') { endAllSkills(); G.sk.ban = { t: 5, by: a }; skMsg(a, '發動【停戰宣告】！全場英雄技能被封印 5 秒'); }
  else if (k === 'rel') { G.sk.rel = { t: 0, by: a, id: ++G.skId }; skMsg(a, '發動【相對論】！警笛響起，2 秒後其他人的操作左右互換 20 秒'); }
  else if (k === 'nox') { G.sk.night = { e: 0, by: a }; skMsg(a, '發動【夜間戰術】！黑雲籠罩全場'); }
  else { a.shieldT = 6; if (a.isPlayer) UI.msg('護盾展開！6 秒內擋下一次攻擊', 'item'); }
  (a.kp || (a.kp = {})).R = G.time + .5; if (a.isPlayer || a === G.view) Sfx.skill(); return true;
}
function castSkillPlayer() { const p = G.player; if (!p || G.demo || G.state !== 'playing') return; if (p.av.outfitIdx === DECADE_IDX && skOn()) { if ((p.skCd || 0) > 0 || !p.alive || p.chant || p.ctrlT > 0) { if ((p.skCd || 0) > 0 && p.alive) UI.msg('假面變身冷卻中：' + Math.ceil(p.skCd) + ' 秒', 'bad'); return; } UI.openDecade(); return; } if (G.netClient) { if ((p.skCd || 0) <= 0 && p.alive && p.ctrlT <= 0) { netAct(['s']); p.skCd = 0.01; if (p.av.outfitIdx === 18) startCharge(p, false, 'derek'); else if (p.av.outfitIdx === 26) startCharge(p, false, 'quick'); } return; } castSkill(p); UI.dirty = true; }
function skTick(dt) {
  if (G.sk.ink.t > 0) G.sk.ink.t -= dt; if (G.sk.eagle.t > 0) G.sk.eagle.t -= dt; if (G.sk.quake.t > 0) G.sk.quake.t -= dt;
  if (G.sk.night.by) { G.sk.night.e += dt; if (G.sk.night.e >= 31.5 || !G.sk.night.by.alive) G.sk.night.by = null; }
  { let lead = null, mx = 1; if (G.mode === 'dm') { for (const a of G.actors) { if (a.kills > mx) { mx = a.kills; lead = a; } else if (a.kills === mx && lead) lead = null; } } G.bountyId = lead && lead.kills >= 2 ? lead : null; }
  if (G.mode === 'hunt') { const hs = G.actors.filter(a => a.isPlayer || a.remote).sort((x, y) => (y.score || 0) - (x.score || 0)); hs.forEach((a, i) => { a.boost = hs.length >= 2 && (i + 1) > hs.length / 2; }); }
  for (const a of G.actors) {
    if (a.boost && a.skCd > 0) a.skCd = Math.max(0, a.skCd - dt);
    if (a.dackE >= 0) { a.dackE += dt; if (a.dackE > DACK_T || !a.alive) a.dackE = -1; }
    a.ctrlT = Math.max(0, (a.ctrlT || 0) - dt); a.cleanFx = Math.max(0, (a.cleanFx || 0) - dt);
    if (isOut(a, 11) && a.alive) { a.cleanT = (a.cleanT ?? 2) - dt; if (a.cleanT <= 0) { a.cleanT = 2; a.cleanW = .5; cleanse(a); } else if ((a.cleanW || 0) > 0) { a.cleanW -= dt; cleanse(a, true); } } else a.cleanW = 0;
    if (a.chg) chargeTick(a, dt);
    if (a.web) webTick(a, dt);
    if (a.frz > 0) a.frz -= dt; if ((a.windowT || 0) > 0) a.windowT -= dt;
    soomTick(a, dt); if (a.miniT > 0) a.miniT -= dt; if (a.chamT > 0) a.chamT -= dt; if (a.fdT > 0) a.fdT -= dt; if (a.vdT > 0) a.vdT -= dt; if (a.enT > 0) { a.enT -= dt; a.enTick -= dt; if (a.enTick <= 0 || a.enT <= 0) { a.enTick = .5; const sh = (a.enT > 0 && a.alive && Math.random() < .5) ? a.enFake : null; if (sh !== a.enShow) { a.enShow = sh; drawPlate(a); } } } else if (a.enShow) { a.enShow = null; drawPlate(a); } if (a.vdHold > 0) { a.vdHold -= dt; if (a.vdHold <= 0) { a.vdHold = 0; if (a.alive) assignNumber(a); } } if (a.vdShowAt !== undefined && a.alive && G.time >= a.vdShowAt) vdShow(a);
    if (a.wdT > 0) { a.wdT -= dt; a.wd = a.wdT > 0 && a.alive; } else a.wd = false; if (a.drumT > 0) a.drumT -= dt; if (a.freeEn > 0) a.freeEn -= dt;
    if (G.pracCdr && a.isPlayer) a.skCd = 0;
    a.wdHit = wardenAffects(a); a.slowM = a.wdHit ? .5 : 1; a.spdM = a.slowM * (a.drumT > 0 ? 1.45 : 1) * (a.miniT > 0 ? 1.7 : 1); a.icy = iceAffects(a);
    if (isOut(a, 30) && a.alive) { // 隱匿：站定滿 2 秒原地隱形；一移動，0.5 秒後現形
      const mv = Math.hypot(a.x - (a._gx ?? a.x), a.z - (a._gz ?? a.z)) / Math.max(dt, .001) > .5; a._gx = a.x; a._gz = a.z;
      a.stillT = mv ? 0 : (a.stillT || 0) + dt;
      if (a.stillT > 2) { a.gdInv = true; a.gdFade = 0; } else if (mv) { a.gdFade = (a.gdFade || 0) + dt; if (a.gdFade >= .5) a.gdInv = false; }
    } else { a.gdInv = false; a.gdFade = 0; }
    if (isOut(a, 5) && a.alive) { // 疾風之速：每跑滿 3 公尺就隱形 0.3 秒
      a.mkD = (a.mkD || 0) + Math.hypot(a.x - (a._mx ?? a.x), a.z - (a._mz ?? a.z)); a._mx = a.x; a._mz = a.z;
      if (a.mkD >= 3) { a.mkD = 0; a.mkT = .3; }
      if ((a.mkT || 0) > 0) a.mkT -= dt;
    } else { a.mkT = 0; a.mkD = 0; }
    if (a.av && a.av.outfitIdx === 34 && a.alive) { if (!a.amInit) { a.amInit = 1; a.amulet = true; a.amT = 30; } // 對局一開始就直接持有一道護符
      else if (!a.amulet) { a.amT += dt; if (a.amT >= 30) { a.amulet = true; a.amT = 30; if (a.isPlayer) UI.msg('號碼護符已生成！', 'item'); } } } else if (!(a.av && a.av.outfitIdx === 34)) a.amulet = false;
    if ((a.imm || 0) > 0) { a.imm -= dt; cleanse(a, true); }
    if (a.chant) { if (!a.alive) a.chant = null; else { a.chant.t -= dt; if (a.chant.t <= 0) { const ch = a.chant, kk = ch.k; a.chant = null; finishChant(a, kk, ch); } } }
    if (a.fk) { a.fk.t -= dt; if (a.fk.t <= 0) { const f = a.fk; a.fk = null; if (a.isPlayer) { G.typed = ''; UI.dirty = true; } if (a.alive && f.target.alive && f.target.number === f.num && enemyOf(a, f.target) && f.target.protect <= 0) eliminate(a, f.target); else if (a.isPlayer) UI.msg('致命相機：目標已移動，未能擊殺', 'bad'); } }
    if (isOut(a, 19) && a.alive) {
      if (a.wkPre > 0) { a.wkPre -= dt; if (a.wkPre <= 0) { a.wkT = 6; if (a.isPlayer) UI.msg('如來隱身！6 秒', 'item'); } }
      else if (a.wkT > 0) { a.wkT -= dt; if (a.wkT <= 0) { a.wkT = 0; a.skCd = 10; } }
    } else { a.wkT = 0; a.wkPre = 0; }
    const og = a.remote ? (a.y - groundAt(a.x, a.z, a.y + .1) < .06) : a.onGround;
    { const vy = a.remote ? (a.y - (a._py ?? a.y)) / Math.max(dt, .001) : a.vy; a._py = a.y; if (a._og && !og) { a.rayJ = vy > 2.2; a.airT = 0; } if (a.rayJ) { if (og && a.airT > .06) a.rayJ = false; else a.airT = (a.airT || 0) + dt; } a._og = og; }
    if (a.cloak) { a.cloakE += dt; if (a.cloakE >= 5 || !a.alive) a.cloak = false; }
    const ray = isOut(a, 8) && a.rayJ, ly = a.cloak && !(a.cloakE >= 1.5 && (a.cloakE % 1.5) < .1);
    if ((a.rdT || 0) > 0) { a.rdT -= dt; a.blind = 0; if (a.rdT < 0) a.rdT = 0; }
    a.lizard = isOut(a, 58); a.noclip = isOut(a, 59); a.climb = a.lizard || isWeb(a); /* 壁虎與牽絲都能貼牆攀爬 */
    if (a.climb) { // 壁虎／牽絲：貼牆攀爬（只有真人玩家會爬，電腦玩家維持一般移動）；壁虎另外在貼牆 0.5 秒後淡出隱形
      const touch = a.alive && G.time - (a.wallT || 0) < .15;
      if (a.isPlayer || a.remote) { if ((a.wallOff || 0) > 0) { a.wallOff -= dt; a.onWall = false; } else { if (touch && !a.onWall) a.onWall = true; if (a.onWall && !touch) a.onWall = false; } } /* 彈離牆面後的 0.4 秒內不會馬上又黏回去 */
      if (touch) a.lzCling = (a.lzCling || 0) + dt; else a.lzCling = 0;
      if (a.lizard) { a.lzFade = touch ? clamp((a.lzCling - .5) / .3, 0, 1) : Math.max(0, (a.lzFade || 0) - dt / .3); a.lzInv = a.lzFade >= 1; }
      else { a.lzFade = 0; a.lzInv = false; }
    } else { a.onWall = false; a.lzFade = 0; a.lzInv = false; }
    if (isOut(a, 56)) simpleTick(a, dt); else { a.spT = 0; a.spTgt = null; a.spBuff = 0; a.spCd = 0; }
    a.runFree = isOut(a, 60) && G.actors.some(o => o !== a && o.alive && enemyOf(a, o) && Math.hypot(o.x - a.x, o.z - a.z) <= 10); // 作戰軍官：10 公尺內有敵人就不耗跑步能量
    a.invis = a.alive && (ray || ly || a.wkT > 0 || a.gdInv || (a.mkT || 0) > 0 || a.lzInv) && !radarLit(a); // 被無人機照到就現形
  }
  for (const a of G.actors) { if (a.fake) { a.fakeT -= dt; if (a.fakeT <= 0 || !a.alive || (a.fakeOf && (!a.fakeOf.alive || a.fakeOf.number !== a.fake))) uncloak(a, a.alive && !!a.fakeOf); } if (!a.wdHit) a.skCd = Math.max(0, (a.skCd || 0) - dt); a.shieldT = Math.max(0, (a.shieldT || 0) - dt); if (a.say) { a.say.t -= dt; if (a.say.t <= 0) a.say = null; } }
  if (G.sk.rel.t >= 0) { G.sk.rel.t += dt; if (G.sk.rel.t >= REL_WARN + REL_DUR) G.sk.rel.t = -1; }
  for (const z of G.zones) if (z.k === 'peace' && z.by) { if (z.by.alive) { z.x = z.by.x; z.z = z.by.z; } else z.t = 0; }
  for (let i = G.zones.length - 1; i >= 0; i--) { G.zones[i].t -= dt; if (G.zones[i].t <= 0) G.zones.splice(i, 1); } if (G.sk.beacon.t > 0) G.sk.beacon.t -= dt; if (G.sk.guard.t > 0) G.sk.guard.t -= dt;
  if (G.sk.neg.t >= 0) { G.sk.neg.t -= dt; if (G.sk.neg.t <= 0) G.sk.neg.t = -1; } if (G.sk.ban.t > 0) G.sk.ban.t -= dt;
  if (G.sk.math.t > 0) { // 精算師：倒數結束時把大家的輸入清掉，避免兩位數殘留
    G.sk.math.t -= dt;
    if (G.sk.math.t <= 0) { G.sk.math.t = 0; for (const o of G.actors) { o.typing = null; o.read = {}; } if (G.player) { G.typed = ''; UI.dirty = true; } UI.msg('【精算師】結束，擊殺方式恢復正常', 'item'); }
  }
  if (G.sk.frz.t > 0) { // 暫時的休止符：全場停滯（含滯空）
    G.sk.frz.t -= dt;
    for (const o of G.actors) { o.frz = Math.max(o.frz || 0, .12); o.vx = 0; o.vz = 0; o.vy = 0; }
    if (G.player) { G.lock = Math.max(G.lock, .12); G.lockSk = true; G.typed = ''; }
    if (G.sk.frz.t <= 0) { G.sk.frz.t = 0; for (const o of G.actors) o.frz = 0; if (G.player) G.lock = 0; }
  } if (G.sk.gis.t > 0) { G.sk.gis.t -= dt; if (G.sk.gis.t <= 0) gisEnd(); }
  if (G.sk.rev.t > 0) G.sk.rev.t -= dt; if (G.sk.scr.t >= 0) { G.sk.scr.t += dt; if (G.sk.scr.t >= SCR_TOTAL) G.sk.scr.t = -1; }
}
function blockHit(att, t, nm) {
  t.shieldT = 0; t.say = { txt: pick(['哼，沒那麼容易！', '擋住囉～換新號碼！', '想讀我？再練練吧！', '嘿嘿，這就換掉！']), t: 1.5 };
  assignNumber(t); t.protect = Math.max(t.protect, .4); t.read = {};
  for (const o of G.actors) { if (o.read) o.read[t.id] = 0; if (o.typing && o.typing.target === t) o.typing = null; }
  const m = t.name + ' 的' + (nm || '護盾') + '擋下了 ' + att.name + ' 的攻擊！'; UI.msg(m, att.isPlayer ? 'bad' : 'item'); netMsg(m, 'item'); if (att.isPlayer) Sfx.wrong();
}
function botSkill(b, dt) {
  if (!skOn()) return; if (!b.alive || G.countdown > 0 || G.state !== 'playing') return; const k = SKILL_OF[b.av.outfitIdx]; if (k !== 'steal' && (b.skCd || 0) > 0) return;
  if (!k) return; if (k === 'steal') { if (b.stolen) { if (Math.random() < dt * .06) castSkill(b); } else if (!b.armed && Math.random() < dt * .2) castSkill(b); return; } if (k === 'charge') { let t = b.tgt; if (t && t.alive && !t.invis && enemyOf(b, t) && Math.hypot(t.x - b.x, t.z - b.z) < 3.4 && Math.random() < dt * 4) castSkill(b); } else if (k === 'shield') { if (b.threatT > 0 && Math.random() < dt * 2.5) castSkill(b); } else if (Math.random() < dt * .035) castSkill(b);
}
const STREAK_PTS = [3, 5, 7, 10, 15], STREAK_TXT = ['', '二連殺', '三連殺', '四連殺', '五連殺'];
function enemyOf(a, o) { return o !== a && o.alive && (isDM() || o.team !== a.team); }

/* ---------- 物理 ---------- */
const edgeBox = b => { const bb = World.bounds; return !!bb && (b.x0 <= bb.x0 + .8 || b.x1 >= bb.x1 - .8 || b.z0 <= bb.z0 + .8 || b.z1 >= bb.z1 - .8); }; // 是不是場地最外圍的牆
function collideH(a) {
  if (a.noclip) { const bb = World.bounds; if (bb) { a.x = clamp(a.x, bb.x0 + .5, bb.x1 - .5); a.z = clamp(a.z, bb.z0 + .5, bb.z1 - .5); } return; } // 鬼影：穿過所有障礙物，只被場地外牆擋住
  const B = World.boxes, r = RAD;
  for (let i = 0; i < B.length; i++) {
    const b = B[i];
    if (b.nc || a.y + STEP >= b.y1 || a.y + 1.7 <= b.y0) continue;
    if (a.x + r <= b.x0 || a.x - r >= b.x1 || a.z + r <= b.z0 || a.z - r >= b.z1) continue;
    const cx = clamp(a.x, b.x0, b.x1), cz = clamp(a.z, b.z0, b.z1), dx = a.x - cx, dz = a.z - cz, d2 = dx * dx + dz * dz;
    if (dx === 0 && dz === 0) {
      const l = a.x - b.x0, rr = b.x1 - a.x, t = a.z - b.z0, bt = b.z1 - a.z, m = Math.min(l, rr, t, bt);
      if (m === l) a.x = b.x0 - r; else if (m === rr) a.x = b.x1 + r; else if (m === t) a.z = b.z0 - r; else a.z = b.z1 + r;
      if (a.climb) { a.wallN = [m === l ? -1 : m === rr ? 1 : 0, m === t ? -1 : m === bt ? 1 : 0]; a.wallT = G.time; a.wallTop = b.y1; a.wallEdge = edgeBox(b); }
    } else if (d2 < r * r) { const d = Math.sqrt(d2) || 1e-4, p = (r - d) / d; a.x += dx * p; a.z += dz * p; if (a.climb) { a.wallN = [dx / d, dz / d]; a.wallT = G.time; a.wallTop = b.y1; a.wallEdge = edgeBox(b); } } // 壁虎：記下貼到的牆面與它的高度
  }
}
function groundAt(x, z, y, rr, noBox) {
  let g = 0; const B = World.boxes, r = rr === undefined ? RAD * .75 : rr;
  if (!noBox) for (let i = 0; i < B.length; i++) { const b = B[i]; if (b.nc || b.y1 > y + STEP + 1e-4 || b.y1 <= g) continue; if (x + r > b.x0 && x - r < b.x1 && z + r > b.z0 && z - r < b.z1) g = b.y1; }
  const RP = World.ramps;
  for (let i = 0; i < RP.length; i++) { const q = RP[i]; if (x + r > q.x0 && x - r < q.x1 && z + r > q.z0 && z - r < q.z1) { const h = q.h(clamp(x, q.x0, q.x1), clamp(z, q.z0, q.z1)); if (h <= y + STEP + 1e-4 && h > g) g = h; } }
  return g;
}
function moveActor(a, dt) {
  const mm = a.spdM || 1, dx = a.vx * dt * mm, dz = a.vz * dt * mm, n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / .1));
  for (let i = 0; i < n; i++) {
    a.x += dx / n; collideH(a); a.z += dz / n; collideH(a);
    const g0 = groundAt(a.x, a.z, a.y, undefined, a.noclip); if (g0 > a.y && g0 - a.y <= STEP + .001) a.y = g0;
  }
  if (frozenAll() || a.onWall) { a.vy = 0; } else { a.vy -= GRAV * ((World.cur && World.cur.gravK) || 1) * dt; a.y += a.vy * dt; } // 壁虎貼牆時不受重力
  const g = groundAt(a.x, a.z, a.y, undefined, a.noclip); a.gy = g;
  if (a.y <= g + .001 && !a.onWall) { a.y = g; a.vy = 0; a.onGround = true; } else a.onGround = false;
  if (a.onGround && World.ramps.length) { const rp = World.rampAt(a.x, a.z, a.y, .12); if (rp && rp.belt) { a.x += rp.dir[0] * rp.belt * dt; a.z += rp.dir[1] * rp.belt * dt; collideH(a); } }
}
/* ---------- 視線 ---------- */
function los(ax, ay, az, bx, by, bz) {
  const dx = bx - ax, dy = by - ay, dz = bz - az, B = World.boxes;
  for (let i = 0; i < B.length; i++) {
    const b = B[i]; if (!b.see) continue;
    let t0 = 0, t1 = 1;
    if (Math.abs(dx) < 1e-9) { if (ax < b.x0 || ax > b.x1) continue; } else { let p = (b.x0 - ax) / dx, q = (b.x1 - ax) / dx; if (p > q) { const t = p; p = q; q = t; } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) continue; }
    if (Math.abs(dy) < 1e-9) { if (ay < b.y0 || ay > b.y1) continue; } else { let p = (b.y0 - ay) / dy, q = (b.y1 - ay) / dy; if (p > q) { const t = p; p = q; q = t; } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) continue; }
    if (Math.abs(dz) < 1e-9) { if (az < b.z0 || az > b.z1) continue; } else { let p = (b.z0 - az) / dz, q = (b.z1 - az) / dz; if (p > q) { const t = p; p = q; q = t; } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) continue; }
    return false;
  }
  for (const s of G.smokes) {
    if (s.r < .6) continue;
    const sx = s.x, sy = s.y + 1.4, sz = s.z, l2 = dx * dx + dy * dy + dz * dz || 1;
    let t = ((sx - ax) * dx + (sy - ay) * dy + (sz - az) * dz) / l2; t = clamp(t, 0, 1);
    const cx = ax + dx * t - sx, cy = ay + dy * t - sy, cz = az + dz * t - sz, rr = s.r * .82;
    if (cx * cx + cy * cy + cz * cz < rr * rr) return false;
  }
  return true;
}

/* ---------- 牽絲Arachne：蛛絲軌跡 ---------- */
const WEB_IDX = 61, WEB_R = 25, WEB_ZIP = 26, WEB_BSPD = 46;
const WEB_SK = { name: '蛛絲軌跡', ico: '🕸', cd: 0 }; /* 牽絲是被動技，但手機版要有一顆按鍵可以按 */
const isWeb = a => isOut(a, WEB_IDX);
function webAim(a) { // 以畫面中心的白點（準心）為發射方向
  const c = (a.isPlayer && R.cam) ? R.cam : a, pit = c.pitch || 0, cp = Math.cos(pit);
  return [-Math.sin(c.yaw) * cp, Math.sin(pit), -Math.cos(c.yaw) * cp];
}
function webSolid(b) { return !(b.nc || b.collide === false || b.aw); }
function webRay(ox, oy, oz, d, maxT) { // 射線對場景方塊：回傳最近的命中距離，沒打到回傳 -1
  const B = World.boxes, O = [ox, oy, oz]; let best = maxT;
  for (let i = 0; i < B.length; i++) {
    const b = B[i]; if (!webSolid(b)) continue;
    const lo = [b.x0, b.y0, b.z0], hi = [b.x1, b.y1, b.z1];
    let t0 = 0, t1 = best, ok = true;
    for (let k = 0; k < 3; k++) {
      if (Math.abs(d[k]) < 1e-9) { if (O[k] < lo[k] || O[k] > hi[k]) { ok = false; break; } continue; }
      let p = (lo[k] - O[k]) / d[k], q = (hi[k] - O[k]) / d[k]; if (p > q) { const t = p; p = q; q = t; }
      if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) { ok = false; break; }
    }
    if (ok && t0 > .35 && t0 < best) best = t0;
  }
  return best < maxT ? best : -1;
}
function webEnemy(a, d, maxT) { // 射線上最近的敵方英雄
  let bo = null, bt = maxT; const ox = a.x, oy = a.y + 1.42, oz = a.z;
  for (const o of G.actors) {
    if (o === a || !o.alive || !enemyOf(a, o) || o.invis) continue;
    const px = o.x - ox, py = o.y + 1.05 - oy, pz = o.z - oz, t = px * d[0] + py * d[1] + pz * d[2];
    if (t < .6 || t > bt) continue;
    const cx = px - d[0] * t, cy = py - d[1] * t, cz = pz - d[2] * t;
    if (Math.hypot(cx, cy, cz) > .95) continue;
    bt = t; bo = o;
  }
  return bo ? { o: bo, t: bt } : null;
}
function webFire(a, d, twin) {
  if (!a || !a.alive || !isWeb(a) || (a.ctrlT || 0) > 0 || (a.frz || 0) > 0 || frozenAll()) return;
  const ox = a.x, oy = a.y + 1.42, oz = a.z;
  if (twin) { // 兩發絲彈
    const rl = Math.hypot(d[0], d[2]) || 1, rx = -d[2] / rl, rz = d[0] / rl;
    for (const sg of [-1, 1]) G.webs.push({ x: ox + d[0] * .6 + rx * sg * .16, y: oy + d[1] * .6, z: oz + d[2] * .6 + rz * sg * .16, vx: d[0] * WEB_BSPD, vy: d[1] * WEB_BSPD, vz: d[2] * WEB_BSPD, t: 0, sp: 0, owner: a });
    if (a.isPlayer) Sfx.noise(.16, .09, 2600, 0, true);
    return;
  }
  const wt = webRay(ox, oy, oz, d, WEB_R), tg = webEnemy(a, d, wt > 0 ? wt : WEB_R);
  if (tg) { a.web = { k: 'pull', o: tg.o, t: 0 }; if (a.isPlayer) Sfx.tone(540, .12, 'triangle', .07, 300); return; }
  const ax = ox + d[0] * (wt > 0 ? wt : WEB_R), ay = oy + d[1] * (wt > 0 ? wt : WEB_R), az = oz + d[2] * (wt > 0 ? wt : WEB_R);
  a.web = { k: (wt > 0 && !a.remote) ? 'zip' : 'miss', x: ax, y: ay, z: az, t: 0 };
  if (a.isPlayer) Sfx.tone(wt > 0 ? 300 : 230, .13, 'sawtooth', .06, wt > 0 ? 680 : 150);
}
function webTick(a, dt) { // 拉人與絲線存續；拉自己的位移在 updatePlayer 裡做
  const w = a.web; if (!w) return;
  if (!a.alive || !isWeb(a)) { a.web = null; return; }
  w.t += dt;
  if (w.k === 'miss') { if (w.t > .22) a.web = null; return; }
  if (w.k === 'zip') { if (w.t > 1.4) a.web = null; return; }
  const o = w.o;
  if (!o || !o.alive) { a.web = null; return; }
  const f = FWD(a.yaw);
  if (w.t < .22) { const k = Math.min(1, dt * 10); o.x += (a.x + f[0] * 1.5 - o.x) * k; o.z += (a.z + f[1] * 1.5 - o.z) * k; o.vx = 0; o.vz = 0; return; }
  if (!G.netClient && !immune(o) && o.protect <= 0) { // 踢擊：對方往反方向一公尺、暈眩一秒並轉身面向你
    o.x = a.x + f[0] * 2.5; o.z = a.z + f[1] * 2.5; collideH(o); o.y = groundAt(o.x, o.z, o.y + .6, .3);
    o.ctrlT = 1; o.ctrlBy = a; o.typing = null; o.yaw = faceYaw(o, a); o.vx = 0; o.vz = 0;
    skMsg(a, '【蛛絲軌跡】把 ' + o.name + ' 拉過來踢暈 1 秒！');
  }
  a.chg = { kind: 'web', ph: 1, t: .12, vx: -f[0] * 6.2, vz: -f[1] * 6.2 }; // 自己後退一公尺
  if (a.isPlayer) Sfx.tone(170, .15, 'square', .08, 80);
  a.web = null;
}
function updateWebs(dt) { // 絲彈
  const B = World.boxes;
  for (let i = G.webs.length - 1; i >= 0; i--) {
    const w = G.webs[i]; w.t += dt; w.sp += dt * 11;
    if (w.t > .62 || !w.owner) { G.webs.splice(i, 1); continue; }
    const nx = w.x + w.vx * dt, ny = w.y + w.vy * dt - 2.4 * w.t * dt, nz = w.z + w.vz * dt;
    let hit = null;
    for (const o of G.actors) {
      if (o === w.owner || !o.alive || !enemyOf(w.owner, o)) continue;
      if (Math.abs(o.y + 1 - ny) > 1.3) continue;
      if (Math.hypot(o.x - nx, o.z - nz) < .72) { hit = o; break; }
    }
    if (hit) {
      if (!G.netClient && !immune(hit) && hit.protect <= 0) { hit.frz = Math.max(hit.frz || 0, 1.5); hit.typing = null; skMsg(w.owner, '【蛛絲軌跡】絲彈命中 ' + hit.name + '，定身 1.5 秒！'); }
      if (w.owner.isPlayer) Sfx.pop(.5);
      G.webs.splice(i, 1); continue;
    }
    let inb = false;
    for (let k = 0; k < B.length; k++) { const b = B[k]; if (!webSolid(b)) continue; if (nx > b.x0 && nx < b.x1 && nz > b.z0 && nz < b.z1 && ny > b.y0 && ny < b.y1) { inb = true; break; } }
    if (inb || ny < groundAt(nx, nz, ny, 0)) { G.webs.splice(i, 1); continue; }
    w.x = nx; w.y = ny; w.z = nz;
  }
}

/* ---------- 道具 ---------- */
function throwGrenade(owner, type, dx, dy, dz, spd) {
  const g = { x: owner.x + dx * .5, y: owner.y + 1.5 + dy * .5, z: owner.z + dz * .5, vx: dx * spd + owner.vx * .5, vy: dy * spd + 2.4, vz: dz * spd + owner.vz * .5, type, fuse: type === 'flash' ? 1.5 : type === 'smoke' ? 1.1 : 1.2, owner, spin: 0 };
  G.grenades.push(g); if (owner.isPlayer) Sfx.throwS();
}
function detonate(g) {
  if (g.type === 'flash') {
    Sfx.bang(1); G.fx.push({ k: 'flash', x: g.x, y: g.y + .2, z: g.z, t: 0, d: .5 });
    for (const a of G.actors) {
      if (!a.alive) continue; const eyeY = a.y + 1.6, dx = g.x - a.x, dz = g.z - a.z, dist = Math.hypot(dx, dz, g.y - eyeY);
      if (dist > 30 || !los(g.x, g.y + .2, g.z, a.x, eyeY, a.z)) continue;
      const f = FWD(a.yaw), face = (f[0] * dx + f[1] * dz) / (Math.hypot(dx, dz) || 1), k = face > -.1 ? 1 : .35, dur = clamp(4.6 * (1 - dist / 30) * k + .4, 0, 5);
      if (a.isPlayer) { G.flashT = Math.max(G.flashT, dur); G.flashMax = Math.max(G.flashMax, dur); Sfx.bang(.6); }
      else { a.blind = Math.max(a.blind, dur * .9); a.typing = null; a.read = {}; a.tgt = null; }
    }
  } else if (g.type === 'smoke') {
    Sfx.pop(1); const puffs = []; for (let k = 0; k < 9; k++) puffs.push({ ox: rand(-.6, .6), oy: rand(-.1, .7), oz: rand(-.6, .6), s: rand(1.1, 1.7), ph: rand(0, 6) });
    G.smokes.push({ x: g.x, y: g.y, z: g.z, r: .5, rMax: 5.4, t: 0, life: 16, puffs });
  } else { G.lures.push({ x: g.x, y: g.y, z: g.z, t: 0, life: 7, nt: 0 }); Sfx.pop(.4); }
}
function updateGrenades(dt) {
  const B = World.boxes;
  for (let i = G.grenades.length - 1; i >= 0; i--) {
    const g = G.grenades[i]; g.fuse -= dt; g.spin += dt * 10;
    const inBox = (x, y, z) => { for (let k = 0; k < B.length; k++) { const b = B[k]; if (x > b.x0 - .07 && x < b.x1 + .07 && z > b.z0 - .07 && z < b.z1 + .07 && y > b.y0 && y < b.y1 + .02) return true; } return false; };
    g.vy -= 18 * dt;
    g.x += g.vx * dt; if (inBox(g.x, g.y, g.z)) { g.x -= g.vx * dt; g.vx *= -.4; g.vz *= .8; }
    g.z += g.vz * dt; if (inBox(g.x, g.y, g.z)) { g.z -= g.vz * dt; g.vz *= -.4; g.vx *= .8; }
    g.y += g.vy * dt;
    const gh = groundAt(g.x, g.z, g.y, 0) + .07;
    if (g.y < gh) { g.y = gh; if (Math.abs(g.vy) > 1.8) g.vy = -g.vy * .38; else g.vy = 0; g.vx *= .86; g.vz *= .86; }
    if (g.fuse <= 0) { detonate(g); G.grenades.splice(i, 1); }
  }
  for (let i = G.smokes.length - 1; i >= 0; i--) { const s = G.smokes[i]; s.t += dt; s.r = Math.min(s.rMax, s.r + dt * 6 * (1 - s.r / (s.rMax + .5)) + dt * .5); if (s.t > s.life) G.smokes.splice(i, 1); }
  for (let i = G.lures.length - 1; i >= 0; i--) {
    const l = G.lures[i]; l.t += dt; l.nt -= dt;
    if (l.nt <= 0) {
      l.nt = .7; const p = G.player; if (p) { const d = Math.hypot(p.x - l.x, p.z - l.z); if (d < 45) Sfx.beep(clamp(1 - d / 45, .1, 1)); }
      for (const a of G.actors) if (!a.isPlayer && a.alive && Math.hypot(a.x - l.x, a.z - l.z) < 38 && a.blind <= 0) { a.lure = { x: l.x, z: l.z, t: 4 }; a.read = {}; a.typing = null; a.goal = null; }
    }
    if (l.t > l.life) G.lures.splice(i, 1);
  }
  for (let i = G.fx.length - 1; i >= 0; i--) { G.fx[i].t += dt; if (G.fx[i].t > G.fx[i].d) G.fx.splice(i, 1); }
}
function randomItem() { const r = Math.random(); return r < .27 ? 'cam' : r < .45 ? 'quake' : r < .63 ? 'scope' : r < .77 ? 'fake' : r < .89 ? 'spring' : 'poker'; }
function giveItem(i, type) { G.slots[i] = { type, n: type === 'cam' ? 4 : 1 }; }
function grantItem(sl, force, noPoker) {
  // 規則：一次只拿到一個、道具欄滿了就不再獲得（要先用掉）、而且不會跟上一個拿到的相同
  const free = (!sl[0] && !sl.fix0) ? 0 : (!sl[1] && !sl.noG) ? 1 : -1; if (free < 0) return null;
  const held = sl.filter(x => x).map(x => x.type), pick2 = () => { let t = randomItem(); if (noPoker && t === 'poker') t = 'spring'; return t; };
  let ty = force || pick2();
  if (!force) for (let g = 0; g < 24 && (ty === sl.last || held.includes(ty)); g++) ty = pick2();
  sl[free] = { type: ty, n: 1 }; sl.last = ty; return { i: free, ty };
}
function tryPickup(a) {
  for (const p of G.pickups) {
    if (!p.on) continue; if (Math.abs(p.x - a.x) > 1.5 || Math.abs(p.z - a.z) > 1.5 || Math.abs(p.y - a.y) > 2.2) continue;
    if (isOut(a, 56)) continue; // 概算師不會撿取任何道具
    if (a.isPlayer) { if (G.netClient) continue; const r = grantItem(G.slots, isOut(a, 12) && (a.remote ? a.sp > .85 : a.sprinting) ? 'scope' : null); if (!r) continue; Sfx.pick(); UI.msg('獲得 ' + ITEMS[r.ty].name + (G.slots[r.i].n > 1 ? ' ×' + G.slots[r.i].n : ''), 'item'); UI.dirty = true; }
    else if (a.slots) { if (!grantItem(a.slots, isOut(a, 12) && (a.remote ? a.sp > .85 : a.sprinting) ? 'scope' : null, !a.remote)) continue; }
    else continue;
    p.on = false; p.t = 18;
  }
}
/* 道具效果（玩家／電腦／連線訪客共用） */
function applyItem(a, type) {
  if (type === 'quake') { G.sk.quake = { t: 2, by: a }; for (const o of G.actors) if (o !== a && o.alive && !o.isPlayer && !o.remote) o.blind = Math.max(o.blind, .8); const m = a.name + ' 啟動了地牛控制器！'; UI.msg(m, 'item'); netMsg(m, 'item'); }
  else if (type === 'fake') { let n, L = G.codeLen || randi(3, 6); do { n = String(randi(Math.pow(10, L - 1), Math.pow(10, L) - 1)); } while (G.actors.some(o => o.number === n)); a.fake = n; a.fakeT = 7; a.fakeOf = null; drawPlate(a); if (a.isPlayer) UI.msg('號碼已偽裝 7 秒', 'item'); }
  else if (type === 'spring') { a.skCd = 0; if (a.isPlayer) UI.msg('神仙泉水：技能冷卻已刷新！', 'item'); }
  else if (type === 'poker') pokerCast(a);
}
function felixShot(p) { // 致命相機：照片中能清楚讀到完整號碼的最近對手，1 秒後自動輸入擊殺
  const c = R.cam, asp = c.asp || 1.8, fw = G.binK > .5 ? .8 : .42, th = Math.tan(c.fov / 2), hx = th * asp * fw, hy = th * fw * .75 * asp;
  const sy = Math.sin(c.yaw), cy = Math.cos(c.yaw), sp = Math.sin(c.pitch), cp = Math.cos(c.pitch), f = [-sy * cp, sp, -cy * cp], r = [cy, 0, -sy], u = [sy * sp, cp, cy * sp], maxD = 10; // 致命相機：10 公尺內才有效
  let best = null, bd = 1e9;
  for (const o of G.actors) {
    if (o === p || !o.alive || o.invis || !o.number || !enemyOf(p, o)) continue;
    const dx = o.x - c.x, dy = o.y + 1.85 - c.y, dz = o.z - c.z, dep = dx * f[0] + dy * f[1] + dz * f[2]; if (dep < .5) continue;
    if (Math.abs((dx * r[0] + dz * r[2]) / dep) > hx || Math.abs((dx * u[0] + dy * u[1] + dz * u[2]) / dep) > hy) continue;
    const d = Math.hypot(dx, dz), dF = Math.hypot(o.x - p.x, o.z - p.z); if (dF > maxD || d > 14) continue;
    const face = (o.fx * -dx + o.fz * -dz) / (d || 1); if (face < .45) continue; // 號碼牌需大致正對鏡頭才能識別
    if (!los(c.x, c.y, c.z, o.x, o.y + 1.85, o.z)) continue;
    const dp = Math.hypot(o.x - p.x, o.z - p.z); if (dp < bd) { bd = dp; best = o; }
  }
  if (!best) { UI.msg('致命相機：10 公尺內沒有可清楚辨識號碼的對手', 'bad'); return; }
  UI.msg('致命相機鎖定 ' + best.name + '，0.75 秒自動輸入中…', 'good'); G.typed = '';
  const L = best.number.length; for (let k = 1; k <= L; k++) setTimeout(() => { if (G.state === 'playing' && p.alive) { G.typed = best.number.slice(0, k); UI.dirty = true; Sfx.key(); } }, 750 * (k - 1) / L + 40);
  setTimeout(() => { if (G.typed === best.number) { G.typed = ''; UI.dirty = true; } }, 810);
  if (G.netClient) netAct(['fk', G.actors.indexOf(best), best.number]); else p.fk = { t: 1.5, target: best, num: best.number };
}
function useItem(i) {
  if (frozenAll()) return; // 暫時的休止符：道具也不能用
  const p = G.player; if (!p || !p.alive || G.state !== 'playing' || G.countdown > 0) return;
  const it = G.slots[i]; if (!it || G.itemCd > 0 || (G.bino && !(it.type === 'cam' && isOut(p, 28))) || p.ctrlT > 0) return;
  if (it.type === 'cam') { G.photoReq = true; G.fp.camT = .55; Sfx.shutter(); UI.flashWhite(.35); G.itemCd = 1.0; if (isOut(p, 28)) felixShot(p); }
  else if (it.type === 'scope') { if (!G.scopeOn) { G.scopeOn = true; G.itemCd = .3; Sfx.tone(700, .1, 'sine', .1, 200); UI.dirty = true; return; } G.scopeOn = false; G.photoReq = true; G.fp.camT = .55; Sfx.shutter(); UI.flashWhite(.35); G.itemCd = 1.0; }
  else { Sfx.pick(); if (G.netClient) { if (it.type === 'spring') p.skCd = 0; } else applyItem(p, it.type); G.itemCd = .6; }
  if (G.netClient) netAct(['u', i]);
  if (!it.fixed) { it.n--; if (it.n <= 0) G.slots[i] = null; } UI.dirty = true;
}
function botItems(b, dt, threat) {
  if (!b.slots || b.cd > 0 || b.blind > 0) return; const has = t => b.slots.findIndex(x => x && x.type === t); let i;
  if ((i = has('spring')) >= 0 && b.skCd > 8 && skillOf(b)) { botUse(b, i); applyItem(b, 'spring'); b.cd = 2; return; }
  if ((i = has('fake')) >= 0 && (threat || b.threatT > 0) && !b.fake) { botUse(b, i); applyItem(b, 'fake'); b.cd = 3; return; }
  if ((i = has('quake')) >= 0 && Math.random() < (dt || .05) * .4 && G.actors.some(o => (o.isPlayer || o.remote) && o.alive && Math.hypot(o.x - b.x, o.z - b.z) < 30)) { botUse(b, i); applyItem(b, 'quake'); b.cd = 4; return; }
  if ((i = has('scope')) >= 0 && Math.random() < (dt || .05) * .05) { botUse(b, i); b.cd = 3; }
}
function botUse(b, i) { (b.kp || (b.kp = {}))[i ? 'G' : 'F'] = G.time + .4; const x = b.slots[i]; x.n--; if (x.n <= 0) b.slots[i] = null; }
function botThrowAt(b, type, tx, tz) {
  const dx = tx - b.x, dz = tz - b.z, d = Math.max(1, Math.hypot(dx, dz));
  throwGrenade(b, type, dx / d, .28 + d * .006, dz / d, clamp(d * 1.05 + 5, 9, 20));
}
function botThrow(b, t) {
  const i = b.slots.findIndex(x => x && x.type !== 'cam'); if (i < 0) return;
  const type = b.slots[i].type; botUse(b, i); b.cd = 9 + Math.random() * 6; botThrowAt(b, type, t.x, t.z);
}
/* ---------- 旗幟（奪旗） ---------- */
function initFlags() {
  G.flags = [0, 1].map(t => ({ team: t, hx: World.flagPos[t][0], hz: World.flagPos[t][1], x: World.flagPos[t][0], y: 0, z: World.flagPos[t][1], state: 'home', carrier: null, t: 0 }));
}
function returnFlag(f) { f.state = 'home'; f.carrier = null; f.x = f.hx; f.z = f.hz; f.y = 0; f.t = 0; }
function dropFlag(f, a) { f.carrier = null; f.state = 'dropped'; f.x = a.x; f.z = a.z; f.y = a.y; f.t = 0; if (a) a.carry = null; }
function updateFlags(dt) {
  if (G.mode !== 'ctf') return;
  for (const f of G.flags) {
    if (f.carrier) { f.x = f.carrier.x; f.z = f.carrier.z; f.y = f.carrier.y; if (!f.carrier.alive) dropFlag(f, f.carrier); }
    else if (f.state === 'dropped') { f.t += dt; if (f.t > 25) returnFlag(f); }
    if (!f.carrier) for (const a of G.actors) {
      if (!a.alive || a.carry) continue; if (Math.abs(a.x - f.x) > 1.8 || Math.abs(a.z - f.z) > 1.8) continue;
      if (a.team !== f.team) { f.carrier = a; f.state = 'carried'; a.carry = f; netMsg(a.name + ' 拿走了' + (f.team === 0 ? '紅' : '藍') + '隊旗幟', 'flag'); if (a.isPlayer) { Sfx.flag(); UI.msg('你拿到敵方旗幟！帶回基地！', 'flag'); } else if (G.player && a.team === G.player.team) UI.msg(a.name + ' 拿到敵方旗幟', 'flag'); else if (G.player) UI.msg('敵人拿走了我方旗幟！', 'bad'); break; }
      else if (f.state === 'dropped') { returnFlag(f); netMsg(a.name + ' 奪回了' + (f.team === 0 ? '紅' : '藍') + '隊旗幟', 'flag'); if (a.isPlayer) { UI.msg('你奪回了己方旗幟', 'flag'); Sfx.flag(); } break; }
    }
  }
  for (const a of G.actors) {
    if (!a.alive || !a.carry) continue; const own = G.flags[a.team];
    if (own.state === 'home' && Math.hypot(a.x - own.hx, a.z - own.hz) < 2.4) {
      G.scores[a.team]++; const f = a.carry; returnFlag(f); a.carry = null; a.kills += 0;
      netMsg(a.name + ' 奪旗得分！', 'flag');
      UI.msg((a.isPlayer ? '你' : a.name) + ' 奪旗得分！', a.team === (G.player && G.player.team) ? 'flag' : 'bad'); Sfx.flag(); checkWin();
    }
  }
}

/* ---------- 淘汰 / 勝負 ---------- */
function eliminate(k, v) {
  { const gd = G.sk.guard; if (gd.t > 0 && gd.by && gd.by.alive && k !== v && v !== gd.by && skOn() && !enemyOf(gd.by, v) && enemyOf(gd.by, k)) { const m = gd.by.name + ' 替 ' + v.name + ' 承擔了攻擊！'; UI.msg(m, 'item'); netMsg(m, 'item'); v = gd.by; } }
  G.elimFail = '';
  if (k !== v && v.alive && peaceBlocks(k, v)) { G.elimFail = '雙方都在「暫時的休止符」範圍內，無法互相攻擊'; notify(k, '休止符生效中', '你與對方都在「暫時的休止符」的 6 公尺範圍內，這段時間無法互相攻擊。', 0); return; }
  if (k !== v && v.alive && immune(v)) { G.elimFail = '對方的「淨化之光」無效化了攻擊'; const m = v.name + ' 的淨化之光無效化了 ' + k.name + ' 的攻擊！'; UI.msg(m, k.isPlayer ? 'bad' : 'item'); netMsg(m, 'item'); if (k.isPlayer) Sfx.wrong(); return; }
  if (k !== v && v.alive && skOn() && isOut(v, 34) && v.amulet) { G.elimFail = '對方的「號碼護符」抵擋了攻擊'; v.amulet = false; v.amT = 0; blockHit(k, v, '號碼護符'); return; }
  if (k !== v && v.alive && v.shieldT > 0) { G.elimFail = '對方的護盾擋下了攻擊'; blockHit(k, v); return; }
  if (!v.alive || v.protect > 0) { G.elimFail = !v.alive ? '對方已被其他人擊殺' : '對方仍在重生保護中'; return; }
  if (k !== v && v.decForm != null) { decadeShatter(v, k); G.elimFail = 'shatter'; return; }
  G.killSeq = (G.killSeq || 0) + 1; v.alive = false; v.deaths++; v.deadT = 0; v.respawnT = 3.2; v.killedBy = k; v.typing = null; v.lure = null;
  if (G.mode === 'arena' && (v.isPlayer || v.remote)) v.respawnT = 10 + 2 * (Math.max(1, G.arena ? G.arena.stage : 1) - 1);
  if (G.mode === 'kof') { v.kout++; v.kleft = v.kleft.filter(i => i !== v.kcur); v.respawnT = 1e9; if (v.kout < 5) { v.kw = (v.isPlayer || v.remote) ? 9999 : 10; v.kbot = rand(2.5, 4.5); } }
  if (skOn() && k !== v) {
    if (isOut(k, 18) && (k.skCd || 0) > 0) { k.skCd = 0; skMsg(k, '擊殺成功，【衝鋒陷陣】立即刷新！'); }
    if (isOut(k, 19)) { if (k.wkT > 0) { k.wkT = 6; } else if (!k.wkPre && (k.skCd || 0) <= 0) { k.wkPre = .3; puffFx(k); } }
  }
  if (k !== v && v.vdT > 0 && !v.vdKiller) v.vdKiller = k;
  if (k !== v && k.vdT > 0) v.vdKeep = v.realNum !== undefined ? v.realNum : v.number;
  if (skOn() && k !== v && isOut(v, 31) && k.alive && !immune(k)) { k.ctrlT = 3; k.ctrlBy = v; k.typing = null; k.chg = null; k.chant = null; skMsg(v, '【以牙還牙】' + k.name + ' 被暈眩 3 秒！'); }
  if (skOn() && k !== v && isOut(k, 39) && k.voiceT !== undefined && G.time - k.voiceT < .6) { k.vkill = true; k.skCd = 0; skMsg(k, '聲波咒術擊殺成功，技能立即刷新！'); }
  k.lastKillT = G.time; if (k.cloak) k.cloakE = 0; const mul = (k !== v && isOut(k, 13) && G.time - (k.binAt ?? -99) <= 8) ? 2 : 1;
  if (G.sk.night.by === v) G.sk.night.by = null;
  if (skOn() && k !== v && k.armed && k.av && k.av.outfitIdx === 15) { const vi = v.av.outfitIdx, kind = SKILL_OF[vi]; if (kind && kind !== 'steal' && kind !== 'charge' && kind !== 'revert' && kind !== 'vocal') { k.stolen = kind; k.armed = false; skMsg(k, '竊取了【' + SKILLS[kind].name + '】！再按一次施放'); } else if (PASSIVE_IDX.includes(vi)) { k.passIdx = vi; k.armed = false; skMsg(k, '竊取了被動技能【' + OUTFITS[vi].skill.name + '】'); } }
  if (skOn() && k !== v && isOut(v, 22)) v.revert = { who: k, num: k.realNum !== undefined ? k.realNum : k.number };
  if (k !== v) { assignNumber(k); for (const o of G.actors) { if (o.read) o.read[k.id] = 0; if (o.typing && o.typing.target === k) o.typing = null; } } // 擊殺成功：自己的號碼立即更新
  if (G.mode === 'hunt' && k !== v && (k.isPlayer || k.remote)) { k.streak = (G.time - (k.lastKillT0 ?? -99) <= 10) ? (k.streak || 0) + 1 : 1; k.lastKillT0 = G.time; const pts = STREAK_PTS[Math.min(k.streak, 5) - 1] * mul; k.score = (k.score || 0) + pts; k.lastStreak = k.streak; if (k.isPlayer) UI.streak(k.streak, pts); }
  if (k !== v) { k.kills += mul; if (G.mode === 'tdm' && k.team >= 0) G.scores[k.team] += mul; if (mul > 1 && k.isPlayer) UI.msg('窺探專家：擊殺積分 ×2！', 'good'); }
  for (const f of G.flags) if (f.carrier === v) dropFlag(f, v);
  G.feed.push({ t: 6, k: k.name, v: v.name, self: k === v, me: k.isPlayer || v.isPlayer, kt: k.team, vt: v.team, st: (G.mode === 'hunt' && k.lastStreak > 1 && (k.isPlayer || k.remote)) ? Math.min(k.lastStreak, 5) : 0, seq: (G.feedSeq = (G.feedSeq || 0) + 1), ki: G.actors.indexOf(k), vi: G.actors.indexOf(v) }); if (G.feed.length > 5) G.feed.shift(); G.feedVer = (G.feedVer || 0) + 1;
  for (const o of G.actors) { if (o.read) o.read[v.id] = 0; }
  if (k.isPlayer && k !== v) { Sfx.kill(); UI.msg('你淘汰了 ' + v.name + ' (' + v.number + ')', 'good'); UI.killFlash(); } /* 自我淘汰（戲法陷阱、撲克假號碼、肯尼二世三世失手）不算擊殺，也不蓋掉說明原因的訊息 */
  if (v.isPlayer) { Sfx.die(); G.typed = ''; G.bino = false; UI.onDeath(k); }
  UI.dirty = true; if (!modeEndCheck(k, v)) checkWin();
}
function modeEndCheck(k, v) {
  if (G.state !== 'playing') return true; if (G.mode === 'prac') return false;
  if (G.mode === 'arena' && (v.isPlayer || v.remote)) { if (!G.actors.some(a => (a.isPlayer || a.remote) && a.alive)) { G.state = 'ended'; G.winner = ''; G.endT = 0; UI.onEnd(); return true; } }
  else if (G.mode === 'kof' && v.kout >= 5) { const w = G.actors.find(a => a !== v); G.state = 'ended'; G.winner = w ? w.name : ''; G.endT = 0; UI.onEnd(); return true; }
  return false;
}
function checkWin() {
  if (G.state !== 'playing' || G.mode === 'arena' || G.mode === 'kof' || G.mode === 'prac') return;
  let over = false, win = '';
  if (G.mode === 'hunt') { const hs = G.actors.filter(a => a.isPlayer || a.remote); const best = hs.reduce((m, a) => (a.score || 0) > (m.score || 0) ? a : m, hs[0]); if ((best.score || 0) >= G.limit || G.tleft <= 0) { G.state = 'ended'; G.winner = best.name; G.endT = 0; UI.onEnd(); } return; }
  if (G.mode === 'dm') { const best = G.actors.reduce((m, a) => a.kills > m.kills ? a : m, G.actors[0]); if (best.kills >= G.limit) { over = true; win = best.name; } }
  else { for (const t of [0, 1]) if (G.scores[t] >= G.limit) { over = true; win = t; } }
  if (G.tleft <= 0) { over = true; if (G.mode === 'dm') { win = G.actors.reduce((m, a) => a.kills > m.kills ? a : m, G.actors[0]).name; } else win = G.scores[0] === G.scores[1] ? -1 : (G.scores[0] > G.scores[1] ? 0 : 1); }
  if (over) { G.state = 'ended'; G.winner = win; G.endT = 0; UI.onEnd(); }
}

/* ---------- 玩家 ---------- */
const In = { mx: 0, my: 0, jump: false, sprint: false, lookX: 0, lookY: 0, leanL: false, leanR: false, sprintT: false };
const LEANMAX = .55;
/* 探頭：從眼睛高度沿視線右方位移 d 公尺，是否會撞進牆/物體 */
function leanClear(p, d) {
  const x = p.x + Math.cos(p.yaw) * d, z = p.z - Math.sin(p.yaw) * d, ey = p.y + EYE, B = World.boxes;
  for (let i = 0; i < B.length; i++) { const b = B[i]; if (b.nc || ey + .15 <= b.y0 || ey - .25 >= b.y1) continue; if (x + .14 > b.x0 && x - .14 < b.x1 && z + .14 > b.z0 && z - .14 < b.z1) return false; }
  return true;
}
const headX = o => Math.cos(o.yaw) * (o.lo || 0), headZ = o => -Math.sin(o.yaw) * (o.lo || 0);
function typeDigit(d) {
  if (G.state !== 'playing' || G.countdown > 0 || !G.player || !G.player.alive || inLocked(G.player)) return;
  if (vocalHero(G.player)) { UI.msg('伏克只能用語音輸入：按住 R（手機：技能鍵）念出號碼', 'bad'); return; } // 伏克沒有數字鍵
  if (!Device.mobile && scrPhase2(G.player) && G.keyMap) d = G.keyMap[d] || d;
  if (!Device.mobile && relPhase2(G.player)) d = String(9 - (+d));
  const LN = inLen(G.player), mix = !LN, L = LN || 6; if (G.typed.length >= L) return;
  if (G.player.wdHit) { Sfx.key(); setTimeout(() => { if (G.player && G.player.alive && G.state === 'playing' && G.typed.length < L) { G.typed += d; UI.dirty = true; Sfx.key(); if (S.auto || Device.mobile) { const t0 = G.typed; if (!mix ? t0.length === L : (t0.length >= 3 && (t0.length >= 6 || G.actors.some(a => a.alive && a !== G.player && a.number === t0)))) submitNumber(); } } }, 800); return; }
  G.typed += d; Sfx.key(); UI.dirty = true;
  if (mix) { if (G.typed.length >= 3 && (G.typed.length >= 6 || G.actors.some(a => a.alive && a !== G.player && a.number === G.typed)) && (S.auto || Device.mobile)) submitNumber(); }
  else if (G.typed.length === L && (S.auto || Device.mobile)) submitNumber();
}
function backspace() { if (G.state !== 'playing' || G.lock > 0) return; if (G.typed.length) { G.typed = G.typed.slice(0, -1); Sfx.del(); UI.dirty = true; } }
function submitNumber() {
  const p = G.player; if (G.state !== 'playing' || G.countdown > 0 || !p || !p.alive || inLocked(p)) return;
  if (G.typed.length < (inLen(p) || 3)) { UI.msg('請輸入完整的 ' + (inLen(p) || 3) + ' 位以上數字', 'bad'); return; }
  const code = G.typed; if (G.netClient && kenKind(p)) { netAct(['kn', code]); G.typed = ''; UI.dirty = true; return; }
  if (!G.netClient && (pokerTrap(p, code) || ericHit(p, code))) { G.typed = ''; UI.dirty = true; return; }
  if (!G.netClient && kenKind(p)) { G.typed = ''; UI.dirty = true; kenSubmit(p, code); return; }
  const ts = G.actors.filter(a => a.alive && a.number !== '' && hitsCode(a, code) && a !== p), en = ts.filter(a => isDM() || a.team !== p.team), t = ts[0];
  if (en.length) {
    if (en.every(a => a.protect > 0)) { UI.msg('對方有重生保護', 'bad'); G.typed = ''; UI.dirty = true; return; }
    if (G.netClient) { netAct(['k', G.actors.indexOf(en[0]), code, (p.voiceT !== undefined && G.time - p.voiceT < .6) ? 1 : 0]); G.typed = ''; UI.dirty = true; return; }
    G.typed = ''; UI.dirty = true; const n = killByCode(p, code); if (n > 1) UI.msg('一次擊殺 ' + n + ' 人！', 'good');
  } else if (cloneOf(p, code, true)) { G.typed = ''; UI.dirty = true; if (G.netClient) netAct(['k', -1, code]); else killClones(p, code); }
  else if (cloneOf(p, code, false)) { UI.msg('這是友軍的分身！', 'bad'); Sfx.wrong(); G.typed = ''; UI.dirty = true; UI.shake(); }
  else if (t) { UI.msg('這是隊友的號碼！', 'bad'); Sfx.wrong(); G.typed = ''; UI.dirty = true; UI.shake(); }
  else if (isOut(p, 24)) { UI.msg('藐視罰則：輸錯號碼，不受懲罰', 'item'); G.typed = ''; UI.dirty = true; }
  else { if (G.netClient && (code === p.number || code === G.pkCode)) netAct(['k', -1, code]); p.streak = 0; p.cloak = false; Sfx.wrong(); UI.msg('號碼錯誤！定身 1.5 秒', 'bad'); G.lock = WRONG_STUN; G.lockSk = false; /* 自己輸錯的罰則 */ G.freezeT = WRONG_STUN; p.redT = WRONG_STUN; if (G.netClient) netAct(['w']); UI.shake(); UI.stunFx(WRONG_STUN); setTimeout(() => { G.typed = ''; UI.dirty = true; }, 350); }
}
function updatePlayer(dt) {
  const p = G.player;
  if (Device.mobile) In.sprint = In.sprintT;
  if (In.sprintT && G.stam <= .02) { In.sprintT = false; In.sprint = false; const rb = document.getElementById('bRun'); if (rb) rb.classList.remove('tog'); }
  if (G.scopeOn && (!p.alive || !G.slots.some(s => s && s.type === 'scope'))) G.scopeOn = false;
  if (G.freezeT > 0 || p.ctrlT > 0 || p.frz > 0) In.lookX = In.lookY = 0; // 定身時連視角也不能轉
  if (relPhase2(p)) In.lookX = -In.lookX;
  p.yaw += In.lookX; p.pitch = clamp(p.pitch + In.lookY, -1.45, 1.45); In.lookX = In.lookY = 0;
  const f = FWD(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
  if (p.alive) {
    if (G.netClient) { p.wdHit = wardenAffects(p); p.slowM = p.wdHit ? .5 : 1; p.spdM = p.slowM * (p.drumT > 0 ? 1.45 : 1) * (p.miniT > 0 ? 1.7 : 1); p.icy = iceAffects(p); if (p.freeEn > 0) p.freeEn -= dt; if (p.drumT > 0) p.drumT -= dt; if (p.miniT > 0) p.miniT -= dt; }
    let mx = In.mx, my = In.my; if (G.freezeT > 0) { mx = my = 0; G.freezeT -= dt; p.redT = Math.max(0, G.freezeT); }
    if (G.netClient && p.frz > 0) p.frz -= dt; if (p.frz > 0) mx = my = 0;
    if (revActive(p)) { mx = -mx; my = -my; } if (relPhase2(p)) mx = -mx;
    const ml = Math.hypot(mx, my); if (ml > 1) { mx /= ml; my /= ml; }
    const moving = ml > .08;
    let spd = 5.85; const wantSprint = In.sprint && my > .2 && moving;
    G.stamDelay -= dt;
    const bolt = isOut(p, 12) || (isOut(p, 19) && p.wkT > 0) || p.freeEn > 0 || G.noEn || p.runFree || (isOut(p, 56) && (p.spBuff || 0) > 0); if (wantSprint && (G.stam > .02 || bolt) && !G.bino) { spd = 8.4; if (!bolt) G.stam = Math.max(0, G.stam - dt * .13 / (PRO.on ? 3 : 1)); G.stamDelay = .9; } else if (G.stamDelay <= 0) G.stam = Math.min(1, G.stam + dt * .2);
    const sprinting = spd > 7; p.sprinting = sprinting; spd *= speedMul(p) * (PRO.on ? 1.2 : 1); if (World.cur && World.cur.space && !p.onGround) spd *= 2; // 外太空：空中水平速度 ×2（滯空時間不變）⇒ 跳躍距離 ×2
    if (G.bino) spd *= .42; if (p.carry) spd *= .93;
    let wx = (f[0] * my + rx * mx) * spd, wz = (f[1] * my + rz * mx) * spd; if (p.ctrlT > 0 && p.ctrlBy && isStunBy(p.ctrlBy)) { wx = wz = 0; p.yaw = faceYaw(p, p.ctrlBy); } else if (p.ctrlT > 0 && p.ctrlBy) { const dx = p.x - p.ctrlBy.x, dz = p.z - p.ctrlBy.z, dd = Math.hypot(dx, dz) || 1; wx = dx / dd * spd * .3; wz = dz / dd * spd * .3; }
    const k = Math.min(1, dt * (p.onGround ? (p.icy ? 1.3 : 12) : 3));
    p.vx += (wx - p.vx) * k; p.vz += (wz - p.vz) * k;
    const jp = In.jump && !G.jumpHeld && !(G.freezeT > 0) && !(p.frz > 0); G.jumpHeld = In.jump;
    if (p.onGround) { p.jumps = 0; p.dashReady = false; }
    const SP = !!(World.cur && World.cur.space), vk = SP ? 1.2 : 1, maxJ = isOut(p, 52) ? 3 : 2; // 外太空：重力 ×1.2、起跳速度 ×1.2 ⇒ 高度 ×1.2、滯空時間不變
    const jumpGround = () => { p.vy = 7.1 * jumpMul(p) * vk; p.onGround = false; p.jumps = 1; Sfx.tone(420, .08, 'triangle', .08, 260); };
    const jumpAir = () => { const n = p.jumps || 1; p.vy = (isOut(p, 52) ? 7.1 * Math.pow(1.3, n / 2) : 6.9 * jumpMul(p)) * vk; p.jumps = n + 1; p.dashReady = isSumi(p); Sfx.tone(620 + n * 120, .1, 'triangle', .09, 380); };
    if (SP && (p.jumpQ || 0) > 0) { p.jumpQ -= dt; UI.setEv('jl', Math.max(0, p.jumpQ), '🌑'); if (p.jumpQ <= 0) { p.jumpQ = 0; UI.clrEv('jl'); if (p.onGround) jumpGround(); else if ((p.jumps || 0) < maxJ) jumpAir(); } }
    if (p.climb && p.onWall) { // 壁虎／牽絲：貼牆時用前後鍵上下爬，按跳躍彈離牆面
      p.vy = 0; const cl = (my > .15 ? 2.8 : my < -.15 ? -2.8 : 0) * dt;
      if (cl) { // 爬牆上限：不超過所攀牆面的頂端，室內也不會穿過天花板
        const env = World.cur && World.cur.env, it = env && env.interior;
        let cap = p.wallTop === undefined ? 1e9 : p.wallTop;
        if (env && env.intH && (!it || (p.x > it[0] && p.x < it[2] && p.z > it[1] && p.z < it[3]))) cap = Math.min(cap, env.intH - 1.85); // 室內：頭不穿過天花板
        if (p.wallEdge) cap = Math.min(cap, p.wallTop - .8); // 場地最外圍的牆：只能貼著，不能翻上去跑到場外
        p.y = clamp(p.y + cl, p.gy, Math.max(p.gy, cap));
      }
      if (p.wallN && isWeb(p) && (p.y > (p.gy || 0) + .12 || my > .15)) { p.vx -= p.wallN[0] * 2.4; p.vz -= p.wallN[1] * 2.4; } /* 牽絲：離地後自動黏住牆面，不必一直推、也不會因為時間過久脫落 */
      if (p.wallN) { const dn = p.vx * p.wallN[0] + p.vz * p.wallN[1]; if (dn > 0) { p.vx -= p.wallN[0] * dn; p.vz -= p.wallN[1] * dn; } } // 黏在牆上：不會因為往前推而離開牆面
      if (jp) { p.onWall = false; p.wallOff = .4; p.lzCling = 0; p.vy = 3.4; if (p.wallN) { p.vx = p.wallN[0] * 5; p.vz = p.wallN[1] * 5; } Sfx.tone(380, .1, 'triangle', .09, 240); }
    }
    else if (isOut(p, 59)) { // 鬼影：不能跳，跳躍鍵改成向前衝刺
      if ((p.dashCd || 0) > 0) p.dashCd -= dt;
      if (jp && !(p.dashCd > 0)) { p.dashCd = .85; p.dashT = .19; const fw = ml > .1 ? [f[0] * my + rx * mx, f[1] * my + rz * mx] : f, fl = Math.hypot(fw[0], fw[1]) || 1; p.dashV = [fw[0] / fl * 19, fw[1] / fl * 19]; Sfx.noise(.2, .14, 1800, 0, true); }
    }
    else if (jp) {
      if (p.onGround) { if (SP) { if (!(p.jumpQ > 0)) p.jumpQ = .3; } else jumpGround(); }
      else if (isSumi(p) && p.jumps >= 2 && p.dashReady) { p.dashReady = false; p.dashT = .2025; const fw = ml > .1 ? [f[0] * my + rx * mx, f[1] * my + rz * mx] : f, fl = Math.hypot(fw[0], fw[1]) || 1; p.dashV = [fw[0] / fl * 24, fw[1] / fl * 24]; Sfx.noise(.2, .18, 2500, 0, true); Sfx.tone(300, .2, 'sawtooth', .06, 500); }
      else if ((p.jumps || 0) < maxJ) { if (SP) { if (!(p.jumpQ > 0)) p.jumpQ = .3; } else jumpAir(); }
    }
    if (p.chg) { if (G.netClient) chargeTick(p, dt); p.vx = p.chg ? p.chg.vx : 0; p.vz = p.chg ? p.chg.vz : 0; }
    if ((p.dashT || 0) > 0) { p.dashT -= dt; p.vx = p.dashV[0]; p.vz = p.dashV[1]; p.vy = Math.max(p.vy, 0); }
    if (p.web && p.web.k === 'zip') { // 牽絲：沿著蛛絲把自己拉過去
      const w = p.web, dx = w.x - p.x, dy = w.y - (p.y + 1.42), dz = w.z - p.z, L = Math.hypot(dx, dy, dz) || 1e-3;
      if (L < 1.5) { p.web = null; p.vx *= .3; p.vz *= .3; p.vy = Math.min(p.vy, .5); }
      else { p.vx = dx / L * WEB_ZIP; p.vy = dy / L * WEB_ZIP; p.vz = dz / L * WEB_ZIP; p.onGround = false; p.onWall = false; }
    }
    const py = p.y; moveActor(p, dt);
    p.sp = clamp(Math.hypot(p.vx, p.vz) / 8.4, 0, 1); p.animT += dt * (5 + p.sp * 9) * (Math.hypot(p.vx, p.vz) > .3 ? 1 : 0);
    if (p.onGround && Math.hypot(p.vx, p.vz) > 1) { G.step += Math.hypot(p.vx, p.vz) * dt; if (G.step > 2.1) { G.step = 0; Sfx.step(); } }
    G.camBob += Math.hypot(p.vx, p.vz) * dt * (sprinting ? 1.6 : 1.3);
    p.protect = Math.max(0, p.protect - dt);
    // 望遠鏡能量
    if (G.bino) { p.binAt = G.time; if (G.netClient && isOut(p, 13) && G.time - (p._bsent ?? -9) > 1) { p._bsent = G.time; netAct(['b']); } }
    if (G.bino && (isOut(p, 13) || (isOut(p, 19) && p.wkT > 0) || p.freeEn > 0 || G.noEn || (isOut(p, 56) && (p.spBuff || 0) > 0))) G.energy = 1; else if (G.bino) { G.energy -= dt * .22 / (PRO.on ? 3 : 1); if (G.energy <= 0) { G.energy = 0; G.bino = false; } } else G.energy = Math.min(1, G.energy + dt * .12);
  } else { p.vx *= .9; p.vz *= .9; p.deadT += dt; p.respawnT -= dt; p.fall = Math.min(1, p.fall + dt * 2.5); if (p.jumpQ) { p.jumpQ = 0; UI.clrEv('jl'); } }
  { const want = 0; // 已取消探頭功能
     let tgt = 0; if (want) { let k = 0; for (let s = 1; s <= 11; s++) { if (!leanClear(p, want * s * .05)) break; k = s * .05; } tgt = want * k; } p.lo += (tgt - p.lo) * Math.min(1, dt * 11); p.lean = want; }
  p.fx = f[0]; p.fz = f[1]; if (!p.alive) { In.leanL = In.leanR = false; }
  G.binK += ((G.bino ? 1 : 0) - G.binK) * Math.min(1, dt * 9);
  G.lock = Math.max(0, G.lock - dt); G.itemCd = Math.max(0, G.itemCd - dt); G.flashT = Math.max(0, G.flashT - dt); if (G.flashT <= 0) G.flashMax = 1;
  G.fp.throwT = Math.max(0, G.fp.throwT - dt); G.fp.camT = Math.max(0, G.fp.camT - dt);
  if (G.netClient) return;
  tryPickup(p);
  // 威脅（誰正在讀你的號碼）
  let best = null, bp = 0;
  if (p.alive) for (const b of G.actors) { if (b === p || !b.alive) continue; let q = b.read[p.id] || 0; if (b.typing && b.typing.target === p) q = 1; if (q > bp && q > .12) { bp = q; best = b; } }
  G.threat = best ? { b: best, p: bp } : null;
}
function updateCamera(dt) {
  const p = G.player, c = R.cam;
  const target = p.y + EYE;
  if (Math.abs(target - G.camY) > .02) G.camY += (target - G.camY) * Math.min(1, dt * 16); else G.camY = target;
  const bob = p.alive && !G.bino ? Math.sin(G.camBob * 2.4) * .028 * Math.min(1, Math.hypot(p.vx, p.vz) / 4) : 0;
  const base = Device.mobile ? 1.19 : 1.28; // 弧度 ≈ 68° / 73°
  const zoom = .15; // 望遠鏡 ≈ 8.6°（倍率為先前的 2 倍）
  const sp = p.sprinting && !G.bino ? .06 : 0;
  const fov = G.scopeOn ? .227 : lerp(base + sp, zoom, G.binK);
  G.fov += (fov - G.fov) * Math.min(1, dt * 14); c.fov = G.fov;
  let sx = 0, sy = 0; if (G.binK > .5) { sx = Math.sin(G.time * 1.7) * .0016 + Math.sin(G.time * 4.1) * .0007; sy = Math.cos(G.time * 1.3) * .0014; }
  c.x = p.x + Math.cos(p.yaw) * p.lo; c.z = p.z - Math.sin(p.yaw) * p.lo; c.y = (p.alive ? G.camY - Math.abs(p.lo) * .12 : Math.max(.35, G.camY - p.deadT * 2.2)) + bob;
  { const q = G.sk && G.sk.quake; if (q && q.t > 0 && q.by !== p) { const ev = .2 + .8 * clamp(q.t / 2, 0, 1); sx += Math.sin(G.time * 38) * .17 * ev; } }
  c.yaw = p.yaw + sx; c.pitch = p.pitch + sy; c.roll = p.alive ? -p.lo * .4 : clamp(p.deadT * 2.2, 0, .35) * (p.id % 2 ? 1 : -1);
  if (!p.alive) c.pitch = lerp(c.pitch, -.45, clamp(p.deadT * 2, 0, 1));
  // 被擊殺後：鏡頭飛到擊殺者身旁，以第三人稱看著他行動
  const kb = p.killedBy;
  if (!p.alive && kb && kb !== p && kb.alive && G.state === 'playing') {
    const u = clamp(p.deadT / .5, 0, 1), e = u * u * (3 - 2 * u), d = 3.3, fw = FWD(kb.yaw);
    const tx = kb.x - fw[0] * d, tz = kb.z - fw[1] * d, ty = kb.y + 2.3;
    c.x = lerp(c.x, tx, e); c.z = lerp(c.z, tz, e); c.y = lerp(c.y, ty, e);
    const dx = kb.x - c.x, dz = kb.z - c.z, hd = Math.hypot(dx, dz) || .01;
    c.yaw = Math.atan2(-dx, -dz); c.pitch = Math.atan2(kb.y + 1.25 - c.y, hd); c.roll = 0;
  }
}

/* ---------- 機器人 AI ---------- */
function scanBot(b, dt) {
  const R2 = b.range * b.range, ex = b.x, ey = b.y + 1.62, ez = b.z, df = DIFF[b.dix ?? S.diff], teamMode = !isDM();
  let seen = null, seenD = 1e9;
  for (const o of G.actors) {
    if (o === b || !o.alive || o.invis) continue; if (teamMode && o.team === b.team) continue;
    let p = b.read[o.id] || 0;
    const dx = o.x - b.x, dz = o.z - b.z, d2 = dx * dx + dz * dz;
    if (d2 > R2 || b.blind > 0 || o.fdT > 0 || (o.chamT > 0 && d2 > 64)) { if (p > 0) b.read[o.id] = Math.max(0, p - dt * 1.5); continue; }
    const d = Math.sqrt(d2) || .001, ux = dx / d, uz = dz / d;
    if (b.fx * ux + b.fz * uz < .45 || !los(ex, ey, ez, o.x + headX(o), o.y + 1.65, o.z + headZ(o))) { if (p > 0) b.read[o.id] = Math.max(0, p - dt * 1.2); continue; }
    if (d < seenD) { seenD = d; seen = o; }
    const face = -(o.fx * ux + o.fz * uz);
    if (face > .34 && o.protect <= 0) {
      const need = df.base * o.number.length / 4 * (G.demo ? 1.25 : 1) * b.scaleBase * (.55 + d / 17) * (1 + o.sp * .45) * (o.miniT > 0 ? 1.8 : 1) * (G.mode === 'ctf' ? (o.carry ? 2.2 : 1.5) : 1);
      p += dt / need; b.read[o.id] = Math.min(1, p); if (p > .3) { o.threatT = 1.3; o.reader = b; }
      if (p >= 1 && !b.typing) { b.typing = { target: o, num: atkCode(o), t: df.type * (.8 + Math.random() * .5) + (b.wdHit ? .8 : 0) }; b.read[o.id] = 0; }
    } else if (p > 0) b.read[o.id] = Math.max(0, p - dt * 1.0);
  }
  if (seen) { b.tgt = seen; b.tgtT = 2.8; }
}
function pickGoal(b) {
  b.goalT = 3 + Math.random() * 3; b.repT = 0;
  if (b.lure) return [b.lure.x, b.lure.z];
  if (G.mode === 'ctf') {
    const own = G.flags[b.team], en = G.flags[1 - b.team];
    if (b.carry) return [own.hx, own.hz];
    if (own.state === 'carried' && own.carrier) return [own.carrier.x, own.carrier.z];
    if (own.state === 'dropped') return [own.x, own.z];
    if (b.role === 0) { if (en.state === 'carried' && en.carrier && en.carrier.team === b.team) return [own.hx + rand(-8, 8), own.hz + rand(-8, 8)]; return [en.x, en.z]; }
    return [own.hx + rand(-10, 10), own.hz + rand(-10, 10)];
  }
  if (b.smart) {
    if ((!b.slots[0] || !b.slots[1]) && Math.random() < .6) { let bp = null, bd = 38; for (const p of G.pickups) { if (!p.on) continue; const d = Math.hypot(p.x - b.x, p.z - b.z); if (d < bd) { bd = d; bp = p; } } if (bp) return [bp.x, bp.z, bp.l]; }
    let bt = null, bd2 = 56; for (const o of G.actors) { if (!enemyOf(b, o)) continue; const d = Math.hypot(o.x - b.x, o.z - b.z); if (d < bd2) { bd2 = d; bt = o; } }
    if (bt && Math.random() < .85) { const dx = bt.x - b.x, dz = bt.z - b.z, d = Math.hypot(dx, dz) || 1, sg = Math.random() < .5 ? -1 : 1, off = d > 18 ? 8 : 3; return [bt.x - dz / d * sg * off, bt.z + dx / d * sg * off, World.layerOf(bt.y)]; }
  }
  if (b.tgt && b.tgt.alive && Math.random() < .75) return [b.tgt.x, b.tgt.z, World.layerOf(b.tgt.y)];
  { const hs = G.actors.filter(a => (a.isPlayer || a.remote) && a.alive); if (hs.length && Math.random() < .22) { const h = pick(hs); return [h.x + rand(-6, 6), h.z + rand(-6, 6), World.layerOf(h.y)]; } }
  const c = pick(World.walkCells); return [c[0], c[1], c[2]];
}
function coverFor(b, rd) {
  let best = null, bd = 1e9;
  for (let k = 0; k < 16; k++) {
    const c = pick(World.walkCells), db = Math.hypot(c[0] - b.x, c[1] - b.z); if (db < 4 || db > 20 || c[2] !== World.layerOf(b.y)) continue;
    if (Math.hypot(c[0] - rd.x, c[1] - rd.z) < 6) continue; if (los(c[0], 1.62 + (c[2] ? World.mezz.h : 0), c[1], rd.x, rd.y + 1.65, rd.z)) continue;
    if (db < bd) { bd = db; best = c; }
  }
  if (best) return [best[0], best[1], best[2]];
  const dx = b.x - rd.x, dz = b.z - rd.z, d = Math.hypot(dx, dz) || 1, bn = World.bounds; return [clamp(b.x + dx / d * 14, bn.x0 + 2, bn.x1 - 2), clamp(b.z + dz / d * 14, bn.z0 + 2, bn.z1 - 2), World.layerOf(b.y)];
}
function smartDefend(b, rd) { botItems(b, 0, true); }
function smartThink(b, dt) {
  b.modeT -= dt; b.evadeCd = Math.max(0, b.evadeCd - dt);
  const rd = b.reader && b.reader.alive ? b.reader : null;
  if (b.threatT > 0 && rd && b.mode !== 'evade' && b.evadeCd <= 0 && b.blind <= 0) {
    b.mode = 'evade'; b.modeT = 2.4; b.evadeCd = 5; b.goal = coverFor(b, rd); b.path = []; b.pi = 0; b.goalT = 3; b.ambushFace = [rd.x, rd.z]; smartDefend(b, rd);
  }
  if (b.mode === 'evade') { if (b.modeT <= 0 || (b.goal && Math.hypot(b.goal[0] - b.x, b.goal[1] - b.z) < 1.3)) { b.mode = 'ambush'; b.modeT = rand(1, 2.2); b.path = []; } }
  else if (b.mode === 'ambush') { if (b.modeT <= 0) { b.mode = 'peek'; b.modeT = rand(4, 7); const t = rd || b.tgt; if (t) { const dx = t.x - b.x, dz = t.z - b.z, d = Math.hypot(dx, dz) || 1, sg = Math.random() < .5 ? -1 : 1; b.goal = [t.x - dz / d * sg * 7, t.z + dx / d * sg * 7, World.layerOf(t.y)]; } else b.goal = null; b.path = []; b.pi = 0; b.goalT = 5; } }
  else if (b.mode === 'peek') { if (b.modeT <= 0) b.mode = 'roam'; }
  // 進攻：相機記號碼、閃光先手
  if (b.cd <= 0 && b.blind <= 0 && b.tgt && b.tgtT > 1.4 && (b.slots[0] || b.slots[1])) {
    const t = b.tgt, d = Math.hypot(t.x - b.x, t.z - b.z), ux = (t.x - b.x) / (d || 1), uz = (t.z - b.z) / (d || 1), face = -(t.fx * ux + t.fz * uz);
    const ci = b.slots.findIndex(x => x && x.type === 'cam');
    if (ci >= 0 && d > 9 && d < 40 && face > .34 && t.alive && (b.read[t.id] || 0) < .9) {
      botUse(b, ci); b.read[t.id] = Math.min(1, (b.read[t.id] || 0) + .6); b.cd = 3.5;
      if (b.read[t.id] >= 1 && !b.typing) { b.typing = { target: t, num: atkCode(t), t: DIFF[b.dix ?? S.diff].type * 1.1 + (b.wdHit ? .8 : 0) }; b.read[t.id] = 0; }
    }
  }
}
/* ---- 干擾者機器人：不讀碼、不殺人，只在全場亂跑、亂轉頭、丟道具搗亂 ---- */
const trollF = () => [.25, .55, 1][clamp((S.trollLv || 3) - 1, 0, 2)];
function trollGoal(b) {
  if ((!b.slots[0] || !b.slots[1]) && Math.random() < .65) { let bp = null, bd = 1e9; for (const p of G.pickups) { if (!p.on) continue; const d = Math.hypot(p.x - b.x, p.z - b.z) + Math.random() * 12; if (d < bd) { bd = d; bp = p; } } if (bp) return [bp.x, bp.z, bp.l]; }
  let best = null, bs = -1;
  for (let k = 0; k < 14; k++) { const c = pick(World.walkCells); let md = 1e9; for (const o of G.actors) { if (o === b || !o.alive) continue; md = Math.min(md, Math.hypot(o.x - c[0], o.z - c[1])); } const far = Math.hypot(c[0] - b.x, c[1] - b.z), sc = Math.min(md, 14) + Math.min(far, 40) * .5 + Math.random() * 6; if (sc > bs) { bs = sc; best = c; } }
  return [best[0], best[1], best[2]];
}
function updateTroll(b, dt) {
  b.protect = Math.max(0, b.protect - dt); b.blind = Math.max(0, b.blind - dt); b.cd -= dt; b.typing = null; b.read = {}; b.tgt = null; b.threatT = 0;
  tryPickup(b);
  b.goalT -= dt; b.repT -= dt;
  if (!b.goal || b.goalT <= 0 || (b.path.length && b.pi >= b.path.length)) { b.goal = trollGoal(b); b.path = []; b.pi = 0; b.goalT = 5 + Math.random() * 5; }
  if (!b.path.length) { b.path = World.path(b.x, b.z, b.goal[0], b.goal[1], World.layerOf(b.y), b.goal[2] | 0); b.pi = 0; }
  let wx = 0, wz = 0; const spd = b.speed * 1.22 * trollF();
  if (b.pi < b.path.length) { const w = b.path[b.pi], dx = w[0] - b.x, dz = w[1] - b.z, d = Math.hypot(dx, dz); if (d < .9) b.pi++; else { wx = dx / d; wz = dz / d; } }
  for (const o of G.actors) { if (o === b || !o.alive) continue; const dx = b.x - o.x, dz = b.z - o.z, d2 = dx * dx + dz * dz; if (d2 < 36 && d2 > 1e-4) { const d = Math.sqrt(d2), f = (1 - d / 6) * 1.4; wx += dx / d * f; wz += dz / d * f; } } // 不群聚
  const wl = Math.hypot(wx, wz); if (wl > 1) { wx /= wl; wz /= wl; }
  if (revActive(b)) { wx = -wx; wz = -wz; } if (relPhase2(b)) { const q = relMirror(b, wx, wz); wx = q[0]; wz = q[1]; }
  if (b.frz > 0) { wx = 0; wz = 0; } const k = Math.min(1, dt * (b.icy ? 1.2 : 9)); b.vx += (wx * spd - b.vx) * k; b.vz += (wz * spd - b.vz) * k;
  if (b.onGround && wl > .3 && Math.random() < dt * .35 * trollF()) b.vy = 7.0 * jumpMul(b);
  b.stuckT += dt; if (b.stuckT > 1.2) { if (Math.hypot(b.x - b.lx, b.z - b.lz) < .5 && wl > .2) { b.path = []; b.goal = null; if (b.onGround) b.vy = 6.8; } b.lx = b.x; b.lz = b.z; b.stuckT = 0; }
  moveActor(b, dt);
  const sp = Math.hypot(b.vx, b.vz); b.sp = clamp(sp / 8.4, 0, 1); b.animT += dt * (5 + b.sp * 9) * (sp > .3 ? 1 : 0);
  b.lookT = (b.lookT || 0) - dt; if (b.lookT <= 0) { b.lookOff = rand(-2.2, 2.2); b.lookT = rand(.5, 1.6); }
  const want = (sp > .5 ? Math.atan2(-b.vx, -b.vz) : b.yaw) + (b.lookOff || 0) * (sp > .5 ? .9 : 1);
  b.yaw += clamp(angDiff(b.yaw, want), -6 * dt * trollF(), 6 * dt * trollF()); const f = FWD(b.yaw); b.fx = f[0]; b.fz = f[1];
  // 搗亂：使用道具干擾戰場
  botItems(b, dt, false); if (b.cd <= 0) b.cd = (.6 + Math.random() * 1.2) / Math.max(.2, trollF());
}
function updateBot(b, dt) {
  if (DIFF[b.dix ?? S.diff].noai) { b.typing = null; b.vx = b.vz = 0; b.sp = 0; b.protect = Math.max(0, b.protect - dt); b.blind = 0; b.cd = 5; b.lure = null; moveActor(b, dt); return; }
  if (b.kfz > 0) { b.kfz -= dt; b.typing = null; b.vx = b.vz = 0; moveActor(b, dt); b.sp = 0; return; }
  if (b.chg) { b.typing = null; b.vx = b.chg.vx; b.vz = b.chg.vz; moveActor(b, dt); b.sp = clamp(Math.hypot(b.vx, b.vz) / 8.4, 0, 1); b.animT += dt * 14; return; }
  if ((b.ctrlT || 0) > 0 && b.ctrlBy && isStunBy(b.ctrlBy)) { b.typing = null; b.protect = Math.max(0, b.protect - dt); b.cd -= dt; b.vx *= .5; b.vz *= .5; b.yaw = faceYaw(b, b.ctrlBy); moveActor(b, dt); b.sp = 0; return; }
  if ((b.ctrlT || 0) > 0 && b.ctrlBy) { b.typing = null; b.protect = Math.max(0, b.protect - dt); b.cd -= dt; const dx = b.x - b.ctrlBy.x, dz = b.z - b.ctrlBy.z, dd = Math.hypot(dx, dz) || 1, sp0 = b.speed * .3; b.vx += (dx / dd * sp0 - b.vx) * Math.min(1, dt * 9); b.vz += (dz / dd * sp0 - b.vz) * Math.min(1, dt * 9); moveActor(b, dt); b.sp = clamp(Math.hypot(b.vx, b.vz) / 8.4, 0, 1); b.animT += dt * (5 + b.sp * 9); return; }
  if ((DIFF[b.dix ?? S.diff].troll || G.mode === 'hunt') && !G.demo && G.mode !== 'arena' && G.mode !== 'kof' && G.mode !== 'prac') { updateTroll(b, dt); return; }
  botSkill(b, dt); if (!b.smart) botItems(b, dt, false);
  b.threatT = Math.max(0, b.threatT - dt); if (b.smart) smartThink(b, dt);
  b.protect = Math.max(0, b.protect - dt); b.blind = Math.max(0, b.blind - dt); b.cd -= dt; b.tgtT -= dt; if (b.tgtT <= 0) b.tgt = null;
  if (b.lure) { b.lure.t -= dt; if (b.lure.t <= 0) b.lure = null; }
  b.scanAcc += dt; if (b.scanAcc >= b.scanInt) { if (b.blind <= 0 && !b.lure && !G.actors.some(o => o !== b && o.alive && o.dackE >= 1 && Math.hypot(o.x - b.x, o.z - b.z) < 12)) scanBot(b, b.scanAcc); b.scanAcc = 0; b.scanInt = .11 + Math.random() * .06; }
  if (b.typing) {
    b.typing.t -= dt; if (b.blind > 0) b.typing = null;
    else if (b.typing.t <= 0) { const t = G.actors.find(a => a.alive && hitsCode(a, b.typing.num)); if (scrPhase2(b) && Math.random() < .6) { b.blind = 1.5; b.redT = 2; } else if (ericHit(b, b.typing.num)) { /* 中陷阱 */ } else if (t && t !== b && t.protect <= 0 && (isDM() || t.team !== b.team)) { if (b.typing.target.fake === b.typing.num) uncloak(b.typing.target, true); killByCode(b, b.typing.num); } b.typing = null; }
  }
  tryPickup(b);
  // 目標 / 路徑
  b.goalT -= dt; b.repT -= dt;
  if (!!b.carry !== !!b.lastCarry) { b.lastCarry = !!b.carry; b.goal = null; b.path = []; }
  if (!b.goal || b.goalT <= 0 || (b.path.length && b.pi >= b.path.length)) { b.goal = pickGoal(b); b.path = []; b.pi = 0; }
  if (b.tgt && b.tgtT > 0 && G.mode !== 'ctf' && b.repT <= 0 && !b.lure && b.mode !== 'evade' && b.mode !== 'ambush' && b.mode !== 'peek') { b.goal = [b.tgt.x, b.tgt.z, World.layerOf(b.tgt.y)]; b.path = []; b.repT = .9; }
  if (!b.path.length) { b.path = World.path(b.x, b.z, b.goal[0], b.goal[1], World.layerOf(b.y), b.goal[2] | 0); b.pi = 0; }
  let wx = 0, wz = 0, spd = b.speed;
  if (b.blind > 0) { b.strafeT -= dt; if (b.strafeT <= 0) { b.strafe = Math.random() < .5 ? -1 : 1; b.strafeT = .6; } const f = FWD(b.yaw); wx = -f[1] * b.strafe * .5; wz = f[0] * b.strafe * .5; spd *= .6; }
  else if (b.pi < b.path.length) {
    const w = b.path[b.pi], dx = w[0] - b.x, dz = w[1] - b.z, d = Math.hypot(dx, dz);
    if (d < .9) { b.pi++; } else { wx = dx / d; wz = dz / d; }
    const reading = b.tgt && b.tgtT > 1.2 && (b.read[b.tgt.id] || 0) > .08;
    if (reading && b.tgt) { const td = Math.hypot(b.tgt.x - b.x, b.tgt.z - b.z); if (td < 13) { spd *= .45; b.strafeT -= dt; if (b.strafeT <= 0) { b.strafe = Math.random() < .5 ? -1 : 1; b.strafeT = .8 + Math.random(); } const ox = wx, oz = wz; wx = ox - oz * b.strafe * .5; wz = oz + ox * b.strafe * .5; } }
    else if (b.tgt && Math.hypot(b.tgt.x - b.x, b.tgt.z - b.z) > 16) spd = b.speed * 1.45;
    if (b.typing) spd *= .4;
    if (b.carry) spd = b.speed * 1.35;
  }
  if (b.mode === 'ambush') { wx = wz = 0; } else if (b.mode === 'evade') spd = b.speed * 1.5;
  if (b.smart && b.onGround && spd > b.speed * 1.2 && Math.random() < dt * .5) b.vy = 7.0 * jumpMul(b);
  // 分離
  for (const o of G.actors) { if (o === b || !o.alive) continue; const dx = b.x - o.x, dz = b.z - o.z, d2 = dx * dx + dz * dz; if (d2 < .8 && d2 > 1e-4) { const d = Math.sqrt(d2); wx += dx / d * .6; wz += dz / d * .6; } }
  const wl = Math.hypot(wx, wz); if (wl > 1) { wx /= wl; wz /= wl; }
  if (revActive(b)) { wx = -wx; wz = -wz; } if (relPhase2(b)) { const q = relMirror(b, wx, wz); wx = q[0]; wz = q[1]; }
  if (b.frz > 0) { wx = 0; wz = 0; } const k = Math.min(1, dt * (b.icy ? 1.2 : 9)); b.vx += (wx * spd - b.vx) * k; b.vz += (wz * spd - b.vz) * k;
  // 卡住偵測
  b.stuckT += dt; if (b.stuckT > 1.2) { if (Math.hypot(b.x - b.lx, b.z - b.lz) < .5 && wl > .2) { b.path = []; b.goal = null; if (b.onGround) b.vy = 6.8; } b.lx = b.x; b.lz = b.z; b.stuckT = 0; }
  moveActor(b, dt);
  const sp = Math.hypot(b.vx, b.vz); b.sp = clamp(sp / 8.4, 0, 1); b.animT += dt * (5 + b.sp * 9) * (sp > .3 ? 1 : 0);
  // 朝向
  let wantYaw = b.yaw;
  const tgt = b.tgt && b.tgtT > 1.4 ? b.tgt : null;
  if (b.blind > 0) wantYaw = b.yaw + Math.sin(G.time * 3 + b.id) * .5;
  else if (tgt && (b.read[tgt.id] || 0) > .02 || (tgt && Math.hypot(tgt.x - b.x, tgt.z - b.z) < 20)) wantYaw = Math.atan2(-(tgt.x - b.x), -(tgt.z - b.z));
  else if (b.mode === 'ambush' && b.ambushFace) wantYaw = Math.atan2(-(b.ambushFace[0] - b.x), -(b.ambushFace[1] - b.z));
  else if (b.lure) wantYaw = Math.atan2(-(b.lure.x - b.x), -(b.lure.z - b.z));
  else if (sp > .5) wantYaw = Math.atan2(-b.vx, -b.vz) + Math.sin(G.time * .9 + b.id * 1.7) * .55;
  b.yaw += clamp(angDiff(b.yaw, wantYaw), -7 * dt, 7 * dt);
  const f = FWD(b.yaw); b.fx = f[0]; b.fz = f[1];
  // 丟道具
  if (!b.smart && b.slots && b.slots.some(x => x && x.type !== 'cam') && b.cd <= 0 && tgt && b.blind <= 0) { const d = Math.hypot(tgt.x - b.x, tgt.z - b.z); if (d > 9 && d < 28 && Math.random() < dt * .6) botThrow(b, tgt); }
}
/* ---------- 擂台逃殺 ---------- */
function arenaSpec(st) { const T = [[2, 0], [3, 0], [5, 0], [7, 0], [1, 1], [3, 1], [5, 1], [7, 1], [9, 1], [1, 2]]; return st <= 10 ? T[st - 1] : [st - 9, 2]; }
function arenaSpawnStage() {
  const A = G.arena, [cnt0, dix] = arenaSpec(A.stage), hum = A.hum, want = Math.min(cnt0 * hum, A.cap); let n = 0;
  for (const b of G.actors) { if (!b.pool || n >= want) continue; b.dix = dix; b.team = 1; spawnActor(b); b.deadT = 0; n++; }
  A.spawned = true; for (const k of G.pickups) { k.on = true; k.t = 0; } // 每關開始補滿道具箱
}
function arenaTick(dt) {
  const A = G.arena; if (!A) return; A.t -= dt;
  if (A.ph === 0) { if (!A.warned && A.t <= 3) { A.warned = true; Sfx.warn(); } if (A.t <= 0) { Sfx.arenaGo(); A.stage = 1; A.ph = 1; A.t = 1.8; } }
  else if (A.ph === 1) { if (A.t <= 0) { arenaSpawnStage(); A.ph = 2; } }
  else if (A.ph === 2) { if (A.spawned && !G.actors.some(a => a.pool && a.alive)) { A.ph = 3; A.t = 2.6; A.spawned = false; Sfx.victory(); } }
  else if (A.ph === 3) { if (A.t <= 0) { A.stage++; A.ph = 1; A.t = 1.8; } }
}
/* ---------- KOF 大賽 ---------- */
function giveFelixCam() { // 攝皇 Click！：致命相機常駐第一格，不限次數、不被其他道具取代
  const p = G.player; if (!G.slots) return;
  if (p && isOut(p, 28)) { G.slots[0] = { type: 'cam', n: 1, fixed: true }; G.slots.fix0 = true; }
  else if (G.slots.fix0) { G.slots.fix0 = false; if (G.slots[0] && G.slots[0].fixed) G.slots[0] = null; }
  for (const a of G.actors) if (a.slots && !a.isPlayer && isOut(a, 28)) { a.slots[0] = { type: 'cam', n: 1, fixed: true }; a.slots.fix0 = true; }
}
function resetSkillState(a) { a.amInit = 0; a.amulet = false; a.amT = 0; a.skCd = 0; a.shieldT = 0; a.cloak = false; a.invis = false; a.fake = null; a.fakeT = 0; a.fakeOf = null; a.dackE = -1; a.armed = false; a.stolen = null; a.passIdx = -1; a.rayJ = false; a.ctrlT = 0; a.cleanT = 2; a.cleanW = 0; a.chg = null; a.wkT = 0; a.wkPre = 0; a.say = null; a.blind = 0; a.miniT = 0; a.chamT = 0; a.fdT = 0; a.vdT = 0; a.enT = 0; a.enShow = null; a.soomT = 0; a.vdKeep = null; a.vdHold = 0; a.vdKiller = null; a.vdShowAt = undefined; a.decForm = null; }
const kofVisible = (o, x, z, y) => { if (!o || !o.alive) return false; const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz); if (d > 75) return false; const f = FWD(o.yaw); if ((dx * f[0] + dz * f[1]) / (d || 1) < Math.cos(.95)) return false; return los(o.x, o.y + 1.6, o.z, x, y + 1.6, z); };
function kofSpawnPos(a, o) {
  let best = null; for (let k = 0; k < 18; k++) { const p = World.pickSpawn(-1, o ? [o] : []) || [0, 0, 0]; if (!kofVisible(o, p[0], p[1], p[2] ? World.mezz.h : 0)) { best = p; break; } if (!best) best = p; }
  return [best[0], best[1], o ? Math.atan2(-(o.x - best[0]), -(o.z - best[1])) : 0, best[2] | 0];
}
function kofPick(a, idx) {
  if (G.mode !== 'kof' || a.alive || !a.kleft || !a.kleft.includes(idx)) return false;
  a.kcur = idx; a.outfit = idx; a.av = createAvatar(idx); resetSkillState(a); a.kw = 0; a.kbot = 0;
  const o = G.actors.find(x => x !== a); spawnActor(a, kofSpawnPos(a, o)); a.protect = 2.2;
  if (a.isPlayer) { UI.onRespawn(); G.typed = ''; } else if (G.player) UI.msg('對手派出了【' + OUTFITS[idx].label + '】', 'item'); G.kofT = 2; G.kofCd = true; a.kfz = 2; if (a.isPlayer) { G.freezeT = 2; G.lock = 2; } // 只定住剛登場的那一位，另一位照常行動
  UI.dirty = true; return true;
}
function kofTick(dt) {
  if (G.kofT > 0) { const p0 = G.kofT; G.kofT -= dt; if (p0 > 1 && G.kofT <= 1) Sfx.bell(); if (G.kofT <= 0) { G.kofT = 0; G.kofCd = false; } }
  for (const a of G.actors) {
    if (a.kfz > 0 && (a.isPlayer || a.remote)) a.kfz -= dt;
    if (a.alive || !(a.kw > 0)) continue; if (a.isPlayer || a.remote) continue; a.kw -= dt;
    if (!a.isPlayer && !a.remote) { a.kbot = (a.kbot || 0) - dt; if (a.kbot <= 0) { kofPick(a, pick(a.kleft)); continue; } }
    if (a.kw <= 0) kofPick(a, pick(a.kleft));
  }
}
function updateDead(a, dt) {
  if (G.mode === 'arena' && !a.isPlayer && !a.remote) { a.deadT += dt; a.fall = Math.min(1, a.fall + dt * 3); return; }
  a.deadT += dt; a.respawnT -= dt; a.fall = Math.min(1, a.fall + dt * 3);
  if (a.respawnT <= 0 && G.state === 'playing') { if (a.dummy && a.home) { spawnActor(a, a.home); a.protect = 1; } else spawnActor(a); if (a.isPlayer) UI.onRespawn(); }
}

/* ---------- 主更新 ---------- */
function updateGame(dt) {
  if (G.tut) return; // 操作說明顯示中：先不開始
  if (G.netClient) { updateClientGame(dt); return; }
  G.time += dt; fxAnim(dt); cloneTick(dt);
  if (G.countdown > 0 && G.state === 'playing') {
    const c0 = Math.ceil(G.countdown); G.countdown -= dt;
    if (G.countdown <= 0) { G.countdown = 0; if (G.mode !== 'arena') { Sfx.bell(); UI.goText(); } } else if (Math.ceil(G.countdown) !== c0) Sfx.tick();
    for (const a of G.actors) { const f = FWD(a.yaw); a.fx = f[0]; a.fz = f[1]; }
    In.lookX = In.lookY = 0; if (G.player) updateCamera(dt); else if (G.demo) updateDemoCam(dt); return;
  }
  if (G.state === 'playing') {
    G.tleft -= dt; if (G.tleft <= 0) { G.tleft = 0; checkWin(); }
    skTick(dt); if (G.mode === 'arena') arenaTick(dt); else if (G.mode === 'kof') kofTick(dt);
    for (const a of G.actors) {
      if (a.isPlayer) { updatePlayer(dt); if (!a.alive && a.respawnT <= 0) { spawnActor(a); UI.onRespawn(); } continue; }
      if (a.remote) { updateRemote(a, dt); continue; }
      if (a.alive) updateBot(a, dt); else updateDead(a, dt);
    }
    for (const p of G.pickups) { if (!p.on) { p.t -= dt; if (p.t <= 0) p.on = true; } }
    updateGrenades(dt); updateWebs(dt); updateFlags(dt);
    for (let i = G.feed.length - 1; i >= 0; i--) { G.feed[i].t -= dt; if (G.feed[i].t <= 0) { G.feed.splice(i, 1); G.feedVer = (G.feedVer || 0) + 1; } }
  } else if (G.state === 'ended') {
    G.endT += dt; // 結算：全場動作暫停
  }
  if (G.state !== 'ended') for (const a of G.actors) { const f = FWD(a.yaw); a.fx = f[0]; a.fz = f[1]; }
  if (G.state === 'ended') { In.lookX = In.lookY = 0; if (G.player) updateCamera(0); return; }
  if (G.player) updateCamera(dt); else if (G.demo) updateDemoCam(dt);
}

function actScore(a) {
  if (!a.alive) return 0; let s = .3;
  if (a.typing) s += 3; if (a.threatT > 0) s += 3; if (a.mode === 'evade' || a.mode === 'peek') s += 1.5; if (a.tgt && a.tgtT > 1) s += 1.5;
  for (const k in a.read) if (a.read[k] > .2) { s += 2; break; }
  if (G.time - a.lastKillT < 5) s += 2; return s;
}
function pickViewer(exclude, prefer) {
  if (prefer && prefer.alive && Math.random() < .6) return prefer;
  const c = G.actors.filter(a => a.alive && a !== exclude); if (!c.length) return null;
  let tot = 0; const w = c.map(a => { const x = Math.pow(actScore(a) + Math.random() * .6, 1.6); tot += x; return x; });
  let r = Math.random() * tot; for (let i = 0; i < c.length; i++) { r -= w[i]; if (r <= 0) return c[i]; } return c[c.length - 1];
}
function updateDemoCam(dt) {
  const c = R.cam; let v = G.view; G.viewT -= dt; G.viewHold = (G.viewHold || 0) - dt;
  if (v && v.alive) { if (actScore(v) < 1.2) G.viewQuiet = (G.viewQuiet || 0) + dt; else G.viewQuiet = 0; }
  let sw = false;
  if (G.state === 'playing') {
    if (!v || (!v.alive && v.deadT > 1.2) || G.viewT <= 0) sw = true;
    else if ((G.viewQuiet || 0) > 3 && G.viewHold <= 0 && G.actors.some(a => a !== v && actScore(a) >= 4)) sw = true;
  }
  if (sw) { const n = pickViewer(v, v && !v.alive ? v.killedBy : null); if (n) { v = G.view = n; G.viewT = rand(9, 14); G.viewHold = 3.5; G.viewQuiet = 0; G.camYaw = v.yaw; G.camY = v.y + EYE; if (UI.demoTag) UI.demoTag(); } }
  if (!v) return;
  G.camY += (v.y + EYE - G.camY) * Math.min(1, dt * 12); G.camYaw += angDiff(G.camYaw, v.yaw) * Math.min(1, dt * 9);
  const bob = v.alive ? Math.sin(v.animT * 2) * .03 * v.sp : 0;
  c.x = v.x; c.z = v.z; c.y = (v.alive ? G.camY : Math.max(.35, G.camY - v.deadT * 2.2)) + bob; c.yaw = G.camYaw; c.pitch = v.alive ? -.02 : -.4; c.roll = v.alive ? 0 : clamp(v.deadT * 2.2, 0, .35) * (v.id % 2 ? 1 : -1);
  const f = Device.mobile ? 1.19 : 1.28; G.fov += (f - G.fov) * Math.min(1, dt * 10); c.fov = G.fov; G.binK = 0;
}
function startMatch(demo, roster) {
  const mapId = roster ? (roster.map || S.map) : (demo ? (S.demoMap || S.map) : S.map); World.load(MAPS[mapId] ? mapId : 'hb'); G.map = World.id;
  const mk = (demo && S.demoMode && MODES[S.demoMode]) ? S.demoMode : S.mode, m = MODES[mk]; G.mode = mk; G.pracCdr = false; G.noEn = false; G.codeLen = S.codeLen === 'rand' ? pick([3, 4, 5, 6]) : S.codeLen === 'mix' ? 0 : (S.codeLen | 0) || 4; G.countdown = mk === 'prac' ? 0 : 3; G.freezeT = 0; G.skillsOn = S.skills !== false || mk === 'prac'; G.tleft = mk === 'prac' ? 9e9 : (S.time || 5) * 60; G.limit = m.limit; G.scores = [0, 0]; G.grenades = []; G.smokes = []; G.lures = []; G.fx = []; G.feed = []; G.typed = ''; G.lock = 0; G.time = 0;
  freeActors(G.actors); G.actors = []; freeActors(G.clones); G.clones = []; _id = 0; G.slots = [null, null]; G.scopeOn = false; G.bino = false; G.binK = 0; G.energy = 1; G.stam = 1; G.flashT = 0; G.itemCd = 0; G.threat = null;
  G.netClient = false; G.multi = !!roster; const hum = roster ? roster.length : 1;
  let n = roster ? (S.netBots ? clamp(Math.max(S.count, hum), hum, 20) : hum) : clamp(S.count, 4, 20);
  if (mk === 'arena') n = hum + (roster ? Math.max(0, 20 - hum) : 20); else if (mk === 'kof') n = 2;
  G.demo = !!demo; G.view = null; G.player = null; let pl = null;
  if (!demo) { pl = newActor(roster ? NET.name : '你', S.outfit, true); G.player = pl; G.actors.push(pl); }
  if (roster) for (const r of roster.slice(1)) { const a = newActor(r.name, r.outfit, false); a.remote = true; a.peer = r.peer; a.slots = [null, null]; a.speed = 0; G.actors.push(a); }
  const names = NAMES.slice().sort(() => Math.random() - .5);
  for (let i = demo ? 0 : G.actors.length; i < n; i++) { const b = newActor(names[(demo ? i : i - hum)], pick(VIS_OUTFITS), false); b.role = i % 4 === 0 ? 1 : 0; b.smart = !!demo; if (demo) b.speed *= 1.08; b.scaleBase = .85 + Math.random() * .4; b.range = Math.random() < .15 ? 58 : 34; if (b.range > 50) b.scaleBase *= 1.3; if (mk === 'arena') b.pool = true; b.dix = mk === 'prac' ? (S.pdiff === undefined ? 4 : S.pdiff) : Math.min(S.diff, 2); G.actors.push(b); }
  G.actors.forEach((a, i) => { a.team = isDM() ? -1 : (mk === 'arena' || mk === 'prac') ? ((a.isPlayer || a.remote) ? 0 : 1) : (i % 2); });
  if (mk === 'kof') { const kp = G.kofPre || {}, lists = roster ? [...roster].map(r => r.list) : [kp.me, kp.opp]; G.actors.forEach((a, i) => { const l = (lists[i] && lists[i].length ? lists[i] : kofRandRoster()).slice(0, 5); a.kroster = l; a.kleft = l.slice(); a.kcur = l[0]; a.kout = 0; a.kw = 0; a.av = createAvatar(l[0]); a.outfit = l[0]; }); G.kofPre = null; G.kofCd = false; G.kofT = 0; G.arena = null; }
  if ((DIFF[S.diff].troll || G.mode === 'hunt') && !demo && mk !== 'arena' && mk !== 'kof' && mk !== 'prac') for (const a of G.actors) if (!a.isPlayer && !a.remote) a.av = createAvatar(OUTFITS.findIndex(o => o.key === 'troll'));
  G.actors.forEach(a => { a.score = 0; a.streak = 0; a.lastKillT0 = -99; a.lastStreak = 0; drawPlate(a); });
  for (const a of G.actors) if (!a.isPlayer && !a.remote && speedMul(a) !== 1) a.speed *= speedMul(a);
  skReset(); spawnAll();
  if (mk === 'arena') { G.arena = { stage: 0, ph: 0, t: 10, warned: false, spawned: false, cap: n - hum, hum }; G.tleft = 9e9; for (const a of G.actors) if (a.pool) { a.alive = false; a.deadT = 99; a.respawnT = 1e9; a.number = ''; } }
  else if (mk === 'kof') { G.tleft = 9e9; } else G.arena = null;
  G.pickups = World.pickSpots.map(p => ({ x: p[0], z: p[1], y: p[2] ? World.mezz.h : 0, l: p[2] | 0, on: true, t: 0 }));
  initFlags(); G.state = 'playing'; G.fov = 1.2;
  if (demo) { G.view = pick(G.actors); G.viewT = rand(10, 16); G.camY = G.view.y + EYE; G.camYaw = G.view.yaw; R.cam.yaw = G.view.yaw; UI.demoTag && UI.demoTag(); }
  else { G.camY = pl.y + EYE; R.cam.yaw = pl.yaw; }
}

/* ================= 繪製 ================= */
const CLOUDS = (() => { const r = rng(99), a = []; for (let i = 0; i < 12; i++) a.push({ a: r() * TAU, r: 330 + r() * 120, h: 110 + r() * 90, w: 140 + r() * 120 }); return a; })();
const SPR = { mesh: null, mat: null, puff: null, glow: null, tmp: M4.create(), sky: null, skyM: M4.create(), crate: null, crateMat: null, flagPole: null, flagCloth: null, flagMat: [], gren: null, grenMat: {}, ring: null, ringMat: [], hand: null, camMesh: null, camMat: null, nameCache: {}, fpArm: {}, fpHand: null, fpMat: {}, tmp2: M4.create(), cw: M4.create() };
function baguaTex() { // 紫黑八卦陣
  const c = cv(256, 256), g = c.getContext('2d'); g.translate(128, 128);
  const rg = g.createRadialGradient(0, 0, 10, 0, 0, 126); rg.addColorStop(0, 'rgba(40,10,70,.55)'); rg.addColorStop(.75, 'rgba(70,20,120,.5)'); rg.addColorStop(1, 'rgba(150,80,255,.0)'); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, 126, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(190,130,255,.95)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 120, 0, TAU); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 86, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, 40, 0, TAU); g.stroke();
  for (let k = 0; k < 8; k++) { g.save(); g.rotate(k * PI / 4); const solid = [7, 2, 4, 5, 0, 3, 6, 1][k]; for (let r = 0; r < 3; r++) { const y = -112 + r * 8 - 0, w = 26; g.fillStyle = 'rgba(210,170,255,.95)'; if ((solid >> r) & 1) g.fillRect(-w, y - 18, 2 * w, 5); else { g.fillRect(-w, y - 18, w - 4, 5); g.fillRect(4, y - 18, w - 4, 5); } } g.restore(); }
  g.fillStyle = '#0a0612'; g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fill(); g.fillStyle = '#d9c4ff'; g.beginPath(); g.arc(0, 0, 34, -PI / 2, PI / 2); g.arc(0, 17, 17, PI / 2, -PI / 2, true); g.arc(0, -17, 17, PI / 2, -PI / 2, false); g.fill();
  g.fillStyle = '#0a0612'; g.beginPath(); g.arc(0, -17, 5, 0, TAU); g.fill(); g.fillStyle = '#d9c4ff'; g.beginPath(); g.arc(0, 17, 5, 0, TAU); g.fill();
  return R.tex(c, { nomip: true });
}
function iceTex() {
  const c = cv(256, 256), g = c.getContext('2d'); g.translate(128, 128);
  const rg = g.createRadialGradient(0, 0, 10, 0, 0, 126); rg.addColorStop(0, 'rgba(210,240,255,.85)'); rg.addColorStop(.8, 'rgba(150,215,255,.65)'); rg.addColorStop(1, 'rgba(150,215,255,0)'); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, 126, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; for (let k = 0; k < 6; k++) { g.save(); g.rotate(k * PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -112); g.moveTo(0, -60); g.lineTo(-18, -80); g.moveTo(0, -60); g.lineTo(18, -80); g.moveTo(0, -90); g.lineTo(-12, -104); g.moveTo(0, -90); g.lineTo(12, -104); g.stroke(); g.restore(); }
  g.beginPath(); g.arc(0, 0, 118, 0, TAU); g.stroke();
  return R.tex(c, { nomip: true });
}
function initRenderAssets() {
  SPR.baguaMat = R.mat({ tex: baguaTex(), unlit: 1, blend: 1, fog: 0, tint: [1, 1, 1, .95] }); SPR.iceMat = R.mat({ tex: iceTex(), unlit: 1, blend: 1, fog: 0, tint: [1, 1, 1, .9] }); SPR.peaceMat = R.mat({ tex: baguaTex(), unlit: 1, blend: 1, fog: 0, tint: [.6, 1, .8, .8] });
  SPR.pillar = R.mkMesh(mergeGeos([{ g: gBox(.22, 90, .22), t: [0, 45, 0], c: [1, 1, 1] }])); SPR.pillarMat = R.mat({ unlit: 1, blend: 1, noDepth: 1, fog: 0, tint: [1, .15, .12, .55] });
  SPR.mesh = R.mkMesh(mergeGeos([{ g: gPlane(1, 1) }]));
  SPR.puff = R.tex(TG.puff(), { nomip: true }); SPR.glow = R.tex(TG.glow(), { nomip: true });
  SPR.mat = R.mat({ unlit: 1, blend: 1, noDepth: 1, fog: 1 });
  const sky = mergeGeos([{ g: gSphere(1, 20, 12), cfn: (x, y) => { const t = y; if (t < 0) return mixc([.78, .83, .82], [.84, .9, .94], clamp(1 + t * 5, 0, 1)); return mixc(mixc([.84, .9, .95], [.52, .72, .93], clamp(t * 3, 0, 1)), [.30, .52, .86], clamp((t - .35) * 1.4, 0, 1)); } }]);
  SPR.sky = R.mkMesh(sky); SPR.skyMat = R.mat({ unlit: 1, fog: 0, two: 1, noDepth: 1 }); SPR.skyCur = SPR.sky;
  SPR.skyNight = R.mkMesh(mergeGeos([{ g: gSphere(1, 24, 14) }])); SPR.skyNightMat = R.mat({ tex: R.tex(TG.skyNight(), { nomip: true }), unlit: 1, fog: 0, two: 1, noDepth: 1 });
  SPR.skySpace = SPR.skyNight; SPR.skySpaceMat = R.mat({ tex: R.tex(TG.skySpace(), { nomip: true }), unlit: 1, fog: 0, two: 1, noDepth: 1 }); SPR.skyNeonMat = R.mat({ tex: R.tex(TG.skyNeon(), { nomip: true }), unlit: 1, fog: 0, two: 1, noDepth: 1 });
  SPR.crate = R.mkMesh(mergeGeos([{ g: gBox(.4, .4, .4) }])); SPR.crateMat = R.mat({ tex: R.tex(TG.crate(), {}), spec: .2 });
  SPR.flagPole = R.mkMesh(mergeGeos([{ g: gCyl(.04, .05, 3.6, 8, 1), t: [0, 1.8, 0], c: [.85, .85, .88] }, { g: gSphere(.07, 8, 6), t: [0, 3.65, 0], c: [.9, .8, .3] }]));
  SPR.flagCloth = R.mkMesh(mergeGeos([{ g: gBox(1.2, .75, .03), t: [.62, 3.15, 0] }]));
  SPR.flagMat = [R.mat({ tint: [.85, .15, .15, 1], spec: .1 }), R.mat({ tint: [.15, .35, .9, 1], spec: .1 })];
  SPR.ring = R.mkMesh(mergeGeos([{ g: gCyl(2.2, 2.2, .02, 28, 1, true), t: [0, .03, 0] }]));
  SPR.ringMat = [R.mat({ tint: [.9, .2, .2, .35], unlit: 1, blend: 1, noDepth: 1, two: 1 }), R.mat({ tint: [.2, .4, .95, .35], unlit: 1, blend: 1, noDepth: 1, two: 1 })];
  SPR.gren = R.mkMesh(mergeGeos([{ g: gCyl(.045, .045, .17, 10, 1), c: [1, 1, 1] }, { g: gCyl(.02, .02, .04, 8, 1), t: [0, .105, 0], c: [.7, .7, .7] }]));
  SPR.webBall = R.mkMesh(mergeGeos([{ g: gSphere(1, 12, 9), s: [.085, .075, .14] }]));
  SPR.webBead = R.mkMesh(mergeGeos([{ g: gSphere(.023, 6, 5) }]));
  SPR.webMat = R.mat({ tint: [.95, .97, 1, 1], spec: .25 });
  SPR.grenMat = { flash: R.mat({ tint: [.85, .85, .9, 1], spec: .6 }), smoke: R.mat({ tint: [.3, .55, .35, 1], spec: .4 }), lure: R.mat({ tint: [.9, .3, .25, 1], spec: .4 }) };
  SPR.camMesh = R.mkMesh(mergeGeos([{ g: gBox(.17, .1, .07), c: [.12, .12, .14] }, { g: gCyl(.032, .036, .05, 12, 1), t: [0, 0, .06], r: [PI / 2, 0, 0], c: [.05, .05, .06] }, { g: gBox(.05, .015, .03), t: [.05, .06, 0], c: [.7, .7, .72] }, { g: gBox(.17, .035, .071), t: [0, .03, 0], c: [.62, .62, .65] }]));
  SPR.camMat = R.mat({ spec: .4 });
  SPR.fpHand = R.mkMesh(mergeGeos([{ g: gSphere(.04, 10, 8), s: [1, .75, 1.3], t: [0, 0, 0], c: [1, 1, 1] }]));
  SPR.fpArm = R.mkMesh(mergeGeos([{ g: gCyl(.042, .056, .5, 10, 1), t: [0, 0, .25], r: [PI / 2, 0, 0], c: [1, 1, 1] }]));
}
function drawSprite(tex, x, y, z, w, h, col, alpha, noDepthTest) {
  const cw = R._cw, M = SPR.tmp;
  M[0] = cw[0] * w; M[1] = cw[1] * w; M[2] = cw[2] * w; M[3] = 0; M[4] = cw[4] * h; M[5] = cw[5] * h; M[6] = cw[6] * h; M[7] = 0; M[8] = cw[8]; M[9] = cw[9]; M[10] = cw[10]; M[11] = 0; M[12] = x; M[13] = y; M[14] = z; M[15] = 1;
  const m = SPR.mat; m.tex = tex; m.tint[0] = col[0]; m.tint[1] = col[1]; m.tint[2] = col[2]; m.tint[3] = alpha; R.draw(SPR.mesh, M, m);
}
function nameTexFor(a) {
  if (a.nameTex) return a.nameTex;
  const c = cv(256, 64), g = c.getContext('2d'); g.font = '700 34px "Noto Sans TC","Microsoft JhengHei",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.75)'; g.strokeText(a.name, 128, 34); g.fillStyle = '#fff'; g.fillText(a.name, 128, 34);
  a.nameTex = R.tex(c, { nomip: true }); return a.nameTex;
}
let _dz = null;
function dizzyTex() { if (_dz) return _dz; const c = cv(256, 128), g = c.getContext('2d'); g.font = '900 70px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd21a'; g.strokeStyle = '#7a4a00'; g.lineWidth = 6; for (const [x, y] of [[50, 70], [128, 40], [206, 70]]) { g.strokeText('★', x, y); g.fillText('★', x, y); } g.font = '900 38px Arial'; g.strokeText('✦', 128, 100); g.fillText('✦', 128, 100); return (_dz = R.tex(c, { nomip: true })); }
const _sayC = {};
function sayTex(txt) {
  if (_sayC[txt]) return _sayC[txt]; const c = cv(512, 134), g = c.getContext('2d');
  g.fillStyle = '#fff'; g.strokeStyle = '#2a2018'; g.lineWidth = 6; g.beginPath(); g.roundRect ? g.roundRect(6, 6, 500, 96, 26) : g.rect(6, 6, 500, 96); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(226, 100); g.lineTo(256, 130); g.lineTo(286, 100); g.closePath(); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.fillRect(232, 96, 48, 8);
  g.fillStyle = '#2a2018'; g.font = '700 46px "Noto Sans TC","Microsoft JhengHei",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 256, 56);
  return (_sayC[txt] = R.tex(c, { nomip: true }));
}
function drawSkyDome(c) { const m = World.cur, n = m && m.night, sk = m && m.skyKind; M4.trs(SPR.skyM, c.x, c.y, c.z, 0, 0, 0, 520, 520, 520); if (sk === 'space') R.draw(SPR.skySpace, SPR.skyM, SPR.skySpaceMat); else if (sk === 'neon') R.draw(SPR.skySpace, SPR.skyM, SPR.skyNeonMat); else R.draw(n ? SPR.skyNight : SPR.sky, SPR.skyM, n ? SPR.skyNightMat : SPR.skyMat); }
function drawSkyFx(c, t) {
  const m = World.cur; if (!m || m.indoor || m.skyKind) return;
  if (m.night) { drawSprite(SPR.glow, c.x + R.sun[0] * 480, c.y + R.sun[1] * 480, c.z + R.sun[2] * 480, 210, 210, [.5, .58, .9], .45); drawSprite(SPR.glow, c.x + R.sun[0] * 480, c.y + R.sun[1] * 480, c.z + R.sun[2] * 480, 62, 62, [.92, .96, 1], 1); return; }
  drawSprite(SPR.glow, c.x + R.sun[0] * 480, c.y + R.sun[1] * 480, c.z + R.sun[2] * 480, 120, 120, [1, .96, .8], .9);
  for (let k = 0; k < CLOUDS.length; k++) { const q = CLOUDS[k]; drawSprite(SPR.puff, c.x + Math.cos(q.a + t * .004) * q.r, q.h, c.z + Math.sin(q.a + t * .004) * q.r, q.w, q.w * .34, [1, 1, 1], .8); }
}
function horrorFx(list, c, t) {
  const W = World, d2 = (x, z) => (x - c.x) ** 2 + (z - c.z) ** 2;
  for (const g of W.ghosts) { const gx = g.x + Math.sin(t * .35 + g.ph) * 1.6, gz = g.z + Math.cos(t * .3 + g.ph * 1.3) * 1.6, d = d2(gx, gz); if (d > 5600) continue; list.push({ x: gx, y: g.y + 1.15 + Math.sin(t * .9 + g.ph) * .18, z: gz, w: 1.15, h: 2.3, a: .8 + .2 * Math.sin(t * 2 + g.ph), k: 6, d }); }
  for (const l of W.fxLights) { const d = d2(l.x, l.z); if (d > 4900) continue; const fl = .78 + .22 * Math.sin(t * (7 + l.ph) + l.ph * 3) * Math.sin(t * 2.3 + l.ph); list.push({ x: l.x, y: l.y, z: l.z, w: 2.8, a: .85 * fl, k: 7, d, col: l.c }); }
  for (const e of W.eyes || []) { if (Math.sin(t * .6 + e[0] * 3) > .7) continue; const d = d2(e[0], e[2]); if (d > 3600) continue; list.push({ x: e[0], y: e[1], z: e[2], w: 1, a: .95, k: 8, d }); }
  for (const m of W.mist || []) { const x = m.x + Math.sin(t * .1 + m.ph) * 3, z = m.z + Math.cos(t * .08 + m.ph) * 3, d = d2(x, z); if (d > 4900) continue; list.push({ x, y: .55, z, w: m.s * 1.3, h: m.s * .38, a: .15, k: 9, d }); }
}
function applyNightEnv(viewer) {
  const b = World.baseEnv; if (!b) return; const nt = (visImmune(G.player) ? { by: null, e: 0 } : (G.sk && G.sk.night) || { by: null, e: 0 }); let k = 1, tint = [1, 1, 1], nv = false;
  if (nt.by && nt.e >= 1.5) {
    if (viewer !== nt.by) { k = lerp(1, World.id === 'night' ? .4 : .2, clamp((nt.e - 1.5) / .8, 0, 1)); } else if (nt.e >= 2.5) { nv = true; k = .3; tint = [.35, 1, .4]; }
    const rem = 31.5 - nt.e; if (rem < .5) k = lerp(1, k, clamp(rem / .5, 0, 1));
  }
  G.plateK = (nt.by && viewer !== nt.by && nt.e >= 1.5) ? Math.max(.3, k * .9) : 1;
  const key = k + '|' + tint.join() + '|' + World.id;
  if (key !== applyNightEnv.key) { for (const kk of ['sunCol', 'sky', 'gnd', 'fog']) R.env[kk] = b[kk].map((v, i) => v * k * tint[i]); for (const m of [SPR.skyMat, SPR.skyNightMat, SPR.skySpaceMat, SPR.skyNeonMat]) for (let q = 0; q < 3; q++) m.tint[q] = k * tint[q]; applyNightEnv.key = key; }
  if (nv !== applyNightEnv.nv) { applyNightEnv.nv = nv; document.getElementById('nvov').classList.toggle('on', nv); }
}
function drawWorldFrame() {
  const c = R.cam, pl = G.player || (G.demo ? G.view : null); applyNightEnv(pl);
  if (R.shadowOn()) {
    const fw = [-Math.sin(c.yaw), -Math.cos(c.yaw)]; R.beginShadow(c.x + fw[0] * 16, 0, c.z + fw[1] * 16); World.drawShadow();
    for (const a of G.actors) { if (a === pl || a.invis || (!a.alive && a.deadT > 3)) continue; if (Math.abs(a.x - c.x) > 80 || Math.abs(a.z - c.z) > 80) continue; drawAvatar(a); } for (const q of G.clones) drawAvatar(q);
    R.endShadow();
  }
  R.begin();
  // 天空（不寫深度，最先畫）
  drawSkyDome(c);
  World.draw();
  // 掉落物
  const t = G.time;
  for (const p of G.pickups) { if (!p.on) continue; if (!R.visible(p.x, p.y + .9, p.z, .8)) continue; M4.trs(SPR.tmp2, p.x, p.y + .75 + Math.sin(t * 2 + p.x) * .08, p.z, .3, t * 1.4, 0, 1, 1, 1); R.draw(SPR.crate, SPR.tmp2, SPR.crateMat); }
  for (const g of G.grenades) { M4.trs(SPR.tmp2, g.x, g.y, g.z, g.spin, g.spin * .6, 0, 1, 1, 1); R.draw(SPR.gren, SPR.tmp2, SPR.grenMat[g.type] || SPR.grenMat.flash); }
  for (const w of G.webs) { M4.trs(SPR.tmp2, w.x, w.y, w.z, w.sp * .7, w.sp, 0, 1, 1, 1); R.draw(SPR.webBall, SPR.tmp2, SPR.webMat); } // 絲彈
  for (const a of G.actors) { // 蛛絲
    const w = a.web; if (!w || !a.alive) continue;
    const pu = w.k === 'pull' && w.o, hx = a.x, hy = a.y + 1.3, hz = a.z;
    const tx = pu ? w.o.x : w.x, ty = pu ? w.o.y + 1.1 : w.y, tz = pu ? w.o.z : w.z;
    for (let i = 3; i <= 16; i++) { const u = i / 16; M4.trs(SPR.tmp2, hx + (tx - hx) * u, hy + (ty - hy) * u, hz + (tz - hz) * u, 0, 0, 0, 1, 1, 1); R.draw(SPR.webBead, SPR.tmp2, SPR.webMat); }
  }
  if (G.mode === 'ctf') for (const f of G.flags) {
    if (!f.carrier) { M4.trs(SPR.tmp2, f.hx, 0, f.hz, 0, 0, 0, 1, 1, 1); R.draw(SPR.ring, SPR.tmp2, SPR.ringMat[f.team]); }
    const sway = Math.sin(t * 3 + f.team) * .15; let x = f.x, y = f.y, z = f.z, sc = 1;
    if (f.carrier) { const a = f.carrier, ff = FWD(a.yaw); x = a.x - ff[0] * .3; z = a.z - ff[1] * .3; y = a.y + .2; sc = .5; if (a === pl) continue; }
    M4.trs(SPR.tmp2, x, y, z, 0, sway, 0, sc, sc, sc); R.draw(SPR.flagPole, SPR.tmp2, SPR.grenMat.flash);
    R.draw(SPR.flagCloth, SPR.tmp2, SPR.flagMat[f.team]);
  }
  // 結界與冰面（貼地）
  { R.polyOffset(true); const rot = G.time * .5;
    for (const a of G.actors) if (a.wd && a.alive && R.visible(a.x, a.y, a.z, 5.5)) { M4.trs(SPR.tmp2, a.x, a.y + .05, a.z, 0, rot, 0, 10, 1, 10); R.draw(AV.blob, SPR.tmp2, SPR.baguaMat); }
    for (const z of G.zones) if (z.k === 'ice' && R.visible(z.x, 0, z.z, 5.5)) { M4.trs(SPR.tmp2, z.x, (z.by ? z.by.y : 0) + .05, z.z, 0, 0, 0, 10, 1, 10); R.draw(AV.blob, SPR.tmp2, SPR.iceMat); }
    for (const z of G.zones) if (z.k === 'peace' && R.visible(z.x, 0, z.z, 6.5)) { M4.trs(SPR.tmp2, z.x, (z.by ? z.by.y : 0) + .05, z.z, 0, G.time * .4, 0, 12, 1, 12); R.draw(AV.blob, SPR.tmp2, SPR.peaceMat); }
    R.polyOffset(false); }
  // 英雄
  const ps = Device.mobile ? 1.32 : 1.0;
  for (const a of G.actors) {
    if (a === pl || a.invis) continue; if (!a.alive && a.deadT > 3) continue;
    if (!R.visible(a.x, a.y + .9, a.z, 1.4)) continue;
    a.plateScale = ps; drawAvatar(a);
  }
  for (const q of G.clones) { if (!R.visible(q.x, q.y + .9, q.z, 1.4)) continue; q.plateScale = ps; drawAvatar(q); }
  // 通天視野：全隊可見的敵人紅光柱
  { const bc = G.sk.beacon; if (bc.t > 0 && bc.by && pl && (pl === bc.by || !enemyOf(bc.by, pl))) for (const a of G.actors) { if (!a.alive || !enemyOf(bc.by, a)) continue; SPR.pillarMat.tint[3] = .35 + .2 * Math.sin(G.time * 6); M4.trs(SPR.tmp2, a.x, a.y, a.z, 0, 0, 0, 1, 1, 1); R.draw(SPR.pillar, SPR.tmp2, SPR.pillarMat); } }
  // 影子
  R.polyOffset(true);
  for (const a of G.actors) { if (a.invis || (!a.alive && a.deadT > 2.5)) continue; if (!R.visible(a.x, a.y, a.z, 1.2)) continue; a.blobS = (a.alive ? 1.25 : 1.6) * (a.miniT > 0 ? .5 : 1); drawBlob(a); } for (const q of G.clones) if (R.visible(q.x, q.y, q.z, 1.2)) { q.blobS = 1.25; drawBlob(q); }
  R.polyOffset(false);
  // 透明：雲、煙、特效、名字
  drawSkyFx(c, t);
  const list = [];
  for (const s of G.smokes) {
    const fade = s.t > s.life - 3 ? (s.life - s.t) / 3 : 1, grow = Math.min(1, s.t * 2.2);
    for (const p of s.puffs) { const ox = s.x + p.ox * s.r * .9, oy = s.y + 1.2 + p.oy * s.r * .6, oz = s.z + p.oz * s.r * .9; list.push({ x: ox, y: oy, z: oz, w: s.r * 1.5 * p.s, a: .34 * fade * grow, k: 0, d: (ox - c.x) ** 2 + (oy - c.y) ** 2 + (oz - c.z) ** 2 }); }
  }
  for (const a of G.actors) { if (!(a.redT > 0) || a === pl || !a.alive) continue; list.push({ x: a.x, y: a.y + 1.0, z: a.z, w: 2.8, a: .5 + .25 * Math.sin(G.time * 14), k: 5, d: (a.x - c.x) ** 2 + (a.z - c.z) ** 2 }); }
  for (const l of G.lures) { const on = Math.sin(l.t * 14) > 0; list.push({ x: l.x, y: l.y + .2, z: l.z, w: on ? .7 : .3, a: 1, k: 2, d: (l.x - c.x) ** 2 + (l.z - c.z) ** 2 }); }
  if (World.cur.night) horrorFx(list, c, t);
  for (const a of G.actors) {
    if (!a.alive || a === pl) continue; const dd2 = (a.x - c.x) ** 2 + (a.z - c.z) ** 2;
    if (a.dackE >= 1) for (let q = 0; q < 12; q++) { const an = t * .8 + q * .9, rr = 1.0 + (q % 4) * .4; list.push({ x: a.x + Math.cos(an) * rr, y: a.y + .4 + (q % 5) * .4, z: a.z + Math.sin(an) * rr, w: 3.2, a: .76, k: 0, d: dd2 }); }
    if (applyNightEnv.nv && !a.invis) { const cc = [[1, .2, .1], [1, .55, .12], [1, .9, .25]][a.id % 3]; list.push({ x: a.x, y: a.y + 1.2, z: a.z, w: 1.9, a: .9, k: 15, col: cc, d: dd2 }); }
    if (G.bountyId === a && !a.invis) list.push({ x: a.x, y: a.y + 1.2, z: a.z, w: 1.6 + Math.min(a.kills, 10) * .22, a: .35 + Math.min(a.kills, 10) * .05, k: 15, col: [1, .82, .2], d: dd2 });
  }
  for (const a of G.actors) { if (a.alive && a.ctrlT > 0) list.push({ x: a.x, y: a.y + 1.95, z: a.z, w: .9, a: 1, k: 13, d: (a.x - c.x) ** 2 + (a.z - c.z) ** 2 }); if (a.alive && a.cleanFx > 0 && !a.invis) { const q = 1 - a.cleanFx / .7; list.push({ x: a.x, y: a.y + .9, z: a.z, w: 1 + q * 3.2, a: .8 * (1 - q), k: 14, d: (a.x - c.x) ** 2 + (a.z - c.z) ** 2 }); } }
  for (const a of G.actors) { if (!a.alive || a === pl) continue; const dd = (a.x - c.x) ** 2 + (a.z - c.z) ** 2; if (a.shieldT > 0) list.push({ x: a.x, y: a.y + .75, z: a.z, w: 2.3, a: .5 + .2 * Math.sin(G.time * 8), k: 12, d: dd }); if (a.say) list.push({ x: a.x, y: a.y + 1.95, z: a.z, w: 2.0, a: clamp(a.say.t / .25, 0, 1), k: 11, a_: a, d: dd }); }
  for (const f of G.fx) if (f.k === 'puff') { const q = f.t / f.d; list.push({ x: f.x, y: f.y + q * .5, z: f.z, w: 1.2 + q * 1.8, a: .8 * (1 - q), k: 0, d: (f.x - c.x) ** 2 + (f.z - c.z) ** 2 }); }
  for (const f of G.fx) if (f.k === 'shard') { const y = Math.max(f.g + .05, f.y + f.vy * f.t - 9 * f.t * f.t), fl = f.t > .6 && y <= f.g + .06; list.push({ x: f.x + f.vx * Math.min(f.t, .9), y, z: f.z + f.vz * Math.min(f.t, .9), w: .3, a: 1 - Math.max(0, f.t - 2.4) / .8, k: 15, col: f.col, d: (f.x - c.x) ** 2 + (f.z - c.z) ** 2 }); }
  for (const a of G.actors) if (a.alive && (a.pcast || (a.chant && (a.chant.k === 'soom' || a.chant.k === 'dec')))) list.push({ x: a.x, y: a.y + .9, z: a.z, w: 2.6 + Math.sin(G.time * 14) * .3, a: .75, k: 15, col: a.chant && a.chant.k === 'dec' ? [.5, .85, 1] : [.7, .3, 1], d: (a.x - c.x) ** 2 + (a.z - c.z) ** 2 });
  for (const f of G.fx) if (f.k === 'flash') { const q = f.t / f.d; list.push({ x: f.x, y: f.y, z: f.z, w: 5 + q * 8, a: 1 - q, k: 3, d: (f.x - c.x) ** 2 + (f.z - c.z) ** 2 }); }
  if (!isDM() && pl) for (const a of G.actors) { if (a === pl || a.invis || !a.alive || a.team !== pl.team) continue; const d2 = (a.x - c.x) ** 2 + (a.z - c.z) ** 2; if (d2 > 3600) continue; list.push({ x: a.x, y: a.y + 1.8, z: a.z, w: 1.5, a: 1, k: 1, a_: a, d: d2 }); }
  list.sort((p, q) => q.d - p.d);
  for (const s of list) {
    if (s.k === 0) drawSprite(SPR.puff, s.x, s.y, s.z, s.w, s.w, [1, 1, 1], s.a);
    else if (s.k === 1) { const w = 1.5; drawSprite(nameTexFor(s.a_), s.x, s.y, s.z, w, w * .25, pl.team === 0 ? [1, .8, .8] : [.8, .88, 1], .95); }
    else if (s.k === 5) drawSprite(SPR.glow, s.x, s.y, s.z, s.w, s.w * 1.25, [1, .08, .08], s.a);
    else if (s.k === 2) drawSprite(SPR.glow, s.x, s.y, s.z, s.w, s.w, [1, .3, .2], s.a);
    else if (s.k === 11) drawSprite(sayTex(s.a_.say.txt), s.x, s.y, s.z, s.w, s.w * .26, [1, 1, 1], s.a);
    else if (s.k === 15) drawSprite(SPR.glow, s.x, s.y, s.z, s.w, s.w * .6, s.col, s.a);
    else if (s.k === 13) drawSprite(dizzyTex(), s.x, s.y + Math.sin(G.time * 6) * .05, s.z, s.w * 1.4, s.w * .7, [1, 1, 1], 1);
    else if (s.k === 14) { drawSprite(SPR.glow, s.x, s.y, s.z, s.w, s.w, [.5, 1, .7], s.a); drawSprite(SPR.glow, s.x, s.y + .3, s.z, s.w * .5, s.w * .5, [1, 1, .8], s.a); }
    else if (s.k === 12) drawSprite(SPR.glow, s.x, s.y, s.z, s.w, s.w * 1.3, [.4, .75, 1], s.a);
    else if (s.k === 6) drawSprite(World.spriteTex.ghost, s.x, s.y, s.z, s.w, s.h, [.86, .95, 1], s.a);
    else if (s.k === 7) drawSprite(SPR.glow, s.x, s.y, s.z, s.w, s.w, s.col, s.a);
    else if (s.k === 8) { drawSprite(SPR.glow, s.x - .09, s.y, s.z, .22, .16, [1, .05, .04], s.a); drawSprite(SPR.glow, s.x + .09, s.y, s.z, .22, .16, [1, .05, .04], s.a); }
    else if (s.k === 9) drawSprite(SPR.puff, s.x, s.y, s.z, s.w, s.h, [.55, .64, .8], s.a);
    else drawSprite(SPR.glow, s.x, s.y, s.z, s.w, s.w, [1, 1, 1], s.a);
  }
  // 第一人稱手
  if (pl && pl.alive && !G.demo && G.state !== 'menu' && G.binK < .5) drawFP();
}
function drawFP() {
  const pl = G.player, O = pl.av.outfit, fp = G.fp, t = G.time, cw = R._cw;
  R.beginFP(1.0);
  const sleeve = O.O.key === 'f' ? [.94, .92, .88] : O.O.key === 'm1' ? O.skin : [.25, .13, .4];
  const skin = O.skin;
  const mat = (c) => { SPR.fpMat[c.join()] = SPR.fpMat[c.join()] || R.mat({ tint: [c[0], c[1], c[2], 1], spec: .08 }); return SPR.fpMat[c.join()]; };
  const mA = mat(sleeve), mH = mat(skin);
  const sway = Math.sin(G.camBob * 2.4) * .01 * Math.min(1, Math.hypot(pl.vx, pl.vz) / 4);
  const camU = fp.camT > 0 ? Math.sin(clamp(fp.camT / .55, 0, 1) * PI) : 0, thr = fp.throwT > 0 ? fp.throwT / .4 : 0, run = pl.sprinting ? .08 : 0;
  const hold = G.slots.some(s => s && s.type === 'cam') ? 0 : 0;
  const place = (x, y, z, rx, ry, rz, mesh, m) => { const L = SPR.tmp2; M4.trs(L, x, y, z, rx, ry, rz, 1, 1, 1); M4.mul(L, cw, L); R.draw(mesh, L, m); };
  // 右手 / 左手：閒置時收在畫面下緣，使用道具時抬起
  const use = Math.max(camU, Math.min(1, thr * 1.4)), rest = 1 - use;
  const rp = [.24 - camU * .15, -.27 - rest * .2 + camU * .12 + sway - run, -.55 - thr * .12], lp = [-.24 + camU * .15, -.27 - rest * .2 + camU * .12 - sway - run, -.55];
  place(rp[0], rp[1], rp[2], .38 - camU * .25 + thr * .8, -.12, 0, SPR.fpArm, mA); place(rp[0], rp[1], rp[2], 0, 0, 0, SPR.fpHand, mH);
  place(lp[0], lp[1], lp[2], .38 - camU * .25, .12, 0, SPR.fpArm, mA); place(lp[0], lp[1], lp[2], 0, 0, 0, SPR.fpHand, mH);
  if (camU > .02) place(0, -.15 + camU * .05, -.55, 0, 0, 0, SPR.camMesh, SPR.camMat);
  if (thr > 0.02) place(rp[0], rp[1] + .03, rp[2] - .03, thr * 2, 0, 0, SPR.gren, SPR.grenMat.flash);
  R.endFP();
}
function drawOrbit() {
  const m = World.cur, o = m.orbit || { c: [0, 0], r: 28, h: 11, ly: 1.5 }, c = R.cam, a = G.time * .13 + (G.orbitSeed || 0);
  c.x = o.c[0] + Math.cos(a) * o.r; c.z = o.c[1] + Math.sin(a) * o.r; c.y = o.h + Math.sin(G.time * .3) * .6;
  const dx = o.c[0] - c.x, dz = o.c[1] - c.z, dist = Math.hypot(dx, dz);
  c.yaw = Math.atan2(-dx, -dz); c.pitch = Math.atan2(o.ly - c.y, dist); c.fov = 1.05; c.roll = 0;
  R.begin(); drawSkyDome(c); World.draw(); const t = G.time; drawSkyFx(c, t);
  const list = []; if (m.night) horrorFx(list, c, t); list.sort((p, q) => q.d - p.d);
  for (const s of list) { if (s.k === 6) drawSprite(World.spriteTex.ghost, s.x, s.y, s.z, s.w, s.h, [.86, .95, 1], s.a); else if (s.k === 7) drawSprite(SPR.glow, s.x, s.y, s.z, s.w, s.w, s.col, s.a); else if (s.k === 9) drawSprite(SPR.puff, s.x, s.y, s.z, s.w, s.h, [.55, .64, .8], s.a); }
}
function drawPreview() {
  if (document.getElementById('charsel').classList.contains('hidden')) { drawOrbit(); return; }
  // 選單：旋轉的英雄 + 環繞鏡頭
  const a = G.preview; if (!a) return; const c = R.cam, t = G.time * .35, pv = World.cur.preview || [4, 15], cx = pv[0], cz = pv[1];
  a.x = cx; a.z = cz; a.y = 0; a.sp = 0; a.team = -1; a.plateScale = 1.0;
  const ang = .3 + Math.sin(G.time * .45) * .55, dist = 4.9;
  a.yaw = Math.atan2(Math.sin(ang + .2), -Math.cos(ang + .2)) + Math.sin(G.time * .9) * .3; // 英雄始終朝向鏡頭附近，臉一直看得到
  c.x = cx - Math.sin(ang + .2) * dist; c.z = cz + Math.cos(ang + .2) * dist; c.y = 1.05; c.fov = .9; { const th = Math.tan(.45), asp = c.asp || 1.8; c.yaw = Math.atan2(-(cx - c.x), -(cz - c.z)) + Math.atan(.64 * th * asp); c.pitch = -.06 + Math.atan(.55 * th); } c.roll = 0;
  R.begin(); drawSkyDome(c); World.draw();
  a.plateScale = 1; drawAvatar(a); R.polyOffset(true); a.blobS = 1.3; drawBlob(a); R.polyOffset(false);
  drawSkyFx(c, G.time);
}
