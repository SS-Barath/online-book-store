'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('books', [
      {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        description: 'A story of the fabulously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan, set in the Jazz Age on Long Island.',
        price: 150.00,
        categoryId: 5,
        stock: 50,
        image: 'https://m.media-amazon.com/images/I/41IeBoxyqkL.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        description: 'The story of racial injustice and the loss of innocence in the American South, seen through the eyes of young Scout Finch.',
        price: 160.00,
        categoryId: 5,
        stock: 40,
        image: 'https://m.media-amazon.com/images/I/91SpClgnqDL._AC_UF1000,1000_QL80_.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: '1984',
        author: 'George Orwell',
        description: 'A dystopian novel set in a totalitarian society ruled by Big Brother, exploring themes of surveillance, repression, and manipulation.',
        price: 170.00,
        categoryId: 4,
        stock: 60,
        image: 'https://pictures.abebooks.com/isbn/9786057462220-us.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'The Hunger Games',
        author: 'Suzanne Collins',
        description: 'In a dystopian future, sixteen-year-old Katniss Everdeen volunteers to take her sister\'s place in a televised death match between children from each district.',
        price: 180,
        categoryId: 1,
        stock: 75,
        image: 'https://covers.shakespeareandcompany.com/97813390/9781339030609.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        description: 'Bilbo Baggins, a hobbit, embarks on an unexpected adventure with a group of dwarves to reclaim their homeland from the dragon Smaug.',
        price: 230,
        categoryId: 1,
        stock: 55,
        image: 'https://m.media-amazon.com/images/I/81uEDUfKBZL.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        description: 'A philosophical novel about a young Andalusian shepherd who dreams of finding a worldly treasure and embarks on a journey of self-discovery.',
        price: 260,
        categoryId: 8,
        stock: 45,
        image: 'https://m.media-amazon.com/images/I/617lxveUjYL.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: `Ender's Game`,
        author: 'Orson Scott Card',
        description: 'A gifted young boy is recruited to a military academy in space, where he is trained through increasingly difficult war games to become the commander who will lead humanity aganist an alien invasion.',
        price: 270,
        categoryId: 9,
        stock: 80,
        image: 'https://m.media-amazon.com/images/I/81c2Rdl-TXL._AC_UF1000,1000_QL80_.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Sapiens: A Brief History of Humankind',
        author: 'Yuval Noah Harari',
        description: 'A sweeping narrative of humanity\'s creation and evolution, exploring how biology and history have defined us.',
        price: 180,
        categoryId: 4,
        stock: 35,
        image: 'https://m.media-amazon.com/images/I/61i4k7DWNFL._AC_UF1000,1000_QL80_.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'The Da Vinci Code',
        author: 'Dan Brown',
        description: 'A symbologist uncovers a conspiracy involving the Holy Grail and a secret society while investigating a murder at the Louvre.',
        price: 250,
        categoryId: 2,
        stock: 30,
        image: 'https://m.media-amazon.com/images/I/71y4X5150dL._AC_UF1000,1000_QL80_.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Think and Grow Rich',
        author: 'Napoleon Hill',
        description: 'A classic personal development book outlining 13 principles for achieving success through mindset, desire, and persistence.',
        price: 290,
        categoryId: 3,
        stock: 65,
        image: 'https://m.media-amazon.com/images/I/61IxJuRI39L._SL1000_.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('books', null, {});
  }
};