import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ニャイキング",
		'zh-tw': "伽勒爾 喵頭目"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: {
		ja: "頭の 体毛が 硬質化して 鉄の ヘルメットのように なった。 とても 好戦的な 性質。",
		'zh-tw': "有著十分好戰的性格。頭上像鐵頭盔一樣的東西其實是牠硬化後的體毛。"
	},

	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "はがねのせいしん",
			'zh-tw': "鋼之意志"
		},

		effect: {
			ja: "このポケモンがいるかぎり、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。",
			'zh-tw': "只要這隻寶可夢在場上，自己的【鋼】寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害「+20」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "メタルクロー",
			'zh-tw': "金屬爪"
		},

		damage: 70,
		cost: ["Metal", "Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "None",
	dexId: [863]
}

export default card
