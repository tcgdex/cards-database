import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Erika's Victreebel",
		fr: "Empiflor d'Erika",
		es: "Victreebel de Erika",
		'es-mx': "Victreebel de Erika",
		de: "Erikas Sarzenia",
		it: "Victreebel di Erika",
		pt: "Victreebel da Érica"
	},

	evolveFrom: {
		en: "Erika's Weepinbell",
		fr: "Boustiflor d'Erika",
		es: "Weepinbell de Erika",
		'es-mx': "Weepinbell de Erika",
		de: "Erikas Ultrigaria",
		it: "Weepinbell di Erika",
		pt: "Weepinbell da Érica",
	},

	illustrator: "takashi shiraishi",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [71],
	hp: 150,
	types: ["Grass"],
	stage: "Stage2",

	attacks: [{
		cost: ["Grass", "Colorless"],

		name: {
			en: "Flower Garden Rondo",
			fr: "Rondo Jardin Fleuri",
			es: "Rondó Jardín de Flores",
			'es-mx': "Rondó de Jardín Floral",
			de: "Blumengartenrondo",
			it: "Rondò Giardino Fiorito",
			pt: "Cântico do Jardim Florido"
		},

		effect: {
			en: "This attack does 40 damage for each of your Erika's Pokémon in play.",
			fr: "Cette attaque inflige 40 dégâts pour chacun de vos Pokémon d'Erika en jeu.",
			es: "Este ataque hace 40 puntos de daño por cada uno de tus Pokémon de Erika en juego.",
			'es-mx': "Este ataque hace 40 puntos de daño por cada uno de tus Pokémon de Erika en juego.",
			de: "Diese Attacke fügt für jedes deiner Erikas Pokémon im Spiel 40 Schadenspunkte zu.",
			it: "Questo attacco infligge 40 danni per ciascuno dei tuoi Pokémon di Erika in gioco.",
			pt: "Este ataque causa 40 pontos de dano para cada um dos seus Pokémon da Érica em jogo."
		},

		damage: "40×"
	}, {
		cost: ["Grass", "Grass", "Colorless"],

		name: {
			en: "Solar Beam",
			fr: "Lance-Soleil",
			es: "Rayo Solar",
			'es-mx': "Rayo Solar",
			de: "Solarstrahl",
			it: "Solarraggio",
			pt: "Raio Solar"
		},

		damage: 130
	}],

	weaknesses: [
		{
			type: "Fire",
			value: "×2",
		},
	],
	retreat: 3,
	regulationMark: "J",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 869617,
				tcgplayer: 675818,
				cardtrader: 370645
			}
		},
		{
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 870144,
				tcgplayer: 676856,
				cardtrader: 370946
			}
		},
		{
			type: "reverse",
			foil: "energy",
			thirdParty: {
				cardmarket: 870143,
				tcgplayer: 676996,
				cardtrader: 371087
			}
		},
	],
}

export default card
