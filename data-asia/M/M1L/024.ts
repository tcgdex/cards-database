import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "マクノシタ",
		"zh-tw": "幕下力士",
	},

	illustrator: "Jerky",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: {
		ja: "厳しい 稽古を 繰り返して 強くなる。 どんな 攻撃にも 耐える 根性の ポケモン。",
		"zh-tw": "會在不斷的嚴格訓練中逐漸變強。 能夠承受任何攻擊， 是很有毅力的寶可夢。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "どつく", "zh-tw": "推擊"}, "damage": 10, "cost": ["Fighting"]}, {"name": {"ja": "がちんこ", "zh-tw": "正面對決"}, "damage": 30, "cost": ["Fighting", "Fighting"]}],

	weaknesses: [{"type": "Psychic", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Common",
	dexId: [296],

	thirdParty: {
		cardmarket: 840315,
		tcgplayer: 647133,
	},
};

export default card;