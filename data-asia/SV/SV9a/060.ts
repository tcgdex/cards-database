import { Card } from "../../../interfaces"
import Set from "../SV9a"

const card: Card = {
	set: Set,

	name: {
		ja: "シロナのパワーウエイト",
		'zh-tw': "竹蘭的力量負重",
		'zh-cn': "竹蘭的力量負重"
	},

	illustrator: "Studio Bora Inc.",
	rarity: "Uncommon",
	category: "Trainer",

	effect: {
		ja: "このカードをつけている「シロナのポケモン」の最大HPは「＋70」される。",
		'zh-tw': "附有這張卡的「竹蘭的寶可夢」的最大HP「+70」。",
		'zh-cn': "附有這張卡的「竹蘭的寶可夢」的最大HP「+70」。"
	},

	trainerType: "Tool",
	regulationMark: "I",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 816713,
				tcgplayer: 623306,
				cardtrader: 322066,
			},
		},
	]
}

export default card