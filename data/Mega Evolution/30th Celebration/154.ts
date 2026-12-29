import { Card } from "../../../interfaces"
import Set from "../30th Celebration"

const card: Card = {
	set: Set,

	name: {
		en: "Gengar ex",
		fr: "Ectoplasma-ex",
		de: "Gengar-ex",
		es: "Gengar ex",
		it: "Gengar-ex",
		'es-mx': "Gengar ex",
		pt: "Gengar ex"
	},

	illustrator: "CHORISO",
	rarity: "Special illustration rare",
	category: "Pokemon",
	dexId: [94],

	cameoDexIds: [92, 93],

	hp: 280,
	types: ["Darkness"],
	stage: "Stage2",
	suffix: "ex",

	abilities: [{
		type: "Ability",

		name: {
			en: "Fainting Spell",
			fr: "Sort d'Évanouissement",
			de: "Ohnmachtsanfall",
			es: "Hechizo Desmayo",
			it: "Esaustoformula",
			'es-mx': "Hechizo Desvanecedor",
			pt: "Feitiço do Abatimento"
		},

		effect: {
			en: "If this Pokémon is Knocked Out by damage from an attack from your opponent's Pokémon, flip a coin. If heads, the Attacking Pokémon is Knocked Out.",
			fr: "Si ce Pokémon est mis K.O. par les dégâts d'une attaque de l'un des Pokémon de votre adversaire, lancez une pièce. Si c'est face, le Pokémon Attaquant est mis K.O.",
			de: "Wenn dieses Pokémon durch Schaden einer Attacke von Pokémon deines Gegners kampfunfähig wird, wirf 1 Münze. Bei Kopf ist das Angreifende Pokémon kampfunfähig.",
			es: "Si este Pokémon queda Fuera de Combate por el daño de un ataque de los Pokémon de tu rival, lanza 1 moneda. Si sale cara, el Pokémon Atacante queda Fuera de Combate.",
			it: "Se questo Pokémon viene messo KO dai danni inflitti da un attacco di un Pokémon del tuo avversario, lancia una moneta. Se esce testa, il Pokémon attaccante viene messo KO.",
			'es-mx': "Si este Pokémon queda Fuera de Combate por el daño de un ataque de los Pokémon de tu rival, lanza 1 moneda. Si sale cara, el Pokémon Atacante queda Fuera de Combate.",
			pt: "Se este Pokémon for Nocauteado pelo dano de um ataque dos Pokémon do seu oponente, jogue uma moeda. Se sair cara, o Pokémon Atacante será Nocauteado."
		}
	}],

	attacks: [{
		name: {
			en: "Chaotic Pain",
			fr: "Douleur Chaotique",
			de: "Chaosschmerz",
			es: "Daño Caótico",
			it: "Caos Funesto",
			'es-mx': "Daño Caótico",
			pt: "Dor Caótica"
		},

		effect: {
			en: "Place 13 damage counters on 1 of your opponent's Pokémon.",
			fr: "Placez 13 marqueurs de dégâts sur l'un des Pokémon de votre adversaire.",
			de: "Lege 13 Schadensmarken auf 1 Pokémon deines Gegners.",
			es: "Pon 13 contadores de daño en uno de los Pokémon de tu rival.",
			it: "Metti 13 segnalini danno su uno dei Pokémon del tuo avversario.",
			'es-mx': "Pon 13 contadores de daño en 1 de los Pokémon de tu rival.",
			pt: "Coloque 13 contadores de dano em 1 dos Pokémon do seu oponente."
		},

		cost: ["Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "J",
	evolveFrom: {
		en: "Haunter",
		de: "Alpollo",
		fr: "Spectrum",
		it: "Haunter",
		es: "Haunter",
		pt: "Haunter"
	},
	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: {
				cardmarket: 908355,
				tcgplayer: 717610,
				cardtrader: 406815
			}
		}
	],
}

export default card
