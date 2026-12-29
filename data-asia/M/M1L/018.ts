import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "ヘイガニ",
		"zh-tw": "龍蝦小兵",
	},

	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: {
		ja: "外国から やってきた。 汚れた 川でも どんどん 増えていく 強い 生命力の 持ち主。",
		"zh-tw": "來自外國，有著頑強生命力 的寶可夢。即使河水很髒， 也能接連不斷地繁衍後代。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "はさむ", "zh-tw": "夾住"}, "damage": 10, "cost": ["Colorless"]}, {"name": {"ja": "とっしん", "zh-tw": "猛撞"}, "damage": 30, "cost": ["Colorless", "Colorless"], "effect": {"ja": "このポケモンにも10ダメージ。", "zh-tw": "這隻寶可夢也受到10點傷害。"}}],

	weaknesses: [{"type": "Lightning", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Common",
	dexId: [341],

	thirdParty: {
		cardmarket: 840309,
		tcgplayer: 647127,
	},
};

export default card;