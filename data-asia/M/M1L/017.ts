import { Card } from "../../../interfaces";
import Set from "../M1L";

const card: Card = {
	set: Set,
	name: {
		ja: "エースバーン",
		"zh-tw": "閃焰王牌",
	},

	illustrator: "REND",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],

	description: {
		ja: "熱くなりやすい 性格だが 信頼する トレーナーが いると 隙のない 戦い方を みせる。",
		"zh-tw": "雖然擁有容易亢奮的性格， 但只要有牠信任的訓練家在， 就能展現出毫無破綻的戰鬥方式。",
	},

	stage: "Stage2",

	abilities: [{"type": "Ability", "name": {"ja": "しゅんぱつりょく", "zh-tw": "瞬間爆發力"}, "effect": {"ja": "対戦準備でポケモンをバトル場に出すとき、このカードが手札にあるなら、ウラにしてバトル場に出してよい。", "zh-tw": "進行對戰準備將寶可夢放置於戰鬥場上時，若手牌有這張卡，則可將這張卡反面朝上放置於戰鬥場。"}}],

	attacks: [{"name": {"ja": "フレアターボ", "zh-tw": "閃焰渦輪"}, "damage": 50, "cost": ["Colorless"], "effect": {"ja": "自分の山札から基本エネルギーを3枚まで選び、ベンチポケモンに好きなようにつける。そして山札を切る。", "zh-tw": "從自己的牌庫選擇最多3張基本能量卡，以任意方式附於備戰寶可夢身上。並且重洗牌庫。"}}],

	weaknesses: [{"type": "Water", "value": "x2"}],
	resistances: [],

	variants: [{"type": "holo"}],

	evolveFrom: {
		ja: "ラビフット",
		"zh-tw": "騰蹴小將",
	},

	retreat: 0,
	regulationMark: "I",
	rarity: "Rare",
	dexId: [815],

	thirdParty: {
		cardmarket: 840308,
		tcgplayer: 647126,
	},
};

export default card;