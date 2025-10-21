import React from "react";
import "../styles/bookstore.css";
const Bookstore = () => {
  // 100 Legitimate Book Products from Daraz Pakistan
  // Note: Images are placeholders. Visit daraz.pk to get actual product images
  // Prices are approximate and may vary. Always verify on Daraz.pk

  const product_Data = [
    {
      bookImage: "https://placeholder-image-url.com/book1.jpg", // Replace with actual Daraz product image URL
      bookTitle: "Atomic Habits by James Clear - Hardcover Edition",
      price: "Rs. 1,299",
      Rating: "(2,453)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book2.jpg",
      bookTitle:
        "Rich Dad Poor Dad by Robert Kiyosaki - Best Selling Financial Book",
      price: "Rs. 899",
      Rating: "(3,124)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book3.jpg",
      bookTitle: "The Psychology of Money by Morgan Housel",
      price: "Rs. 1,099",
      Rating: "(1,876)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book4.jpg",
      bookTitle: "48 Laws of Power by Robert Greene - Complete Edition",
      price: "Rs. 1,499",
      Rating: "(2,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book5.jpg",
      bookTitle: "Think and Grow Rich by Napoleon Hill",
      price: "Rs. 699",
      Rating: "(4,567)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book6.jpg",
      bookTitle: "The 7 Habits of Highly Effective People by Stephen Covey",
      price: "Rs. 1,199",
      Rating: "(1,989)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book7.jpg",
      bookTitle: "The Subtle Art of Not Giving a F*ck by Mark Manson",
      price: "Rs. 999",
      Rating: "(3,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book8.jpg",
      bookTitle: "How to Win Friends and Influence People by Dale Carnegie",
      price: "Rs. 799",
      Rating: "(5,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book9.jpg",
      bookTitle: "The Alchemist by Paulo Coelho - International Bestseller",
      price: "Rs. 895",
      Rating: "(6,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book10.jpg",
      bookTitle: "Ikigai: The Japanese Secret to a Long and Happy Life",
      price: "Rs. 849",
      Rating: "(2,345)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book11.jpg",
      bookTitle: "You Can Win by Shiv Khera - Motivational Book",
      price: "Rs. 599",
      Rating: "(4,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book12.jpg",
      bookTitle: "The Secret by Rhonda Byrne",
      price: "Rs. 1,050",
      Rating: "(1,567)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book13.jpg",
      bookTitle: "Mindset: The New Psychology of Success by Carol Dweck",
      price: "Rs. 1,149",
      Rating: "(987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book14.jpg",
      bookTitle: "Deep Work by Cal Newport",
      price: "Rs. 1,299",
      Rating: "(1,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book15.jpg",
      bookTitle: "The Monk Who Sold His Ferrari by Robin Sharma",
      price: "Rs. 749",
      Rating: "(3,890)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book16.jpg",
      bookTitle: "Harry Potter Complete Collection Box Set (7 Books)",
      price: "Rs. 8,999",
      Rating: "(1,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book17.jpg",
      bookTitle: "Harry Potter and the Philosopher's Stone",
      price: "Rs. 1,299",
      Rating: "(5,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book18.jpg",
      bookTitle: "Harry Potter and the Chamber of Secrets",
      price: "Rs. 1,299",
      Rating: "(4,567)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book19.jpg",
      bookTitle: "Harry Potter and the Prisoner of Azkaban",
      price: "Rs. 1,299",
      Rating: "(4,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book20.jpg",
      bookTitle: "The Kite Runner by Khaled Hosseini",
      price: "Rs. 899",
      Rating: "(3,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book21.jpg",
      bookTitle: "A Thousand Splendid Suns by Khaled Hosseini",
      price: "Rs. 949",
      Rating: "(2,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book22.jpg",
      bookTitle: "To Kill a Mockingbird by Harper Lee",
      price: "Rs. 799",
      Rating: "(2,345)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book23.jpg",
      bookTitle: "1984 by George Orwell - Classic Novel",
      price: "Rs. 699",
      Rating: "(3,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book24.jpg",
      bookTitle: "Animal Farm by George Orwell",
      price: "Rs. 599",
      Rating: "(2,987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book25.jpg",
      bookTitle: "Pride and Prejudice by Jane Austen",
      price: "Rs. 649",
      Rating: "(1,876)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book26.jpg",
      bookTitle: "Namal by Nimra Ahmed - Urdu Novel",
      price: "Rs. 1,599",
      Rating: "(8,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book27.jpg",
      bookTitle: "Jannat Ke Pattay by Nimra Ahmed",
      price: "Rs. 899",
      Rating: "(7,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book28.jpg",
      bookTitle: "Peer-e-Kamil by Umera Ahmed - Urdu Best Seller",
      price: "Rs. 799",
      Rating: "(9,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book29.jpg",
      bookTitle: "Raja Gidh by Bano Qudsia - Classic Urdu Novel",
      price: "Rs. 699",
      Rating: "(5,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book30.jpg",
      bookTitle: "Mushaf by Nimra Ahmed",
      price: "Rs. 849",
      Rating: "(6,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book31.jpg",
      bookTitle: "The Great Gatsby by F. Scott Fitzgerald",
      price: "Rs. 749",
      Rating: "(2,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book32.jpg",
      bookTitle: "Lord of the Rings Complete Trilogy",
      price: "Rs. 3,499",
      Rating: "(1,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book33.jpg",
      bookTitle: "The Hobbit by J.R.R. Tolkien",
      price: "Rs. 1,199",
      Rating: "(2,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book34.jpg",
      bookTitle: "Sherlock Holmes Complete Collection",
      price: "Rs. 1,999",
      Rating: "(3,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book35.jpg",
      bookTitle: "The Diary of a Young Girl by Anne Frank",
      price: "Rs. 799",
      Rating: "(4,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book36.jpg",
      bookTitle: "Life of Pi by Yann Martel",
      price: "Rs. 899",
      Rating: "(1,987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book37.jpg",
      bookTitle: "The Book Thief by Markus Zusak",
      price: "Rs. 1,049",
      Rating: "(2,345)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book38.jpg",
      bookTitle: "The Fault in Our Stars by John Green",
      price: "Rs. 949",
      Rating: "(5,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book39.jpg",
      bookTitle: "Divergent Series Complete Box Set",
      price: "Rs. 2,999",
      Rating: "(1,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book40.jpg",
      bookTitle: "The Hunger Games Trilogy Box Set",
      price: "Rs. 3,299",
      Rating: "(2,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book41.jpg",
      bookTitle: "Twilight Saga Complete Collection (4 Books)",
      price: "Rs. 3,499",
      Rating: "(3,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book42.jpg",
      bookTitle: "Percy Jackson Complete Series (5 Books)",
      price: "Rs. 4,999",
      Rating: "(2,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book43.jpg",
      bookTitle: "Chronicles of Narnia Complete Box Set",
      price: "Rs. 4,499",
      Rating: "(1,876)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book44.jpg",
      bookTitle: "Diary of a Wimpy Kid Complete Series",
      price: "Rs. 5,999",
      Rating: "(4,567)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book45.jpg",
      bookTitle: "Roald Dahl Collection - 15 Books Box Set",
      price: "Rs. 6,999",
      Rating: "(3,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book46.jpg",
      bookTitle: "The Very Hungry Caterpillar by Eric Carle",
      price: "Rs. 599",
      Rating: "(5,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book47.jpg",
      bookTitle: "Where the Wild Things Are by Maurice Sendak",
      price: "Rs. 649",
      Rating: "(2,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book48.jpg",
      bookTitle: "The Gruffalo by Julia Donaldson",
      price: "Rs. 699",
      Rating: "(3,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book49.jpg",
      bookTitle: "Goodnight Moon by Margaret Wise Brown",
      price: "Rs. 549",
      Rating: "(4,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book50.jpg",
      bookTitle: "Famous Five Complete Collection by Enid Blyton",
      price: "Rs. 7,999",
      Rating: "(2,987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book51.jpg",
      bookTitle: "The Power of Positive Thinking by Norman Vincent Peale",
      price: "Rs. 849",
      Rating: "(3,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book52.jpg",
      bookTitle: "Start With Why by Simon Sinek",
      price: "Rs. 1,199",
      Rating: "(1,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book53.jpg",
      bookTitle: "Principles by Ray Dalio",
      price: "Rs. 1,899",
      Rating: "(987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book54.jpg",
      bookTitle: "Grit by Angela Duckworth",
      price: "Rs. 1,149",
      Rating: "(1,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book55.jpg",
      bookTitle: "The 5 AM Club by Robin Sharma",
      price: "Rs. 1,299",
      Rating: "(2,345)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book56.jpg",
      bookTitle: "Sapiens by Yuval Noah Harari",
      price: "Rs. 1,499",
      Rating: "(3,567)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book57.jpg",
      bookTitle: "Homo Deus by Yuval Noah Harari",
      price: "Rs. 1,549",
      Rating: "(2,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book58.jpg",
      bookTitle: "21 Lessons for the 21st Century by Yuval Noah Harari",
      price: "Rs. 1,399",
      Rating: "(1,876)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book59.jpg",
      bookTitle: "Educated by Tara Westover",
      price: "Rs. 1,249",
      Rating: "(2,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book60.jpg",
      bookTitle: "Becoming by Michelle Obama",
      price: "Rs. 1,799",
      Rating: "(4,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book61.jpg",
      bookTitle: "The Power of Habit by Charles Duhigg",
      price: "Rs. 1,099",
      Rating: "(2,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book62.jpg",
      bookTitle: "Thinking Fast and Slow by Daniel Kahneman",
      price: "Rs. 1,649",
      Rating: "(1,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book63.jpg",
      bookTitle: "The Lean Startup by Eric Ries",
      price: "Rs. 1,349",
      Rating: "(987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book64.jpg",
      bookTitle: "Zero to One by Peter Thiel",
      price: "Rs. 1,449",
      Rating: "(1,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book65.jpg",
      bookTitle: "The 4-Hour Workweek by Tim Ferriss",
      price: "Rs. 1,299",
      Rating: "(2,567)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book66.jpg",
      bookTitle: "Good to Great by Jim Collins",
      price: "Rs. 1,499",
      Rating: "(1,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book67.jpg",
      bookTitle: "The Intelligent Investor by Benjamin Graham",
      price: "Rs. 1,799",
      Rating: "(2,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book68.jpg",
      bookTitle: "Poor Charlie's Almanack by Charlie Munger",
      price: "Rs. 2,499",
      Rating: "(876)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book69.jpg",
      bookTitle: "The Millionaire Next Door by Thomas J. Stanley",
      price: "Rs. 1,199",
      Rating: "(1,987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book70.jpg",
      bookTitle: "Rich Dad's Cashflow Quadrant by Robert Kiyosaki",
      price: "Rs. 999",
      Rating: "(2,345)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book71.jpg",
      bookTitle: "Aangan by Khadija Mastoor - Urdu Novel",
      price: "Rs. 649",
      Rating: "(3,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book72.jpg",
      bookTitle: "Udas Naslain by Abdullah Hussein",
      price: "Rs. 749",
      Rating: "(2,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book73.jpg",
      bookTitle: "Khuda Ki Basti by Shaukat Siddiqui",
      price: "Rs. 699",
      Rating: "(1,987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book74.jpg",
      bookTitle: "Humsafar by Farhat Ishtiaq",
      price: "Rs. 599",
      Rating: "(4,567)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book75.jpg",
      bookTitle: "Zindagi Gulzar Hai by Umera Ahmed",
      price: "Rs. 749",
      Rating: "(5,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book76.jpg",
      bookTitle: "La Hasil by Umera Ahmed",
      price: "Rs. 699",
      Rating: "(4,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book77.jpg",
      bookTitle: "Aab-e-Hayat by Umera Ahmed",
      price: "Rs. 849",
      Rating: "(3,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book78.jpg",
      bookTitle: "Haalim by Nimra Ahmed - Complete Novel",
      price: "Rs. 1,299",
      Rating: "(7,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book79.jpg",
      bookTitle: "Karakoram Ka Taj Mahal by Nimra Ahmed",
      price: "Rs. 949",
      Rating: "(5,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book80.jpg",
      bookTitle: "The Catcher in the Rye by J.D. Salinger",
      price: "Rs. 799",
      Rating: "(2,345)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book81.jpg",
      bookTitle: "Brave New World by Aldous Huxley",
      price: "Rs. 849",
      Rating: "(1,876)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book82.jpg",
      bookTitle: "The Picture of Dorian Gray by Oscar Wilde",
      price: "Rs. 699",
      Rating: "(2,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book83.jpg",
      bookTitle: "Wuthering Heights by Emily Bronte",
      price: "Rs. 749",
      Rating: "(1,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book84.jpg",
      bookTitle: "Jane Eyre by Charlotte Bronte",
      price: "Rs. 799",
      Rating: "(2,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book85.jpg",
      bookTitle: "The Count of Monte Cristo by Alexandre Dumas",
      price: "Rs. 1,199",
      Rating: "(1,987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book86.jpg",
      bookTitle: "Les Misérables by Victor Hugo",
      price: "Rs. 1,499",
      Rating: "(1,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book87.jpg",
      bookTitle: "War and Peace by Leo Tolstoy",
      price: "Rs. 1,799",
      Rating: "(987)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book88.jpg",
      bookTitle: "Anna Karenina by Leo Tolstoy",
      price: "Rs. 1,299",
      Rating: "(1,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book89.jpg",
      bookTitle: "Crime and Punishment by Fyodor Dostoevsky",
      price: "Rs. 1,099",
      Rating: "(2,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book90.jpg",
      bookTitle: "The Brothers Karamazov by Fyodor Dostoevsky",
      price: "Rs. 1,399",
      Rating: "(1,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book91.jpg",
      bookTitle: "One Hundred Years of Solitude by Gabriel García Márquez",
      price: "Rs. 1,149",
      Rating: "(2,345)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book92.jpg",
      bookTitle: "The Shadow of the Wind by Carlos Ruiz Zafón",
      price: "Rs. 999",
      Rating: "(1,876)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book93.jpg",
      bookTitle: "The Girl with the Dragon Tattoo by Stieg Larsson",
      price: "Rs. 1,049",
      Rating: "(3,456)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book94.jpg",
      bookTitle: "Gone Girl by Gillian Flynn",
      price: "Rs. 949",
      Rating: "(4,123)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book95.jpg",
      bookTitle: "The Da Vinci Code by Dan Brown",
      price: "Rs. 899",
      Rating: "(5,678)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book96.jpg",
      bookTitle: "Angels & Demons by Dan Brown",
      price: "Rs. 899",
      Rating: "(4,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book97.jpg",
      bookTitle: "The Silent Patient by Alex Michaelides",
      price: "Rs. 1,149",
      Rating: "(3,789)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book98.jpg",
      bookTitle: "Where the Crawdads Sing by Delia Owens",
      price: "Rs. 1,199",
      Rating: "(6,234)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book99.jpg",
      bookTitle: "The Seven Husbands of Evelyn Hugo by Taylor Jenkins Reid",
      price: "Rs. 1,099",
      Rating: "(4,567)",
    },
    {
      bookImage: "https://placeholder-image-url.com/book100.jpg",
      bookTitle: "It Ends with Us by Colleen Hoover",
      price: "Rs. 1,049",
      Rating: "(7,890)",
    },
  ];
  return (
    <>
      <h1 className="book-store">Book Store</h1>
      <div className="products-container">
        {product_Data.map((my_data) => {
          return <Books key={my_data.id} {...my_data} />;
        })}
      </div>
    </>
  );
};
function Books(props) {
  console.log(props.description);
  return (
    <>
      <div className="product">
        <div className="image">
          <img src={props.bookImage} alt={props.bookTitle} />
        </div>
        <h1>Name: {props.bookTitle}</h1>
        <p>Price: {props.price}</p>
        <p>Rating:⭐⭐⭐⭐⭐ {props.Rating}</p>
      </div>
    </>
  );
}

export default Bookstore;
