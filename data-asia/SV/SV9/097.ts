import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "Nの城",
		'zh-tw': "N的城堡",
		'zh-cn': "N的城堡"
	},

	illustrator: "AYUMI ODASHIMA",
	rarity: "Uncommon",
	category: "Trainer",

	effect: {
		ja: "おたがいの場の「Nのポケモン」全員のにげるためのエネルギーは、すべてなくなる。",
		'zh-tw': "雙方場上所有「N的寶可夢」【撤退】所需的能量全部消除。",
		'zh-cn': "雙方場上所有「N的寶可夢」【撤退】所需的能量全部消除。"
	},

	trainerType: "Stadium",
	regulationMark: "I",

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807684,
				tcgplayer: 614948,
				cardtrader: 317152,
			},
		},
	]
}

export default card