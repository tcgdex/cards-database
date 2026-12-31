import { Card } from "../../../interfaces"
import Set from "../SV9a"

const card: Card = {
	set: Set,

	name: {
		ja: "せいなるはい",
		'zh-tw': "聖灰",
		'zh-cn': "聖灰"
	},

	illustrator: "Eske Yoshinob",
	rarity: "Uncommon",
	category: "Trainer",

	effect: {
		ja: "自分のトラッシュからポケモンを5枚まで選び、相手に見せて、山札にもどして切る。",
		'zh-tw': "從自己的棄牌區選擇最多5張寶可夢卡，在給對手看過後放回牌庫並重洗。",
		'zh-cn': "從自己的棄牌區選擇最多5張寶可夢卡，在給對手看過後放回牌庫並重洗。"
	},

	trainerType: "Item",
	regulationMark: "I",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 816709,
				tcgplayer: 623302,
				cardtrader: 322068,
			},
		},
	]
}

export default card