import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ルガルガン"
	},

	illustrator: "GIDORA",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [745],
	hp: 120,
	types: ["Fighting"],

	evolveFrom: {
		ja: "イワンコ"
	},

	description: {
		ja: "鋭い ツメや キバで 獲物を 襲う。 信頼する トレーナーの 指示には 忠実に 従う。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "とげをまとう"
		},

		effect: {
			ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分のトラッシュから「スパイクエネルギー」を2枚まで選び、このポケモンにつける。"
		}
	}],

	attacks: [{
		name: {
			ja: "クラッチファング"
		},

		effect: {
			ja: "相手のバトルポケモンにのっているダメカンの数×40ダメージ追加。"
		},

		damage: "40+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807694,
				tcgplayer: 614983,
				cardtrader: 318623,
			},
		},
	],
}

export default card