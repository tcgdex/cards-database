import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ドクロッグ",
		"zh-tw": "毒骷蛙",
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "柔らかい 体で 相手の 攻撃を かわしながら ふところに 飛び込み 毒の トゲを 突き刺す。",
		"zh-tw": "會一邊靠柔軟的身體閃避攻擊， 一邊往對手的懷裡衝過去， 然後用帶毒的尖刺猛戳。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "とつげき", "zh-tw": "突擊"}, "damage": 70, "cost": ["Fighting"], "effect": {"ja": "このポケモンにも20ダメージ。", "zh-tw": "這隻寶可夢也受到20點傷害。"}}],

	weaknesses: [{"type": "Psychic", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "グレッグル",
		"zh-tw": "不良蛙",
	},

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [454],

	thirdParty: {
		cardmarket: 840324,
		tcgplayer: 647140,
	},
};

export default card;