import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Kirlia",
		fr: "Kirlia",
		es: "Kirlia",
		'es-mx': "Kirlia",
		de: "Kirlia",
		it: "Kirlia",
		pt: "Kirlia"
	},

	evolveFrom: {
		en: "Ralts",
		fr: "Tarsal",
		es: "Ralts",
		'es-mx': "Ralts",
		de: "Trasla",
		it: "Ralts",
		pt: "Ralts",
	},

	illustrator: "satoma",
	rarity: "Common",
	category: "Pokemon",
	dexId: [281],
	hp: 100,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		cost: ["Psychic"],

		name: {
			en: "Call Sign",
			fr: "Signe d'Appel",
			es: "Señal de Llamada",
			'es-mx': "Señal de Llamado",
			de: "Rufzeichen",
			it: "Chiamata",
			pt: "Sinal de Chamada"
		},

		effect: {
			en: "Search your deck for up to 3 Pokémon, reveal them, and put them into your hand. Then, shuffle your deck.",
			fr: "Cherchez dans votre deck jusqu'à 3 Pokémon, montrez-les, puis ajoutez-les à votre main. Mélangez ensuite votre deck.",
			es: "Busca en tu baraja hasta 3 Pokémon, enséñalos y ponlos en tu mano. Después, baraja las cartas de tu baraja.",
			'es-mx': "Busca en tu mazo hasta 3 Pokémon, muéstralos y ponlos en tu mano. Después, baraja tu mazo.",
			de: "Durchsuche dein Deck nach bis zu 3 Pokémon, zeige sie deinem Gegner und nimm sie auf deine Hand. Mische anschließend dein Deck.",
			it: "Cerca nel tuo mazzo fino a tre Pokémon, mostrali e aggiungili alle carte che hai in mano. Poi rimischia il tuo mazzo.",
			pt: "Procure por até 3 Pokémon no seu baralho, revele-os e coloque-os na sua mão. Em seguida, embaralhe o seu baralho."
		}
	}, {
		cost: ["Psychic"],

		name: {
			en: "Psyshot",
			fr: "Piqûre Psy",
			es: "Disparo Psi",
			'es-mx': "Psicodisparo",
			de: "Psychoschuss",
			it: "Psicosparo",
			pt: "Tiro Psíquico"
		},

		damage: 30
	}],

	weaknesses: [
		{
			type: "Darkness",
			value: "×2",
		},
	],
	resistances: [
		{
			type: "Fighting",
			value: "-30",
		},
	],
	retreat: 1,
	regulationMark: "I",

	description: {
		en: "It has a psychic power that enables it to distort the space around it and see into the future.",
		fr: "Grâce à ses pouvoirs psychiques, il peut distordre l'espace-temps et ainsi voir l'avenir.",
		de: "Seine Psycho-Kräfte erlauben es ihm, den Raum um sich selbst zu verformen und so in die Zukunft zu sehen."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869699,
			tcgplayer: 675900,
			cardtrader: 370726
		}
	},
	{
		type: "reverse",
		foil: "loveball",
		thirdParty: {
			cardmarket: 870274,
			tcgplayer: 676921,
			cardtrader: 371012
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870273,
			tcgplayer: 677061,
			cardtrader: 371153
		}
	},
],
}

export default card
