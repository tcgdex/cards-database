import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ヨクバリス",
		'zh-tw': "藏飽栗鼠"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: {
		ja: "しっぽに 木の実を 溜めこむ。 溜めこみすぎて ポロポロ こぼすが 鈍いので 気がつかない。",
		'zh-tw': "在尾巴裡囤積樹果。雖然囤過頭了就會掉出來，但遲鈍的牠不會發現。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "がめついしっぽ",
			'zh-tw': "尾利是圖"
		},

		effect: {
			ja: "自分の番に1回使える。自分の山札から「ポケモンのどうぐ」を1枚選び、相手に見せて、手札に加える。そして山札を切る。",
			'zh-tw': "在自己的回合時，可使用1次。從自己的牌庫選擇1張「寶可夢道具」卡，在給對手看過後加入手牌。並且重洗牌庫。"
		}
	}],

	attacks: [{
		name: {
			ja: "しっぽでたたく",
			'zh-tw': "尾擊"
		},

		damage: 80,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [820]
}

export default card
