import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ドラパルトV"
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "かみつく"
		},

		damage: 30,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "アサルトジェット"
		},

		effect: {
			ja: "この番、このポケモンがベンチからバトル場に出ていたなら、80ダメージ追加。"
		},

		damage: "60+",
		cost: ["Psychic", "Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare V",
	dexId: [887]
}

export default card
