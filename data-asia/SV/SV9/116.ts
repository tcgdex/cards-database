import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "マンムーex"
	},

	illustrator: "N-DESIGN Inc.",
	rarity: "Ultra Rare",
	category: "Pokemon",
	dexId: [473],
	hp: 340,
	types: ["Fighting"],

	evolveFrom: {
		ja: "イノムー"
	},

	stage: "Stage2",
	suffix: "ex",

	abilities: [{
		type: "Ability",

		name: {
			ja: "マンモスキャリー"
		},

		effect: {
			ja: "自分の番に1回使える。自分の山札からポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。"
		}
	}],

	attacks: [{
		name: {
			ja: "とどろくこうしん"
		},

		effect: {
			ja: "自分のベンチの2進化ポケモンの数×40ダメージ追加。"
		},

		damage: "180+",
		cost: ["Fighting", "Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807703,
				tcgplayer: 614992,
				cardtrader: 318629,
			},
		},
	],
}

export default card