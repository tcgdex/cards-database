import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "コスモウム",
		'zh-tw': "科斯莫姆"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: {
		ja: "光を 吸いながら 成長を 続けている。 金色の カラは 驚くほどに 頑丈。",
		'zh-tw': "一邊吸收光一邊不斷成長。金色的外殼堅硬到令人驚異的程度。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ほしのまもり",
			'zh-tw': "星星守護"
		},

		effect: {
			ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。",
			'zh-tw': "擲1次硬幣若為正面，則在下個對手的回合，這隻寶可夢不會受到招式的傷害。"
		},

		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "E",
	rarity: "None",
	dexId: [790]
}

export default card
