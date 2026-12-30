import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Snorunt",
		fr: "Stalgamin",
		es: "Snorunt",
		'es-mx': "Snorunt",
		de: "Schneppke",
		it: "Snorunt",
		pt: "Snorunt"
	},

	illustrator: "Wintr Wandr",
	rarity: "Common",
	category: "Pokemon",
	dexId: [361],
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		cost: ["Water"],

		name: {
			en: "Chilly",
			fr: "Glacial",
			es: "Fresquito",
			'es-mx': "Frialdad",
			de: "Frösteln",
			it: "Addiaccio",
			pt: "Frio"
		},

		damage: 10
	}],

	weaknesses: [
		{
			type: "Metal",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "In some snowy lands, certain folklore says a house will prosper if a Snorunt lives there.",
		fr: "D'après une légende des régions enneigées, il apporte la prospérité aux habitants des demeures dans lesquelles il s'installe.",
		de: "In schneereichen Gebieten erzählt man sich, dass Reichtum in Häuser einziehe, in denen sich Schneppke niederlassen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869657,
			tcgplayer: 675858,
			cardtrader: 370684
		}
	},
	{
		type: "reverse",
		foil: "loveball",
		thirdParty: {
			cardmarket: 870212,
			tcgplayer: 676890,
			cardtrader: 370980
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870211,
			tcgplayer: 677030,
			cardtrader: 371121
		}
	},
],
}

export default card
