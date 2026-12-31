import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "メガバクーダex",
		"zh-tw": "超級噴火駝ex",
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 340,
	types: ["Fire"],

	description: {
		ja: "",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "あぶりやき", "zh-tw": "炙燒"}, "damage": "80+", "cost": ["Fire"], "effect": {"ja": "相手のバトルポケモンがやけどなら、160ダメージ追加。", "zh-tw": "若對手的戰鬥寶可夢【灼傷】，則增加160點傷害。"}}, {"name": {"ja": "ボルケーノメテオ", "zh-tw": "火山流星"}, "damage": 280, "cost": ["Fire", "Colorless", "Colorless", "Colorless"], "effect": {"ja": "このポケモンについているエネルギーを2個選び、トラッシュする。", "zh-tw": "選擇2個這隻寶可夢身上附加的能量，將其丟棄。"}}],

	weaknesses: [{"type": "Water", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	evolveFrom: {
		ja: "ドンメル",
		"zh-tw": "呆火駝",
	},

	retreat: 4,
	regulationMark: "I",
	rarity: "Double rare",
	dexId: [323],

	suffix: "EX",

	thirdParty: {
		cardmarket: 840162,
		tcgplayer: 647122,
	},
};

export default card;