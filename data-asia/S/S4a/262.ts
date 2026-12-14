import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル カモネギ"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: {
		ja: "ガラルに 棲む カモネギの 姿。 太く たくましい ネギを 振るい 勇敢に 戦う 戦士。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "いわくだき"
		},

		effect: {
			ja: "コインを1回投げオモテなら、30ダメージ追加。"
		},

		damage: "10+",
		cost: ["Fighting"]
	}, {
		name: {
			ja: "つきさす"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [83]
}

export default card
