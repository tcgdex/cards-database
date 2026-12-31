import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "グレッグル",
		"zh-tw": "不良蛙",
	},

	illustrator: "matazo",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: {
		ja: "毒袋を ふくらませて 鳴らし あたりに 不気味な 音を 響かせ 相手が ひるむと どくづきをする。",
		"zh-tw": "會鼓起毒囊鳴叫。 讓四周響起詭異的聲音， 等對手畏縮，便施以毒擊。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ひらてうち", "zh-tw": "掌擊"}, "damage": 20, "cost": ["Fighting"]}],

	weaknesses: [{"type": "Psychic", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [453],

	thirdParty: {
		cardmarket: 840321,
		tcgplayer: 647139,
	},
};

export default card;