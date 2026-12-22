import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	description: {
		en: "It's said that Hydreigon grew ferocious because people in times long past loathed it, considering it to be evil incarnate and attacking it relentlessly.",
		fr: "Il serait devenu brutal à cause des êtres humains, qui le considéraient jadis comme le mal incarné et s'en prenaient sans cesse à lui."
	},

	name: {
		en: "Hydreigon",
		fr: "Trioxhydre",
		de: "Trikephalo",
		es: "Hydreigon",
		it: "Hydreigon",
		'es-mx': "Hydreigon",
		pt: "Hydreigon"
	},

	illustrator: "Ryuta Fuse",
	rarity: "Common",
	category: "Pokemon",
	dexId: [635],
	hp: 170,
	types: ["Darkness"],
	stage: "Stage2",

	attacks: [{
		name: {
			en: "Three-Headed Bite",
			fr: "Morsure à Trois Têtes",
			de: "Dreiköpfiger Biss",
			es: "Mordisco Tritesta",
			it: "Morso Tricefalo",
			'es-mx': "Mordida Tricéfala",
			pt: "Mordida Tricéfala"
		},

		effect: {
			en: "Flip 3 coins. For each heads, discard an Energy from your opponent's Active Pokémon.",
			fr: "Lancez 3 pièces. Pour chaque côté face, défaussez une Énergie du Pokémon Actif de votre adversaire.",
			de: "Wirf 3 Münzen. Lege pro Kopf 1 Energie vom Aktiven Pokémon deines Gegners auf seinen Ablagestapel.",
			es: "Lanza 3 monedas. Por cada cara, descarta 1 Energía del Pokémon Activo de tu rival.",
			it: "Lancia tre volte una moneta. Ogni volta che esce testa, scarta un'Energia dal Pokémon attivo del tuo avversario.",
			'es-mx': "Lanza 3 monedas. Por cada cara, descarta 1 Energía del Pokémon Activo de tu rival.",
			pt: "Jogue 3 moedas. Para cada cara, descarte uma Energia do Pokémon Ativo do seu oponente."
		},

		cost: ["Darkness"]
	}, {
		name: {
			en: "Pitch-Black Fangs",
			fr: "Crocs Nuit Noire",
			de: "Pechschwarze Fänge",
			es: "Colmillos Azabaches",
			it: "Zanne Buiopesto",
			'es-mx': "Colmillos Umbríos",
			pt: "Presas do Breu"
		},

		damage: 140,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "J",
	evolveFrom: {
		en: "Zweilous",
		de: "Duodino",
		fr: "Diamat",
		it: "Zweilous",
		es: "Zweilous",
		pt: "Zweilous"
	},
	variants: [
		{
			type: "normal",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 907706,
				tcgplayer: 716492,
				cardtrader: 406760
			}
		}
	],
}

export default card
