import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ラビフット",
		"zh-tw": "騰蹴小將",
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: {
		ja: "ふかふかの 体毛の おかげで 炎エネルギーを 温めやすく さらに 強い 炎を 出せる。",
		"zh-tw": "蓬鬆的體毛幫助牠更容易 提升火之能量的溫度， 釋放出更強的火焰。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "ジャンプキック", "zh-tw": "跳踢"}, "cost": ["Colorless"], "effect": {"ja": "相手のポケモン1匹に、40ダメージ。［ベンチは弱点・抵抗力を計算しない。］", "zh-tw": "對手的1隻寶可夢受到40點傷害。[在備戰區不計算弱點・抵抗力。]"}}],

	weaknesses: [{"type": "Water", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "ヒバニー",
		"zh-tw": "炎兔兒",
	},

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [814],

	thirdParty: {
		cardmarket: 840307,
		tcgplayer: 647125,
	},
};

export default card;