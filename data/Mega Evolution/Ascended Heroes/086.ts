import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Mismagius",
		fr: "Magirêve",
		es: "Mismagius",
		'es-mx': "Mismagius",
		de: "Traunmagil",
		it: "Mismagius",
		pt: "Mismagius"
	},

	evolveFrom: {
		en: "Misdreavus",
		fr: "Feuforêve",
		es: "Misdreavus",
		'es-mx': "Misdreavus",
		de: "Traunfugil",
		it: "Misdreavus",
		pt: "Misdreavus",
	},

	illustrator: "nisimono",
	rarity: "Rare",
	category: "Pokemon",
	dexId: [429],
	hp: 110,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		cost: ["Psychic", "Colorless"],

		name: {
			en: "Assassin's Magic",
			fr: "Magie Assassine",
			es: "Magia del Asesino",
			'es-mx': "Magia del Asesino",
			de: "Meuchelmagie",
			it: "Magia dell'Assassino",
			pt: "Magia do Assassino"
		},

		effect: {
			en: "If your opponent's Active Pokémon is affected by a Special Condition, place 6 damage counters on 1 of your opponent's Benched Pokémon.",
			fr: "Si le Pokémon Actif de votre adversaire est affecté par un État Spécial, placez 6 marqueurs de dégâts sur l'un des Pokémon de Banc de votre adversaire.",
			es: "Si el Pokémon Activo de tu rival se ve afectado por una Condición Especial, pon 6 contadores de daño en uno de los Pokémon en Banca de tu rival.",
			'es-mx': "Si el Pokémon Activo de tu rival se ve afectado por alguna Condición Especial, pon 6 contadores de daño en 1 de los Pokémon en Banca de tu rival.",
			de: "Wenn das Aktive Pokémon deines Gegners von einem Speziellen Zustand betroffen ist, lege 6 Schadensmarken auf 1 Pokémon auf der Bank deines Gegners.",
			it: "Se il Pokémon attivo del tuo avversario è influenzato da una condizione speciale, metti sei segnalini danno su uno dei Pokémon nella panchina del tuo avversario.",
			pt: "Se o Pokémon Ativo do seu oponente estiver afetado por uma Condição Especial, coloque 6 contadores de dano em 1 dos Pokémon no Banco do seu oponente."
		},

		damage: 60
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
		en: "Its cries sound like incantations to torment the foe. It appears where you least expect it.",
		fr: "Ce Pokémon tourmente ses ennemis avec son cri semblable à une incantation. Il apparaît toujours là où l'on s'y attend le moins.",
		de: "Sein bizarrer, bannfluchartiger Ruf quält seine Gegner. Es verschwindet so plötzlich, wie es auftaucht."
	},

	variants: [
	{
		type: "holo",
		thirdParty: {
			cardmarket: 869697,
			tcgplayer: 675898,
			cardtrader: 370724
		}
	},
	{
		type: "normal",
		stamp: ["player-rewards-program"],
		thirdParty: {
			cardmarket: 894173,
			tcgplayer: 704442
		}
	},
	{
		type: "reverse",
		foil: "duskball",
		thirdParty: {
			cardmarket: 870270,
			tcgplayer: 676919,
			cardtrader: 371010
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870269,
			tcgplayer: 677059,
			cardtrader: 371151
		}
	},
],
}

export default card
