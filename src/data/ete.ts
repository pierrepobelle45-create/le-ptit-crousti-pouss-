export type EteItem = {
  name: string
  price: number
  ingredients: string
  highlight?: string[]
  terroir?: boolean
  featured?: boolean
}

export const pizzasEte: EteItem[] = [
  {
    name: 'Italienne',
    price: 16.5,
    ingredients:
      'sauce tomate, mozzarella, tomates cerises, salade, jambon cru, burrata, feuilles de basilic frais ciselées',
    highlight: ['burrata', 'jambon cru'],
  },
  {
    name: 'Burrata & carpaccio de truffe',
    price: 20.5,
    ingredients:
      'sauce tomate, mozzarella, tomates cerises, salade, jambon cru, burrata, carpaccio de truffe',
    highlight: ['burrata', 'carpaccio de truffe'],
  },
  {
    name: "Végétarienne d'été",
    price: 17,
    ingredients:
      'sauce tomate, mozzarella, poivrons grillés, tomates séchées, champignons frais, carpaccio de truffe',
    highlight: ['carpaccio de truffe'],
  },
  {
    name: "Spécial d'été",
    price: 16.5,
    ingredients:
      'sauce tomate, mozzarella, poivrons grillés, oignons, tomates séchées, burrata, sauce fruit de la passion, parmesan',
    highlight: ['burrata', 'sauce fruit de la passion'],
  },
  {
    name: 'Bufala',
    price: 16.5,
    ingredients:
      'sauce tomate, mozzarella, tomates cerises, salade, bufala, jambon cru, feuilles de basilic frais ciselées',
    highlight: ['bufala', 'jambon cru'],
    featured: true,
  },
  {
    name: 'Comtoise',
    price: 16,
    ingredients:
      'sauce tomate, mozzarella, salade, jambon fumé du Haut-Doubs, fines tranches de comté',
    highlight: ['jambon fumé du Haut-Doubs', 'comté'],
    terroir: true,
  },
]

export const saladesEte: EteItem[] = [
  {
    name: 'Salade à la burrata, sauce pesto',
    price: 11,
    ingredients: 'mélange de salade, assortiment de tomates, burrata, sauce pesto',
    highlight: ['burrata', 'sauce pesto'],
  },
  {
    name: 'Burrata, crème balsamique',
    price: 11,
    ingredients: 'mélange de salade, assortiment de tomates, burrata, crème balsamique',
    highlight: ['burrata', 'crème balsamique'],
  },
  {
    name: 'Salade de chèvre chaud',
    price: 10.5,
    ingredients:
      'salade verte, croûtons dorés, tomates cerises, lardons grillés, chèvre chaud, vinaigrette maison',
    highlight: ['chèvre chaud'],
  },
  {
    name: 'Salade de poulet grillé',
    price: 10.5,
    ingredients:
      'salade, tomates cerises, oignons, poivrons, filet de poulet grillé, sauce salade maison',
    highlight: ['filet de poulet grillé'],
  },
]

export const eteNote =
  "Carte de saison, en plus de la carte habituelle. Produits frais : demandez la dispo au téléphone."
