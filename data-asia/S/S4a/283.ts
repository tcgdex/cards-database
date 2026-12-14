import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ギモー"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: {
		ja: "土下座して 謝る 振りをして 槍のように 尖った 後ろ髪で 突き刺してくる 戦法を 使う。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "かみつく"
		},

		damage: 30,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "どげざつき"
		},

		effect: {
			ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。"
		},

		damage: 60,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [860]
}

export default card
