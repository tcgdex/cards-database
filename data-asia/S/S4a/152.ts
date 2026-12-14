import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ウールー",
		'zh-tw': "毛辮羊"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: {
		ja: "毛が 伸びすぎると 動けない。 ウールーの 体毛で 織られた 布は 驚くほど 丈夫。",
		'zh-tw': "捲捲的體毛彈性十足。就算從懸崖上掉下去，也不會受傷。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ふくらむ",
			'zh-tw': "膨脹"
		},

		effect: {
			ja: "次の相手の番、このポケモンが受けるワザのダメージは「-10」される。",
			'zh-tw': "在下個對手的回合，這隻寶可夢受到招式的傷害「-10」點。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [831]
}

export default card
