import { Card } from "../../../interfaces"
import Set from "../Ascended Heroes"

const card: Card = {
	set: Set,

	name: {
		en: "Team Rocket's Mimikyu",
		fr: "Mimiqui de la Team Rocket",
		es: "Mimikyu del Team Rocket",
		'es-mx': "Mimikyu del Equipo Rocket",
		de: "Team Rockets Mimigma",
		it: "Mimikyu del Team Rocket",
		pt: "Mimikyu da Equipe Rocket"
	},

	illustrator: "DOM",
	rarity: "Uncommon",
	category: "Pokemon",
	dexId: [778],
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		cost: ["Psychic", "Colorless"],

		name: {
			en: "Gemstone Mimicry",
			fr: "Gemme Mimique",
			es: "Mimetismo Gema",
			'es-mx': "Gema de Imitación",
			de: "Edelstein-Imitation",
			it: "Imitagemma",
			pt: "Mimetismo de Joias"
		},

		effect: {
			en: "Choose 1 of your opponent's Active Tera Pokémon's attacks and use it as this attack.",
			fr: "Choisissez l'une des attaques du Pokémon Téracristal Actif de votre adversaire et utilisez-la en tant que cette attaque.",
			es: "Elige uno de los ataques del Pokémon Teracristal Activo de tu rival y úsalo para este ataque.",
			'es-mx': "Elige 1 de los ataques del Pokémon Teracristal Activo de tu rival y úsalo como este ataque.",
			de: "Wähle 1 Attacke des Aktiven Terakristall-Pokémon deines Gegners und setze sie als diese Attacke ein.",
			it: "Scegli un attacco del Pokémon Teracristal attivo del tuo avversario e usalo al posto di questo attacco.",
			pt: "Escolha 1 dos ataques do Pokémon Tera Ativo do seu oponente e use-o como este ataque."
		}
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
	retreat: 0,
	regulationMark: "I",

	description: {
		en: "This Pokémon lives in dark places untouched by sunlight. When it appears before humans, it hides itself under a cloth that resembles a Pikachu.",
		fr: "Il vit dans les lieux sombres, à l'abri du soleil. Lorsqu'il se montre, il dissimule tout son corps sous un déguisement qui rappelle Pikachu.",
		de: "Es lebt an dunklen Orten ohne Sonnenlicht. Menschen zeigt es sich nur, wenn es mit einem Lumpen bedeckt ist, der aussieht wie ein Pikachu."
	},

	variants: [
	{
		type: "normal",
		thirdParty: {
			cardmarket: 869708,
			tcgplayer: 675909,
			cardtrader: 370735
		}
	},
	{
		type: "reverse",
		foil: "energy",
		thirdParty: {
			cardmarket: 870289,
			tcgplayer: 677069,
			cardtrader: 371161
		}
	},
	{
		type: "reverse",
		foil: "team-rocket",
		thirdParty: {
			cardmarket: 870290,
			tcgplayer: 676929,
			cardtrader: 371020
		}
	},
],
}

export default card
