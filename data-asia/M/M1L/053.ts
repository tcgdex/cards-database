import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "オニドリル",
		"zh-tw": "大嘴雀",
	},

	illustrator: "Saboteri",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: {
		ja: "オニドリルの 縄張りで 食べ物を  持って 歩くのは 危険だ。  あっという 間に かっさらわれるぞ。",
		"zh-tw": "在大嘴雀的地盤上 帶著食物走動是件危險的事， 食物轉眼間就會被奪走。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "マシンガンドリル", "zh-tw": "機關槍鑽"}, "damage": "30x", "cost": ["Colorless"], "effect": {"ja": "コインを5回投げ、オモテの数×30ダメージ。", "zh-tw": "擲5次硬幣，造成正面出現的次數×30點傷害。"}}],

	weaknesses: [{"type": "Lightning", "value": "x2"}],
	resistances: [{"type": "Fighting", "value": "-30"}],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "オニスズメ",
		"zh-tw": "烈雀",
	},

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [22],

	thirdParty: {
		cardmarket: 840348,
		tcgplayer: 647162,
	},
};

export default card;