import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "マーシャドー",
		"zh-tw": "瑪夏多",
	},

	illustrator: "Tomomi Ozaki",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: {
		ja: "あらゆる 影の 中に 潜りこむ 能力を もっているため 長い あいだ 誰にも 見つからなかった。",
		"zh-tw": "擁有潛入一切影子裡的能力， 所以在很長一段時間裡 都沒有任何人發現牠。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "シャドーソバット", "zh-tw": "暗影側踢"}, "damage": 60, "cost": ["Fighting", "Fighting"], "effect": {"ja": "このワザのダメージで、相手のポケモンがきぜつしたなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。", "zh-tw": "若對手的寶可夢因這個招式的傷害而【昏厥】了，則在下個對手的回合，這隻寶可夢不會受到招式的傷害與效果的影響。"}}],

	weaknesses: [{"type": "Psychic", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [802],

	thirdParty: {
		cardmarket: 840327,
		tcgplayer: 647141,
	},
};

export default card;