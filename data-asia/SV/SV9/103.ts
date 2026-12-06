import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ホエルオー"
	},

	illustrator: "Katsunori Sato",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [321],
	hp: 240,
	types: ["Water"],

	evolveFrom: {
		ja: "ホエルコ"
	},

	description: {
		ja: "とにかく どでかいので 人気。 ホエルオーウォッチングは 各地で 人気の 観光プラン なのだ。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ハイドロポンプ"
		},

		effect: {
			ja: "このポケモンについている{W}エネルギーの数×50ダメージ追加。"
		},

		damage: "10+",
		cost: ["Colorless", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 4,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807690,
				tcgplayer: 614979,
				cardtrader: 317155,
			},
		},
	],
}

export default card