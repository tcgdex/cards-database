import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "クロバットVMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 300,
	types: ["Darkness"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "ステルスポイズン"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。このポケモンをベンチポケモンと入れ替える。"
		},

		damage: 70,
		cost: ["Darkness", "Colorless"]
	}, {
		name: {
			ja: "ダイカッター"
		},

		damage: 180,
		cost: ["Darkness", "Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare VMAX",
	dexId: [169]
}

export default card
