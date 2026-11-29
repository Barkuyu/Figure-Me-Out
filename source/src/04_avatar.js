/* ================= 英雄（依參考圖：白襯衫牛仔寬褲／黑T黑長褲／紫帽T工裝褲） ================= */
const OUTFITS = [
  { key: 'f', label: '蘇蘇Susu', sub: '', skill: { name: '顛倒乾坤', desc: '揮動魔法，讓其他玩家的移動方向顛倒 7 秒。冷卻 20 秒。' }, H: 1.66, skin: '#efcbb0', hipX: .088, shX: .185, tz: .56, hair: '#4a2f22', hair2: '#8d5c3b', female: true,
    torso: [[.001, -.16], [.205, -.16], [.195, -.08], [.162, .05], [.15, .17], [.152, .28], [.17, .38], [.182, .46], [.172, .51], [.12, .545], [.056, .56], [.05, .595], [.001, .595]] },
  { key: 'm1', label: '艾迪Eddie', sub: '', skill: { name: '銅牆鐵壁', desc: '展開護盾 6 秒，擋下一次輸入攻擊並刷新號碼。冷卻 15 秒。' }, H: 1.78, skin: '#d8a883', hipX: .1, shX: .245, tz: .52, hair: '#0f0f12',
    torso: [[.001, -.09], [.197, -.09], [.2, .0], [.186, .1], [.19, .22], [.224, .36], [.25, .46], [.246, .53], [.176, .57], [.07, .595], [.058, .63], [.001, .63]] },
  { key: 'm2', label: '駭客Hacker', sub: '', skill: { name: '紫電干擾', desc: '讓其他玩家的數字鍵錯亂 5 秒。冷卻 25 秒。' }, H: 1.76, skin: '#c99a76', hipX: .098, shX: .228, tz: .52, hair: '#0d0d10',
    torso: [[.001, -.10], [.222, -.10], [.227, -.02], [.212, .1], [.217, .22], [.238, .36], [.257, .46], [.252, .53], [.19, .57], [.13, .60], [.118, .645], [.001, .645]] }
];
OUTFITS.push(
  { key: 'sumi', label: '蘇米Sumi', sub: '', skill: { name: '精靈力量', desc: '跳得比常人高 1.65 倍，二段跳後可向前急速衝刺（距離 1.3 倍）。' }, H: 1.5, skin: '#dcbb92', hipX: .085, shX: .16, tz: .78, hair: '#c9a878', hair2: '#e7d3ae', female: true, passive: true,
    torso: [[.001, -.12], [.15, -.1], [.19, .0], [.2, .1], [.19, .22], [.17, .34], [.13, .46], [.08, .54], [.001, .56]] },
  { key: 'eric', label: '戲法Trick', sub: '', skill: { name: '幻影易容', desc: '號碼偽裝成最近玩家，最長 20 秒。偽裝號碼一被輸入就解除並冷卻 25 秒；輸入自己號碼者淘汰（不計分）。' }, H: 1.78, skin: '#d2a27c', hipX: .1, shX: .235, tz: .52, hair: '#2d2824', hair2: '#6d6760',
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'mike', label: '襲影軍官Quick', sub: '', skill: { name: '疾風之速', desc: '移動速度是一般英雄的 2.5 倍；每移動 3 公尺就隱形 0.3 秒。' }, H: 1.74, skin: '#dcb18e', hipX: .1, shX: .235, tz: .54, gen: { top: '#262238', top2: '#b98cff', pants: '#19172a', shoe: '#120f1c', hair: '#2a2740', style: 'short', acc: ['aerohelm', 'epaulet', 'streak'], accC: '#b98cff' }, hair: '#b0702f', hair2: '#d89b52', passive: true,
    torso: [[.001, -.1], [.22, -.1], [.235, -.02], [.225, .1], [.23, .24], [.26, .38], [.275, .47], [.26, .54], [.18, .575], [.075, .6], [.06, .63], [.001, .63]] }
);
OUTFITS.push(
  { key: 'belt', label: '貝雷特Belt', hidden: true, sub: '', skill: { name: '烏賊戲法', desc: '噴墨遮住其他玩家畫面 35%，持續 3 秒。冷卻 25 秒。' }, H: 1.66, skin: '#f0cdb0', hipX: .095, shX: .19, tz: .54, hair: '#222', hair2: '#444', female: true, gen: { top: '#2c2a58', top2: '#8a5cc9', pants: '#1f1f33', shoe: '#552a2a', hair: '#3a261c', style: 'bob', acc: ['beret'], accC: '#a8222c' },
    torso: [[.001, -.16], [.2, -.16], [.19, -.08], [.16, .05], [.15, .17], [.152, .28], [.17, .38], [.18, .46], [.17, .51], [.12, .545], [.056, .56], [.05, .595], [.001, .595]] },
  { key: 'eagle', label: '倍視Focus', sub: '', skill: { name: '靶靶命中', desc: '所有人的號碼牌放大四倍並朝向你，持續 7 秒。冷卻 15 秒。' }, H: 1.78, skin: '#c99572', hipX: .095, shX: .235, tz: .54, hair: '#222', hair2: '#444', female: false, gen: { top: '#5a6b3a', top2: '#2e3a1f', pants: '#4a4636', shoe: '#2a2018', hair: '#4a2e1a', style: 'spiky', acc: ['goggles'], accC: '#e0b030' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'ray', label: '躍虎Ray', sub: '', skill: { name: '敖天術式', desc: '起跳瞬間隱身，落地現形。走下邊緣的自然落下不會隱身。' }, H: 1.77, skin: '#e6c4a4', hipX: .095, shX: .235, tz: .54, hair: '#222', hair2: '#444', female: false, gen: { top: '#1d1f2e', top2: '#38d0ff', pants: '#2a2c3d', shoe: '#e8eef5', hair: '#dfe6f0', style: 'spiky', acc: [], accC: '#38d0ff' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'lydia', label: '貓女Lydia', sub: '', skill: { name: '幻影蹤跡', desc: '噴白煙後隱身 5 秒，每 1.5 秒現形 0.1 秒。冷卻 8 秒。' }, H: 1.64, skin: '#efcbb0', hipX: .095, shX: .19, tz: .54, hair: '#222', hair2: '#444', female: true, gen: { top: '#17151c', top2: '#c93a8a', pants: '#17151c', shoe: '#17151c', hair: '#3b1f5a', style: 'long', acc: ['catears'], accC: '#17151c' },
    torso: [[.001, -.16], [.2, -.16], [.19, -.08], [.16, .05], [.15, .17], [.152, .28], [.17, .38], [.18, .46], [.17, .51], [.12, .545], [.056, .56], [.05, .595], [.001, .595]] },
  { key: 'lin', label: '王心靈Lin', sub: '', skill: { name: '心靈控制', desc: '周圍 3 公尺內的人會背對你走開 3.5 秒。冷卻 12 秒。' }, H: 1.76, skin: '#f0d2b6', hipX: .095, shX: .235, tz: .54, hair: '#222', hair2: '#444', female: false, gen: { top: '#f4efe0', top2: '#d9a93a', pants: '#e3dccb', shoe: '#8a6a2a', hair: '#15151a', style: 'short', acc: ['headband'], accC: '#d9a93a' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'lessie', label: '潔淨Jessie', sub: '', skill: { name: '淨化之光', desc: '每 2 秒淨化 0.5 秒：清除負面狀態，並無效化此刻的輸入攻擊與技能指定。' }, H: 1.65, skin: '#f3d6bd', hipX: .095, shX: .19, tz: .54, hair: '#222', hair2: '#444', female: true, gen: { top: '#8fd6a8', top2: '#fff6c8', pants: '#f2f0e4', shoe: '#c9a050', hair: '#e8cd7a', style: 'ponytail', acc: ['flower'], accC: '#ff8fb0' },
    torso: [[.001, -.16], [.2, -.16], [.19, -.08], [.16, .05], [.15, .17], [.152, .28], [.17, .38], [.18, .46], [.17, .51], [.12, .545], [.056, .56], [.05, .595], [.001, .595]] },
  { key: 'bolt', label: '偵探Detect', sub: '', skill: { name: '長跑高手', desc: '跑步不耗體力；跑步中吃到「？」箱必得偵查鏡。' }, H: 1.8, skin: '#b9825a', hipX: .095, shX: .235, tz: .54, hair: '#222', hair2: '#444', female: false, gen: { top: '#ff9d1c', top2: '#fff', pants: '#222831', shoe: '#ffee58', hair: '#15110e', style: 'short', acc: ['headband'], accC: '#e02828' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'dylon', label: '偵視軍官PeeP', sub: '', skill: { name: '窺探專家', desc: '速度 70%，望遠鏡不耗能量；用完 8 秒內擊殺，積分／人頭 ×2。' }, H: 1.74, skin: '#d9aa84', hipX: .095, shX: .235, tz: .54, hair: '#222', hair2: '#444', female: false, gen: { top: '#4a4330', top2: '#ffd24a', pants: '#363022', shoe: '#1f1b14', hair: '#4a3a24', style: 'short', acc: ['scopehelm', 'epaulet', 'sidescope'], accC: '#d8b24a' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'troll', label: '干擾者', hidden: true, sub: '', skill: { name: '', desc: '' }, H: 1.78, skin: '#1c1c1f', hipX: .1, shX: .235, tz: .52, hair: '#111', hair2: '#222', gen: { top: '#16161a', top2: '#d8d8dc', pants: '#16161a', shoe: '#101012', hair: '#111', style: 'mask', acc: ['skullbelt'], accC: '#c9c9cf' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] }
);
OUTFITS.push(
  { key: 'mufaza', label: '法老Pharaoh', sub: '', skill: { name: '命運拷貝', desc: '發動後竊取下個擊殺對象的技能；偷到的主動技能用完不進冷卻。' }, H: 1.84, skin: '#a9714a', hipX: .1, shX: .245, tz: .54, hair: '#222', hair2: '#444', female: false, gen: { top: '#8a1f1f', top2: '#e0a82e', pants: '#4a2f1c', shoe: '#2a1a10', hair: '#a8641c', style: 'long', acc: ['headband'], accC: '#e0a82e' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.235, .36], [.255, .46], [.25, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'dack', label: '生化軍官Fog', sub: '', skill: { name: '生化操作', desc: '戴上透視鏡後釋放濃霧 20 秒（右上角倒數）。冷卻 15 秒。' }, H: 1.76, skin: '#e0b896', hipX: .095, shX: .23, tz: .54, hair: '#222', hair2: '#444', female: false, gen: { top: '#3f5248', top2: '#8fe36a', pants: '#2b3a33', shoe: '#19211d', hair: '#2f4a3a', style: 'short', acc: ['gasmask', 'epaulet', 'canister'], accC: '#8fe36a' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'nox', label: '夜督軍官Night', sub: '', skill: { name: '夜間戰術', desc: '召喚黑雲使全場變暗 30 秒，自己戴夜視鏡看清號碼。冷卻 30 秒。' }, H: 1.78, skin: '#c9a07c', hipX: .095, shX: .235, tz: .54, hair: '#222', hair2: '#444', female: false, gen: { top: '#161a27', top2: '#4de0ff', pants: '#10131c', shoe: '#0a0c11', hair: '#15161d', style: 'short', acc: ['nvhelm', 'epaulet'], accC: '#243049' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'derek', label: '衝鋒軍官Bumppp', sub: '', skill: { name: '衝鋒陷陣', desc: '按 G 鍵朝移動方向衝撞（無 G 道具格）：撞到的人暈眩 2.5 秒並面向你，自己彈退。冷卻 10 秒；只要成功擊殺就立即刷新。' }, H: 1.9, skin: '#f0c9a8', hipX: .105, shX: .29, tz: .5, hair: '#e6c15a', hair2: '#f3dc8c', female: false, gen: { top: '#2f333a', top2: '#ff7a2a', pants: '#262a30', shoe: '#15161a', hair: '#3a3d44', style: 'bald', acc: ['ramhelm', 'epaulet', 'riotpad'], accC: '#4a5058' },
    torso: [[.001, -.1], [.21, -.1], [.22, -.02], [.205, .1], [.215, .22], [.265, .36], [.29, .46], [.28, .53], [.19, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'wukong', label: '悟空MonkeyKing', sub: '', skill: { name: '如來隱身', desc: '被動：輸入擊殺後噴白煙，隱身 6 秒（期間再擊殺重新計時），隱身時跑步與望遠鏡不耗能量。隱身結束後冷卻 10 秒。' }, H: 1.64, skin: '#d9a066', hipX: .09, shX: .2, tz: .56, hair: '#3b2414', hair2: '#6b4526', female: false, passive: true, gen: { top: '#c0392b', top2: '#f1c40f', pants: '#e0902a', shoe: '#5a3a1c', hair: '#3b2414', style: 'spiky', acc: ['headband', 'feathers', 'monkeyears', 'tail', 'staff'], accC: '#f5c518' },
    torso: [[.001, -.1], [.19, -.1], [.195, -.02], [.18, .1], [.185, .22], [.205, .36], [.21, .46], [.205, .53], [.16, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'doll', label: '朵爾Doll', hidden: true, sub: '', skill: { name: '黑紅咒術', desc: '被動：自己畫面上的數字鍵變成「黑底、鮮紅字」。' }, H: 1.6, skin: '#f4e2d6', hipX: .088, shX: .175, tz: .56, hair: '#17101a', hair2: '#3a1f2e', female: true, passive: true, gen: { top: '#15101c', top2: '#c1121f', pants: '#0d0b12', shoe: '#1a0d12', hair: '#17101a', style: 'long', acc: ['twintail', 'bow', 'skirt'], accC: '#d8112a' },
    torso: [[.001, -.1], [.18, -.1], [.185, -.02], [.17, .1], [.17, .22], [.19, .36], [.195, .46], [.19, .53], [.15, .57], [.065, .595], [.05, .63], [.001, .63]] },
  { key: 'einstein', label: '愛因斯坦Einstein', sub: '', skill: { name: '相對論', desc: '先響 2 秒警笛，接著其他人的左右操作與數字鍵順序全部互換，持續 20 秒。技能結束後才開始 30 秒冷卻。' }, H: 1.72, skin: '#f1d0b5', hipX: .098, shX: .23, tz: .54, hair: '#f2f2f2', hair2: '#ffffff', female: false, gen: { top: '#f3f4f6', top2: '#8fb8e0', pants: '#3b3a46', shoe: '#4a3426', hair: '#f2f2f2', style: 'bald', acc: ['wildhair', 'mustache', 'bowtie'], accC: '#f7f7f7' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.195, .1], [.205, .22], [.24, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'ace', label: '艾Ace', hidden: true, sub: '', skill: { name: '逆流術士', desc: '僅在重生後 3 秒內可施放：吟唱 0.5 秒，將剛擊殺你的玩家頭上號碼回溯為更新前的那一組。' }, H: 1.76, skin: '#e9c9ab', hipX: .095, shX: .235, tz: .54, hair: '#cfd8e6', hair2: '#e8eef7', female: false, gen: { top: '#12333f', top2: '#e0b64a', pants: '#1b2230', shoe: '#2a2018', hair: '#cfd8e6', style: 'short', acc: ['clockhalo', 'cape'], accC: '#e0b64a' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'gisselle', label: '連心Touch', sub: '', skill: { name: '連號甜心', desc: '吟唱 1 秒後，全場玩家頭上號碼隨機變成連號（如 0000、7777），持續 10 秒後復原。冷卻 15 秒。' }, H: 1.6, skin: '#fbe0d0', hipX: .088, shX: .175, tz: .56, hair: '#ff8fb8', hair2: '#ffc2d8', female: true, gen: { top: '#ffd1e3', top2: '#ffffff', pants: '#f6c9da', shoe: '#e0457b', hair: '#ff8fb8', style: 'bob', acc: ['buns', 'hearts', 'skirt'], accC: '#ff4f93', skirtC: '#ff9cc4', hemC: '#ffffff' },
    torso: [[.001, -.1], [.18, -.1], [.185, -.02], [.17, .1], [.17, .22], [.19, .36], [.195, .46], [.19, .53], [.15, .57], [.065, .595], [.05, .63], [.001, .63]] },
  { key: 'fin', label: '無懼Fearless', sub: '', skill: { name: '藐視罰則', desc: '被動：輸錯號碼時不會被定身，也不受任何懲罰。' }, H: 1.74, skin: '#c98f68', hipX: .098, shX: .235, tz: .54, hair: '#1d1d22', hair2: '#33333a', female: false, passive: true, gen: { top: '#5e6b78', top2: '#f08a24', pants: '#2f3a52', shoe: '#f2f2f2', hair: '#1d1d22', style: 'short', acc: ['cap', 'shades'], accC: '#18b6a4' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'senior', label: '長者Senior', sub: '', skill: { name: '負領域展開', desc: '吟唱 1.5 秒後，全場玩家（含自己）的視角轉為負片效果，持續 7 秒。冷卻 10 秒。' }, H: 1.6, skin: '#d6a98a', hipX: .09, shX: .2, tz: .6, hair: '#f4f4f4', hair2: '#ffffff', female: false, gen: { top: '#5a3d6e', top2: '#d9b86a', pants: '#3d2b4a', shoe: '#2a1d1a', hair: '#f4f4f4', style: 'bald', acc: ['beard', 'sidehair', 'cane'], accC: '#f6f6f6' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'quick', label: '快克Quick', sub: '', skill: { name: '瞬影瞬行', desc: '按 G 鍵朝移動方向瞬移約 4 個身位，途中穿越對手並使其定身 1.5 秒；成功定身即刻刷新冷卻。冷卻 0.5 秒。（無 G 道具格）' }, H: 1.72, skin: '#d9b08c', hipX: .092, shX: .22, tz: .54, hair: '#2b2a5e', hair2: '#4a49a0', female: false, gen: { top: '#2b2a5e', top2: '#7cf0ff', pants: '#1b1b3a', shoe: '#7cf0ff', hair: '#2b2a5e', style: 'hood', acc: ['scarf', 'scarftail'], accC: '#7cf0ff' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'ange', label: '安琪Ange', hidden: true, sub: '', skill: { name: '天使之息', desc: '按 G 鍵：刷新範圍內友軍的跑步與望遠鏡能量、並使其技能冷卻減半；1 秒內自己與範圍內友軍免疫一切攻擊與技能。冷卻 3 秒。（無 G 道具格）' }, H: 1.64, skin: '#f7ddc8', hipX: .088, shX: .18, tz: .56, hair: '#f6d878', hair2: '#fff1b0', female: true, gen: { top: '#ffffff', top2: '#ffd86b', pants: '#f2f2f8', shoe: '#ffd86b', hair: '#f6d878', style: 'long', acc: ['halo', 'wings', 'skirt'], accC: '#ffd86b', skirtC: '#fbfbff', hemC: '#ffd86b' },
    torso: [[.001, -.1], [.18, -.1], [.185, -.02], [.17, .1], [.17, .22], [.19, .36], [.195, .46], [.19, .53], [.15, .57], [.065, .595], [.05, .63], [.001, .63]] },
  { key: 'felix', label: '攝皇Click！', sub: '', skill: { name: '致命快門', desc: '被動：持有的相機升級為「致命相機」（紅色按鈕）。拍攝時，10 公尺內且能清楚辨識頭上號碼的對手，會以 0.75 秒高速自動逐位輸入並擊殺（多人入鏡取最近者）；開望遠鏡時同樣可拍。' }, H: 1.78, skin: '#e2b896', hipX: .098, shX: .235, tz: .54, hair: '#4a2f1c', hair2: '#6b4a2e', female: false, passive: true, gen: { top: '#8a5a2b', top2: '#f2e2b8', pants: '#3a3226', shoe: '#2a1d12', hair: '#4a2f1c', style: 'short', acc: ['fedora', 'camera'], accC: '#6e4a24' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'peace', label: '和平使者Peace', sub: '', skill: { name: '停戰宣告', desc: '立即終止全場所有英雄的主動與被動技能，並使全場 5 秒內無法使用任何技能。冷卻 10 秒。' }, H: 1.8, skin: '#e6c4a0', hipX: .098, shX: .23, tz: .54, hair: '#8b6a3e', hair2: '#b08a55', female: false, gen: { top: '#f2ecd0', top2: '#5aa05a', pants: '#e8e2c8', shoe: '#8b6a3e', hair: '#8b6a3e', style: 'long', acc: ['laurel', 'dovestaff', 'skirt'], accC: '#58b05a', skirtC: '#efe9cc', hemC: '#5aa05a' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'gardner', label: '隱匿Innee', sub: '', skill: { name: '消影緋靡', desc: '被動：站定不動超過 2 秒後，原地直接隱形；一旦移動，0.5 秒後現形。' }, H: 1.78, skin: '#d8a47c', hipX: 0.11, shX: 0.27, tz: 0.52, hair: '#5a3a22', hair2: '#5a3a22', female: false, passive: true, gen: { top: '#7da24a', top2: '#f0e6b0', pants: '#6b4a2a', shoe: '#3a2a1a', hair: '#5a3a22', style: 'short', acc: ['strawhat', 'shovel'], accC: '#e6cf6a' },
    torso: [[.001, -.1], [.22, -.1], [.23, -.02], [.215, .1], [.225, .22], [.26, .36], [.27, .46], [.265, .53], [.19, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'avenge', label: '反擊Avenge', hidden: true, sub: '', skill: { name: '以牙還牙', desc: '被動：被擊殺時，擊殺你的玩家陷入暈眩 3 秒，期間無法做出任何動作。' }, H: 1.76, skin: '#c99a7a', hipX: 0.098, shX: 0.24, tz: 0.54, hair: '#c0212a', hair2: '#c0212a', female: false, passive: true, gen: { top: '#1c1c22', top2: '#e0262f', pants: '#2a1c1c', shoe: '#e0262f', hair: '#c0212a', style: 'spiky', acc: ['headband', 'chainbelt'], accC: '#e0262f' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'warden', label: '守夜Warden', hidden: true, sub: '', skill: { name: '警戒結界', desc: '啟動後以自身為中心展開 5 公尺紫黑八卦結界 10 秒：範圍內敵人移動 −50%、技能冷卻暫停、視角靈敏度降為 0.2、輸入號碼延遲 0.8 秒。冷卻 20 秒。' }, H: 1.76, skin: '#e4c8aa', hipX: 0.095, shX: 0.235, tz: 0.54, hair: '#1a1226', hair2: '#1a1226', female: false, gen: { top: '#3a1f5e', top2: '#d9b84a', pants: '#1a1226', shoe: '#1a1226', hair: '#1a1226', style: 'short', acc: ['topknot', 'bagua', 'skirt'], accC: '#d9b84a', skirtC: '#2a1646', hemC: '#7a4ad0' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'mender', label: '曼德Mender', hidden: true, sub: '', skill: { name: '重生祝福', desc: '被動：重生保護由 1.8 秒延長為 8 秒，且重生時立即刷新所有友軍的技能冷卻。' }, H: 1.74, skin: '#e8c6a4', hipX: 0.098, shX: 0.23, tz: 0.54, hair: '#3a3a44', hair2: '#3a3a44', female: false, passive: true, gen: { top: '#f4fbfb', top2: '#2fb59a', pants: '#2fb59a', shoe: '#f0f0f0', hair: '#3a3a44', style: 'short', acc: ['headmirror', 'stetho'], accC: '#e8f6ff' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'amulet', label: '護符Amulet', sub: '', skill: { name: '號碼護符', desc: '被動：對局一開始就持有一道護符，之後每 30 秒自動補滿一道。下一次被輸入攻擊時抵銷該次攻擊並更換號碼。' }, H: 1.6, skin: '#f8e2d4', hipX: 0.088, shX: 0.175, tz: 0.56, hair: '#1d1418', hair2: '#1d1418', female: true, passive: true, gen: { top: '#fbfbfb', top2: '#d8212e', pants: '#d8212e', shoe: '#f2f2f2', hair: '#1d1418', style: 'long', acc: ['bow', 'skirt', 'charms'], accC: '#d8212e', skirtC: '#d8212e', hemC: '#ffffff' },
    torso: [[.001, -.1], [.18, -.1], [.185, -.02], [.17, .1], [.17, .22], [.19, .36], [.195, .46], [.19, .53], [.15, .57], [.065, .595], [.05, .63], [.001, .63]] },
  { key: 'frost', label: '冰霜Frost', hidden: true, sub: '', skill: { name: '冰封領域', desc: '啟動後在腳下以 5 公尺半徑展開冰面 6 秒，踏上的敵人會打滑、方向難以控制。冷卻 20 秒。' }, H: 1.66, skin: '#e8f2fa', hipX: 0.09, shX: 0.18, tz: 0.56, hair: '#b9e4ff', hair2: '#b9e4ff', female: true, gen: { top: '#e6f4ff', top2: '#7ac8ff', pants: '#cfe9ff', shoe: '#7ac8ff', hair: '#b9e4ff', style: 'long', acc: ['icecrown', 'cape'], accC: '#a7dcff', capeC: '#d8efff' },
    torso: [[.001, -.1], [.18, -.1], [.185, -.02], [.17, .1], [.17, .22], [.19, .36], [.195, .46], [.19, .53], [.15, .57], [.065, .595], [.05, .63], [.001, .63]] },
  { key: 'scout', label: '通天Scout', sub: '', skill: { name: '通天視野', desc: '啟動後 8 秒內，所有敵人頭頂都會在全隊畫面中射出一道通天紅光柱。冷卻 15 秒。' }, H: 1.74, skin: '#d9a47e', hipX: 0.098, shX: 0.235, tz: 0.54, hair: '#6b4a2a', hair2: '#6b4a2a', female: false, gen: { top: '#b9a46a', top2: '#4a5a2a', pants: '#6a5a3a', shoe: '#3a2a1a', hair: '#6b4a2a', style: 'short', acc: ['pithhelmet', 'binos'], accC: '#c9b678' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'drummer', label: '鼓手Drummer', hidden: true, sub: '', skill: { name: '戰鼓鼓舞', desc: '啟動後，自己與 12 公尺內友軍移動速度 +45%，持續 8 秒。冷卻 15 秒。' }, H: 1.72, skin: '#c98f68', hipX: 0.095, shX: 0.23, tz: 0.54, hair: '#ff7a1a', hair2: '#ff7a1a', female: false, gen: { top: '#e0262f', top2: '#ffd24a', pants: '#2a2a3a', shoe: '#ffd24a', hair: '#ff7a1a', style: 'bald', acc: ['mohawk', 'drum'], accC: '#ff7a1a' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'guardian', label: '旮Guardian', hidden: true, sub: '', skill: { name: '替身契約', desc: '啟動後 6 秒內，我方玩家受到的輸入攻擊改由你承擔；且重生後 20 秒內跑步與望遠鏡不消耗能量。冷卻 15 秒。' }, H: 1.82, skin: '#d8b08a', hipX: 0.105, shX: 0.255, tz: 0.52, hair: '#aab2bd', hair2: '#aab2bd', female: false, gen: { top: '#8a96a6', top2: '#d8212e', pants: '#4a5668', shoe: '#2a2f3a', hair: '#aab2bd', style: 'short', acc: ['plume', 'shield'], accC: '#d8212e' },
    torso: [[.001, -.1], [.22, -.1], [.23, -.02], [.215, .1], [.225, .22], [.26, .36], [.27, .46], [.265, .53], [.19, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'vocal', label: '伏克Vocal', sub: '', skill: { name: '聲波咒術', desc: '按住 R 開啟麥克風，直接念出號碼即自動填入並送出，放開 R 結束並立即送出，無冷卻。伏克沒有數字鍵，只能用語音輸入號碼；此輸入方式不受任何其他英雄技能干擾（心靈控制、全場停滯、停戰宣告期間照樣可念）。（需裝置支援語音辨識與麥克風授權）' }, H: 1.78, skin: '#e8c4a0', hipX: .098, shX: .235, tz: .54, hair: '#ff4fa3', hair2: '#ff8fc4', female: false, plateLift: .05, gen: { top: '#6a1b9a', top2: '#ffd24a', pants: '#14141c', shoe: '#ffd24a', hair: '#ff4fa3', style: 'bald', acc: ['pompadour', 'mic', 'goldstar'], accC: '#ff4fa3' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'kenny', label: '肯尼Kenny M.', sub: '', skill: { name: '序列奇蹟', desc: '【被動】可輸入敵方原號碼，或其「由小到大」重排結果（9291 → 1299）擊殺；依序列擊殺後 15 秒內，跑步與望遠鏡不耗能量。輸入偽裝、變造的號碼不受懲罰，並提示原因。' }, H: 1.76, skin: '#e9c3a2', hipX: .098, shX: .24, tz: .53, hair: '#f2c14e', hair2: '#f2c14e', female: false, gen: { top: '#1e3a5f', top2: '#f2c14e', pants: '#2c3547', shoe: '#f2c14e', hair: '#d9a63a', style: 'short', acc: ['steps', 'bowtie'], accC: '#f2c14e' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'julia', label: '肯尼女士Julia M.', sub: '', skill: { name: '序列奇蹟', desc: '【被動】可輸入敵方原號碼，或其「由大到小」重排結果（9291 → 9921）擊殺；依序列擊殺後，全隊立即獲得 3 個偵查鏡（欄位已滿則隨機替換 F 或 G）。輸入偽裝、變造的號碼不受懲罰，並提示原因。' }, H: 1.68, skin: '#f1cfb4', hipX: .095, shX: .19, tz: .54, hair: '#b8582c', hair2: '#d9743a', female: true, gen: { top: '#1f6f78', top2: '#e8b04a', pants: '#2d2a3d', shoe: '#e8b04a', hair: '#b8582c', style: 'long', acc: ['tiara', 'skirt', 'scarftail'], accC: '#e8b04a', skirtC: '#1f6f78', hemC: '#e8b04a' },
    torso: [[.001, -.16], [.2, -.16], [.19, -.08], [.16, .05], [.15, .17], [.152, .28], [.17, .38], [.18, .46], [.17, .51], [.12, .545], [.056, .56], [.05, .595], [.001, .595]] },
  { key: 'kennyjr', label: '肯尼二世Kenny Jr.', sub: '', skill: { name: '梅開二度', desc: '【被動】輸入欄位僅 2 格：只要這兩碼在敵方號碼中依原順序出現（2498 → 24、49、28…）即可擊殺，多人符合取最近者；未能擊殺則直接陣亡，並提示原因。' }, H: 1.52, skin: '#f2d2b6', hipX: .085, shX: .2, tz: .5, hair: '#2a2438', hair2: '#3a3350', female: false, gen: { top: '#d84a7a', top2: '#fff1c9', pants: '#2b2b44', shoe: '#fff1c9', hair: '#2a2438', style: 'bob', acc: ['plum2'], accC: '#ff8fb8' },
    torso: [[.001, -.1], [.19, -.1], [.195, -.02], [.18, .1], [.185, .22], [.215, .34], [.23, .43], [.225, .49], [.17, .53], [.07, .55], [.056, .58], [.001, .58]] },
  { key: 'kennysr', label: '肯尼三世Kenny Sr.', sub: '', skill: { name: '梅開三度', desc: '【被動】輸入欄位僅 3 格：只要這三碼是敵方號碼中的任三個數字（不限順序，2498 → 892）即可擊殺，多人符合取最近者；未能擊殺則直接陣亡，並提示原因。' }, H: 1.9, skin: '#d9ad88', hipX: .112, shX: .28, tz: .52, hair: '#f1f1ee', hair2: '#f1f1ee', female: false, gen: { top: '#7a1f1f', top2: '#e0b050', pants: '#3a2a22', shoe: '#e0b050', hair: '#f1f1ee', style: 'bald', acc: ['plum3', 'mustache', 'sidehair', 'cane'], accC: '#ff4f86' },
    torso: [[.001, -.1], [.235, -.1], [.245, -.02], [.23, .1], [.24, .22], [.28, .36], [.295, .46], [.29, .53], [.2, .57], [.075, .595], [.058, .63], [.001, .63]] },
  { key: 'mediator', label: '調停Mediator', sub: '', skill: { name: '暫時的休止符', desc: '發動後全場所有英雄動作停滯 3 秒：連跳躍中的人也會滯空停在半空，期間所有人都無法移動、輸入號碼、使用技能與道具，畫面轉為黑白閃爍、訊息橫幅劇烈震動。冷卻 15 秒。' }, H: 1.74, skin: '#e8c8a8', hipX: .098, shX: .235, tz: .53, hair: '#c9ced6', hair2: '#c9ced6', female: false, gen: { top: '#3a4a5a', top2: '#2fbf9a', pants: '#2a3340', shoe: '#2fbf9a', hair: '#c9ced6', style: 'short', acc: ['glasses', 'scarf'], accC: '#2fbf9a' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'mirror', label: '鏡鬼Mirror', sub: '', skill: { name: '鏡像混亂', desc: '發動後在原地留下同號碼的分身 8 秒，分身以半徑 2 公尺繞圈行走；敵方輸入該號碼只會擊毀分身，本體則立即換上新號碼。冷卻 15 秒。' }, H: 1.72, skin: '#dfe6ee', hipX: .095, shX: .225, tz: .53, hair: '#9ad7ff', hair2: '#9ad7ff', female: false, gen: { top: '#c7d3e0', top2: '#6a7fa8', pants: '#2a3350', shoe: '#c7d3e0', hair: '#9ad7ff', style: 'long', acc: ['shards', 'cape'], accC: '#e8f4ff', capeC: '#aab8cc' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'chameleon', label: '變色龍Chameleon', sub: '', skill: { name: '半透明視線', desc: '發動後吟唱 1 秒，隨即變成半透明模樣，持續 6 秒；期間 8 公尺以外的人看不清你的號碼。冷卻 15 秒。' }, H: 1.68, skin: '#9ccf7a', hipX: .092, shX: .22, tz: .53, hair: '#5fbf4a', hair2: '#5fbf4a', female: false, gen: { top: '#6fcf5a', top2: '#ffb347', pants: '#2f7f3a', shoe: '#ffb347', hair: '#5fbf4a', style: 'bald', acc: ['chameyes', 'tail'], accC: '#ffb347' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'lian', label: '殮Lian', hidden: true, sub: '', skill: { name: '死胡同', desc: '發動後假裝被擊殺倒下 3 秒，期間無法被讀取、也無法被擊殺；起身後可立即輸入號碼。冷卻 20 秒。' }, H: 1.85, skin: '#e6dccf', hipX: .1, shX: .24, tz: .53, hair: '#1a1a22', hair2: '#1a1a22', female: false, gen: { top: '#15151c', top2: '#e8e8ee', pants: '#15151c', shoe: '#e8e8ee', hair: '#1a1a22', style: 'short', acc: ['tophat', 'bowtie'], accC: '#e8e8ee' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'mini', label: '迷你Mini', sub: '', skill: { name: '超級縮小', desc: '發動後身形縮小 60%，號碼牌同步縮小 50%，移動速度提升至 1.7 倍，持續 8 秒。冷卻 20 秒。' }, H: 1.38, skin: '#f6d6bc', hipX: .082, shX: .18, tz: .52, hair: '#ff6b9a', hair2: '#ff6b9a', female: true, gen: { top: '#ffd23a', top2: '#ff6b9a', pants: '#4aa3ff', shoe: '#ff6b9a', hair: '#ff6b9a', style: 'short', acc: ['buns', 'hearts', 'skirt'], accC: '#fff1c9', skirtC: '#ff6b9a', hemC: '#ffd23a' },
    torso: [[.001, -.16], [.2, -.16], [.19, -.08], [.16, .05], [.15, .17], [.152, .28], [.17, .38], [.18, .46], [.17, .51], [.12, .545], [.056, .56], [.05, .595], [.001, .595]] },
  { key: 'voodoo', label: '巫毒娃娃Voodoo', sub: '', skill: { name: '巫毒反殺', desc: '發動後 5 秒內若被擊殺，重生後第 3～6 秒畫面會閃爍顯示擊殺者目前的號碼；若這 5 秒內擊殺對手，對手重生後 10 秒內沿用舊號碼（KOF 適用）。冷卻 20 秒。' }, H: 1.6, skin: '#d9b48a', hipX: .09, shX: .2, tz: .53, hair: '#4b2a6b', hair2: '#4b2a6b', female: true, gen: { top: '#8c5ac8', top2: '#e8d28a', pants: '#3a2a4a', shoe: '#e8d28a', hair: '#4b2a6b', style: 'long', acc: ['pins', 'skirt'], accC: '#e8e8f0', skirtC: '#8c5ac8', hemC: '#e8d28a' },
    torso: [[.001, -.16], [.2, -.16], [.19, -.08], [.16, .05], [.15, .17], [.152, .28], [.17, .38], [.18, .46], [.17, .51], [.12, .545], [.056, .56], [.05, .595], [.001, .595]] },
  { key: 'enigma', label: '艾尼Enigma', hidden: true, sub: '', skill: { name: '亂碼術', desc: '發動後 5 秒內，頭上的真號碼每 0.5 秒會在真號碼與另一組假號碼之間隨機跳動，讓對手難以鎖定。冷卻 18 秒。' }, H: 1.75, skin: '#e0c4a8', hipX: .098, shX: .235, tz: .53, hair: '#39ff9a', hair2: '#39ff9a', female: false, gen: { top: '#2b1a4a', top2: '#39ff9a', pants: '#1c1230', shoe: '#39ff9a', hair: '#23183a', style: 'short', acc: ['qmark', 'shades'], accC: '#39ff9a' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'decoy', label: '影武者Decoy', sub: '', skill: { name: '影子突進', desc: '發動後生成外觀相同的替身往前奔跑，穿過障礙物直到碰牆停止；替身持有你的舊號碼，本體立即換上新號碼。冷卻 10 秒。' }, H: 1.78, skin: '#d9b894', hipX: .098, shX: .235, tz: .53, hair: '#111118', hair2: '#111118', female: false, gen: { top: '#23232b', top2: '#e0322e', pants: '#23232b', shoe: '#e0322e', hair: '#111118', style: 'short', acc: ['headband', 'scarftail', 'katana'], accC: '#e0322e' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'spring', label: '彈簧Spring', sub: '', skill: { name: '充能彈簧', desc: '【被動】移動速度提升至 1.5 倍；二段跳升級為三段跳，且每一段的跳躍高度再遞增 1.3 倍。' }, H: 1.7, skin: '#efcaa8', hipX: .095, shX: .23, tz: .53, hair: '#3a5bd9', hair2: '#3a5bd9', female: false, gen: { top: '#ff7a1a', top2: '#ffe14a', pants: '#3a5bd9', shoe: '#ffe14a', hair: '#3a5bd9', style: 'spiky', acc: ['antenna'], accC: '#c9d2e0' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'decade', label: '迪Decade', sub: '', skill: { name: '假面變身', desc: '發動後從「我的最愛」選一位英雄，施法 1 秒即可變身為該英雄（含其技能）。變身英雄被輸入擊殺時，外表會碎裂散落並變回迪、免除該次死亡；冷卻 30 秒從碎裂後才開始計算。' }, H: 1.8, skin: '#e6c6a4', hipX: .1, shX: .24, tz: .53, hair: '#e8eef5', hair2: '#e8eef5', female: false, gen: { top: '#262b38', top2: '#f4f6fa', pants: '#1b1f2a', shoe: '#9ad7ff', hair: '#e8eef5', style: 'short', acc: ['riderMask', 'prism', 'cardsash'], accC: '#9ad7ff' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'soom', label: '瞬Soom', sub: '', skill: { name: '無影瞬蹤', desc: '發動後經 1 秒紫色施法，瞬間移動到離你最遠的敵方英雄背後 1 公尺處；20 秒內若進入該名敵人的視野，技能立即刷新。冷卻 8 秒。' }, H: 1.74, skin: '#e9cdb4', hipX: .095, shX: .225, tz: .53, hair: '#7a3cff', hair2: '#9a63ff', female: false, gen: { top: '#1d1033', top2: '#b57bff', pants: '#2a1a4a', shoe: '#b57bff', hair: '#7a3cff', style: 'bob', acc: ['wisps', 'portal'], accC: '#c9a0ff' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'mathdoc', label: '數學博士 Math Doc.', sub: '', skill: { name: '精算師', desc: '按 R 發動後 20 秒內，全場（含自己）的擊殺方式改為「輸入對方頭上數字的總和」，所有人的輸入欄同時縮短為兩位數。例：頭上 1111 輸入 04、0000 輸入 00、9999 輸入 36。冷卻 15 秒。' }, H: 1.72, skin: '#e3c3a2', hipX: .104, shX: .236, tz: .55, hair: '#cfd4dc', hair2: '#e8ecf2', female: false, gen: { top: '#1b2338', top2: '#d8b24a', pants: '#171c2a', shoe: '#2a3144', hair: '#cfd4dc', style: 'short', acc: ['mortar', 'sigma', 'glasses', 'abacus'], accC: '#2a3350' },
    torso: [[.001, -.1], [.2, -.1], [.205, -.02], [.19, .1], [.195, .22], [.23, .36], [.25, .46], [.245, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'simple', label: '概算師Simple', hidden: true, sub: '', skill: { name: '二分法', desc: '【被動】道具欄改成「奇數」「偶數」兩顆按鍵，因此不會撿取任何道具。當 20 秒內曾出現在你正面、且是離你最近的敵方英雄時按鍵即可判定：若對方頭上數字的總和奇偶與你所按相符，立刻擊殺，並在接下來 120 秒內跑步與望遠鏡都不消耗能量（之後若再判斷錯誤則提前結束）；判斷錯誤則該名敵人立刻換號碼、重新計時 20 秒，兩顆按鍵冷卻 5 秒。' }, H: 1.68, skin: '#f0dcc6', hipX: .098, shX: .222, tz: .52, hair: '#20232b', hair2: '#f2f4f8', female: true, gen: { top: '#f4f6fa', top2: '#15171d', pants: '#22252e', shoe: '#f4f6fa', hair: '#20232b', style: 'bob', acc: ['halfvisor', 'coin'], accC: '#55e0c0' },
    torso: [[.001, -.1], [.19, -.1], [.195, -.02], [.18, .1], [.186, .22], [.218, .36], [.236, .46], [.232, .53], [.17, .57], [.066, .595], [.053, .63], [.001, .63]] },
  { key: 'radar', label: '雷達Radar', sub: '', skill: { name: '紅野掃視', desc: '按 R 發動，頭頂無人機以 5 公尺為半徑探照 8 秒：範圍內所有隱形的敵人立即現形，期間你也不受任何視線干擾類技能影響（變暗、墨汁、負片、致盲皆無效）。冷卻 10 秒。' }, H: 1.76, skin: '#c89a74', hipX: .106, shX: .244, tz: .56, hair: '#3a3f33', hair2: '#565c4a', female: false, gen: { top: '#3f4a33', top2: '#aab24a', pants: '#2c3326', shoe: '#1e221a', hair: '#3a3f33', style: 'spiky', acc: ['drone', 'goggles'], accC: '#b8c24e' },
    torso: [[.001, -.1], [.206, -.1], [.212, -.02], [.198, .1], [.204, .22], [.238, .36], [.258, .46], [.252, .53], [.186, .57], [.072, .595], [.058, .63], [.001, .63]] },
  { key: 'lizard', label: '壁虎Lizard', sub: '', skill: { name: '攀牆附影', desc: '【被動】貼住牆面或障礙物 0.5 秒後身形逐漸淡去而隱形（0.3 秒淡出）；貼牆時可像壁虎一樣沿著牆面上下爬行，在牆上按「跳躍」即可彈離牆面回到地面。' }, H: 1.66, skin: '#8fc07a', hipX: .096, shX: .226, tz: .5, hair: '#2f6b35', hair2: '#4b8f46', female: false, gen: { top: '#3f8a4a', top2: '#9fd66a', pants: '#2c6236', shoe: '#1f4426', hair: '#2f6b35', style: 'spiky', acc: ['lizcrest', 'liztail', 'chameyes'], accC: '#58a85a' },
    torso: [[.001, -.1], [.196, -.1], [.202, -.02], [.188, .1], [.194, .22], [.226, .36], [.244, .46], [.24, .53], [.176, .57], [.068, .595], [.055, .63], [.001, .63]] },
  { key: 'ghost', label: '鬼影Ghost', sub: '', skill: { name: '鬼影穿梭', desc: '【被動】無法跳躍，「跳躍」鍵改為向前衝刺一小段。可以直接穿過任何牆壁與障礙物（最外圍的場地外牆除外），也能停在障礙物內部藏身。' }, H: 1.84, noLegs: true, skin: '#c6ccd2', hipX: .1, shX: .232, tz: .52, hair: '#7f8aa0', hair2: '#aab6c8', female: false, gen: { top: '#b9bfc6', top2: '#8c939c', pants: '#aeb5bd', shoe: '#9aa1a9', hair: '#c3c9cf', style: 'bald', acc: ['wraithhood', 'mistTail', 'clawhands'], accC: '#b4bac2' },
    torso: [[.001, -.1], [.198, -.1], [.204, -.02], [.19, .1], [.196, .22], [.228, .36], [.248, .46], [.244, .53], [.18, .57], [.07, .595], [.056, .63], [.001, .63]] },
  { key: 'officer', label: '作戰軍官Officer', sub: '', skill: { name: '全圖搜索', desc: '【被動】配備衛星偵測系統：畫面左上角常駐圓形雷達，以俯視方式顯示全場地形與障礙物，並即時標出敵方（紅點）與我方（藍點）位置。10 公尺內有敵方玩家時，跑步不消耗能量。' }, H: 1.77, skin: '#d9b48e', hipX: .108, shX: .246, tz: .56, hair: '#2b3038', hair2: '#464d58', female: false, gen: { top: '#243049', top2: '#c8ad5e', pants: '#1b2336', shoe: '#14181f', hair: '#2b3038', style: 'short', acc: ['peakcap', 'epaulet', 'satdish'], accC: '#243049' },
    torso: [[.001, -.1], [.208, -.1], [.214, -.02], [.2, .1], [.206, .22], [.24, .36], [.26, .46], [.254, .53], [.188, .57], [.074, .595], [.06, .63], [.001, .63]] },
  { key: 'arachne', label: '牽絲Arachne', hidden: true, sub: '', skill: { name: '蛛絲軌跡', desc: '【被動】蛛絲腺與壁面吸附構造。貼住牆面或障礙物即可沿牆面上下攀爬，不會因為時間過久而脫落，在牆上按「跳躍」即可彈離牆面回到地面。按一下滑鼠左鍵（手機：技能鍵）朝畫面中心準心射出 25 公尺蛛絲：黏到牆面、天花板或障礙物時，立刻把自己高速拉向黏著點；黏到敵方英雄時，將對方拉到身前並朝前踢出，自己後退 1 公尺、對方往反方向飛出 1 公尺後暈眩 1 秒，且被迫轉身面向你。快速連按兩下左鍵改為噴出兩發絲彈（射程 25 公尺），命中的敵方英雄原地定身 1.5 秒。' }, H: 1.74, skin: '#3b4252', hipX: .098, shX: .232, tz: .5, hair: '#20242e', hair2: '#2d323e', female: false, gen: { top: '#2b3140', top2: '#1f9f8c', pants: '#232a36', shoe: '#161a22', hair: '#20242e', style: 'bald', acc: ['arachMask', 'spinneret', 'silkSpool'], accC: '#2ec9b0' },
    torso: [[.001, -.1], [.19, -.1], [.196, -.02], [.182, .1], [.188, .22], [.22, .36], [.238, .46], [.234, .53], [.17, .57], [.066, .595], [.054, .63], [.001, .63]] }
);
const SKINPATCH = [.975, .975];

function inkblot(g, cx, cy, sc, seed) {
  const r = rng(seed), cols = ['#a98be0', '#c9b8f0', '#8d79c4', '#dcdcec'];
  g.save(); g.translate(cx, cy); g.scale(sc, sc);
  for (let m = 0; m < 2; m++) {
    g.save(); if (m) g.scale(-1, 1);
    for (let k = 0; k < 30; k++) { const x = r() * 62 + 3, y = (r() - .5) * 150, rad = 3 + r() * 13; g.fillStyle = cols[(r() * cols.length) | 0]; g.globalAlpha = .5 + r() * .45; g.beginPath(); g.ellipse(x, y, rad, rad * (.5 + r() * .9), r() * 3, 0, TAU); g.fill(); }
    g.strokeStyle = '#dcdcec'; g.globalAlpha = .55; g.lineWidth = 1.4;
    for (let k = 0; k < 16; k++) { const x1 = r() * 60, y1 = (r() - .5) * 150; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 + (r() - .3) * 50, y1 + (r() - .5) * 50); g.stroke(); }
    g.restore();
  }
  g.restore(); g.globalAlpha = 1;
}
function paintTorso(o) {
  const W = 1024, Hh = 512, c = cv(W, Hh), g = c.getContext('2d');
  const folds = (col, n, a) => { g.strokeStyle = col; g.globalAlpha = a; for (let i = 0; i < n; i++) { const x = Math.random() * W; g.lineWidth = 2 + Math.random() * 6; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 14, 150, x - 14, 330, x + 6, Hh); g.stroke(); } g.globalAlpha = 1; };
  if (o.key === 'f') {
    g.fillStyle = '#f1ede5'; g.fillRect(0, 0, W, Hh); folds('#cfc8bb', 46, .35); folds('#ffffff', 20, .5); dots(g, W, Hh, 2500, ['#e6e0d3', '#fbf8f1'], 1, 2, .35);
    const cx = 512, top = 70;
    // 敞開前襟：黑色背心上緣 + 黑白條紋 + 露出腰線 + 牛仔褲
    const half = (y) => 74 + (y - top) * .1;
    g.fillStyle = '#eec9ae'; g.beginPath(); g.moveTo(cx - half(top), top); g.lineTo(cx + half(top), top); g.lineTo(cx + half(Hh), Hh); g.lineTo(cx - half(Hh), Hh); g.fill();
    g.fillStyle = '#16161a'; g.fillRect(cx - half(top), top, 2 * half(top), 48);
    for (let y = 118, k = 0; y < 270; y += 19, k++) { g.fillStyle = k % 2 ? '#f6f4ef' : '#17171b'; g.fillRect(cx - half(y), y, 2 * half(y), 19); }
    g.fillStyle = '#9ab4d2'; g.beginPath(); g.moveTo(cx - half(382), 382); g.lineTo(cx + half(382), 382); g.lineTo(cx + half(Hh), Hh); g.lineTo(cx - half(Hh), Hh); g.fill();
    g.fillStyle = '#7f9bbb'; g.fillRect(cx - 2, 382, 4, 130); g.fillStyle = '#c9a050'; g.beginPath(); g.arc(cx, 392, 6, 0, TAU); g.fill();
    const sh = g.createLinearGradient(cx - 100, 0, cx + 100, 0); sh.addColorStop(0, 'rgba(0,0,0,.28)'); sh.addColorStop(.12, 'rgba(0,0,0,0)'); sh.addColorStop(.88, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.28)'); g.fillStyle = sh; g.fillRect(cx - 100, top, 200, Hh);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(cx - half(Hh) - 3, top, 3, Hh); g.fillRect(cx + half(Hh), top, 3, Hh);
    // 項鍊
    g.strokeStyle = '#d9d2c4'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 40, 0); g.quadraticCurveTo(cx, 60, cx + 40, 0); g.stroke();
  } else if (o.key === 'm1') {
    g.fillStyle = '#18181c'; g.fillRect(0, 0, W, Hh); folds('#32323a', 40, .35); folds('#000', 40, .35);
    for (const [x, y] of [[440, 170], [584, 170]]) { const q = g.createRadialGradient(x, y, 4, x, y, 90); q.addColorStop(0, 'rgba(255,255,255,.13)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - 90, y - 90, 180, 180); }
    g.fillStyle = '#2a2a30'; g.fillRect(0, 0, W, 16); g.fillStyle = '#101013'; g.fillRect(0, 16, W, 4); dots(g, W, Hh, 3000, ['#26262c', '#0c0c0e'], 1, 2, .4);
    const sh = g.createLinearGradient(0, 0, 0, Hh); sh.addColorStop(.7, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = sh; g.fillRect(0, 0, W, Hh);
  } else if (o.key === 'troll') {
    g.fillStyle = '#141417'; g.fillRect(0, 0, W, Hh); dots(g, W, Hh, 3000, ['#202024', '#0c0c0e'], 1, 2, .4);
    g.fillStyle = '#7d7d83'; g.beginPath(); g.moveTo(300, 0); g.quadraticCurveTo(512, 120, 724, 0); g.lineTo(724, 60); g.quadraticCurveTo(512, 190, 300, 60); g.fill();
    g.strokeStyle = '#e9e9ee'; g.lineCap = 'round'; for (let k = 0; k < 5; k++) { const y = 150 + k * 52, w2 = 190 - k * 14; g.lineWidth = 15 - k; g.beginPath(); g.moveTo(512 - w2, y - 22); g.quadraticCurveTo(512, y + 26, 512 + w2, y - 22); g.stroke(); }
    g.lineWidth = 12; g.beginPath(); g.moveTo(512, 120); g.lineTo(512, 400); g.stroke();
    g.fillStyle = '#26262b'; g.fillRect(0, 420, W, 92); g.fillStyle = '#b9b9c2'; g.beginPath(); g.moveTo(452, 430); g.lineTo(572, 430); g.lineTo(560, 500); g.lineTo(512, 512); g.lineTo(464, 500); g.closePath(); g.fill();
  } else if (o.gen) {
    const G2 = o.gen; g.fillStyle = G2.top; g.fillRect(0, 0, W, Hh); folds(G2.top2, 22, .22); dots(g, W, Hh, 3000, [G2.top2, '#00000033'], 1, 2.2, .18);
    g.fillStyle = G2.top2; g.fillRect(0, Hh - 60, W, 60); g.fillRect(0, 0, W, 18);
    g.fillStyle = G2.top2; g.globalAlpha = .9; g.beginPath(); g.moveTo(512 - 70, 0); g.lineTo(512, 120); g.lineTo(512 + 70, 0); g.closePath(); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = G2.top2; g.lineWidth = 8; g.beginPath(); g.moveTo(512, 120); g.lineTo(512, Hh - 60); g.stroke();
  } else if (o.key === 'sumi') {
    g.fillStyle = '#c4a273'; g.fillRect(0, 0, W, Hh); folds('#ad8a5c', 50, .3); folds('#e9d6b3', 30, .35); dots(g, W, Hh, 5000, ['#c9a97c', '#ead9b8', '#bf9f72'], 1, 2.4, .35);
    const cg = g.createRadialGradient(512, 300, 10, 512, 300, 200); cg.addColorStop(0, '#fbf1dc'); cg.addColorStop(1, 'rgba(251,241,220,0)'); g.fillStyle = cg; g.fillRect(250, 80, 524, 430);
    g.strokeStyle = '#17171b'; g.lineWidth = 16; g.beginPath(); g.moveTo(330, 0); g.lineTo(640, 512); g.stroke(); g.strokeStyle = '#c7a26a'; g.lineWidth = 3; g.setLineDash([10, 8]); g.stroke(); g.setLineDash([]);
  } else if (o.key === 'eric') {
    g.fillStyle = '#4f4740'; g.fillRect(0, 0, W, Hh); dots(g, W, Hh, 9000, ['#85796d', '#524a42', '#9a8e80', '#3f3832'], 1, 2.6, .5); folds('#4b433c', 26, .3);
    g.fillStyle = '#0f0f12'; g.beginPath(); g.moveTo(512 - 120, 0); g.lineTo(512 + 120, 0); g.lineTo(512 + 70, 330); g.lineTo(512, 400); g.lineTo(512 - 70, 330); g.closePath(); g.fill();
    g.strokeStyle = '#2b2520'; g.lineWidth = 6; g.beginPath(); g.moveTo(512 - 120, 0); g.lineTo(512 - 36, 400); g.moveTo(512 + 120, 0); g.lineTo(512 + 36, 400); g.stroke();
    g.fillStyle = '#2a2420'; for (const y of [440, 490]) { g.beginPath(); g.arc(512, y, 9, 0, TAU); g.fill(); }
  } else if (o.key === 'mike') {
    g.fillStyle = '#d9cfc0'; g.fillRect(0, 0, W, Hh); folds('#bfb4a3', 40, .35); folds('#f1e9dc', 20, .4); dots(g, W, Hh, 4500, ['#c8bdac', '#a89c89', '#efe6d6'], 1, 2.8, .4);
    g.fillStyle = '#c6baa8'; g.beginPath(); g.moveTo(330, 330); g.lineTo(694, 330); g.lineTo(730, 500); g.lineTo(294, 500); g.closePath(); g.fill(); g.strokeStyle = 'rgba(70,60,50,.5)'; g.lineWidth = 3; g.stroke();
    g.strokeStyle = '#2a2622'; g.lineWidth = 4; for (const dx of [-40, 40]) { g.beginPath(); g.moveTo(512 + dx, 20); g.lineTo(512 + dx, 260); g.stroke(); }
    g.fillStyle = '#2a2622'; g.beginPath(); g.moveTo(620, 130); g.lineTo(640, 190); g.lineTo(600, 190); g.closePath(); g.fill();
  } else {
    g.fillStyle = '#3b1f5e'; g.fillRect(0, 0, W, Hh); folds('#52307a', 40, .35); folds('#1d0d33', 46, .4); dots(g, W, Hh, 3500, ['#4a2a70', '#2c1548'], 1, 2.2, .4);
    g.fillStyle = '#2d1649'; g.beginPath(); g.moveTo(512 - 175, 335); g.lineTo(512 + 175, 335); g.lineTo(512 + 205, 500); g.lineTo(512 - 205, 500); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2; g.setLineDash([8, 6]); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#cfc6dc'; g.lineWidth = 5; for (const dx of [-34, 34]) { g.beginPath(); g.moveTo(512 + dx, 14); g.lineTo(512 + dx * 1.1, 215); g.stroke(); }
    inkblot(g, 512, 205, 1.15, 11); inkblot(g, 0, 190, 1.7, 21); inkblot(g, W, 190, 1.7, 21);
    g.fillStyle = '#25123d'; g.fillRect(0, 0, W, 14); g.fillStyle = '#34195a'; g.fillRect(0, Hh - 22, W, 22);
  }
  return c;
}
function paintSumiFace() {
  const W = 1024, Hh = 512, c = cv(W, Hh), g = c.getContext('2d');
  g.fillStyle = '#dcbb92'; g.fillRect(0, 0, W, Hh); dots(g, W, Hh, 4000, ['#cfae84', '#e8cfa6'], 1, 2.2, .35);
  let q = g.createRadialGradient(512, 360, 20, 512, 360, 230); q.addColorStop(0, '#f8ecd6'); q.addColorStop(1, 'rgba(248,236,214,0)'); g.fillStyle = q; g.fillRect(250, 200, 524, 312);
  for (const sgn of [-1, 1]) {
    const ex = 512 + sgn * 92, ey = 250;
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(ex, ey, 54, 62, 0, 0, TAU); g.fill();
    const ir = g.createRadialGradient(ex, ey - 6, 6, ex, ey + 6, 52); ir.addColorStop(0, '#8a5a2e'); ir.addColorStop(.6, '#4a2a14'); ir.addColorStop(1, '#2a160a'); g.fillStyle = ir; g.beginPath(); g.ellipse(ex, ey + 4, 44, 52, 0, 0, TAU); g.fill();
    g.fillStyle = '#080404'; g.beginPath(); g.ellipse(ex, ey + 8, 22, 28, 0, 0, TAU); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(ex - 16, ey - 18, 15, 0, TAU); g.fill(); g.beginPath(); g.arc(ex + 16, ey + 26, 7, 0, TAU); g.fill();
    g.strokeStyle = '#1a0e08'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.ellipse(ex, ey, 55, 63, 0, PI * 1.05, PI * 1.95); g.stroke();
    const b = g.createRadialGradient(512 + sgn * 150, 340, 3, 512 + sgn * 150, 340, 62); b.addColorStop(0, 'rgba(245,120,125,.6)'); b.addColorStop(1, 'rgba(245,120,125,0)'); g.fillStyle = b; g.fillRect(512 + sgn * 150 - 66, 275, 132, 132);
  }
  g.fillStyle = '#4a2a1a'; g.beginPath(); g.ellipse(512, 330, 16, 11, 0, 0, TAU); g.fill();
  g.fillStyle = '#7a2a30'; g.beginPath(); g.moveTo(512 - 36, 372); g.quadraticCurveTo(512, 386, 512 + 36, 372); g.quadraticCurveTo(512 + 26, 424, 512, 424); g.quadraticCurveTo(512 - 26, 424, 512 - 36, 372); g.fill();
  g.fillStyle = '#ee8088'; g.beginPath(); g.ellipse(512, 410, 15, 9, 0, 0, TAU); g.fill();
  g.strokeStyle = '#5a1f24'; g.lineWidth = 4; g.beginPath(); g.moveTo(512, 346); g.lineTo(512, 372); g.stroke();
  return c;
}
function paintTrollFace() {
  const W = 1024, Hh = 512, c = cv(W, Hh), g = c.getContext('2d');
  g.fillStyle = '#121214'; g.fillRect(0, 0, W, Hh);
  g.fillStyle = '#e8e8ec'; g.beginPath(); g.moveTo(512, 170); g.quadraticCurveTo(300, 120, 250, 230); g.quadraticCurveTo(240, 330, 380, 350); g.quadraticCurveTo(470, 330, 512, 300); g.quadraticCurveTo(554, 330, 644, 350); g.quadraticCurveTo(784, 330, 774, 230); g.quadraticCurveTo(724, 120, 512, 170); g.fill();
  g.fillStyle = '#e8a060'; g.beginPath(); g.ellipse(512, 330, 62, 70, 0, 0, TAU); g.fill();
  for (const sgn of [-1, 1]) { const ex = 512 + sgn * 120, ey = 250; g.fillStyle = '#e8a060'; g.beginPath(); g.ellipse(ex, ey, 62, 40, sgn * -.2, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(ex, ey, 36, 24, 0, 0, TAU); g.fill(); g.fillStyle = '#2a1c14'; g.beginPath(); g.arc(ex, ey, 17, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex - 5, ey - 6, 5, 0, TAU); g.fill(); g.strokeStyle = '#1a1210'; g.lineWidth = 7; g.beginPath(); g.moveTo(ex - sgn * 70, ey - 40); g.lineTo(ex + sgn * 40, ey - 62); g.stroke(); }
  g.fillStyle = '#c98048'; g.beginPath(); g.ellipse(512, 400, 30, 14, 0, 0, TAU); g.fill();
  g.fillStyle = '#e9e9ee'; g.beginPath(); g.moveTo(512, 40); g.quadraticCurveTo(440, 70, 400, 110); g.lineTo(512, 90); g.lineTo(624, 110); g.quadraticCurveTo(584, 70, 512, 40); g.fill();
  return c;
}
function paintFace(o) {
  if (o.key === 'sumi') return paintSumiFace();
  if (o.key === 'troll') return paintTrollFace();
  const W = 1024, Hh = 512, c = cv(W, Hh), g = c.getContext('2d'), f = !!o.female;
  g.fillStyle = o.skin; g.fillRect(0, 0, W, Hh);
  g.fillStyle = o.skin; g.fillRect(940, 0, 84, 70);
  // 兩側陰影 / 顴骨
  let q = g.createLinearGradient(260, 0, 764, 0); q.addColorStop(0, 'rgba(120,60,30,.30)'); q.addColorStop(.25, 'rgba(120,60,30,0)'); q.addColorStop(.75, 'rgba(120,60,30,0)'); q.addColorStop(1, 'rgba(120,60,30,.30)'); g.fillStyle = q; g.fillRect(260, 0, 504, Hh);
  q = g.createLinearGradient(0, 380, 0, Hh); q.addColorStop(0, 'rgba(100,50,30,0)'); q.addColorStop(1, 'rgba(100,50,30,.4)'); g.fillStyle = q; g.fillRect(0, 380, W, 132);
  const hair = o.hair;
  // 眼睛（Q 版大眼：大圓眼、深色虹膜、雙高光）
  for (const sgn of [-1, 1]) {
    const ex = 512 + sgn * 86, ey = 250;
    g.fillStyle = '#fbf8f4'; g.beginPath(); g.ellipse(ex, ey, 50, 56, 0, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.ellipse(ex, ey, 50, 56, 0, 0, TAU); g.clip();
    const ir = g.createRadialGradient(ex, ey - 8, 6, ex, ey + 4, 46); ir.addColorStop(0, o.female ? '#7a4a38' : '#5a3a2a'); ir.addColorStop(.55, '#2c1812'); ir.addColorStop(1, '#120a07');
    g.fillStyle = ir; g.beginPath(); g.ellipse(ex - sgn * 2, ey + 6, 38, 44, 0, 0, TAU); g.fill();
    g.fillStyle = '#050303'; g.beginPath(); g.ellipse(ex - sgn * 2, ey + 8, 19, 24, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(ex - 14, ey - 16, 13, 0, TAU); g.fill(); g.beginPath(); g.arc(ex + 13, ey + 22, 6.5, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.arc(ex + 16, ey - 4, 4, 0, TAU); g.fill();
    g.restore();
    g.strokeStyle = '#160b08'; g.lineCap = 'round'; g.lineWidth = f ? 8 : 7; g.beginPath(); g.ellipse(ex, ey, 51, 57, 0, PI * 1.02, PI * 1.98); g.stroke();
    if (f) { g.lineWidth = 4; for (let k = 0; k < 3; k++) { const a2 = PI * (1.78 + k * .1 + (sgn > 0 ? 0 : -.0)); g.beginPath(); g.moveTo(ex + sgn * Math.cos(PI * (1.05 + k * .12)) * -50, ey + Math.sin(PI * (1.1 + k * .12)) * 56); g.lineTo(ex + sgn * (52 + k * 5), ey - 40 - k * 6); g.stroke(); } }
    // 眉毛
    g.strokeStyle = hair; g.globalAlpha = .9; g.lineWidth = f ? 7 : 11; g.beginPath(); g.moveTo(512 + sgn * 52, 168); g.quadraticCurveTo(512 + sgn * 92, 150, 512 + sgn * 128, 170); g.stroke(); g.globalAlpha = 1;
    // 腮紅
    const b = g.createRadialGradient(512 + sgn * 128, 338, 3, 512 + sgn * 128, 338, 56); b.addColorStop(0, 'rgba(240,110,110,.42)'); b.addColorStop(1, 'rgba(240,110,110,0)'); g.fillStyle = b; g.fillRect(512 + sgn * 128 - 60, 280, 120, 120);
  }
  if (o.key === 'eric' || (o.gen && o.gen.acc.includes('glasses'))) { g.strokeStyle = '#1a1714'; g.lineWidth = 9; for (const sgn of [-1, 1]) { g.beginPath(); g.ellipse(512 + sgn * 86, 250, 76, 66, 0, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(512 - 12, 246); g.lineTo(512 + 12, 246); g.stroke(); g.fillStyle = 'rgba(160,200,230,.18)'; for (const sgn of [-1, 1]) { g.beginPath(); g.ellipse(512 + sgn * 86, 250, 72, 62, 0, 0, TAU); g.fill(); } }
  // 鼻
  q = g.createLinearGradient(486, 0, 538, 0); q.addColorStop(0, 'rgba(120,64,44,.0)'); q.addColorStop(.18, 'rgba(120,64,44,.2)'); q.addColorStop(.5, 'rgba(255,230,210,.07)'); q.addColorStop(.82, 'rgba(120,64,44,.2)'); q.addColorStop(1, 'rgba(120,64,44,0)'); g.fillStyle = q; g.fillRect(486, 222, 52, 105);
  g.fillStyle = 'rgba(60,25,20,.5)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(512 + s * 10, 334, 4.5, 3.2, 0, 0, TAU); g.fill(); }
  // 嘴（開心的小笑口）
  const my = 392;
  g.fillStyle = '#7a2a30'; g.beginPath(); g.moveTo(512 - 26, my - 4); g.quadraticCurveTo(512, my + 4, 512 + 26, my - 4); g.quadraticCurveTo(512 + 20, my + 34, 512, my + 34); g.quadraticCurveTo(512 - 20, my + 34, 512 - 26, my - 4); g.fill();
  g.fillStyle = '#ee7d86'; g.beginPath(); g.ellipse(512, my + 24, 12, 7, 0, 0, TAU); g.fill();
  g.strokeStyle = '#5a1f24'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(512 - 28, my - 5); g.quadraticCurveTo(512, my + 6, 512 + 28, my - 5); g.stroke();
  if (!f) { // 鬍渣
    g.fillStyle = '#1a1210'; g.globalAlpha = .22; for (let i = 0; i < 1400; i++) { const x = 512 + (Math.random() - .5) * 300, y = 340 + Math.random() * 150; g.fillRect(x, y, 1.6, 1.6); } g.globalAlpha = 1;
  }
  if (o.key === 'm1') { // 刷邊
    for (const sgn of [-1, 1]) { q = g.createLinearGradient(512 + sgn * 170, 0, 512 + sgn * 300, 0); q.addColorStop(0, 'rgba(20,18,16,0)'); q.addColorStop(.5, 'rgba(20,18,16,.75)'); q.addColorStop(1, 'rgba(20,18,16,.9)'); g.fillStyle = q; g.fillRect(Math.min(512 + sgn * 170, 512 + sgn * 300), 40, 130, 190); }
  }
  if (o.key === 'm2') { q = g.createLinearGradient(0, 40, 0, 250); q.addColorStop(0, 'rgba(0,0,0,.6)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 40, W, 210); }
  return c;
}

function buildOutfit(i) {
  const O = OUTFITS[i], H = O.H, s = H / 1.75, hipY = .49 * H, shY = .815 * H, hh = .13 * H, chinY = H - hh, hc = chinY + .5 * hh, hw = .078 * s;
  const skin = rgb(O.skin), dim = { H, hipY, shY, hh, chinY, hc, hw, hipX: O.hipX, shX: O.shX };
  // ---- 軀幹
  const pts = O.torso.map(p => [p[0], hipY + p[1]]);
  const tg = mergeGeos([{ g: gLathe(pts, 26), r: [0, PI, 0], s: [1, 1, O.tz], vmap: [pts[0][1], pts[pts.length - 1][1]] }]);
  // ---- 頭
  const prof = [[0, 0], [.3, 0], [.55, .05], [.72, .12], [.86, .25], [.96, .4], [1, .55], [.99, .7], [.92, .82], [.72, .92], [.45, .97], [0, 1]].map(p => [p[0] * hw, chinY + p[1] * hh]);
  const hp = [
    { g: gLathe(prof, 30), r: [0, PI, 0], s: [1, 1, 1.15], vmap: [chinY, chinY + hh] },
    { g: gCyl(.05 * s, .056 * s, .13 * s, 12, 1, true), t: [0, chinY - .035, -.006], uv: SKINPATCH },
    { g: gSphere(.0105, 8, 6), t: [0, chinY + .38 * hh, hw * 1.15 * .96 - .002], s: [1.1, 1.3, 1.2], uv: SKINPATCH },
    { g: gSphere(.024, 8, 6), t: [-hw * .98, hc - .005, -.004], s: [.5, 1, .8], uv: SKINPATCH },
    { g: gSphere(.024, 8, 6), t: [hw * .98, hc - .005, -.004], s: [.5, 1, .8], uv: SKINPATCH }
  ];
  const hg = mergeGeos(hp);
  // ---- 頭髮 / 帽子
  const hairP = [], hR = rgb(O.hair);
  const wave = (g, amp, fr) => { for (let k = 0; k < g.p.length; k += 3) { const x = g.p[k], y = g.p[k + 1], z = g.p[k + 2], a = Math.atan2(x, z), f = 1 + amp * Math.sin(a * fr + y * 15); g.p[k] = x * f; g.p[k + 2] = z * f; } return g; };
  if (O.key === 'f') {
    const r1 = rgb(O.hair), r2 = rgb(O.hair2), top = hc + hh * .02;
    const grad = (y) => mixc(r1, r2, clamp((top - y) / .5, 0, 1) ** 1.4);
    hairP.push({ g: gSphere(1, 24, 14, 0, TAU, 0, 1.5), t: [0, hc + .022, -.004], r: [-.3, 0, 0], s: [hw * 1.09, hh * .6, hw * 1.09 * 1.18], cfn: (x, y) => mixc(r1, r2, clamp((y - hc) / .1 * -.2, 0, .3)) });
    hairP.push({ g: wave(gCyl(hw * 1.13, hw * 1.42, .56, 26, 8, true, .26 * PI, 1.48 * PI), .05, 7), t: [0, hc + .03 - .28, -.012], s: [1, 1, 1.12], cfn: (x, y) => grad(y) });
    for (const sg of [-1, 1]) hairP.push({ g: wave(gCyl(.04, .014, .4, 10, 5), .1, 3), t: [sg * (hw * 1.0), hc - .1 - .2, hw * .55], r: [0, 0, -sg * .06], s: [1.1, 1, .55], cfn: (x, y) => grad(y + .1) });
  } else if (O.key === 'm1') {
    hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, 1.28), t: [0, hc + .028, -.004], r: [-.2, 0, 0], s: [hw * 1.04, hh * .62, hw * 1.04 * 1.18], c: hR });
    for (let k = 0; k < 8; k++) { const a = -.8 + k * .23; hairP.push({ g: gCyl(0, .02, .07, 6, 1), t: [Math.sin(a) * hw * .78, hc + hh * .5, hw * 1.02 * Math.cos(a) * 1.1], r: [1.0 + Math.sin(k * 2) * .15, a, 0], c: shade(hR, 1.5) }); }
    for (const sg of [-1, 1]) hairP.push({ g: gBox(.012, .045, .05), t: [sg * hw * 1.0, hc - .005, .0], c: [.07, .07, .08] });
    for (const sg of [-1, 1]) hairP.push({ g: gSphere(.0075, 6, 5), t: [sg * hw * 1.02, hc - .06, -.002], c: [.75, .75, .78] });
  } else if (O.key === 'm2') {
    const cap = [.05, .05, .055];
    hairP.push({ g: gSphere(1, 22, 11, 0, TAU, 0, PI / 2), t: [0, hc + hh * .2, -.006], r: [-.12, 0, 0], s: [hw * 1.14, hh * .62, hw * 1.14 * 1.2], c: cap });
    hairP.push({ g: gCyl(1, 1, .012, 18, 1, false, -1.3, 2.6), t: [0, hc + hh * .24, .08], r: [.08, 0, 0], s: [hw * 1.05, 1, .105], c: [.03, .03, .035] });
    const pur = [.25, .13, .4];
    hairP.push({ g: gSphere(1, 26, 14, PI / 2 + .95, TAU - 1.9, 0, 2.35), t: [0, hc - .005, -.02], s: [hw * 1.62, hh * .95, hw * 1.62 * 1.12], cfn: (x, y, z) => shade(pur, .7 + .5 * clamp((y - (hc - .15)) / .3, 0, 1)) });
    hairP.push({ g: gCyl(.14, .205, .13, 20, 1, true), t: [0, shY + .005, -.02], s: [1, 1, .85], c: shade(pur, .9) });
    for (const sg of [-1, 1]) hairP.push({ g: gSphere(.0075, 6, 5), t: [sg * hw * 1.02, hc - .06, -.002], c: [.75, .75, .78] });
  }
  if (O.key === 'sumi') {
    const bg = rgb('#c4a273'), pk = [.93, .62, .64], cr = rgb('#f4e6c9'), dk = [.45, .35, .25];
    hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, 1.35), t: [0, hc + .03, -.004], s: [hw * 1.1, hh * .62, hw * 1.1 * 1.18], c: shade(bg, 1.05) });
    for (const sg of [-1, 1]) {
      hairP.push({ g: gSphere(1, 14, 10), t: [sg * hw * 1.7, hc + hh * .5, -.01], r: [0, 0, -sg * 1.0], s: [hw * 1.2, hh * .62, hw * .3], c: shade(bg, .82) });
      hairP.push({ g: gSphere(1, 12, 8), t: [sg * hw * 1.7, hc + hh * .5, .004], r: [0, 0, -sg * 1.0], s: [hw * .85, hh * .46, hw * .24], c: [.96, .72, .72] });
    }
    hairP.push({ g: gCyl(.004, .008, .06, 6, 1), t: [0, hc + hh * .72, .02], r: [.5, 0, .3], c: bg });
    hairP.push({ g: gSphere(1, 8, 6), t: [hw * .62, hc + hh * .5, hw * 1.02], s: [.022, .022, .01], r: [0, 0, .4], c: [1, .85, .2] });
    hairP.push({ g: gBox(.03, .03, .008), t: [hw * .62, hc + hh * .5, hw * 1.04], r: [0, 0, .78], c: [1, .86, .24] });
  } else if (O.key === 'eric') {
    const g1 = rgb('#2d2824');
    hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, 1.3), t: [0, hc + .024, -.006], r: [-.12, 0, 0], s: [hw * 1.06, hh * .6, hw * 1.06 * 1.2], cfn: (x, y, z) => mixc(g1, rgb('#7b746c'), clamp((x * x * 400) - .1, 0, .45)) });
    for (const sg of [-1, 1]) hairP.push({ g: gBox(.014, .05, .05), t: [sg * hw * 1.0, hc, 0], c: [.4, .38, .36] });
  } else if (O.key === 'mike') {
    const h1 = rgb('#b0702f'), h2 = rgb('#d89b52'), rr2 = rng(31);
    for (let k = 0; k < 16; k++) { const a = rr2() * TAU, el = rr2() * 1.2, r = hw * (.55 + rr2() * .4); hairP.push({ g: gSphere(.035 + rr2() * .02, 8, 6), t: [Math.sin(a) * Math.cos(el) * r * 1.2, hc + .03 + Math.sin(el) * hh * .52, Math.cos(a) * Math.cos(el) * r * 1.3 - .01], c: mixc(h1, h2, rr2()) }); }
    hairP.push({ g: gSphere(1, 18, 10, 0, TAU, 0, 1.25), t: [0, hc + .026, -.006], s: [hw * 1.04, hh * .6, hw * 1.04 * 1.18], c: h1 });
    for (const sg of [-1, 1]) hairP.push({ g: gSphere(.007, 6, 5), t: [sg * hw * 1.0, hc - .06, 0], c: [.78, .78, .8] });
  }
  if (O.gen) {
    const G2 = O.gen, h1 = rgb(G2.hair), st = G2.style, ac = G2.acc || [], accC = rgb(G2.accC || '#fff'), r3 = rng(O.key.length * 17);
    if (st === 'mask') hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, 1.9), t: [0, hc + .005, -.004], s: [hw * 1.06, hh * .98, hw * 1.06 * 1.18], c: [.07, .07, .08] });
    else if (st !== 'bald') hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, st === 'bob' ? 1.5 : 1.3), t: [0, hc + .026, -.006], r: [-.2, 0, 0], s: [hw * 1.06, hh * .62, hw * 1.06 * 1.18], c: h1 });
    if (st === 'spiky') for (let k = 0; k < 9; k++) { const a = -1 + k * .25; hairP.push({ g: gCyl(0, .022, .085, 6, 1), t: [Math.sin(a) * hw * .8, hc + hh * .5, hw * 1.0 * Math.cos(a) * 1.05], r: [1.0 + Math.sin(k * 2) * .25, a, 0], c: shade(h1, 1.2) }); }
    if (st === 'long') { hairP.push({ g: gCyl(hw * 1.13, hw * 1.35, .5, 22, 6, true, .26 * PI, 1.48 * PI), t: [0, hc + .03 - .25, -.012], s: [1, 1, 1.12], c: h1 }); }
    if (st === 'bob') hairP.push({ g: gCyl(hw * 1.12, hw * 1.18, .17, 22, 3, true, .2 * PI, 1.6 * PI), t: [0, hc - .05, -.01], s: [1, 1, 1.12], c: h1 });
    if (st === 'ponytail') { hairP.push({ g: gSphere(.05, 8, 6), t: [0, hc + .02, -hw * 1.25], c: h1 }); hairP.push({ g: gCyl(.04, .02, .3, 8, 2), t: [0, hc - .12, -hw * 1.35], r: [-.25, 0, 0], c: shade(h1, 1.1) }); }
    if (ac.includes('beret')) { hairP.push({ g: gCyl(hw * 1.3, hw * 1.15, .035, 20, 1), t: [.02, hc + hh * .48, -.01], r: [0, 0, -.1], c: accC }); hairP.push({ g: gSphere(.012, 6, 5), t: [.02, hc + hh * .52, -.01], c: accC }); }
    if (ac.includes('goggles')) { hairP.push({ g: gCyl(hw * 1.1, hw * 1.1, .018, 20, 1, true), t: [0, hc + hh * .3, -.004], s: [1, 1, 1.18], c: [.15, .15, .17] }); for (const sg of [-1, 1]) hairP.push({ g: gCyl(.025, .025, .012, 10, 1), t: [sg * .035, hc + hh * .34, hw * 1.2], r: [PI / 2 - .15, 0, 0], c: accC }); }
    if (ac.includes('pickel')) { hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, 1.5), t: [0, hc + .02, -.006], s: [hw * 1.14, hh * .82, hw * 1.14 * 1.18], c: [.56, .58, .62] }); hairP.push({ g: gCyl(hw * 1.15, hw * 1.15, .03, 22, 1, true), t: [0, hc + hh * .12, -.004], s: [1, 1, 1.18], c: accC }); hairP.push({ g: gCyl(0, .024, .11, 8, 1), t: [0, hc + hh * .98 + .03, -.006], c: accC }); hairP.push({ g: gBox(hw * 1.5, .03, .03), t: [0, hc + hh * .12, hw * 1.28], c: accC }); }
    if (ac.includes('feathers')) for (const sg of [-1, 1]) { hairP.push({ g: gBox(.012, .26, .008), t: [sg * .045, hc + hh * .55 + .13, -.02], r: [0, 0, -sg * .3], c: [.85, .18, .18] }); hairP.push({ g: gBox(.008, .2, .006), t: [sg * .07, hc + hh * .55 + .1, -.025], r: [0, 0, -sg * .45], c: [.95, .8, .2] }); }
    if (ac.includes('monkeyears')) for (const sg of [-1, 1]) { hairP.push({ g: gSphere(.042, 8, 6), t: [sg * hw * 1.12, hc - hh * .02, 0], s: [.55, 1, 1], c: [.78, .55, .32] }); hairP.push({ g: gSphere(.026, 8, 6), t: [sg * hw * 1.18, hc - hh * .02, .004], s: [.4, 1, 1], c: [.95, .75, .6] }); }
    if (ac.includes('twintail')) for (const sg of [-1, 1]) { hairP.push({ g: gCyl(.05, .012, .36, 8, 3), t: [sg * (hw * 1.3), hc - .1, -.01], r: [0, 0, sg * .12], c: h1 }); hairP.push({ g: gSphere(.026, 8, 6), t: [sg * hw * 1.18, hc + hh * .3, -.01], c: accC }); }
    if (ac.includes('bow')) { for (const sg of [-1, 1]) hairP.push({ g: gSphere(.04, 8, 6), t: [sg * .045, hc + hh * .72, .03], s: [1.2, .7, .6], c: accC }); hairP.push({ g: gSphere(.02, 6, 5), t: [0, hc + hh * .72, .035], c: [.6, .05, .1] }); }
    if (ac.includes('wildhair')) for (let k = 0; k < 18; k++) { const a = k * 2.4 + 1; if (Math.cos(a) > .15) continue; hairP.push({ g: gCyl(0, .034, .13 + (k % 3) * .03, 6, 1), t: [Math.sin(a) * hw * .9, hc + hh * (.3 + (k % 4) * .08), Math.cos(a) * hw * 1.0], r: [.9 + (k % 3) * .25, a, 0], c: k % 2 ? [.95, .95, .95] : [.82, .82, .84] }); }
    if (ac.includes('mustache')) for (const sg of [-1, 1]) hairP.push({ g: gBox(.075, .026, .03), t: [sg * .042, hc - hh * .3, hw * 1.2], r: [0, 0, -sg * .35], c: [.96, .96, .96] });
    if (ac.includes('clockhalo')) { hairP.push({ g: gCyl(.2, .2, .012, 26, 1, true), t: [0, hc + hh * .1, -hw * 1.7], r: [PI / 2, 0, 0], c: accC }); for (let k = 0; k < 4; k++) { const a = k * PI / 2; hairP.push({ g: gBox(.012, .045, .014), t: [Math.sin(a) * .17, hc + hh * .1 + Math.cos(a) * .17, -hw * 1.7], r: [0, 0, -a], c: [.95, .95, .98] }); } }
    if (ac.includes('buns')) for (const sg of [-1, 1]) { hairP.push({ g: gSphere(.062, 10, 8), t: [sg * hw * .95, hc + hh * .62, -.01], c: h1 }); hairP.push({ g: gSphere(.026, 8, 6), t: [sg * hw * .95, hc + hh * .62 + .055, -.01], c: accC }); }
    if (ac.includes('hearts')) for (const sg of [-1, 1]) { hairP.push({ g: gSphere(.024, 8, 6), t: [sg * .05, hc + hh * .2, hw * 1.18], s: [1, .9, .4], c: accC }); }
    if (ac.includes('cap')) { hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, 1.45), t: [0, hc + .02, -.006], s: [hw * 1.14, hh * .78, hw * 1.14 * 1.18], c: accC }); hairP.push({ g: gBox(hw * 1.5, .014, .1), t: [0, hc + hh * .12, hw * 1.55], r: [-.12, 0, 0], c: shade(accC, .8) }); }
    if (ac.includes('shades')) { hairP.push({ g: gBox(hw * 1.7, .036, .018), t: [0, hc - hh * .06, hw * 1.2], c: [.05, .05, .07] }); }
    if (ac.includes('sidehair')) for (const sg of [-1, 1]) hairP.push({ g: gSphere(.045, 8, 6), t: [sg * hw * 1.1, hc - hh * .08, -.01], s: [.8, 1.3, 1], c: [.96, .96, .96] });
    if (ac.includes('beard')) { hairP.push({ g: gCyl(hw * .95, .02, .2, 12, 3), t: [0, hc - hh * .62, hw * .55], r: [.15, 0, 0], c: [.97, .97, .97] }); hairP.push({ g: gBox(.09, .02, .03), t: [0, hc - hh * .3, hw * 1.22], c: [.97, .97, .97] }); }
    if (ac.includes('halo')) hairP.push({ g: gCyl(.115, .115, .014, 24, 1, true), t: [0, hc + hh * 1.05, -.01], c: accC });
    if (ac.includes('fedora')) { hairP.push({ g: gCyl(hw * 1.9, hw * 1.9, .016, 22, 1), t: [0, hc + hh * .3, -.004], c: accC }); hairP.push({ g: gCyl(hw * 1.05, hw * 1.2, .09, 18, 1), t: [0, hc + hh * .3 + .05, -.004], c: shade(accC, 1.1) }); hairP.push({ g: gCyl(hw * 1.22, hw * 1.22, .022, 18, 1, true), t: [0, hc + hh * .3 + .03, -.004], c: [.15, .1, .06] }); }
    if (ac.includes('laurel')) for (let k = 0; k < 10; k++) { const a = k * .63 + .3; hairP.push({ g: gSphere(.02, 6, 5), t: [Math.sin(a) * hw * 1.05, hc + hh * .32, Math.cos(a) * hw * 1.15], s: [1, .6, 1.4], c: accC }); }
    if (ac.includes('strawhat')) { hairP.push({ g: gCyl(hw * 2.5, hw * 2.5, .014, 24, 1), t: [0, hc + hh * .3, -.004], c: accC }); hairP.push({ g: gCyl(hw * 1.1, hw * 1.25, .09, 18, 1), t: [0, hc + hh * .3 + .05, -.004], c: shade(accC, .88) }); hairP.push({ g: gCyl(hw * 1.26, hw * 1.26, .02, 18, 1, true), t: [0, hc + hh * .3 + .02, -.004], c: [.7, .2, .15] }); }
    if (ac.includes('topknot')) { hairP.push({ g: gSphere(.062, 10, 8), t: [0, hc + hh * .78, -.02], c: h1 }); hairP.push({ g: gBox(.13, .012, .012), t: [0, hc + hh * .78, -.02], r: [0, 0, .2], c: accC }); }
    if (ac.includes('headmirror')) { hairP.push({ g: gCyl(hw * 1.1, hw * 1.1, .02, 22, 1, true), t: [0, hc + hh * .3, -.004], s: [1, 1, 1.18], c: [1, 1, 1] }); hairP.push({ g: gCyl(.05, .05, .012, 16, 1), t: [0, hc + hh * .33, hw * 1.27], r: [PI / 2, 0, 0], c: [.82, .94, 1] }); }
    if (ac.includes('pithhelmet')) { hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, 1.5), t: [0, hc + .02, -.006], s: [hw * 1.2, hh * .88, hw * 1.2 * 1.18], c: accC }); hairP.push({ g: gCyl(hw * 1.8, hw * 1.8, .016, 22, 1), t: [0, hc + hh * .22, -.004], c: shade(accC, .85) }); }
    if (ac.includes('mohawk')) for (let k = 0; k < 6; k++) hairP.push({ g: gCyl(0, .03, .08 + (k % 3) * .02, 6, 1), t: [0, hc + hh * .5, -.02 - k * .03], c: accC });
    if (ac.includes('icecrown')) for (let k = 0; k < 6; k++) { const a = k * 1.05; hairP.push({ g: gCyl(0, .02, .1 + (k % 2) * .05, 6, 1), t: [Math.sin(a) * hw * .8, hc + hh * .6, Math.cos(a) * hw * .85], r: [Math.cos(a) * .25, 0, -Math.sin(a) * .25], c: [.72, .92, 1] }); }
    if (ac.includes('plume')) { hairP.push({ g: gBox(.026, .09, .16), t: [0, hc + hh * .7, -.075], c: accC }); hairP.push({ g: gCyl(hw * 1.08, hw * 1.08, .02, 22, 1, true), t: [0, hc + hh * .2, -.004], s: [1, 1, 1.18], c: [.75, .78, .84] }); }
    if (ac.includes('pompadour')) { hairP.push({ g: gSphere(1, 20, 12, 0, TAU, 0, 1.3), t: [0, hc + .02, -.006], s: [hw * 1.06, hh * .6, hw * 1.06 * 1.18], c: h1 }); hairP.push({ g: gBox(hw * 1.5, .09, hw * 1.5), t: [0, hc + hh * .66, -hw * .25], r: [.4, 0, 0], c: shade(h1, 1.1) }); hairP.push({ g: gBox(hw * 1.2, .07, hw * 1.1), t: [0, hc + hh * .8, -hw * .55], r: [.7, 0, 0], c: shade(h1, 1.2) }); }
    if (ac.includes('catears')) for (const sg of [-1, 1]) hairP.push({ g: gCyl(0, .035, .08, 4, 1), t: [sg * hw * .7, hc + hh * .62, .0], r: [0, 0, -sg * .25], c: [.1, .09, .12] });
    if (ac.includes('wraithhood')) { // 鬼影：沒有五官的幽魂頭部，只有一道發亮的眼縫
      hairP.push({ g: gSphere(1, 24, 18), t: [0, hc + .01, -.012], s: [hw * 1.22, hh * .66, hw * 1.3], c: accC });
      hairP.push({ g: gSphere(1, 24, 18, 0, TAU, 0, 1.95), t: [0, hc - hh * .2, -.012], s: [hw * 1.2, hh * .6, hw * 1.28], c: shade(accC, .97) });
      hairP.push({ g: gSphere(1, 18, 12, 0, TAU, 0, 1.1), t: [0, hc + hh * .5, -.09], s: [hw * .9, hh * .5, hw * .8], r: [-.5, 0, 0], c: shade(accC, 1.08) });
      hairP.push({ g: gBox(hw * 1.5, .028, .03), t: [0, hc + hh * .05, hw * 1.08], r: [.06, 0, .05], c: [.16, .16, .2] });
      hairP.push({ g: gSphere(.026, 8, 7), t: [hw * .42, hc + hh * .06, hw * 1.08], c: [1, .55, .75] });
      for (let k = 0; k < 5; k++) hairP.push({ g: gBox(.018, .11 + k * .02, .015), t: [(k - 2) * hw * .42, hc - hh * .5 - .03, hw * .5], r: [.3, 0, (k - 2) * .14], c: shade(accC, .9) }); // 下襬霧絲
    }
    if (ac.includes('riderMask')) { // 迪：完全罩住頭部的頭盔，看不到任何人臉表情（原創造型）
      hairP.push({ g: gSphere(1, 24, 18), t: [0, hc + .005, -.004], s: [hw * 1.22, hh * .62, hw * 1.3], c: [.10, .10, .13] });
      hairP.push({ g: gSphere(1, 24, 18, 0, TAU, 0, 1.9), t: [0, hc - hh * .18, -.004], s: [hw * 1.2, hh * .58, hw * 1.28], c: [.14, .14, .18] });
      hairP.push({ g: gBox(hw * 2.0, hh * .26, .055), t: [0, hc + hh * .1, hw * 1.0], r: [.1, 0, 0], c: [.05, .05, .07] }); // 面窗
      hairP.push({ g: gBox(hw * 1.84, hh * .15, .045), t: [0, hc + hh * .12, hw * 1.04], r: [.1, 0, 0], c: shade(accC, 1.25) }); // 發光橫帶
      hairP.push({ g: gBox(hw * 2.04, .028, .05), t: [0, hc + hh * .3, hw * .98], c: [.7, .72, .78] });
      for (let k = 0; k < 5; k++) hairP.push({ g: gBox(.015, .05, .03), t: [(k - 2) * .032, hc - hh * .46, hw * .92], c: [.6, .62, .68] }); // 口部通風柵
      hairP.push({ g: gBox(.028, .09, hw * 2.1), t: [0, hc + hh * .54, -.01], c: shade(accC, 1.1) }); // 頭頂稜脊
      for (const sg of [-1, 1]) hairP.push({ g: gBox(.03, .05, .09), t: [sg * hw * 1.16, hc - hh * .04, .0], c: [.55, .57, .62] }); // 耳側裝置
    }
    if (ac.includes('arachMask')) { // 牽絲：無五官的甲殼面罩，四枚琥珀複眼與一對螯肢護片（原創造型）
      hairP.push({ g: gSphere(1, 24, 18), t: [0, hc + .012, -.01], s: [hw * 1.19, hh * .68, hw * 1.3], c: shade(accC, .42) });
      hairP.push({ g: gSphere(1, 24, 18, 0, TAU, 0, 1.92), t: [0, hc - hh * .18, -.01], s: [hw * 1.17, hh * .6, hw * 1.27], c: shade(accC, .3) });
      hairP.push({ g: gBox(.034, hh * .5, hw * 2.05), t: [0, hc + hh * .52, -.02], c: shade(accC, 1.15) }); // 頭頂稜脊
      for (const sg of [-1, 1]) { // 複眼：下排大、上排小
        hairP.push({ g: gSphere(1, 14, 10), t: [sg * hw * .45, hc + hh * .0, hw * 1.0], s: [.07, .052, .035], r: [0, 0, sg * -.3], c: [1, .7, .18] });
        hairP.push({ g: gSphere(1, 12, 9), t: [sg * hw * .2, hc + hh * .28, hw * .97], s: [.042, .034, .028], r: [0, 0, sg * -.34], c: [1, .84, .42] });
        hairP.push({ g: gCyl(.012, .019, .11, 6, 1), t: [sg * hw * .34, hc - hh * .5, hw * .78], r: [.55, 0, sg * .34], c: shade(accC, .55) }); // 螯肢
      }
      hairP.push({ g: gBox(hw * .92, .05, .045), t: [0, hc - hh * .4, hw * .9], r: [.2, 0, 0], c: shade(accC, .55) });
      for (const sg of [-1, 1]) hairP.push({ g: gBox(.026, .055, .075), t: [sg * hw * 1.14, hc - hh * .02, .01], c: shade(accC, .85) }); // 耳側聽震器
    }
    if (ac.includes('clawhands')) for (const sg of [-1, 1]) for (let k = 0; k < 3; k++) hairP.push({ g: gCyl(0, .012, .1, 5, 1), t: [sg * (O.shX + .055 + k * .022), hipY + .1, .03 + k * .01], r: [-.35, 0, sg * (.12 + k * .1)], c: shade(accC, .88) }); // 細長的爪
    if (ac.includes('nvhelm')) { // 夜督軍官：夜視鏡頭盔
      hairP.push({ g: gSphere(1, 20, 14, 0, TAU, 0, 1.15), t: [0, hc + .035, -.01], s: [hw * 1.16, hh * .72, hw * 1.3], c: shade(accC, .75) });
      hairP.push({ g: gBox(hw * 2.3, .035, .055), t: [0, hc + hh * .18, hw * 1.02], c: shade(accC, .5) });
      hairP.push({ g: gBox(hw * 1.5, .07, .05), t: [0, hc + hh * .58, hw * .62], r: [-.3, 0, 0], c: shade(accC, .55) });
      for (const sg of [-1, 1]) { hairP.push({ g: gCyl(.034, .038, .17, 12, 1), t: [sg * hw * .5, hc + hh * .5, hw * 1.0], r: [1.45, 0, 0], c: [.16, .18, .2] });
        hairP.push({ g: gCyl(.03, .03, .012, 12, 1), t: [sg * hw * .5, hc + hh * .5, hw * 1.0 + .095], r: [1.45, 0, 0], c: [.35, 1, .95] }); }
      hairP.push({ g: gBox(.05, .05, .03), t: [hw * 1.18, hc + hh * .5, .02], c: [.4, 1, .9] });
    }
    if (ac.includes('ramhelm')) { // 衝鋒軍官：防暴頭盔與衝角脊
      hairP.push({ g: gSphere(1, 20, 14, 0, TAU, 0, 1.25), t: [0, hc + .03, -.01], s: [hw * 1.2, hh * .78, hw * 1.34], c: shade(accC, .7) });
      for (let k = 0; k < 6; k++) hairP.push({ g: gBox(.05, .055 - k * .004, .07), t: [0, hc + hh * .72 - k * .012, -.1 + k * .042], c: accC }); // 頭頂脊
      hairP.push({ g: gCyl(hw * 1.24, hw * 1.24, .028, 22, 1), t: [0, hc + hh * .08, -.01], s: [1, 1, 1.12], c: shade(accC, .45) });
      hairP.push({ g: gBox(hw * 1.9, hh * .5, .04), t: [0, hc - hh * .12, hw * 1.08], r: [.12, 0, 0], c: [.12, .13, .16] }); // 面罩
      for (let k = 0; k < 4; k++) hairP.push({ g: gBox(.016, hh * .52, .02), t: [(k - 1.5) * .042, hc - hh * .12, hw * 1.12], c: shade(accC, .5) });
      for (const sg of [-1, 1]) hairP.push({ g: gCyl(.03, .05, .1, 8, 1), t: [sg * hw * 1.18, hc + hh * .34, 0], r: [0, 0, sg * 1.2], c: [.9, .52, .18] }); // 側邊衝角
    }
    if (ac.includes('gasmask')) { // 生化軍官：防毒面具與濾罐
      hairP.push({ g: gSphere(1, 18, 12, 0, TAU, 0, 1.05), t: [0, hc + .04, -.012], s: [hw * 1.12, hh * .62, hw * 1.24], c: shade(accC, .65) });
      hairP.push({ g: gSphere(1, 18, 14), t: [0, hc - hh * .06, hw * .4], s: [hw * 1.08, hh * .54, hw * .95], c: [.22, .25, .23] });
      for (const sg of [-1, 1]) { hairP.push({ g: gCyl(.042, .042, .03, 14, 1), t: [sg * hw * .52, hc + hh * .06, hw * .96], r: [1.57, 0, 0], c: [.8, .86, .8] });
        hairP.push({ g: gCyl(.034, .034, .018, 14, 1), t: [sg * hw * .52, hc + hh * .06, hw * 1.1], r: [1.57, 0, 0], c: accC }); }
      hairP.push({ g: gCyl(.05, .058, .11, 14, 1), t: [0, hc - hh * .42, hw * .9], r: [1.2, 0, 0], c: [.45, .5, .44] }); // 濾罐
      hairP.push({ g: gCyl(.042, .042, .02, 14, 1), t: [0, hc - hh * .56, hw * 1.12], r: [1.2, 0, 0], c: accC });
    }
    if (ac.includes('scopehelm')) { // 偵視軍官：單眼觀測鏡
      hairP.push({ g: gCyl(hw * 1.1, hw * 1.14, .085, 20, 1), t: [0, hc + hh * .5, -.01], s: [1, 1, 1.14], c: shade(accC, .7) });
      hairP.push({ g: gCyl(hw * 1.16, hw * 1.16, .016, 20, 1), t: [0, hc + hh * .4, -.01], s: [1, 1, 1.14], c: shade(accC, .45) });
      hairP.push({ g: gBox(hw * 1.9, .028, .022), t: [0, hc + hh * .33, hw * .95], c: [.1, .1, .12] });
      hairP.push({ g: gCyl(.05, .062, .2, 14, 1), t: [hw * .5, hc + hh * .06, hw * 1.05], r: [1.5, 0, 0], c: [.2, .22, .2] }); // 觀測鏡筒
      hairP.push({ g: gCyl(.052, .052, .016, 14, 1), t: [hw * .5, hc + hh * .06, hw * 1.05 + .11], r: [1.5, 0, 0], c: accC });
      hairP.push({ g: gBox(.09, .022, .03), t: [hw * .12, hc + hh * .06, hw * .9], c: [.25, .26, .24] });
      hairP.push({ g: gSphere(.022, 8, 7), t: [-hw * .45, hc + hh * .04, hw * 1.0], c: [.08, .08, .1] });
    }
    if (ac.includes('aerohelm')) { // 襲影軍官：流線頭盔
      hairP.push({ g: gSphere(1, 22, 14, 0, TAU, 0, 1.3), t: [0, hc + .028, -.012], s: [hw * 1.14, hh * .8, hw * 1.42], c: shade(accC, .72) });
      hairP.push({ g: gBox(hw * 1.95, hh * .34, .035), t: [0, hc + hh * .06, hw * 1.08], r: [.1, 0, 0], c: [.09, .1, .14] }); // 風鏡
      hairP.push({ g: gBox(hw * 1.95, .018, .038), t: [0, hc + hh * .26, hw * 1.09], c: accC });
      for (let k = 0; k < 4; k++) hairP.push({ g: gBox(.022, .012, .14 + k * .03), t: [(k % 2 ? 1 : -1) * (hw * .32 + (k >> 1) * .05), hc + hh * .56 - (k >> 1) * .03, -.11 - k * .012], c: accC }); // 後方導流鰭
    }
    if (ac.includes('mortar')) { // 數學博士：學士方帽 + 流蘇
      hairP.push({ g: gCyl(hw * 1.02, hw * 1.06, .07, 20, 1), t: [0, hc + hh * .62, -.004], s: [1, 1, 1.16], c: shade(accC, .55) });
      hairP.push({ g: gBox(.46, .022, .46), t: [0, hc + hh * .72, -.01], r: [0, .18, 0], c: shade(accC, .4) });
      for (let k = 0; k < 7; k++) hairP.push({ g: gSphere(.016, 6, 5), t: [.2, hc + hh * .70 - k * .034, .17], c: accC });
      hairP.push({ g: gSphere(.026, 7, 6), t: [0, hc + hh * .75, -.01], c: accC });
    }
    if (ac.includes('sigma')) for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; hairP.push({ g: gBox(.034, .034, .012), t: [Math.sin(a) * hw * 1.5, hc + hh * .95 + Math.sin(a * 2) * .018, Math.cos(a) * hw * 1.5], r: [0, -a, 0], c: [1, .84, .32] }); } // 浮在頭頂的算式環
    if (ac.includes('halfvisor')) { // 概算師：黑白各半的面罩
      hairP.push({ g: gBox(hw * 1.12, .105, .03), t: [-hw * .56, hc + hh * .1, hw * .92], c: [.96, .97, .99] });
      hairP.push({ g: gBox(hw * 1.12, .105, .03), t: [hw * .56, hc + hh * .1, hw * .92], c: [.09, .09, .12] });
      hairP.push({ g: gBox(.016, .12, .035), t: [0, hc + hh * .1, hw * .93], c: accC });
      hairP.push({ g: gCyl(hw * 1.1, hw * 1.1, .026, 22, 1, true), t: [0, hc + hh * .3, -.004], s: [1, 1, 1.18], c: [.55, .57, .62] });
    }
    if (ac.includes('drone')) { // 雷達：頭頂盤旋的探照無人機
      hairP.push({ g: gCyl(.055, .07, .05, 12, 1), t: [0, hc + hh * 1.5, 0], c: [.26, .3, .26] });
      hairP.push({ g: gSphere(.052, 10, 8, 0, TAU, 0, .55), t: [0, hc + hh * 1.5 - .03, 0], s: [1, -1, 1], c: accC });
      for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + .78, rx = Math.sin(a) * .105, rz = Math.cos(a) * .105;
        hairP.push({ g: gBox(.045, .012, .016), t: [rx * .55, hc + hh * 1.5, rz * .55], r: [0, -a, 0], c: [.2, .22, .24] });
        hairP.push({ g: gCyl(.034, .034, .008, 10, 1), t: [rx, hc + hh * 1.5 + .012, rz], c: [.62, .68, .72] }); }
      hairP.push({ g: gCyl(.016, .03, .05, 8, 1), t: [0, hc + hh * 1.5 - .055, 0], c: [1, .35, .3] });
    }
    if (ac.includes('hood')) { // 鬼影：中空兜帽
      hairP.push({ g: gSphere(1, 20, 14, 0, TAU, 0, 1.25), t: [0, hc + .03, -.03], s: [hw * 1.3, hh * .82, hw * 1.42], c: accC });
      hairP.push({ g: gCyl(0, hw * .92, .22, 14, 1), t: [0, hc + hh * .92, -.05], r: [-.32, 0, 0], c: accC });
      hairP.push({ g: gSphere(1, 16, 12), t: [0, hc + hh * .04, hw * .5], s: [hw * .86, hh * .5, hw * .5], c: [.03, .03, .05] });
      for (const sg of [-1, 1]) hairP.push({ g: gSphere(.02, 7, 6), t: [sg * hw * .34, hc + hh * .06, hw * .82], c: [.6, .95, 1] });
    }
    if (ac.includes('peakcap')) { // 作戰軍官：大盤帽
      hairP.push({ g: gCyl(hw * 1.16, hw * 1.1, .105, 22, 1), t: [0, hc + hh * .58, -.008], s: [1, 1, 1.14], c: accC });
      hairP.push({ g: gCyl(hw * 1.2, hw * 1.2, .018, 22, 1), t: [0, hc + hh * .44, -.008], s: [1, 1, 1.14], c: shade(accC, .6) });
      hairP.push({ g: gCyl(hw * 1.05, hw * 1.05, .02, 20, 1), t: [0, hc + hh * .51, hw * .62], s: [1.05, 1, .9], r: [-.22, 0, 0], c: [.08, .08, .1] });
      hairP.push({ g: gBox(hw * 2.1, .034, .02), t: [0, hc + hh * .5, hw * .96], c: [.86, .7, .26] });
      hairP.push({ g: gSphere(.028, 8, 7), t: [0, hc + hh * .62, hw * .9], c: [.9, .76, .3] });
    }
    if (ac.includes('headband')) hairP.push({ g: gCyl(hw * 1.09, hw * 1.09, .022, 22, 1, true), t: [0, hc + hh * .22, -.004], s: [1, 1, 1.18], c: accC });
    if (ac.includes('steps')) for (let k = 0; k < 3; k++) hairP.push({ g: gCyl(hw * (.66 - k * .17), hw * (.66 - k * .17), .036, 18, 1), t: [0, hc + hh * .8 + k * .036, -hw * .32], c: k === 1 ? shade(accC, .78) : accC }); // 肯尼：由下往上遞減的三層階梯帽
    if (ac.includes('tiara')) for (let k = 0; k < 5; k++) { hairP.push({ g: gCyl(0, .019, .145 - k * .027, 5, 1), t: [(k - 2) * hw * .34, hc + hh * .72 + (.145 - k * .027) / 2, -hw * .42], c: accC }); hairP.push({ g: gSphere(.012, 6, 5), t: [(k - 2) * hw * .34, hc + hh * .72 + (.145 - k * .027) + .01, -hw * .42], c: [.5, 1, .9] }); } // 肯尼女士：高度由大到小的五尖冠
    const plumF = (x, y, z, r) => { for (let q = 0; q < 5; q++) { const a = q * TAU / 5; hairP.push({ g: gSphere(r, 8, 6), t: [x, y + Math.sin(a) * r * 1.5, z + Math.cos(a) * r * 1.5], s: [.7, 1, 1], c: accC }); } hairP.push({ g: gSphere(r * .6, 6, 5), t: [x, y, z], c: [1, .82, .2] }); };
    if (ac.includes('plum2')) for (const sg of [-1, 1]) plumF(sg * hw * 1.1, hc + hh * .4, hw * .05, .042); // 肯尼二世：雙梅花
    if (ac.includes('plum3')) { plumF(0, hc + hh * .9, -hw * .5, .04); plumF(-hw * .85, hc + hh * .72, -hw * .45, .037); plumF(hw * .85, hc + hh * .72, -hw * .45, .037); } // 肯尼三世：三朵梅花冠
    if (ac.includes('shards')) for (let k = 0; k < 5; k++) hairP.push({ g: gBox(.018, .13 + (k % 3) * .04, .01), t: [(k - 2) * hw * .36, hc + hh * .78 + (.13 + (k % 3) * .04) / 2, -hw * .45], r: [0, 0, (k - 2) * .22], c: k % 2 ? accC : shade(accC, .85) }); // 鏡鬼：鏡片冠
    if (ac.includes('chameyes')) for (const sg of [-1, 1]) { hairP.push({ g: gSphere(.042, 10, 8), t: [sg * hw * .5, hc + hh * .92, -hw * .35], c: [.5, .85, .35] }); hairP.push({ g: gSphere(.02, 8, 6), t: [sg * hw * .5, hc + hh * .95, -hw * .35 + .03], c: [.08, .08, .1] }); } // 變色龍：突出的眼珠
    if (ac.includes('tophat')) { hairP.push({ g: gCyl(hw * .95, hw * .95, .17, 20, 1), t: [0, hc + hh * .98, -hw * .38], c: [.06, .06, .09] }); hairP.push({ g: gCyl(hw * 1.3, hw * 1.3, .014, 20, 1), t: [0, hc + hh * .88, -hw * .38], c: [.06, .06, .09] }); hairP.push({ g: gCyl(hw * .97, hw * .97, .03, 20, 1), t: [0, hc + hh * .92, -hw * .38], c: accC }); } // 殮：高禮帽
    if (ac.includes('pins')) for (let k = 0; k < 5; k++) { const a = -.9 + k * .45; hairP.push({ g: gBox(.008, .15, .008), t: [Math.sin(a) * hw * .75 + .02, hc + hh * .85, -hw * .3 + Math.cos(a) * hw * .3], r: [.25, 0, a * .7], c: accC }); hairP.push({ g: gSphere(.014, 6, 5), t: [Math.sin(a) * hw * .75 + .02 + Math.sin(a * .7) * .07, hc + hh * .85 + .075, -hw * .3 + Math.cos(a) * hw * .3], c: k % 2 ? [.9, .1, .15] : [.2, .2, .25] }); } // 巫毒娃娃：頭上的針
    if (ac.includes('qmark')) { hairP.push({ g: gCyl(.012, .012, .08, 8, 1), t: [0, hc + hh * 1.0, -hw * .4], c: accC }); hairP.push({ g: gSphere(.016, 6, 5), t: [0, hc + hh * .9, -hw * .4], c: accC }); for (let k = 0; k < 6; k++) { const a = -.4 + k * .65; hairP.push({ g: gSphere(.014, 6, 5), t: [Math.sin(a) * .045, hc + hh * 1.12 + Math.cos(a) * .045, -hw * .4], c: accC }); } } // 艾尼：問號
    if (ac.includes('antenna')) { for (let k = 0; k < 7; k++) hairP.push({ g: gCyl(.024, .024, .012, 10, 1), t: [Math.sin(k * 1.3) * .012, hc + hh * .8 + k * .026, -hw * .35], c: accC }); hairP.push({ g: gSphere(.04, 10, 8), t: [0, hc + hh * .8 + .2, -hw * .35], c: [1, .35, .1] }); } // 彈簧：彈簧天線
    if (ac.includes('prism')) { hairP.push({ g: gCyl(.05, .05, .15, 3, 1), t: [0, hc + hh * .98, -hw * .45], r: [0, .5, 0], c: [.62, .86, 1] }); hairP.push({ g: gCyl(0, .05, .06, 3, 1), t: [0, hc + hh * .98 + .105, -hw * .45], r: [0, .5, 0], c: [.9, .97, 1] }); } // 迪：頭頂稜鏡
    if (ac.includes('wisps')) for (let k = 0; k < 4; k++) { const a = k * 1.57 + .4; hairP.push({ g: gSphere(.024, 8, 6), t: [Math.sin(a) * hw * 1.5, hc + hh * (.2 + (k % 2) * .5), Math.cos(a) * hw * 1.5 - .02], c: accC }); } // 瞬：環繞的紫焰
    if (ac.includes('flower')) { hairP.push({ g: gSphere(.022, 8, 6), t: [hw * .9, hc + hh * .35, hw * .5], c: accC }); hairP.push({ g: gSphere(.01, 6, 5), t: [hw * .9, hc + hh * .35, hw * .5 + .018], c: [1, .9, .3] }); }
  }
  const hairG = mergeGeos(hairP);

  // ---- 手臂（樞軸在肩）
  const Lu = .29 * s, Lf = .26 * s, armG = [];
  for (let side = 0; side < 2; side++) {
    const sg = side ? 1 : -1, P = [];
    const elbowRot = -.32, ex = 0, ey = -Lu;
    const fc = [0, ey - Math.cos(elbowRot) * Lf / 2, -Math.sin(elbowRot) * Lf / 2 * -1];
    // 前臂中心：沿 Rx(elbowRot)*(0,-Lf/2,0) → (0,-cos*Lf/2, -sin*Lf/2) ，elbowRot<0 => z>0 (向前)
    const fcz = -Math.sin(elbowRot) * Lf / 2 * 1, fcy = ey - Math.cos(elbowRot) * Lf / 2;
    const wx = 0, wy = ey - Math.cos(elbowRot) * Lf, wz = -Math.sin(elbowRot) * Lf;
    if (O.key === 'f') {
      const w = rgb('#f1ede6');
      P.push({ g: gCyl(.062, .074, Lu, 12, 3), t: [0, -Lu / 2, 0], cfn: (x, y) => shade(w, .9 + .1 * Math.sin(y * 40)) });
      P.push({ g: gCyl(.078, .074, Lf * .84, 12, 3), t: [0, fcy + .02, fcz - .005], r: [elbowRot, 0, 0], cfn: (x, y) => shade(w, .9 + .1 * Math.sin(y * 36)) });
      P.push({ g: gCyl(.05, .043, .04, 12, 1), t: [0, wy + .075 * 0 + .03, wz - .008], r: [elbowRot, 0, 0], c: shade(w, .8) });
      P.push({ g: gSphere(.04, 10, 8), t: [0, wy - .045, wz + .012], s: [1, 1.35, .9], c: skin });
      if (side === 0) { P.push({ g: gCyl(.037, .037, .016, 14, 1, true), t: [0, wy + .006, wz - .002], r: [elbowRot, 0, 0], c: [.82, .68, .3] }); P.push({ g: gBox(.03, .006, .03), t: [0, wy + .006, wz + .035], r: [elbowRot, 0, 0], c: [.9, .9, .9] }); }
      else { P.push({ g: gCyl(.036, .036, .01, 14, 1, true), t: [0, wy - .005, wz - .002], r: [elbowRot, 0, 0], c: [.96, .95, .92] }); }
    } else if (O.key === 'm1') {
      const bl = [.07, .07, .08];
      P.push({ g: gCyl(.062, .056, Lu * .92, 12, 2), t: [0, -Lu * .46, 0], c: skin }); P.push({ g: gSphere(.062, 10, 8), t: [0, -Lu * .3, .012], s: [1, 1.2, 1], c: shade(skin, 1.03) });
      P.push({ g: gCyl(.081, .078, Lu * .46, 12, 1), t: [0, -Lu * .23, 0], c: bl });
      P.push({ g: gCyl(.05, .038, Lf, 10, 2), t: [0, fcy, fcz], r: [elbowRot, 0, 0], c: shade(skin, .98) });
      P.push({ g: gSphere(.04, 10, 8), t: [0, wy - .04, wz + .014], s: [1, 1.35, .9], c: skin });
      if (side === 0) { P.push({ g: gCyl(.036, .036, .02, 14, 1, true), t: [0, wy + .012, wz - .004], r: [elbowRot, 0, 0], c: [.08, .08, .09] }); P.push({ g: gBox(.034, .008, .034), t: [0, wy + .012, wz + .036], r: [elbowRot, 0, 0], c: [.12, .12, .14] }); }
    } else if (O.key === 'm2') {
      const pu = rgb('#3b1f5e');
      P.push({ g: gCyl(.07, .066, Lu, 12, 3), t: [0, -Lu / 2, 0], cfn: (x, y) => shade(pu, .85 + .2 * Math.sin(y * 30)) });
      P.push({ g: gCyl(.066, .05, Lf * .96, 12, 3), t: [0, fcy + .005, fcz], r: [elbowRot, 0, 0], cfn: (x, y) => shade(pu, .85 + .2 * Math.sin(y * 34)) });
      P.push({ g: gCyl(.048, .046, .05, 12, 1), t: [0, wy + .02, wz - .004], r: [elbowRot, 0, 0], c: [.18, .1, .3] });
      P.push({ g: gSphere(.04, 10, 8), t: [0, wy - .045, wz + .012], s: [1, 1.35, .9], c: skin });
      const lil = [[.66, .55, .85], [.8, .8, .87], [.55, .47, .78]];
      for (let k = 0; k < 7; k++) P.push({ g: gSphere(.025 + (k % 3) * .006, 7, 5), t: [sg * .04 + sg * (k % 2) * .02, -.04 - k * .065, .01 - (k % 2) * .05], s: [.5, 1.4, 1], c: lil[k % 3] });
    }
    if (O.key === 'sumi') {
      const bg = rgb('#c4a273'), cr = [.97, .93, .86];
      P.push({ g: gCyl(.075, .068, Lu * .95, 12, 2), t: [0, -Lu * .47, 0], c: bg }); P.push({ g: gCyl(.07, .062, Lf * .8, 12, 2), t: [0, fcy + .03, fcz], r: [elbowRot, 0, 0], c: bg });
      P.push({ g: gSphere(.062, 10, 8), t: [0, wy - .02, wz + .01], s: [1, 1.1, 1], c: cr });
    } else if (O.key === 'eric') {
      const gj = rgb('#554d46');
      P.push({ g: gCyl(.075, .068, Lu, 12, 3), t: [0, -Lu / 2, 0], cfn: (x, y) => shade(gj, .9 + .1 * Math.sin(y * 30)) }); P.push({ g: gCyl(.066, .056, Lf * .95, 12, 3), t: [0, fcy, fcz], r: [elbowRot, 0, 0], cfn: (x, y) => shade(gj, .92 + .1 * Math.sin(y * 28)) });
      P.push({ g: gCyl(.052, .05, .03, 12, 1), t: [0, wy + .03, wz - .004], r: [elbowRot, 0, 0], c: [.95, .95, .93] }); P.push({ g: gSphere(.04, 10, 8), t: [0, wy - .045, wz + .012], s: [1, 1.35, .9], c: skin });
      if (side === 0) P.push({ g: gCyl(.04, .04, .02, 14, 1, true), t: [0, wy + .008, wz - .003], r: [elbowRot, 0, 0], c: [.75, .75, .78] });
    } else if (O.key === 'mike') {
      const hd = rgb('#d9cfc0');
      P.push({ g: gCyl(.08, .076, Lu, 12, 3), t: [0, -Lu / 2, 0], cfn: (x, y) => shade(hd, .88 + .15 * Math.sin(y * 24)) }); P.push({ g: gCyl(.082, .07, Lf * .92, 12, 3), t: [0, fcy, fcz], r: [elbowRot, 0, 0], cfn: (x, y) => shade(hd, .88 + .15 * Math.sin(y * 22)) });
      P.push({ g: gCyl(.06, .056, .045, 12, 1), t: [0, wy + .02, wz - .004], r: [elbowRot, 0, 0], c: shade(hd, .8) }); P.push({ g: gSphere(.04, 10, 8), t: [0, wy - .045, wz + .012], s: [1, 1.35, .9], c: skin });
    }
    if (O.gen) {
      const G2 = O.gen, tc = rgb(G2.top), t2 = rgb(G2.top2), long = O.key !== 'bolt';
      P.push({ g: gCyl(.07, .066, Lu, 12, 3), t: [0, -Lu / 2, 0], cfn: (x, y) => shade(tc, .92 + .08 * Math.sin(y * 30)) });
      P.push({ g: gCyl(.066, .056, Lf * .95, 12, 3), t: [0, fcy, fcz], r: [elbowRot, 0, 0], c: O.key === 'troll' ? [.08, .08, .09] : (O.key === 'bolt' || O.key === 'lydia' ? skin : tc) });
      P.push({ g: gCyl(.058, .056, .04, 12, 1), t: [0, wy + .03, wz - .004], r: [elbowRot, 0, 0], c: t2 }); P.push({ g: gSphere(.04, 10, 8), t: [0, wy - .045, wz + .012], s: [1, 1.35, .9], c: skin });
    }
    armG.push(mergeGeos(P));
  }

  // ---- 腿（樞軸在髖）
  const legG = [];
  const shoe = (P, o) => {
    const y0 = -hipY; // 地面
    P.push({ g: gBox(.115, o.sole, .275), t: [0, y0 + o.sole / 2, .055], c: o.soleC });
    P.push({ g: gSphere(1, 12, 8), t: [0, y0 + o.sole + .028, .065], s: [.056, .042, .14], c: o.up });
    if (o.toe) P.push({ g: gSphere(1, 10, 7), t: [0, y0 + o.sole + .026, .15], s: [.054, .036, .07], c: o.toe });
    if (o.heel) P.push({ g: gSphere(1, 10, 7), t: [0, y0 + o.sole + .035, -.04], s: [.052, .045, .045], c: o.heel });
    P.push({ g: gCyl(.04, .042, .05, 10, 1, true), t: [0, y0 + o.sole + .06, .0], c: o.up });
  };
  for (let side = 0; side < 2; side++) {
    const sg = side ? 1 : -1, P = [];
    if (O.key === 'f') {
      const j = rgb('#a3bbd6'), jd = rgb('#7e98b8'), Lt = .44, Ls = hipY - Lt - .04;
      P.push({ g: gCyl(.108, .094, Lt, 14, 3), t: [0, -Lt / 2, 0], cfn: (x, y) => mixc(shade(j, 1.08), j, clamp(-y / Lt, 0, 1)) });
      P.push({ g: gCyl(.094, .136, Ls, 14, 4), t: [0, -Lt - Ls / 2, 0], cfn: (x, y) => mixc(j, jd, clamp((-y - Lt) / Ls, 0, 1) ** 1.5) });
      P.push({ g: gCyl(.138, .14, .015, 14, 1, true), t: [0, -hipY + .045, 0], c: shade(jd, .8) });
      shoe(P, { sole: .052, soleC: [.93, .91, .86], up: [.96, .95, .92] });
    } else if (O.key === 'm1') {
      const t = rgb('#1c1c20'), Lt = .45, Ls = hipY - Lt - .095;
      P.push({ g: gCyl(.1, .088, Lt, 14, 3), t: [0, -Lt / 2, 0], cfn: (x, y) => shade(t, 1.1 - clamp(-y / Lt, 0, 1) * .15) });
      P.push({ g: gCyl(.088, .076, Ls, 14, 3), t: [0, -Lt - Ls / 2, 0], c: shade(t, .95) });
      shoe(P, { sole: .036, soleC: [.97, .97, .96], up: [.97, .97, .96] });
    } else if (O.key === 'm2') {
      const t = rgb('#17171c'), Lt = .45, Ls = hipY - Lt - .07;
      P.push({ g: gCyl(.118, .112, Lt, 14, 3), t: [0, -Lt / 2, 0], cfn: (x, y) => shade(t, 1.05 + .08 * Math.sin(y * 25)) });
      P.push({ g: gCyl(.112, .128, Ls, 14, 3), t: [0, -Lt - Ls / 2, 0], cfn: (x, y) => shade(t, 1.0 + .08 * Math.sin(y * 22)) });
      P.push({ g: gBox(.075, .19, .14), t: [sg * .115, -.3, .01], c: shade(t, 1.25) }); P.push({ g: gBox(.082, .035, .15), t: [sg * .115, -.215, .01], c: shade(t, .8) });
      P.push({ g: gBox(.012, .15, .03), t: [sg * .158, -.3, .085], c: [.35, .35, .38] }); P.push({ g: gBox(.04, .012, .02), t: [sg * .13, -.265, .085], c: [.4, .4, .42] });
      P.push({ g: gCyl(.128, .13, .02, 14, 1, true), t: [0, -hipY + .075, 0], c: [.1, .1, .12] });
      shoe(P, { sole: .042, soleC: [.93, .93, .96], up: [.23, .14, .38], toe: [.72, .7, .77], heel: [.72, .7, .77] });
    }
    if (O.key === 'sumi') {
      const bg = rgb('#c4a273'), cr = [.97, .93, .86];
      P.push({ g: gCyl(.09, .082, hipY * .95, 12, 2), t: [0, -hipY * .47, 0], c: bg }); P.push({ g: gSphere(1, 12, 8), t: [0, -hipY + .035, .045], s: [.085, .055, .12], c: cr });
    } else if (O.key === 'eric') {
      const t = rgb('#4f4842'), Lt = .45, Ls = hipY - Lt - .07;
      P.push({ g: gCyl(.1, .09, Lt, 14, 3), t: [0, -Lt / 2, 0], cfn: (x, y) => shade(t, 1.05 + .06 * Math.sin(y * 30)) }); P.push({ g: gCyl(.09, .082, Ls, 14, 3), t: [0, -Lt - Ls / 2, 0], c: shade(t, .96) });
      shoe(P, { sole: .03, soleC: [.06, .05, .05], up: [.1, .07, .06] });
    } else if (O.key === 'mike') {
      const t = rgb('#2a2522'), Lt = .45, Ls = hipY - Lt - .075;
      P.push({ g: gCyl(.125, .12, Lt, 14, 3), t: [0, -Lt / 2, 0], cfn: (x, y) => shade(t, 1.0 + .1 * Math.sin(y * 22)) }); P.push({ g: gCyl(.12, .13, Ls, 14, 3), t: [0, -Lt - Ls / 2, 0], c: shade(t, .95) });
      P.push({ g: gBox(.07, .16, .12), t: [sg * .13, -.3, .01], c: shade(t, 1.3) });
      shoe(P, { sole: .045, soleC: [.9, .9, .92], up: [.82, .82, .85], toe: [.55, .55, .6], heel: [.5, .5, .55] });
    }
    if (O.gen) {
      const G2 = O.gen, t = rgb(G2.pants), Lt = .45, Ls = hipY - Lt - .07, sk2 = rgb(G2.shoe);
      P.push({ g: gCyl(.105, .09, Lt, 14, 3), t: [0, -Lt / 2, 0], cfn: (x, y) => shade(t, 1.04 + .05 * Math.sin(y * 28)) }); P.push({ g: gCyl(.09, .082, Ls, 14, 3), t: [0, -Lt - Ls / 2, 0], c: shade(t, .96) });
      shoe(P, { sole: .035, soleC: shade(sk2, .7), up: sk2 });
    }
    legG.push(mergeGeos(P));
  }
  // ---- 軀幹附屬物（尾巴／背包／耳機…，與軀幹同座標）
  const ex = [];
  if (O.key === 'sumi') {
    const tc = rgb('#efe0c4'), tb = rgb('#d6b88c');
    ex.push({ g: gSphere(1, 16, 12), t: [0, hipY + .22, -.2], s: [.14, .3, .16], r: [.5, 0, 0], cfn: (x, y) => mixc(tb, tc, clamp((y - hipY) * 1.6, 0, 1)) });
    ex.push({ g: gBox(.09, .04, .03), t: [-.03, hipY + .12, -.3], r: [0, 0, .5], c: [.06, .06, .08] }); ex.push({ g: gBox(.09, .04, .03), t: [.03, hipY + .12, -.3], r: [0, 0, -.5], c: [.06, .06, .08] }); ex.push({ g: gSphere(.025, 8, 6), t: [0, hipY + .12, -.3], c: [.06, .06, .08] });
    ex.push({ g: gBox(.15, .12, .08), t: [.19, hipY + .08, .02], c: [.08, .08, .1] });
  } else if (O.key === 'mike') {
    ex.push({ g: gBox(.34, .46, .16), t: [0, hipY + .4, -.2], c: [.1, .1, .12] }); ex.push({ g: gBox(.26, .16, .05), t: [0, hipY + .34, -.3], c: [.16, .16, .18] });
    for (const sg of [-1, 1]) ex.push({ g: gBox(.04, .42, .03), t: [sg * .13, hipY + .42, .17], c: [.07, .07, .08] });
    ex.push({ g: gCyl(.15, .15, .035, 16, 1, true), t: [0, shY - .01, -.005], s: [1.12, 1, .95], c: [.78, .78, .82] });
    for (const sg of [-1, 1]) ex.push({ g: gCyl(.045, .045, .04, 12, 1), t: [sg * .15, shY - .03, .02], r: [0, 0, PI / 2], c: [.7, .7, .75] });
  } else if (O.key === 'eric') {
    ex.push({ g: gBox(.05, .03, .02), t: [-.12, hipY + .46, .12], c: [.95, .95, .93] });
  }
  if (O.gen) {
    const ac = O.gen.acc || [], accC = rgb(O.gen.accC || '#fff');
    if (ac.includes('skirt')) { const sc = O.gen.skirtC ? rgb(O.gen.skirtC) : [.08, .06, .11], hc2 = O.gen.hemC ? rgb(O.gen.hemC) : [.76, .07, .13]; ex.push({ g: gCyl(.17, .31, .24, 20, 1), t: [0, hipY - .07, 0], c: sc }); ex.push({ g: gCyl(.31, .315, .035, 20, 1), t: [0, hipY - .185, 0], c: hc2 }); ex.push({ g: gBox(.1, .03, .02), t: [0, hipY + .12, .17], c: [.76, .07, .13] }); }
    if (ac.includes('cape')) { const cc = O.gen.capeC ? rgb(O.gen.capeC) : [.1, .27, .33]; ex.push({ g: gBox(.42, .66, .03), t: [0, shY - .3, -.19], r: [.12, 0, 0], c: cc }); ex.push({ g: gBox(.44, .04, .035), t: [0, shY - .02, -.185], c: accC }); }
    if (ac.includes('wings')) for (const sg of [-1, 1]) { ex.push({ g: gBox(.04, .5, .2), t: [sg * .17, shY - .12, -.2], r: [.25, 0, sg * .45], c: [1, 1, 1] }); ex.push({ g: gBox(.03, .34, .16), t: [sg * .27, shY - .28, -.21], r: [.3, 0, sg * .6], c: [.97, .95, .85] }); }
    if (ac.includes('scarftail')) { ex.push({ g: gBox(.09, .5, .02), t: [.1, shY - .3, -.17], r: [.2, 0, .15], c: accC }); ex.push({ g: gBox(.08, .38, .02), t: [-.04, shY - .26, -.18], r: [.25, 0, -.1], c: shade(accC, .8) }); }
    if (ac.includes('katana')) { ex.push({ g: gBox(.04, .9, .03), t: [.02, shY - .28, -.2], r: [0, 0, .75], c: [.78, .8, .86] }); ex.push({ g: gBox(.05, .16, .035), t: [.27, shY + .12, -.2], r: [0, 0, .75], c: [.12, .08, .08] }); }
    if (ac.includes('cardsash')) { const cc = [[1, .35, .4], [1, .75, .25], [.45, .85, .4], [.3, .75, 1], [.6, .45, 1], [1, .5, .8]]; for (let k = 0; k < 6; k++) { const t = (k - 2.5) / 2.5; ex.push({ g: gBox(.07, .1, .02), t: [t * .15, shY - .03 - (t + 1) * .16, .2], r: [0, 0, -.5], c: cc[k] }); } ex.push({ g: gBox(.03, .52, .02), t: [0, shY - .22, .205], r: [0, 0, -.5], c: [.9, .92, .96] }); } // 迪：胸前六張卡（對應「我的最愛」六個名額）
    if (ac.includes('portal')) for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; ex.push({ g: gSphere(.028, 6, 5), t: [Math.cos(a) * .3, shY - .18 + Math.sin(a) * .3, -.27], c: accC }); } // 瞬：背後的傳送環
    if (ac.includes('cane')) { ex.push({ g: gCyl(.016, .016, .85, 8, 1), t: [.3, .43, .16], c: [.42, .27, .15] }); ex.push({ g: gSphere(.035, 8, 6), t: [.3, .86, .16], c: [.9, .72, .2] }); }
    if (ac.includes('camera')) { ex.push({ g: gBox(.15, .1, .07), t: [0, shY - .22, .2], c: [.08, .08, .1] }); ex.push({ g: gCyl(.034, .038, .05, 12, 1), t: [0, shY - .22, .245], r: [PI / 2, 0, 0], c: [.7, .7, .74] }); ex.push({ g: gBox(.06, .012, .03), t: [.04, shY - .165, .2], c: [.85, .1, .1] }); }
    if (ac.includes('dovestaff')) { ex.push({ g: gCyl(.018, .018, 1.55, 8, 1), t: [-.34, .78, .12], c: [.62, .45, .25] }); ex.push({ g: gSphere(.05, 8, 6), t: [-.34, 1.58, .12], s: [1.2, .9, 1.4], c: [1, 1, 1] }); ex.push({ g: gBox(.14, .02, .06), t: [-.34, 1.6, .12], r: [0, 0, .3], c: [.95, .95, .95] }); }
    if (ac.includes('shovel')) { ex.push({ g: gCyl(.015, .015, .95, 8, 1), t: [-.27, hipY + .4, -.2], r: [0, 0, .18], c: [.5, .34, .2] }); ex.push({ g: gBox(.15, .2, .02), t: [-.2, hipY + .92, -.2], r: [0, 0, .18], c: [.72, .74, .78] }); }
    if (ac.includes('chainbelt')) for (let k = 0; k < 10; k++) { const a = k * TAU / 10; ex.push({ g: gSphere(.028, 6, 5), t: [Math.sin(a) * .21, hipY + .07, Math.cos(a) * .17], c: [.9, .75, .25] }); }
    if (ac.includes('bagua')) { ex.push({ g: gCyl(.075, .075, .012, 8, 1), t: [0, shY - .2, .215], r: [PI / 2, 0, 0], c: [.85, .72, .25] }); ex.push({ g: gCyl(.04, .04, .014, 8, 1), t: [0, shY - .2, .222], r: [PI / 2, 0, 0], c: [.08, .05, .12] }); }
    if (ac.includes('stetho')) { ex.push({ g: gCyl(.115, .115, .014, 16, 1, true), t: [0, shY - .015, .02], s: [1, 1, .9], c: [.1, .1, .12] }); ex.push({ g: gSphere(.03, 8, 6), t: [0, shY - .2, .22], c: [.75, .78, .82] }); }
    if (ac.includes('charms')) for (const sg of [-1, 1]) { ex.push({ g: gBox(.04, .2, .012), t: [sg * .13, hipY - .08, .2], c: [1, 1, .96] }); ex.push({ g: gBox(.025, .1, .014), t: [sg * .13, hipY - .08, .207], c: [.8, .1, .12] }); }
    if (ac.includes('binos')) for (const sg of [-1, 1]) ex.push({ g: gCyl(.032, .032, .11, 10, 1), t: [sg * .04, shY - .22, .21], r: [PI / 2, 0, 0], c: [.12, .12, .14] });
    if (ac.includes('drum')) { ex.push({ g: gCyl(.14, .14, .14, 18, 1), t: [0, hipY + .2, .22], r: [PI / 2, 0, 0], c: [.85, .12, .15] }); ex.push({ g: gCyl(.145, .145, .02, 18, 1), t: [0, hipY + .2, .295], r: [PI / 2, 0, 0], c: [.95, .85, .6] }); }
    if (ac.includes('shield')) { ex.push({ g: gBox(.06, .52, .36), t: [-.34, hipY + .4, .04], c: [.72, .76, .82] }); ex.push({ g: gBox(.07, .16, .16), t: [-.345, hipY + .4, .04], c: [.8, .12, .15] }); }
    if (ac.includes('mic')) { ex.push({ g: gCyl(.022, .026, .2, 10, 1), t: [.24, shY - .3, .26], r: [-.9, 0, 0], c: [.12, .12, .15] }); ex.push({ g: gSphere(.052, 10, 8), t: [.24, shY - .17, .33], c: [.78, .8, .86] }); ex.push({ g: gCyl(.054, .054, .018, 10, 1, true), t: [.24, shY - .17, .33], r: [.6, 0, 0], c: [.1, .1, .12] }); }
    if (ac.includes('goldstar')) for (let k = 0; k < 5; k++) { const a = k * TAU / 5; ex.push({ g: gBox(.02, .06, .01), t: [Math.sin(a) * .05, shY - .2 + Math.cos(a) * .05, .22], r: [0, 0, -a], c: [1, .85, .2] }); }
    if (ac.includes('bowtie')) { for (const sg of [-1, 1]) ex.push({ g: gSphere(.035, 8, 6), t: [sg * .035, shY + .02, .12], s: [1.3, .8, .6], c: [.75, .12, .12] }); ex.push({ g: gSphere(.016, 6, 5), t: [0, shY + .02, .125], c: [.5, .08, .08] }); }
    if (ac.includes('pauldron')) for (const sg of [-1, 1]) { ex.push({ g: gSphere(.12, 10, 8), t: [sg * (O.shX + .035), shY - .005, 0], s: [1, .62, 1.1], c: [.82, .65, .15] }); ex.push({ g: gSphere(.095, 10, 8), t: [sg * (O.shX + .05), shY + .02, 0], s: [1, .5, 1], c: [.5, .52, .56] }); }
    if (ac.includes('mistTail')) { // 幽靈：取代雙腿的霧尾
      for (let k = 0; k < 11; k++) {
        const t = k / 10, r = .145 * (1 - t * .95), sway = Math.sin(t * 3.4) * .05;
        ex.push({ g: gSphere(1, 12, 9), t: [sway, hipY - .02 - t * .62, -t * .16], s: [r, .075 + .025 * (1 - t), r * 1.1], c: shade(accC, 1 - t * .22) });
      }
      for (let k = 0; k < 3; k++) ex.push({ g: gBox(.055, .3 - k * .06, .02), t: [(k - 1) * .09, hipY - .5 - k * .07, -.1 - k * .05], r: [0, 0, (k - 1) * .35], c: shade(accC, .78) });
      ex.push({ g: gSphere(1, 14, 10), t: [0, hipY + .03, -.01], s: [.155, .12, .17], c: shade(accC, 1.06) });
    }
    if (ac.includes('spinneret')) for (const sg of [-1, 1]) { // 牽絲：前臂吐絲護腕，三個吐絲口
      ex.push({ g: gCyl(.062, .056, .18, 12, 1), t: [sg * (O.shX + .042), hipY + .3, .035], r: [.12, 0, sg * .05], c: shade(accC, .45) });
      ex.push({ g: gCyl(.066, .066, .022, 12, 1), t: [sg * (O.shX + .042), hipY + .39, .035], r: [.12, 0, sg * .05], c: shade(accC, 1.1) });
      for (let k = 0; k < 3; k++) ex.push({ g: gCyl(.011, .014, .05, 7, 1), t: [sg * (O.shX + .042) + (k - 1) * .024, hipY + .22, .075], r: [1.25, 0, 0], c: [.88, .92, .96] });
    }
    if (ac.includes('silkSpool')) { // 牽絲：背後的絲線捲筒，垂下一段絲
      ex.push({ g: gCyl(.082, .082, .12, 16, 1), t: [0, shY - .22, -.2], r: [0, 0, PI / 2], c: shade(accC, .4) });
      for (const sg of [-1, 1]) ex.push({ g: gCyl(.094, .094, .018, 16, 1), t: [sg * .06, shY - .22, -.2], r: [0, 0, PI / 2], c: [.9, .93, .97] });
      ex.push({ g: gBox(.2, .055, .07), t: [0, shY - .06, -.19], c: shade(accC, .6) });
      for (let k = 0; k < 7; k++) ex.push({ g: gSphere(.015, 7, 6), t: [Math.sin(k * 1.15) * .035, shY - .32 - k * .085, -.205 - k * .012], c: [.92, .94, .98] });
      for (const sg of [-1, 1]) ex.push({ g: gBox(.035, .4, .018), t: [sg * .12, shY - .2, -.14], r: [0, 0, sg * .12], c: shade(accC, 1.05) }); // 背部絲紋
    }
    if (ac.includes('riotpad')) { for (const sg of [-1, 1]) { ex.push({ g: gSphere(1, 14, 10, 0, TAU, 0, 1.1), t: [sg * (O.shX + .015), shY - .02, 0], s: [.085, .075, .105], c: shade(accC, .85) }); ex.push({ g: gBox(.14, .022, .13), t: [sg * (O.shX + .01), shY + .045, 0], c: [.9, .52, .18] }); } ex.push({ g: gBox(.3, .14, .05), t: [0, shY - .3, .14], c: shade(accC, .6) }); } // 衝鋒軍官：防暴肩甲與胸板
    if (ac.includes('canister')) { for (const sg of [-1, 1]) ex.push({ g: gCyl(.055, .055, .34, 14, 1), t: [sg * .09, shY - .3, -.18], c: [.42, .5, .4] }); ex.push({ g: gBox(.22, .05, .07), t: [0, shY - .1, -.18], c: [.3, .34, .3] }); ex.push({ g: gCyl(.016, .016, .22, 8, 1), t: [.14, shY - .18, -.1], r: [.4, 0, .5], c: accC }); } // 生化軍官：背後氣罐
    if (ac.includes('sidescope')) { ex.push({ g: gCyl(.04, .046, .2, 12, 1), t: [-O.shX - .02, shY - .06, .02], r: [.2, 0, .35], c: [.26, .24, .18] }); ex.push({ g: gBox(.05, .07, .03), t: [O.shX - .02, shY - .14, .11], c: accC }); ex.push({ g: gBox(.26, .03, .02), t: [0, shY - .26, .14], r: [0, 0, .22], c: [.3, .27, .2] }); } // 偵視軍官：肩掛觀測鏡與背帶
    if (ac.includes('streak')) for (let k = 0; k < 5; k++) { const w = .16 - k * .022; ex.push({ g: gBox(w, .02, .26 + k * .06), t: [(k - 2) * .07, shY - .16 - k * .035, -.16 - k * .05], r: [0, 0, (k - 2) * .1], c: k % 2 ? accC : shade(accC, 1.3) }); } // 襲影軍官：速度殘影
    if (ac.includes('abacus')) { ex.push({ g: gBox(.3, .2, .03), t: [.26, hipY + .3, .1], r: [0, -.5, 0], c: [.45, .28, .15] }); for (let r0 = 0; r0 < 3; r0++) for (let k = 0; k < 4; k++) ex.push({ g: gSphere(.019, 7, 6), t: [.26 + (k - 1.5) * .055 * Math.cos(.5), hipY + .36 - r0 * .062, .1 + (k - 1.5) * .055 * Math.sin(-.5)], c: k % 2 ? [.92, .86, .72] : [.75, .2, .22] }); } // 數學博士：腰間算盤
    if (ac.includes('coin')) { ex.push({ g: gCyl(.07, .07, .014, 16, 1), t: [-.26, hipY + .26, .13], r: [1.4, 0, .3], c: [.95, .82, .32] }); ex.push({ g: gCyl(.045, .045, .018, 16, 1), t: [-.26, hipY + .26, .13], r: [1.4, 0, .3], c: [.78, .64, .2] }); } // 概算師：翻面的硬幣
    if (ac.includes('lizcrest')) { for (let k = 0; k < 7; k++) ex.push({ g: gCyl(0, .035 - k * .003, .075 - k * .006, 4, 1), t: [0, shY - .06 - k * .075, -.145 + k * .004], r: [-.25, 0, 0], c: shade(accC, 1.25) }); for (const sg of [-1, 1]) ex.push({ g: gSphere(.036, 8, 7), t: [sg * .2, shY - .02, -.1], c: shade(accC, .85) }); } // 壁虎：背脊鰭
    if (ac.includes('liztail')) for (let k = 0; k < 10; k++) ex.push({ g: gSphere(.052 - k * .0042, 8, 6), t: [Math.sin(k * .55) * .035, hipY - .02 - k * .028, -.17 - k * .062], c: k % 2 ? shade(accC, .82) : accC }); // 壁虎：粗尾
    if (ac.includes('tatters')) for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU; ex.push({ g: gBox(.055, .2 + (k % 3) * .14, .02), t: [Math.sin(a) * .2, hipY - .08 - (k % 3) * .05, Math.cos(a) * .17], r: [0, -a, Math.sin(a) * .18], c: accC }); } // 鬼影：破布下襬
    if (ac.includes('satdish')) { ex.push({ g: gBox(.26, .3, .14), t: [0, shY - .22, -.19], c: [.2, .24, .22] }); ex.push({ g: gCyl(.012, .012, .3, 8, 1), t: [.07, shY + .04, -.21], r: [.25, 0, .18], c: [.6, .64, .66] }); ex.push({ g: gSphere(1, 14, 10, 0, TAU, 0, .6), t: [.115, shY + .19, -.25], s: [.095, .055, .095], r: [.5, 0, .18], c: [.84, .87, .9] }); ex.push({ g: gSphere(.016, 6, 5), t: [.115, shY + .17, -.23], c: [1, .4, .3] }); } // 作戰軍官：衛星天線背包
    if (ac.includes('epaulet')) for (const sg of [-1, 1]) { ex.push({ g: gBox(.1, .026, .11), t: [sg * (O.shX - .02), shY + .015, 0], c: accC }); for (let k = 0; k < 3; k++) ex.push({ g: gSphere(.013, 6, 5), t: [sg * (O.shX - .02), shY + .03, -.03 + k * .03], c: [.95, .84, .36] }); } // 軍官肩章
    if (ac.includes('tail')) for (let k = 0; k < 8; k++) ex.push({ g: gSphere(.032 - k * .0016, 7, 5), t: [0, hipY - .03 + k * .052 + Math.max(0, k - 4) * .035, -.15 - k * .03], c: k > 6 ? [.95, .8, .3] : [.8, .52, .2] });
    if (ac.includes('staff')) { ex.push({ g: gCyl(.02, .02, 1.45, 8, 1), t: [.04, hipY + .46, -.24], r: [0, 0, .55], c: [.95, .72, .12] }); for (const e2 of [-1, 1]) ex.push({ g: gCyl(.03, .03, .13, 8, 1), t: [.04 + e2 * Math.sin(.55) * .72, hipY + .46 + e2 * Math.cos(.55) * .72, -.24], r: [0, 0, .55], c: [.75, .12, .12] }); }
    if (ac.includes('scarf')) ex.push({ g: gCyl(.16, .17, .07, 16, 1, true), t: [0, shY - .0, .0], s: [1.1, 1, 1], c: accC });
    if (ac.includes('skullbelt')) { ex.push({ g: gBox(.4, .08, .22), t: [0, hipY + .06, 0], c: [.14, .14, .16] }); ex.push({ g: gBox(.13, .1, .02), t: [0, hipY + .06, .125], c: [.8, .8, .85] }); }
    if (O.key === 'ray') ex.push({ g: gBox(.26, .02, .02), t: [0, hipY + .3, .21], c: [.22, .82, 1] });
    if (O.key === 'eagle') ex.push({ g: gBox(.05, .04, .02), t: [.12, hipY + .45, .2], c: [.88, .7, .2] });
  }
  // 號碼牌一定要看得清楚：量出頭部造型（髮型、帽子、面罩…）在號碼牌高度範圍內最前方的位置，把牌子往前推到它前面
  const plY = chinY + .6 * hh + .1, pLo = plY - .26, pHi = plY + .26; let plZ = .1;
  for (const it of hairP) {
    const g = it.g; if (!g || !g.p || !g.p.length) continue;
    const t = it.t || [0, 0, 0], sv = it.s || [1, 1, 1], rv = it.r;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let k = 0; k < g.p.length; k += 3) {
      const x = g.p[k] * sv[0], y = g.p[k + 1] * sv[1], z = g.p[k + 2] * sv[2];
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z;
    }
    let lo = y0, hi = y1, fz = z1;
    if (rv && (rv[0] || rv[1] || rv[2])) { // 有旋轉：把 8 個角依 Rz·Ry·Rx 轉過去再取範圍
      const cx = Math.cos(rv[0]), sx2 = Math.sin(rv[0]), cy = Math.cos(rv[1]), sy2 = Math.sin(rv[1]), cz = Math.cos(rv[2]), sz2 = Math.sin(rv[2]);
      lo = 1e9; hi = -1e9; fz = -1e9;
      for (let c = 0; c < 8; c++) {
        const px = c & 1 ? x1 : x0, py = c & 2 ? y1 : y0, pz = c & 4 ? z1 : z0;
        const ry = cx * py - sx2 * pz, rz = sx2 * py + cx * pz;      // Rx
        const qx = cy * px + sy2 * rz, qz = -sy2 * px + cy * rz;      // Ry
        const wy = sz2 * qx + cz * ry;                                // Rz（只需要 y 與 z）
        if (wy < lo) lo = wy; if (wy > hi) hi = wy; if (qz > fz) fz = qz;
      }
    }
    lo += t[1]; hi += t[1]; fz += t[2];
    if (hi > pLo && lo < pHi && fz > plZ) plZ = fz;
  }
  const exG = ex.length ? mergeGeos(ex) : null;
  const faceTex = R.tex(paintFace(O), { aniso: 8 }), torsoTex = R.tex(paintTorso(O), { aniso: 8 });
  return {
    O, dim, meshes: { extra: exG ? R.mkMesh(exG) : null, torso: R.mkMesh(tg), head: R.mkMesh(hg), hair: R.mkMesh(hairG), armL: R.mkMesh(armG[0]), armR: R.mkMesh(armG[1]), legL: R.mkMesh(legG[0]), legR: R.mkMesh(legG[1]) },
    mats: { torso: R.mat({ tex: torsoTex, spec: O.key === 'f' ? .04 : .08 }), head: R.mat({ tex: faceTex, spec: .12 }), cloth: R.mat({ spec: .05 }), hair: R.mat({ spec: .4 }) },
    skin, noLegs: !!O.noLegs, plateY: plY, plateZ: plZ + .075
  };
}
const AV = { cache: [], plateMesh: null, bandMesh: null, bandMat: [], blob: null, blobMat: null, tmp: M4.create(), tmp2: M4.create(), Mr: M4.create() };
function getOutfit(i) { if (!AV.cache[i]) AV.cache[i] = buildOutfit(i); return AV.cache[i]; }
function initAvatarShared() {
  const q1 = gPlane(1, 1), q2 = gPlane(1, 1);
  for (let k = 0; k < q1.u.length; k += 2) { q1.u[k] = .005 + q1.u[k] * .49; q2.u[k] = .505 + q2.u[k] * .49; }
  AV.plateMesh = R.mkMesh(mergeGeos([{ g: q1, t: [0, 0, .002] }, { g: q2, t: [0, 0, -.002], r: [0, PI, 0] }]));
  AV.bandMesh = R.mkMesh(mergeGeos([{ g: gCyl(.064, .064, .05, 14, 1, true), c: [1, 1, 1] }]));
  AV.bandMat = [R.mat({ tint: [.85, .2, .2, 1], spec: .1 }), R.mat({ tint: [.2, .4, .88, 1], spec: .1 })];
  const b = gPlane(1, 1); AV.blob = R.mkMesh(mergeGeos([{ g: b, r: [-PI / 2, 0, 0] }]));
  AV.blobMat = R.mat({ tex: R.tex(TG.blob(), { nomip: true }), unlit: 1, blend: 1, noDepth: 1, fog: 0, tint: [1, 1, 1, 1] });
}
/* 額頭號碼牌 */
function nvPlate(a) { // 夜視：整張牌暗、數字發亮（紅／橘／黃）
  if (!a.nvCv) { a.nvCv = cv(512, 128); a.nvTex = R.tex(a.nvCv, { aniso: 4 }); a.nvMat = R.mat({ tex: a.nvTex, unlit: 1, fog: 1, tint: [1, 1, 1, 1] }); a.nvVer = -1; }
  if (a.nvVer !== a.plateVer) {
    const g = a.nvCv.getContext('2d'), txt = a.fake || a.number || '', col = ['#ff3a1a', '#ff9a1a', '#ffe23a'][a.id % 3];
    g.fillStyle = '#120a06'; g.fillRect(0, 0, 512, 128); g.font = '900 96px "Arial Black",Impact,Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const w = g.measureText(txt).width, sc = Math.min(1, 220 / (w || 1)); g.save(); g.translate(128, 68); g.scale(sc, 1); g.shadowColor = col; g.shadowBlur = 26; g.fillStyle = col; g.fillText(txt, 0, 0); g.fillText(txt, 0, 0); g.fillStyle = '#fff6d8'; g.shadowBlur = 0; g.globalAlpha = .55; g.fillText(txt, 0, 0); g.restore();
    g.fillStyle = '#0c0805'; g.fillRect(256, 0, 256, 128); R.updateTex(a.nvTex); a.nvVer = a.plateVer;
  }
  return a.nvMat;
}
function plateMatFor(a) {
  if (applyNightEnv.nv && a !== (G.player || G.view)) return nvPlate(a);
  const k = G.plateK || 1, t = a.plateMat.tint; t[0] = t[1] = t[2] = k; return a.plateMat;
}
function makePlate(a) {
  const c = cv(512, 128); a.plateCv = c; a.plateTex = R.tex(c, { aniso: 8 }); a.plateMat = R.mat({ tex: a.plateTex, unlit: 1, fog: 1, tint: [1, 1, 1, 1] });
  drawPlate(a);
}
function drawPlate(a) {
  a.plateVer = (a.plateVer || 0) + 1;
  const c = a.plateCv, g = c.getContext('2d'), team = a.team;
  const border = team === 0 ? '#d93a3a' : team === 1 ? '#3a6fd9' : '#2a2018';
  g.fillStyle = '#f4c64e'; g.fillRect(0, 0, 256, 128); g.fillStyle = border; g.fillRect(0, 0, 256, 10); g.fillRect(0, 118, 256, 10); g.fillRect(0, 0, 10, 128); g.fillRect(246, 0, 10, 128);
  g.fillStyle = '#0d0d0d'; g.font = '900 96px "Arial Black",Impact,"Helvetica Neue",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const txt = a.fake || a.enShow || a.number || '0'.repeat(G.codeLen || 4); let w = g.measureText(txt).width; const sc = Math.min(1, 220 / w); g.save(); g.translate(128, 68); g.scale(sc, 1); g.fillText(txt, 0, 0); g.restore();
  g.fillStyle = '#c9a469'; g.fillRect(256, 0, 256, 128); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(256, 56, 256, 16); dots(g, 512, 128, 400, ['#b8935a', '#d7b87c'], 1, 2, .4);
  R.updateTex(a.plateTex);
}
function createAvatar(outfitIdx) { return { outfit: getOutfit(outfitIdx), outfitIdx }; }

/* 繪製一名英雄（Q 版比例：大頭、短腿、圓潤身體） */
const CHIBI = { legS: .52, torS: .72, armS: .74, wide: 1.26, head: 2.0 };
const _m1 = M4.create(), _m2 = M4.create(), _U = M4.create();
function placeM(out, base, tx, ty, tz, rx, rz, sx, sy, sz, ox, oy, oz) { // out = base * T(t)*R*S(s) * T(o)
  M4.trs(_m1, tx, ty, tz, rx, 0, rz, sx, sy, sz);
  if (ox !== undefined) { M4.trs(_m2, ox, oy, oz, 0, 0, 0, 1, 1, 1); M4.mul(_m1, _m1, _m2); }
  M4.mul(out, base, _m1); return out;
}
function drawAvatar(a, opt) {
  const O = a.av.outfit, d = O.dim, Mr = AV.Mr, T = AV.tmp, M = AV.tmp2, mt = O.meshes, ms = O.mats, C = CHIBI;
  const ph = a.animT || 0, sp = a.sp || 0, red = a.redT > 0 && !R.shadowPass;
  if (red) { const e = .45 + .3 * Math.sin(G.time * 14); for (const m of [ms.torso, ms.head, ms.cloth, ms.hair]) { m.emis = [e, .02, .02]; m.tint = [1, .62, .62, 1]; } }
  const bob = Math.abs(Math.sin(ph * 2)) * .03 * sp, fall = Math.max(a.fall || 0, a.fdLie || 0), bs = a.miniT > 0 ? .4 : 1, tr = (a.chamT > 0 || ((a.lzFade || 0) > 0 && (a.lzFade || 0) < 1)) && !R.shadowPass; // 壁虎淡出中也用半透明
  const ghostLift = O.noLegs ? .34 + Math.sin(G.time * 1.7 + (a.id || 0)) * .07 : 0; // 幽靈體質：離地漂浮並緩慢上下起伏
  M4.trs(Mr, a.x, a.y + bob + ghostLift, a.z, -fall * (PI / 2), a.yaw + PI, 0, bs, bs, bs);
  if (tr) for (const m of [ms.torso, ms.head, ms.cloth, ms.hair]) { m._bl = m.blend; m.blend = 1; m.tint = [m.tint[0], m.tint[1], m.tint[2], .38]; }
  const hipN = d.hipY * C.legS, shN = (d.shY - d.hipY) * C.torS, chinN = (d.chinY - d.hipY) * C.torS;
  const lean = clamp((a.lo || 0) / LEANMAX, -1, 1) * .38;
  M4.trs(T, 0, hipN, 0, 0, 0, -lean, 1, 1, 1); M4.mul(_U, Mr, T); const U = _U;
  placeM(M, U, 0, 0, 0, 0, 0, C.wide, C.torS, C.wide, 0, -d.hipY, 0); R.draw(mt.torso, M, ms.torso); if (mt.extra) R.draw(mt.extra, M, ms.cloth);
  placeM(M, U, 0, chinN, 0, 0, 0, C.head, C.head, C.head, 0, -d.chinY, 0); R.draw(mt.head, M, ms.head); R.draw(mt.hair, M, ms.hair);
  const sw = Math.sin(ph) * .85 * sp, arm = a.armUp || 0;
  // 腿（幽靈體質的英雄沒有雙腿，改以飄動的霧尾呈現）
  if (!O.noLegs) {
    placeM(M, Mr, -d.hipX * C.wide, hipN, 0, sw, 0, C.wide, C.legS, C.wide); R.draw(mt.legL, M, ms.cloth);
    placeM(M, Mr, d.hipX * C.wide, hipN, 0, -sw, 0, C.wide, C.legS, C.wide); R.draw(mt.legR, M, ms.cloth);
  }
  // 手（隨上半身傾斜）
  const sy = shN - .03;
  placeM(M, U, -d.shX * C.wide + .02, sy, 0, -sw * .8 - .05 - arm, .05, C.wide, C.armS, C.wide); R.draw(mt.armL, M, ms.cloth);
  const Ar = placeM(AV.Ar || (AV.Ar = M4.create()), U, d.shX * C.wide - .02, sy, 0, sw * .8 - .05 - arm * .5, -.05, C.wide, C.armS, C.wide); R.draw(mt.armR, Ar, ms.cloth);
  if (red) for (const m of [ms.torso, ms.head, ms.cloth, ms.hair]) { m.emis = [0, 0, 0]; m.tint = [1, 1, 1, 1]; }
  if (tr) for (const m of [ms.torso, ms.head, ms.cloth, ms.hair]) { m.blend = m._bl || 0; m.tint = [m.tint[0], m.tint[1], m.tint[2], 1]; }
  if (R.shadowPass) return;
  if (a.team >= 0) { M4.trs(T, 0, -.09, 0, 0, 0, 0, 1, 1, 1); M4.mul(M, Ar, T); R.draw(AV.bandMesh, M, AV.bandMat[a.team]); }
  // 號碼牌（略向後仰，戴在額頭上）
  if (a.number === '' && !a.fake) return;
  if (a.fdT > 0 || a.fd || (a.fdLie || 0) > .15) return; // 假死：號碼牌不可讀
  if (a.chamT > 0 && R.cam && Math.hypot(a.x - R.cam.x, a.z - R.cam.z) > 8) return; // 半透明：8 公尺外看不清號碼
  const prK = (PRO.on && G.player && a !== G.player && (isDM() || a.team !== G.player.team)) ? 1.5 : 1; // 先知模式：非同隊玩家的號碼牌 ×1.5
  const sc = prK * (a.plateScale || 1) * (a.miniT > 0 ? 1.25 : 1) * (G.bountyId === a ? 1 + Math.min(a.kills - 1, 8) * .14 : 1), k = C.head, pl0 = (O.plateLift || 0) * (C.head || 1), eg = G.sk && G.sk.eagle.t > 0 && G.sk.eagle.by !== a && G.sk.eagle.by; // 靶靶命中：只放大「其他人」的號碼牌，發動者自己的不放大
  if (eg) { const yy = a.y + (hipN + chinN + (O.plateY - d.chinY) * k + .12) * bs, ps = sc * 4.4 * bs; M4.trs(M, a.x, yy, a.z, 0, Math.atan2(eg.x - a.x, eg.z - a.z), 0, .40 * ps * 1.1, .19 * ps * 1.1, 1); R.draw(AV.plateMesh, M, plateMatFor(a)); return; }
  placeM(M, U, 0, chinN + (O.plateY - d.chinY) * k + .04 * (sc - 1) + pl0, O.plateZ * k, -.14, 0, .40 * sc * 1.1, .19 * sc * 1.1, 1); R.draw(AV.plateMesh, M, plateMatFor(a));
}
function drawBlob(a, tint) {
  const T = AV.tmp, s = a.blobS || 1.1;
  M4.trs(T, a.x + .12, (a.gy || 0) + .035, a.z + .08, 0, 0, 0, s, 1, s); R.draw(AV.blob, T, AV.blobMat);
}
