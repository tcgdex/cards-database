import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "テブリム"
	},

	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: {
		ja: "強い 感情を もつ ものは それが 誰であれ 黙らせる。 その手段は じつに 乱暴。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "めいそう"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。"
		},
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ぶんまわす"
		},

		effect: {
			ja: "コインを1回投げオモテなら、30ダメージ追加。"
		},

		damage: "30+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [857]
}

export default card
