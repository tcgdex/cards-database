import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "チラチーノ",
		'zh-tw': "奇諾栗鼠"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: {
		ja: "塵ひとつ 許せない 潔癖。 体から 染み出る 油を 巣に 塗りつけ コーティングする。",
		'zh-tw': "潔癖使得牠連一絲灰塵都無法容忍，會把自己身上滲出的油塗在巢上保持清潔。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "やりくり",
			'zh-tw': "安排"
		},

		effect: {
			ja: "自分の番に、自分の手札を1枚トラッシュするなら、1回使える。自分の山札を2枚引く。",
			'zh-tw': "在自己的回合時，若將自己的1張手牌丟棄，則可使用1次。從自己的牌庫抽出2張卡。"
		}
	}],

	attacks: [{
		name: {
			ja: "エネアシスト",
			'zh-tw': "能量支援"
		},

		effect: {
			ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。",
			'zh-tw': "從自己的棄牌區選擇1張基本能量卡，附於備戰寶可夢身上。"
		},

		damage: 40,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [573]
}

export default card
