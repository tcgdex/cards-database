import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "シザリガー",
		"zh-tw": "鐵螯龍蝦",
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: {
		ja: "好戦的な ポケモンで 自分の 縄張りから あらゆる ポケモンを ハサミで つまんで 投げ飛ばすぞ！",
		"zh-tw": "性情好戰的寶可夢。 會用鉗子把自己地盤裡所有的 寶可夢夾起來然後扔飛出去！",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "はさむ", "zh-tw": "夾住"}, "damage": 30, "cost": ["Colorless"]}, {"name": {"ja": "やりかえしシザー", "zh-tw": "反撲剪"}, "damage": 130, "cost": ["Darkness", "Darkness", "Colorless"], "effect": {"ja": "このワザは、このポケモンにダメカンがのっているなら、エネルギー1個で使える。", "zh-tw": "若這隻寶可夢身上放置有傷害指示物，則這個招式只需要1個【惡】能量即可使用。"}}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "ヘイガニ",
		"zh-tw": "龍蝦小兵",
	},

	retreat: 3,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [342],

	thirdParty: {
		cardmarket: 840332,
		tcgplayer: 647146,
	},
};

export default card;