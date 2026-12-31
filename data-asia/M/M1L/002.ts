import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "フシギソウ",
		"zh-tw": "妙蛙草",
	},

	illustrator: "Takumi Wada",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: {
		ja: "太陽の 光を 浴びるほど 体に 力が わいて 背中の つぼみが 育っていく。",
		"zh-tw": "沐浴在陽光下越久， 身體內會湧出越多力量， 背上的花苞也會漸漸成長。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "はっぱカッター", "zh-tw": "飛葉快刀"}, "damage": 60, "cost": ["Grass", "Grass"]}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "フシギダネ",
		"zh-tw": "妙蛙種子",
	},

	retreat: 3,
	regulationMark: "I",
	rarity: "Common",
	dexId: [2],

	thirdParty: {
		cardmarket: 840151,
		tcgplayer: 647111,
	},
};

export default card;