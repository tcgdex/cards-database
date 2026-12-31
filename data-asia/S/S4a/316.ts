import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "イエッサンV"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	abilities: [{
		type: "Ability",

		name: {
			ja: "こころくばり"
		},

		effect: {
			ja: "自分の番に1回使える。自分のバトルポケモンのHPを「20」回復する。"
		}
	}],

	attacks: [{
		name: {
			ja: "サイコキネシス"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーの数×60ダメージ追加。"
		},

		damage: "10+",
		cost: ["Psychic", "Colorless", "Colorless"]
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
	rarity: "Shiny rare V",
	dexId: [876]
}

export default card
