import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "メガフシギバナex",
		"zh-tw": "超級妙蛙花ex",
	},

	illustrator: "mashu",
	category: "Pokemon",
	hp: 380,
	types: ["Grass"],

	description: {
		ja: "",
	},

	stage: "Stage2",

	abilities: [{"type": "Ability", "name": {"ja": "ソーラートランス", "zh-tw": "日光轉移"}, "effect": {"ja": "自分の番に何回でも使える。自分の場のポケモンについている「基本エネルギー」を1個選び、自分の別のポケモンにつけ替える。", "zh-tw": "在自己的回合時，可不限次數使用。選擇1個自己的場上寶可夢身上附加的「基本【草】能量」，改附於自己的其他寶可夢身上。"}}],

	attacks: [{"name": {"ja": "ジャングルダンプ", "zh-tw": "叢林拋擲"}, "damage": 240, "cost": ["Grass", "Grass", "Grass", "Grass"], "effect": {"ja": "このポケモンのHPを「30」回復する。", "zh-tw": "將這隻寶可夢恢復「30」HP。"}}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	evolveFrom: {
		ja: "フシギソウ",
		"zh-tw": "妙蛙草",
	},

	retreat: 4,
	regulationMark: "I",
	rarity: "Special illustration rare",
	dexId: [3],

	suffix: "EX",

	thirdParty: {
		cardmarket: 840382,
		tcgplayer: 647196,
	},
};

export default card;