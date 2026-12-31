import { Card } from "../../../interfaces"
import Set from "../S4a"

const card: Card = {
	set: Set,

	name: {
		ja: "ドラパルト"
	},

	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: {
		ja: "ツノの 穴に ドラメシヤを 入れて 暮らす。 戦いになると マッハの スピードで ドラメシヤを 飛ばす。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "すりぬけ"
		},

		effect: {
			ja: "このポケモンがワザのダメージを受けるとき、自分はコインを1回投げる。オモテなら、このポケモンはそのダメージを受けない。"
		}
	}],

	attacks: [{
		name: {
			ja: "ゴーストダイブ"
		},

		effect: {
			ja: "ダメカン3個を、相手のベンチポケモンに好きなようにのせる。"
		},

		damage: 120,
		cost: ["Psychic", "Psychic"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 0,
	regulationMark: "D",
	rarity: "Shiny rare",
	dexId: [887]
}

export default card
