import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ハリテヤマ",
		"zh-tw": "鐵掌力士",
	},

	illustrator: "GOSSAN",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: {
		ja: "力くらべが 大好き。 走ってくる 列車を 張り手で 止めてしまう パワーを 持つ。",
		"zh-tw": "最喜歡和對手比力氣。 擁有的力量足以一掌擋下 迎面馳來的列車。",
	},

	stage: "Stage1",

	abilities: [{"type": "Ability", "name": {"ja": "どすこいキャッチャー", "zh-tw": "大力捕捉器"}, "effect": {"ja": "自分の番に、このカードを手札から出して進化させたとき、1回使える。相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。", "zh-tw": "在自己的回合，從手牌使出這張卡並完成進化時，可使用1次。選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。"}}],

	attacks: [{"name": {"ja": "ワイルドプレス", "zh-tw": "狂野壓制"}, "damage": 210, "cost": ["Fighting", "Fighting", "Fighting"], "effect": {"ja": "このポケモンにも70ダメージ。", "zh-tw": "這隻寶可夢也受到70點傷害。"}}],

	weaknesses: [{"type": "Psychic", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	evolveFrom: {
		ja: "マクノシタ",
		"zh-tw": "幕下力士",
	},

	retreat: 3,
	regulationMark: "I",
	rarity: "Rare",
	dexId: [297],

	thirdParty: {
		cardmarket: 840316,
		tcgplayer: 647134,
	},
};

export default card;