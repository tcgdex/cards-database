import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ボルケニオン",
		"zh-tw": "波爾凱尼恩",
	},

	illustrator: "GIDORA",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		ja: "背中の アームから  体内の 水蒸気を 噴射する。  山 ひとつ 吹き飛ばす 威力。",
		"zh-tw": "從背上的手臂噴出 體內的水蒸氣。 有著將整座山轟飛的威力。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "こがす", "zh-tw": "灼熱"}, "cost": ["Fire"], "effect": {"ja": "相手のバトルポケモンをやけどにする。", "zh-tw": "將對手的戰鬥寶可夢【灼傷】。"}}, {"name": {"ja": "バックファイヤー", "zh-tw": "逆火"}, "damage": 130, "cost": ["Fire", "Fire", "Colorless"], "effect": {"ja": "このポケモンについているエネルギーを2個選び、手札にもどす。", "zh-tw": "選擇2個這隻寶可夢身上附加的【火】能量，放回手牌。"}}],

	weaknesses: [{"type": "Water", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [721],

	thirdParty: {
		cardmarket: 840163,
		tcgplayer: 647123,
	},
};

export default card;