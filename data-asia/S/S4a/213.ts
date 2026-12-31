import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "タルップル"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: {
		ja: "甘い りんごを 食べて 進化。 体から 甘い においを だして 餌の 虫ポケモンを 引き寄せる。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "おいしいかおり"
		},

		effect: {
			ja: "自分の番に1回使える。コインを1回投げオモテなら、相手のベンチのたねポケモンを1匹選び、バトルポケモンと入れ替える。"
		}
	}],

	attacks: [{
		name: {
			ja: "ソーラービーム"
		},

		damage: 70,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [842]
}

export default card
