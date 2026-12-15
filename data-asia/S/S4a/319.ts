import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "タイレーツV"
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	abilities: [{
		type: "Ability",

		name: {
			ja: "てっぺきのじん"
		},

		effect: {
			ja: "このポケモンがいるかぎり、自分の場の、名前に「タイレーツ」とつくポケモン全員が、相手のポケモンから受けるワザのダメージは「-20」される。"
		}
	}],

	attacks: [{
		name: {
			ja: "ギガインパクト"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。"
		},

		damage: 210,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare V",
	dexId: [870]
}

export default card
