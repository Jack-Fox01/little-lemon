export const MENU = [
  {
    title: 'To start',
    items: [
      { name: 'Greek salad', price: 12.99, tags: ['Vegetarian'], text: 'Crisp lettuce, peppers, olives and Chicago-style feta, with garlic and rosemary croutons.' },
      { name: 'Bruschetta', price: 7.99, tags: ['Vegan'], text: 'Grilled bread rubbed with garlic, topped with tomato, basil, salt and olive oil.' },
      { name: 'Hummus and warm pita', price: 8.5, tags: ['Vegan'], text: 'Chickpeas whipped with tahini and lemon, finished with paprika.' },
      { name: 'Charred octopus', price: 15.5, tags: ['Gluten-free'], text: 'Slow-cooked, then grilled over high heat. Served with potato and capers.' },
    ],
  },
  {
    title: 'Mains',
    items: [
      { name: 'Grilled branzino', price: 27, tags: ['Gluten-free'], text: 'Whole fish with lemon, oregano and braised greens.' },
      { name: 'Lamb kofta', price: 22.5, tags: [], text: 'Spiced lamb skewers, minted yogurt, flatbread and pickled onion.' },
      { name: 'Lemon chicken', price: 21, tags: ['Gluten-free'], text: 'Half chicken roasted with lemon, garlic and potatoes.' },
      { name: 'Eggplant moussaka', price: 18.5, tags: ['Vegetarian'], text: 'Layers of eggplant, lentils and tomato under baked béchamel.' },
    ],
  },
  {
    title: 'Dessert',
    items: [
      { name: 'Lemon cake', price: 6.99, tags: ['Vegetarian'], text: 'From our grandmother’s recipe book, soaked in lemon syrup while still warm.' },
      { name: 'Pistachio baklava', price: 7.5, tags: ['Vegetarian'], text: 'Thin pastry, pistachios and honey.' },
    ],
  },
]
export const price = (n) => `$${n.toFixed(2)}`
