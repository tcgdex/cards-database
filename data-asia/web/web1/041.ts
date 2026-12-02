import { Card } from "../../../interfaces"
import Set from "../web1"

const card: Card = {
	set: Set,
	name: {
		ja: "わるいフシギバナ",
	},

	rarity: "Holo Rare",
	category: "Pokemon",
	dexId: [3],
	hp: 70,
	types: ["Grass"],
	stage: "Stage2",

	attacks: [
		{
			cost: ["Grass", "Grass", "Grass"],
			name: {
				ja: "恐ろしい花粉",
			},
			effect: {
				ja: "防御するポケモンは、ランダムに眠り、毒され、混乱し、毒され、麻痺して毒されています。",
			},
			damage: 30,
		},
	],

	retreat: 2,

	variants: [
		{
			type: "holo",
		},
		{
			type: "holo",
			stamp: ["1st edition"],
		},
	],
};

export default card
