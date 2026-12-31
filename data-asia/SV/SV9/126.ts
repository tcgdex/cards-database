import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "リーリエのピッピex"
	},

	illustrator: "Susumu Maeya",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [35],
	hp: 190,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "ex",

	abilities: [{
		type: "Ability",

		name: {
			ja: "フェアリーゾーン"
		},

		effect: {
			ja: "このポケモンがいるかぎり、相手の場の{N}ポケモン全員の弱点は、すべて{P}タイプになる。［弱点は「×2」で計算する。］"
		}
	}],

	attacks: [{
		name: {
			ja: "フルムーンロンド"
		},

		effect: {
			ja: "おたがいのベンチポケモンの数×20ダメージ追加。"
		},

		damage: "20+",
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807713,
				tcgplayer: 615002,
				cardtrader: 318637,
			},
		},
	]
}

export default card