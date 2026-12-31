import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ナンジャモのハラバリーex"
	},

	illustrator: "5ban Graphics",
	rarity: "Ultra Rare",
	category: "Pokemon",
	dexId: [939],
	hp: 280,
	types: ["Lightning"],

	evolveFrom: {
		ja: "ナンジャモのズピカ"
	},

	stage: "Stage1",
	suffix: "ex",

	abilities: [{
		type: "Ability",

		name: {
			ja: "エレキストリーマー"
		},

		effect: {
			ja: "自分の番に何回でも使える。自分の手札から「基本{L}エネルギー」を1枚選び、自分の「ナンジャモのポケモン」につける。"
		}
	}],

	attacks: [{
		name: {
			ja: "サンダーボルト"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。"
		},

		damage: 230,
		cost: ["Lightning", "Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807701,
				tcgplayer: 614990,
				cardtrader: 318627,
			},
		},
	]
}

export default card