import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "ホップのザシアンex"
	},

	illustrator: "aky CG Works",
	rarity: "Ultra Rare",
	category: "Pokemon",
	dexId: [888],
	hp: 230,
	types: ["Metal"],
	stage: "Basic",
	suffix: "ex",

	attacks: [{
		name: {
			ja: "せつなぎり"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ブレイブスラッシュ"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「ブレイブスラッシュ」が使えない。"
		},

		damage: 240,
		cost: ["Metal", "Metal", "Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,

	regulationMark: "I",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807705,
				tcgplayer: 614994,
				cardtrader: 318276,
			},
		},
	]
}

export default card