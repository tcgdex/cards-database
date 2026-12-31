import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ディアルガ",
		"zh-tw": "帝牙盧卡",
	},

	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: {
		ja: "時間を 操る 力を 持つ。  シンオウ地方では 神様と 呼ばれ  神話に 登場する。",
		"zh-tw": "擁有操縱時間的力量。 在神奧地區被稱為神， 並在神話中登場。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ビーム", "zh-tw": "光束"}, "damage": 30, "cost": ["Metal"]}, {"name": {"ja": "クロノバースト", "zh-tw": "時間爆炸"}, "damage": "80+", "cost": ["Metal", "Metal", "Colorless"], "effect": {"ja": "のぞむなら、このポケモンについているエネルギーをすべて山札にもどして切り、80ダメージ追加。", "zh-tw": "若希望，將這隻寶可夢身上附加的能量卡全部放回牌庫並重洗，增加80點傷害。"}}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [{"type": "Grass", "value": "-30"}],

	variants: [{"type": "holo"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Rare",
	dexId: [483],

	thirdParty: {
		cardmarket: 840342,
		tcgplayer: 647156,
	},
};

export default card;