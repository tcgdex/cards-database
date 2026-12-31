import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "Nのレシラム"
	},

	illustrator: "Bun Toujo",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [643],
	hp: 130,
	types: ["Dragon"],

	description: {
		ja: "人が 真実を 蔑ろにして 欲に まみれると 炎で 国を 焼きつくすと 神話に 描かれた。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "パワーレイジ"
		},

		effect: {
			ja: "このポケモンにのっているダメカンの数×20ダメージ。"
		},

		damage: "20×",
		cost: ["Fire", "Lightning"]
	}, {
		name: {
			ja: "イノセントフレイム"
		},

		damage: 170,
		cost: ["Fire", "Fire", "Lightning", "Colorless"]
	}],

	retreat: 2,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807696,
				tcgplayer: 614985,
				cardtrader: 314955,
			},
		},
	]
}

export default card