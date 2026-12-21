import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "セキタンザン"
	},

	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],

	description: {
		ja: "普段は 穏やかだが 人間が 鉱山を 荒らすと 怒りくるい １５００度の 炎で 焼きつくす。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "タールジェネレート"
		},

		effect: {
			ja: "自分の番に1回使える。自分のトラッシュからエネルギーとエネルギーをそれぞれ1枚まで選び、自分のポケモンに好きなようにつける。"
		}
	}],

	attacks: [{
		name: {
			ja: "やきなだれ"
		},

		damage: 130,
		cost: ["Fighting", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [839]
}

export default card
