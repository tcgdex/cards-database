import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴリランダーV"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "もりのうたげ"
		},

		effect: {
			ja: "自分の山札からタイプのたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。"
		},
		cost: ["Grass"]
	}, {
		name: {
			ja: "ウッドハンマー"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。"
		},

		damage: 220,
		cost: ["Grass", "Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare V",
	dexId: [812]
}

export default card
