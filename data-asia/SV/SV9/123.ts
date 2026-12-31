import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "タケシのスカウト"
	},

	illustrator: "Teeziro",
	rarity: "Ultra Rare",
	category: "Trainer",

	effect: {
		ja: "自分の山札からたねポケモンを2枚まで、または進化ポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。"
	},

	trainerType: "Supporter",

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807710,
				tcgplayer: 614999,
				cardtrader: 318635,
			},
		},
	]
}

export default card