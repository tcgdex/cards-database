import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "クスネ",
		"zh-tw": "偷兒狐",
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: {
		ja: "用心深く ずる賢い。  エサを 盗むと しっぽで  足跡を 消しながら 逃げるのだ。",
		"zh-tw": "性情謹慎且狡猾。 在偷盜食物逃走的時候 會用尾巴擦掉自己的足跡。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "やみのキバ", "zh-tw": "暗之牙"}, "damage": 20, "cost": ["Darkness"]}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Common",
	dexId: [827],

	thirdParty: {
		cardmarket: 840336,
		tcgplayer: 647150,
	},
};

export default card;