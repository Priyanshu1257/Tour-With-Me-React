const data = [
  {
    id: 1,
    name: "Golden Temple, Delhi",
    price: 50000,
    image: "https://plus.unsplash.com/premium_photo-1697730396642-7a338ffc2852?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    info: "A classic tour connecting India's historic capital with the City of Love and the Pink City. This journey is a perfect introduction to the country's rich history and cultural heritage, featuring iconic landmarks like the Taj Mahal, Amer Fort, and India Gate."
  },
  {
    id: 2,
    name: "Kerala Backwater Bliss, Alleppey",
    price: 35000,
    image: "https://images.unsplash.com/photo-1504461154005-31b435e687ed?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    info: "Experience tranquility on a houseboat cruise through the serene backwaters of Alleppey. Witness a unique ecosystem of lush paddy fields, coconut groves, and traditional village life, all while enjoying authentic Kerala cuisine."
  },
  {
    id: 3,
    name: "Himalayan Adventure, Uttarakhand",
    price: 75000,
    image: "https://images.unsplash.com/photo-1699972901575-a27de02f4916?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    info: "An exhilarating tour for thrill-seekers in the mighty Himalayas. This adventure includes trekking through stunning landscapes, river rafting in glacial waters, and discovering serene mountain villages with breathtaking views."
  },
  {
    id: 4,
    name: "Goa Beach Getaway",
    price: 25000,
    image: "https://images.unsplash.com/photo-1654070237934-186e3edfef25?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    info: "Relax and unwind on the vibrant beaches of Goa. Known for its lively nightlife, beautiful sunsets, and unique Portuguese heritage, Goa offers a perfect blend of relaxation and fun for all kinds of travelers."
  },
  {
    id: 5,
    name: "Rajasthan Desert Safari, Jaisalmer",
    price: 45000,
    image: "https://images.unsplash.com/photo-1670687174580-c003b4716959?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UmFqYXN0aGFuJTIwRGVzZXJ0JTIwU2FmYXJpJTJDJTIwSmFpc2FsbWVyfGVufDB8fDB8fHww",
    info: "Explore the vast Thar Desert on a thrilling camel or jeep safari. This tour offers a deep dive into the rich culture of Rajasthan, with traditional folk music, dance, and a spectacular star-gazing experience in the desert."
  },
  {
    id: 6,
    name: "Spiritual Varanasi",
    price: 30000,
    image: "https://images.unsplash.com/photo-1726266140487-39c194e3af48?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3Bpcml0dWFsJTIwVmFyYW5hc2l8ZW58MHx8MHx8fDA%3D",
    info: "Discover the spiritual heart of India in Varanasi, one of the world's oldest living cities. Witness the mesmerizing Ganga Aarti ceremony on the banks of the Ganges River and explore ancient temples and narrow, winding alleys."
  },
  {
    id: 7,
    name: "Mumbai City Life",
    price: 40000,
    image: "https://plus.unsplash.com/premium_photo-1727080902424-09c0089dacad?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8TXVtYmFpJTIwQ2l0eSUyMExpZmV8ZW58MHx8MHx8fDA%3D",
    info: "Experience the bustling energy of Mumbai, the financial and entertainment capital of India. Explore iconic landmarks like the Gateway of India, stroll along Marine Drive, and get a taste of the city’s vibrant street food culture."
  },
  {
    id: 8,
    name: "Andaman Islands Escape",
    price: 60000,
    image: "https://images.unsplash.com/photo-1586567078458-b5e499305b97?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEFuZGFtYW4lMjBJc2xhbmRzJTIwRXNjYXBlfGVufDB8fDB8fHww",
    info: "Unwind on the pristine beaches and in the crystal-clear waters of the Andaman Islands. This tropical paradise is perfect for snorkeling and scuba diving, offering a chance to explore vibrant coral reefs and diverse marine life."
  },
  {
    id: 9,
    name: "Darjeeling Tea Plantations",
    price: 55000,
    image: "https://plus.unsplash.com/premium_photo-1692049123825-8d43174c9c5c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGFyamVlbGluZyUyMFRlYSUyMFBsYW50YXRpb25zfGVufDB8fDB8fHww",
    info: "Journey through the scenic tea plantations of Darjeeling, a hill station famous for its aromatic tea. Enjoy panoramic views of the majestic Kanchenjunga peak and learn about the meticulous process of making world-renowned Darjeeling tea."
  },
  {
    id: 10,
    name: "Karnataka Temple Trail, Hampi and Belur",
    price: 52000,
    image: "https://images.unsplash.com/photo-1726501615020-c191eb696705?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8S2FybmF0YWthJTIwVGVtcGxlJTIwVHJhaWwlMkMlMjBIYW1waSUyMGFuZCUyMEJlbHVyfGVufDB8fDB8fHww",
    info: "Explore the ancient temples and historical sites of Karnataka. This trail takes you through the magnificent ruins of Hampi, a UNESCO World Heritage Site, and the beautifully sculpted temples of Belur and Halebidu, showcasing the intricate architecture of the Hoysala Empire."
  }
];

export default data;