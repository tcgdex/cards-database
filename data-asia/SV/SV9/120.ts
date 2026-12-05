import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ノココッチex"
	},

	illustrator: "5ban Graphics",
	rarity: "Ultra Rare",
	category: "Pokemon",
	dexId: [982],
	hp: 270,
	types: ["Colorless"],

	evolveFrom: {
		ja: "ノコッチ"
	},

	stage: "Stage1",
	suffix: "ex",

	attacks: [{
		name: {
			ja: "ぎゃっきょうテール"
		},

		effect: {
			ja: "相手の場の「ポケモンex」の数×60ダメージ。"
		},

		damage: "60×",
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ドリルブレイク"
		},

		effect: {
			ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。"
		},

		damage: 150,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807707,
				tcgplayer: 614996,
				cardtrader: 318632,
			},
		},
	]
}

export default card