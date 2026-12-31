import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ワンパチ",
		'zh-tw': "來電汪"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: {
		ja: "走る ときに しっぽの 根元から 電気を 生み出す。 ガラルでは 牧羊犬として 人気。",
		'zh-tw': "奔跑的時候會從尾巴的根部製造出電能。在伽勒爾是很受歡迎的牧羊犬。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ほえる",
			'zh-tw': "吼叫"
		},

		effect: {
			ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］",
			'zh-tw': "將對手的戰鬥寶可夢與備戰寶可夢互換。[由對手選擇放置於戰鬥場的寶可夢。]"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "バチバチ",
			'zh-tw': "劈哩啪啦"
		},

		damage: 10,
		cost: ["Lightning"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "None",
	dexId: [835]
}

export default card
