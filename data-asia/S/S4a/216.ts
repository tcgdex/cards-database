import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "エースバーン"
	},

	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],

	description: {
		ja: "攻守に 優れ 応援されると さらに 燃えるが スタンドプレイに 走り ピンチを 招くこともある。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "リベロ"
		},

		effect: {
			ja: "自分の番に、このポケモンがベンチからバトル場に出たとき、1回使える。自分のトラッシュからエネルギーを2枚まで選び、このポケモンにつける。"
		}
	}],

	attacks: [{
		name: {
			ja: "フレアストライカー"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、トラッシュする。"
		},

		damage: 190,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [815]
}

export default card
