import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Erika's Gloom",
		fr: "Ortide d'Erika",
		es: "Gloom de Erika",
		'es-mx': "Gloom de Erika",
		de: "Erikas Duflor",
		it: "Gloom di Erika",
		pt: "Gloom da Érica"
	},

	evolveFrom: {
		en: "Erika's Oddish",
		fr: "Mystherbe d'Erika",
		es: "Oddish de Erika",
		'es-mx': "Oddish de Erika",
		de: "Erikas Myrapla",
		it: "Oddish di Erika",
		pt: "Oddish da Érica",
	},

	illustrator: "MARINA Chikazawa",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [44],
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		cost: ["Grass", "Colorless"],

		name: {
			en: "Poison Spray",
			fr: "Pulvérisation Toxique",
			es: "Aerosol Venenoso",
			'es-mx': "Aerosol Venenoso",
			de: "Giftspray",
			it: "Spruzzo Velenoso",
			pt: "Spray de Veneno"
		},

		effect: {
			en: "Your opponent's Active Pokémon is now Poisoned.",
			fr: "Le Pokémon Actif de votre adversaire est maintenant Empoisonné.",
			es: "El Pokémon Activo de tu rival pasa a estar Envenenado.",
			'es-mx': "El Pokémon Activo de tu rival ahora está Envenenado.",
			de: "Das Aktive Pokémon deines Gegners ist jetzt vergiftet.",
			it: "Il Pokémon attivo del tuo avversario viene avvelenato.",
			pt: "O Pokémon Ativo do seu oponente agora está Envenenado."
		},

		damage: 50
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 1,
	regulationMark: "J",

	description: {
		en: "It secretes a sticky, drool-like nectar. Though sweet, it smells too repulsive to get very close.",
		fr: "Il sécrète un nectar gluant, semblable à de la bave. Ce nectar est sucré, mais sent bien trop mauvais pour qu'on puisse s'en approcher.",
		de: "Es scheidet klebrigen, speichelähnlichen Nektar aus. Obwohl dieser sehr süß ist, stinkt er so schlimm, dass man sich ihm nicht nähern kann."
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 869613,
				tcgplayer: 675814,
				cardtrader: 370641
			}
		},
		{
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 870138,
				tcgplayer: 676853,
				cardtrader: 370943
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870137,
				tcgplayer: 676993,
				cardtrader: 371084
			}
		},
	],
}

export default card
