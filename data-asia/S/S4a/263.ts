import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ネギガナイト"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "歴戦を 生き抜いた ものが この姿に 進化する。 ネギが 枯れるとき 戦場を 去る。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つきさす"
		},

		damage: 40,
		cost: ["Fighting"]
	}, {
		name: {
			ja: "スターアサルト"
		},

		effect: {
			ja: "このワザを使ったなら、このポケモンは、バトル場をはなれるまで「スターアサルト」が使えない。"
		},

		damage: 180,
		cost: ["Fighting", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [865]
}

export default card
