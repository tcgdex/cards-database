import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ミカルゲ",
		"zh-tw": "花岩怪",
	},

	illustrator: "IKEDA Saki",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: {
		ja: "いつも 悪さばかり していたら 不思議な 術で 本体を 要石に 縛りつけられた。",
		"zh-tw": "總是作惡多端， 不料有一天本體被 神奇法術綁縛到了楔石上。",
	},

	stage: "Basic",

	abilities: [{"type": "Ability", "name": {"ja": "うらみのうず", "zh-tw": "怨恨旋渦"}, "effect": {"ja": "このポケモンがいるかぎり、自分のバトル場のポケモンが、相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを1個のせる。", "zh-tw": "只要這隻寶可夢在場上，自己戰鬥場的【惡】寶可夢受到對手的寶可夢招式的傷害時，在使用招式的寶可夢身上放置1個傷害指示物。"}}],

	attacks: [{"name": {"ja": "やまくずし", "zh-tw": "崩山"}, "damage": 10, "cost": ["Darkness"], "effect": {"ja": "相手の山札を上から1枚トラッシュする。", "zh-tw": "將對手的牌庫上方1張卡丟棄。"}}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	retreat: 1,
	regulationMark: "I",
	rarity: "Illustration rare",
	dexId: [442],

	thirdParty: {
		cardmarket: 840366,
		tcgplayer: 647180,
	},
};

export default card;