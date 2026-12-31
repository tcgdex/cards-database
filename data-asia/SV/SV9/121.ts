import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "アイリスの闘志"
	},

	illustrator: "yuu",
	rarity: "Ultra Rare",
	category: "Trainer",

	effect: {
		ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。自分の手札が6枚になるように、山札を引く。"
	},

	trainerType: "Supporter",

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807708,
				tcgplayer: 614997,
				cardtrader: 318633,
			},
		},
	]
}

export default card