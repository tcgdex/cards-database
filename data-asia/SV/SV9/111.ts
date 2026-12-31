import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "オンバット"
	},

	illustrator: "sowsow",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [714],
	hp: 60,
	types: ["Colorless"],

	description: {
		ja: "大きな 耳から 超音波を 出して エサの 果物を 探す。 カジッチュを エサと 間違える。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "クイックドロー"
		},

		effect: {
			ja: "自分の山札を1枚引く。"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807698,
				tcgplayer: 614987,
				cardtrader: 318625,
			},
		},
	],
}

export default card