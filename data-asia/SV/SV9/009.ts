import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "アギルダー",
		'zh-tw': "敏捷蟲",
		'zh-cn': "敏捷蟲"
	},

	illustrator: "Kazumasa Yasukuni",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [617],
	hp: 100,
	types: ["Grass"],

	evolveFrom: {
		ja: "チョボマキ"
	},

	description: {
		ja: "殻を 脱ぎ捨て 身軽に なった。 帯状の 粘膜を 体に 巻きつけ 乾燥を 防ぐ。",
		'zh-tw': "脫殼後變得更輕巧了。 為了防止乾燥，會將 帶狀的黏膜裹在身上。",
		'zh-cn': "脫殼後變得更輕巧了。 為了防止乾燥，會將 帶狀的黏膜裹在身上。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "うつせみポイズン",
			'zh-tw': "褪殼猛毒",
			'zh-cn': "褪殼猛毒"
		},

		effect: {
			ja: "相手のバトルポケモンをどくとこんらんにする。このポケモンをベンチポケモンと入れ替える。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】與【混亂】。將這隻寶可夢與備戰寶可夢互換。",
			'zh-cn': "將對手的戰鬥寶可夢【中毒】與【混亂】。將這隻寶可夢與備戰寶可夢互換。"
		},

		damage: 70,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "I",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807596,
				tcgplayer: 614860,
				cardtrader: 318129,
			},
		},
	],
}

export default card