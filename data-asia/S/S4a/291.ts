import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ジュラルドン"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: {
		ja: "磨きあげた 金属の ような 体は 軽いうえに 硬いが 錆びやすいのが 欠点なのだ。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "メタルシャープナー"
		},

		effect: {
			ja: "自分のトラッシュからエネルギーを1枚選び、自分のポケモンにつける。"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "パワービーム"
		},

		damage: 110,
		cost: ["Metal", "Metal", "Colorless"]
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
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [884]
}

export default card
