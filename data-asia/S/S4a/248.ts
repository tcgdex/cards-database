import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル サニーゴ"
	},

	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: {
		ja: "大昔 海だった 場所に よく 転がっている。 石ころと 間違えて 蹴ると たたられる。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "のろいのしずく"
		},

		effect: {
			ja: "ダメカン3個を、相手のポケモンに好きなようにのせる。"
		},
		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [222]
}

export default card
