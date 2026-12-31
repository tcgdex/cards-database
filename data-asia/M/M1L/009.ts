import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ダーテング",
		"zh-tw": "狡猾天狗",
	},

	illustrator: "Uninori",
	category: "Pokemon",
	hp: 160,
	types: ["Grass"],

	description: {
		ja: "老木の てっぺんで 葉っぱの 団扇を あおぐと 木枯らしが 吹き 季節が 冬になると いわれる。",
		"zh-tw": "據說當牠在老樹的頂上 搧動葉片團扇，就會 刮起寒風，迎來冬季。",
	},

	stage: "Stage2",

	attacks: [{"name": {"ja": "とっぷうがえし", "zh-tw": "陣風返"}, "cost": ["Grass"], "effect": {"ja": "コインを1回投げオモテなら、相手のポケモンを1匹選び、そのポケモンと、ついているすべてのカードを、相手の山札にもどして切る。", "zh-tw": "擲1次硬幣若為正面，則選擇1隻對手的寶可夢，將那隻寶可夢與附加的卡全部放回對手的牌庫並重洗。"}}, {"name": {"ja": "まどわす", "zh-tw": "蠱惑"}, "damage": 100, "cost": ["Grass", "Colorless"], "effect": {"ja": "相手のバトルポケモンをこんらんにする。", "zh-tw": "將對手的戰鬥寶可夢【混亂】。"}}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "コノハナ",
		"zh-tw": "長鼻葉",
	},

	retreat: 2,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [275],

	thirdParty: {
		cardmarket: 840158,
		tcgplayer: 647118,
	},
};

export default card;
