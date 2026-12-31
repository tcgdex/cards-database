import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ボーマンダex"
	},

	illustrator: "Tsuyoshi Nagano",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [373],
	hp: 320,
	types: ["Dragon"],

	evolveFrom: {
		ja: "コモルー"
	},

	stage: "Stage2",
	suffix: "ex",

	attacks: [{
		name: {
			ja: "ワイドブラスト"
		},

		effect: {
			ja: "相手のベンチポケモン全員に、それぞれ50ダメージ。［ベンチは弱点・抵抗力を計算しない。］"
		},
		cost: ["Fire", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ドラゴンインパクト"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、トラッシュする。"
		},

		damage: 300,
		cost: ["Fire", "Water", "Colorless", "Colorless"]
	}],

	retreat: 2,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807716,
				tcgplayer: 615005,
				cardtrader: 318639,
			},
		},
	],
}

export default card