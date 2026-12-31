import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ロコン",
		"zh-tw": "六尾",
	},

	illustrator: "saino misaki",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: {
		ja: "自分より 強い 相手に 襲われると キズついた ふりをして 惑わせ その隙に 逃げてしまう。",
		"zh-tw": "遭到比自己強大的對手襲擊時， 會假裝受傷來迷惑對手， 然後趁機逃走。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ふむ", "zh-tw": "踩"}, "damage": 10, "cost": ["Colorless"]}, {"name": {"ja": "かえん", "zh-tw": "烈焰"}, "damage": 20, "cost": ["Fire", "Colorless"]}],

	weaknesses: [{"type": "Water", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Illustration rare",
	dexId: [37],

	thirdParty: {
		cardmarket: 840362,
		tcgplayer: 647176,
	},
};

export default card;