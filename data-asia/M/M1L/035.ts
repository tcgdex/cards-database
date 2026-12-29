import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ジオヅム",
		"zh-tw": "鹽石壘",
	},

	illustrator: "kodama",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: {
		ja: "塩を 噴き出して 獲物に 浴びせ 塩漬けにしてしまう。 体内の 水分を 奪ってしまうのだ。",
		"zh-tw": "會將鹽噴向獵物，將其做成 醃漬物。獵物體內的水分 會在醃漬過程中被奪走。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "いわとばし", "zh-tw": "岩石投擲"}, "damage": 50, "cost": ["Fighting", "Colorless"], "effect": {"ja": "このワザのダメージは抵抗力を計算しない。", "zh-tw": "這個招式的傷害不計算抵抗力。"}}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "コジオ",
		"zh-tw": "鹽石寶",
	},

	retreat: 3,
	regulationMark: "I",
	rarity: "Common",
	dexId: [933],

	thirdParty: {
		cardmarket: 840330,
		tcgplayer: 647144,
	},
};

export default card;