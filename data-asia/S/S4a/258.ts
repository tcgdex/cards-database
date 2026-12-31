import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "イエッサン"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: {
		ja: "高い 知能を もつ ポケモン。 仲間同士で ツノを 寄せあい 情報 交換を する。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "リフレッシュタイム"
		},

		effect: {
			ja: "自分のポケモン全員のHPを、それぞれ「30」回復する。"
		},
		cost: ["Colorless"]
	}, {
		name: {
			ja: "サイケこうせん"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。"
		},

		damage: 30,
		cost: ["Psychic", "Colorless"]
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
	dexId: [876]
}

export default card
