import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "ザマゼンタV",
		'zh-tw': "藏瑪然特V"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 220,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	abilities: [{
		type: "Ability",

		name: {
			ja: "たてのうなり",
			'zh-tw': "盾之低吼"
		},

		effect: {
			ja: "このポケモンがいるかぎり、自分の[F]ポケモン全員が、相手の「ポケモンVMAX」から受けるワザのダメージは「-20」される。この効果は、この特性を持つポケモンが何匹いても、重ならない。",
			'zh-tw': "只要這隻寶可夢在場上，自己的所有【鬥】寶可夢，受到對手的「寶可夢【VMAX】」招式的傷害「-20」點。無論有多少隻擁有這個特性的寶可夢，這個效果也不會重複。"
		}
	}],

	attacks: [{
		name: {
			ja: "ヘビーインパクト",
			'zh-tw': "重磅衝擊"
		},

		damage: 150,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	rarity: "Double rare",
	dexId: [889]
}

export default card
