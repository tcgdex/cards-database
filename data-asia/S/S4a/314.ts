import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ストリンダーV"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "どくづき"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。"
		},

		damage: 20,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "エレキライオット"
		},

		effect: {
			ja: "相手のバトルポケモンがどくなら、90ダメージ追加。"
		},

		damage: "90+",
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare V",
	dexId: [849]
}

export default card
