import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル カモネギ",
		'zh-tw': "伽勒爾 大蔥鴨"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: {
		ja: "ガラルに 棲む カモネギの 姿。 太く たくましい ネギを 振るい 勇敢に 戦う 戦士。",
		'zh-tw': "生活在伽勒爾的大蔥鴨。揮舞著又粗又壯的大蔥，是英勇奮戰的戰士。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "いわくだき",
			'zh-tw': "碎岩"
		},

		effect: {
			ja: "コインを1回投げオモテなら、30ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加30點傷害。"
		},

		damage: "10+",
		cost: ["Fighting"]
	}, {
		name: {
			ja: "つきさす",
			'zh-tw': "突刺"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [83]
}

export default card
