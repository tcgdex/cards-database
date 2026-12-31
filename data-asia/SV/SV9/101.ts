import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "マラカッチ"
	},

	illustrator: "Ounishi",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [556],
	hp: 110,
	types: ["Grass"],

	description: {
		ja: "１年に 一度 種を まく。 花の 種は 栄養満点で 砂漠の 貴重な 食料。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "さくれつばり"
		},

		effect: {
			ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けてきぜつしたとき、ワザを使ったポケモンにダメカンを6個のせる。"
		}
	}],

	attacks: [{
		name: {
			ja: "おいつめる"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンは、にげられない。"
		},

		damage: 20,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807688,
				tcgplayer: 614977,
				cardtrader: 318620,
			},
		},
	],
}

export default card