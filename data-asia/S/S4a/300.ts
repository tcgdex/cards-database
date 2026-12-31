import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ココガラ"
	},

	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: {
		ja: "どんな 強敵にも 挑みかかる 勇敢な 性質。 返り討ちに 遭いながらも 鍛えられていく。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "はばたく"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "かっくう"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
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
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [821]
}

export default card
