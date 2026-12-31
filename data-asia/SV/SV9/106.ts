import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ウリムー"
	},

	illustrator: "Nakamura Ippan",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [220],
	hp: 70,
	types: ["Fighting"],

	description: {
		ja: "鼻先で 地面を 掘って 食べるものを 探しだす。 凍った 地面も へっちゃらだ。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "なかまをよぶ"
		},

		effect: {
			ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。"
		},
		cost: ["Colorless"]
	}, {
		name: {
			ja: "つきたおし"
		},

		damage: 10,
		cost: ["Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807693,
				tcgplayer: 614982,
				cardtrader: 318622,
			},
		},
	],
}

export default card