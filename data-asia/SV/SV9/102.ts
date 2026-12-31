import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "フリーザー"
	},

	illustrator: "Kuroimori",
	rarity: "Illustration rare",
	category: "Pokemon",
	dexId: [144],
	hp: 110,
	types: ["Water"],

	description: {
		ja: "氷を 自在に 操る 力を もつ。 永久凍土の 雪山に 棲んでいるという。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "つめたいはばたき"
		},

		effect: {
			ja: "自分の山札から「基本{W}エネルギー」を2枚まで選び、このポケモンにつける。そして山札を切る。"
		},
		cost: ["Colorless"]
	}, {
		name: {
			ja: "アイスブラスト"
		},

		damage: 110,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807689,
				tcgplayer: 614978,
				cardtrader: 318155,
			},
		},
	],
}

export default card