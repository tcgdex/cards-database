import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "キュウコン",
		"zh-tw": "九尾",
	},

	illustrator: "satoma",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: {
		ja: "９本の 尻尾には それぞれ 違う 神秘的な 力が 秘められている という 話だ。",
		"zh-tw": "傳聞牠的９根尾巴， 每一根都蘊藏著 不同的神秘力量。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "あやかしへんげ", "zh-tw": "靈怪變化"}, "cost": ["Colorless"], "effect": {"ja": "自分の山札を上から1枚トラッシュし、そのカードがサポートなら、その効果を、このワザの効果として使う。", "zh-tw": "將自己的牌庫上方1張卡丟棄，若那張卡為支援者卡，則將那個效果作為這個招式的效果使用。"}}, {"name": {"ja": "かえん", "zh-tw": "烈焰"}, "damage": 60, "cost": ["Fire", "Colorless"]}],

	weaknesses: [{"type": "Water", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "ロコン",
		"zh-tw": "六尾",
	},

	retreat: 1,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [38],

	thirdParty: {
		cardmarket: 840160,
		tcgplayer: 647120,
	},
};

export default card;