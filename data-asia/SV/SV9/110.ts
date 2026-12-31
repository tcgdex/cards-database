import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "オオタチ"
	},

	illustrator: "REND",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [162],
	hp: 120,
	types: ["Colorless"],

	evolveFrom: {
		ja: "オタチ"
	},

	description: {
		ja: "細長い 巣穴で 子育て。 子供が 育つと 巣穴の 外で 独り立ちの 準備を させる。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ひっかく"
		},

		damage: 40,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ジェットヘッド"
		},

		damage: 70,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807697,
				tcgplayer: 614986,
				cardtrader: 317157,
			},
		},
	],
}

export default card