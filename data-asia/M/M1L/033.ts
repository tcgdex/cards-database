import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "イシヘンジン",
		"zh-tw": "巨石丁",
	},

	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: {
		ja: "体の 岩石の 成分は 生息地から 遠く 離れた 土地の 岩盤と 一致した。",
		"zh-tw": "在距離牠棲息地很遠 的地方，有岩盤和牠 身體的岩石成分一致。",
	},

	stage: "Basic",

	attacks: [{"name": {"ja": "ストーンキック", "zh-tw": "岩石踢"}, "damage": 20, "cost": ["Fighting"], "effect": {"ja": "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］", "zh-tw": "對手的1隻備戰寶可夢也受到20點傷害。[在備戰區不計算弱點・抵抗力。]"}}, {"name": {"ja": "そこぢから", "zh-tw": "潛力"}, "damage": 140, "cost": ["Fighting", "Fighting", "Colorless"], "effect": {"ja": "次の自分の番、このポケモンはワザが使えない。", "zh-tw": "在下個自己的回合，這隻寶可夢無法使用招式。"}}],

	weaknesses: [{"type": "Grass", "value": "x2"}],
	resistances: [],

	variants: [{"type": "normal"}],

	retreat: 2,
	regulationMark: "I",
	rarity: "Uncommon",
	dexId: [874],

	thirdParty: {
		cardmarket: 840328,
		tcgplayer: 647142,
	},
};

export default card;