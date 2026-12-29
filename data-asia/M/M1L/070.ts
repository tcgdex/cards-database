import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "キョジオーン",
		"zh-tw": "鹽石巨靈",
	},

	illustrator: "Yano Keiji",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],

	description: {
		ja: "指先を 擦りあわせて 塩を ケガした ポケモンに 振りかけると ひどい 傷も たちまち 治る。",
		"zh-tw": "只要合起指尖，搓出鹽來 灑在受傷的寶可夢身上， 就算再重的傷都會瞬間痊癒。",
	},

	stage: "Stage2",

	abilities: [{"type": "Ability", "name": {"ja": "ちからのしお", "zh-tw": "力之鹽"}, "effect": {"ja": "このポケモンがいるかぎり、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+30」される。", "zh-tw": "只要這隻寶可夢在場上，自己的【鬥】寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害「+30」點。"}}],

	attacks: [{"name": {"ja": "ぶちかます", "zh-tw": "頭突"}, "damage": 130, "cost": ["Fighting", "Fighting", "Colorless"]}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	evolveFrom: {
		ja: "ジオヅム",
		"zh-tw": "鹽石壘",
	},

	retreat: 4,
	regulationMark: "I",
	rarity: "Illustration rare",
	dexId: [934],

	thirdParty: {
		cardmarket: 840365,
		tcgplayer: 647179,
	},
};

export default card;