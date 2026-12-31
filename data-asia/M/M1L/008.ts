import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "コノハナ",
		"zh-tw": "長鼻葉",
	},

	illustrator: "takashi shiraishi",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: {
		ja: "森の奥で ひっそりと 暮らす。 縄張りに 入り込んだ 相手に 草笛の 音色で 警告する。",
		"zh-tw": "在森林深處靜靜地生活。 會以草笛聲來警告 踏進自己地盤的對手。",
	},

	stage: "Stage1",

	attacks: [{"name": {"ja": "はたく", "zh-tw": "拍擊"}, "damage": 30, "cost": ["Grass"]}, {"name": {"ja": "けたぐり", "zh-tw": "踢倒"}, "damage": 50, "cost": ["Grass", "Colorless"]}],

	weaknesses: [{"type": "Fire", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	evolveFrom: {
		ja: "タネボー",
		"zh-tw": "橡實果",
	},

	retreat: 2,
	regulationMark: "I",
	rarity: "Common",
	dexId: [274],

	thirdParty: {
		cardmarket: 840157,
		tcgplayer: 647117,
	},
};

export default card;