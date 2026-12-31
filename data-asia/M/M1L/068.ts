import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "リオル",
		"zh-tw": "利歐路",
	},

	illustrator: "GOSSAN",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: {
		ja: "仲間同士で 波動を 出して コミュニケーションを とっている。 一晩中 走り続けられる。",
		"zh-tw": "夥伴們之間會透過發出 波導來與彼此溝通。 跑步可以跑上一整晚。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "かそくづき", "zh-tw": "加速突刺"}, "damage": 30, "cost": ["Fighting"], "effect": {"ja": "次の自分の番、このポケモンは「かそくづき」が使えない。", "zh-tw": "在下個自己的回合，這隻寶可夢無法使用「加速突刺」。"}}],

	weaknesses: [{"type": "Psychic", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Illustration rare",
	dexId: [447],

	thirdParty: {
		cardmarket: 840363,
		tcgplayer: 647177,
	},
};

export default card;