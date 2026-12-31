import { Card } from "../../../interfaces"
import Set from "../S8a"

const card: Card = {
	set: Set,

	name: {
		ja: "コスモッグ",
		'zh-tw': "科斯莫古"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: {
		ja: "この世界の ポケモンかは 謎。 ピンチに なると ワープを 使って 安全な 場所へ 身を 隠す。",
		'zh-tw': "是否是這個世界的寶可夢還是個謎。在遇到危險的時候會使用空間跳躍，躲到安全的地方去。"
	},

	stage: "Basic",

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

	retreat: 1,
	regulationMark: "E",
	rarity: "None",
	dexId: [789]
}

export default card
