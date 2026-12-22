import { Card } from '../../../interfaces'
import Set from '../Dragon Frontiers'

const card: Card = {
	name: {
		en: "Scramble Energy",
		fr: "Énergie codée",
		de: "Misch-Energie"
	},

	illustrator: "Takumi Akabane",
	rarity: "Uncommon",
	category: "Energy",
	set: Set,
	energyType: "Special",

	effect: {
		en: "Scramble Energy can be attached only to an Evolved Pokémon (excluding Pokémon-ex). Scramble Energy provides Colorless Energy. While in play, if you have more Prize cards left than your opponent, Scramble Energy provides every type of Energy but provides only 3 in any combination at a time. If the Pokémon Scramble Energy is attached to isn't an Evolved Pokémon (or evolves into Pokémon-ex), discard Scramble Energy.",
		de: "Misch-Energie kann nur an ein entwickeltes Pokémon (außer Pokémon-ex) angelegt werden. Misch-Energie liefert -Energie. Während Misch-Energie im Spiel ist und du mehr Preise übrig hast als dein Gegner, zählt sie als jeder beliebige Energietyp, spendet aber 3 Energien in beliebiger Kombination auf einmal. Handelt es sich bei dem Pokémon, an dem Misch-Energie angelegt ist, nicht mehr um ein entwickeltes Pokémon (oder entwickelt es sich in ein Pokémon-ex), dann lege Misch-Energie auf deinen Ablagestapel.",
		fr: "Énergie codée ne peut être attachée qu'à un Pokémon Évolué (Pokémon-ex exclus). Énergie codée fournit une Énergie Incolore. Lorsqu'elle est en jeu, s'il vous reste plus de cartes Récompense que votre adversaire, Énergie codée fournit tous les types d'Énergie mais seulement 3 de n'importe quelle combinaison à la fois. Si le Pokémon auquel Énergie codée est attachée n'est pas un Pokémon Évolué (ou un Pokémon qui évolue en Pokémon-ex), défaussez -la.",
	},

	thirdParty: {
		cardmarket: 277294,
		tcgplayer: 88989
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 88989,
				cardtrader: 115711
			}
		},
		{
			type: "normal",
			stamp: ["set-logo"]
		},
		{
			type: "normal",
			stamp: ["akira-miyazaki"]
		},
		{
			type: "normal",
			stamp: ["dylan-lefavour"]
		},
		{
			type: "normal",
			stamp: ["dylan-lefavour"]
		},
		{
			type: "reverse",
			thirdParty: {
				tcgplayer: 88989,
				cardtrader: 115711
			}
		}
	]
}

export default card
