import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ヒバニー",
		"zh-tw": "炎兔兒",
	},

	illustrator: "svlt",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: {
		ja: "全身が 温まることで 本来の パワーを 発揮できる。 そのため 準備運動を する。",
		"zh-tw": "當全身的溫度提升後， 就會發揮出真正的力量， 因此會為此做熱身運動。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "けりつける", "zh-tw": "踹"}, "damage": 30, "cost": ["Colorless"], "effect": {"ja": "コインを1回投げウラなら、このワザは失敗。", "zh-tw": "擲1次硬幣若為反面，則這個招式失敗。"}}],

	weaknesses: [{"type": "Water", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [813],

	thirdParty: {
		cardmarket: 840164,
		tcgplayer: 647124,
	},
};

export default card;