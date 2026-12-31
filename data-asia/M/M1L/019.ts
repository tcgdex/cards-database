import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "コレクレー",
		"zh-tw": "索財靈",
	},

	illustrator: "Takeshi Nakamura",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: {
		ja: "およそ１５００年前 宝箱の中で 生まれた。 宝を 盗む 不埒者の 生気を 吸い取る。",
		"zh-tw": "約１５００年前出生在寶箱裡。 如果有惡棍打算偷走寶藏， 就會被牠吸走精氣。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ビンタ", "zh-tw": "巴掌"}, "damage": 10, "cost": ["Colorless"]}],

	weaknesses: [{"type": "Darkness", "value": "x2"}],
	resistances: [{"type": "Fighting", "value": "-30"}],

	variants: [{"type": "normal"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Common",
	dexId: [999],

	thirdParty: {
		cardmarket: 840310,
		tcgplayer: 647128,
	},
};

export default card;