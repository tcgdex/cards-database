import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "コジオ",
		"zh-tw": "鹽石寶",
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: {
		ja: "地底の 岩塩層で 生まれた。 貴重な 塩を 分けてくれるため 昔は とくに 大事にされた。",
		"zh-tw": "出生在地底的岩鹽層。 會願意分享貴重的鹽巴， 因此在過去更是受到重視。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ぶつかる", "zh-tw": "衝撞"}, "damage": 10, "cost": ["Colorless"]}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Common",
	dexId: [932],

	thirdParty: {
		cardmarket: 840329,
		tcgplayer: 647143,
	},
};

export default card;