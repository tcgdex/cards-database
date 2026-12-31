import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "バルキー",
		"zh-tw": "無畏小子",
	},

	illustrator: "OKUBO",
	category: "Pokemon",
	hp: 30,
	types: ["Fighting"],

	description: {
		ja: "様々な 相手と 戦うなかで 自分に 合った 格闘スタイルを 模索する ひたむきな ポケモン。",
		"zh-tw": "會透過與各式各樣的對手戰鬥， 來摸索出適合自己的格鬥風格。 是總是全力以赴的寶可夢。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ボカボカなぐる", "zh-tw": "叩叩打擊"}, "damage": "10+", "cost": ["Void"], "effect": {"ja": "ウラが出るまでコインを投げ、オモテの数×30ダメージ追加。", "zh-tw": "擲硬幣直到出現反面，增加正面出現的次數×30點傷害。"}}],

	weaknesses: [{"type": "Psychic", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 0,
	regulationMark: "I",
	rarity: "Common",
	dexId: [236],

	thirdParty: {
		cardmarket: 840314,
		tcgplayer: 647132,
	},
};

export default card;