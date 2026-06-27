import './App.css';

function App() {
  const userNames = ['anna', 'nini', 'luka', 'nika'];

  const cards = [
    {
      id: 1,
      title: 'title 1',
      description: 'description 1',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQucnPYHeQ98N1LVkJS5aeFMKWUItdvP-gROw&s',
    },
    {
      id: 2,
      title: 'title 2',
      description: 'description 2',
      image: 'https://images.unsplash.com/photo-1485470733090-0aae1788d5af?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2FsbHBhcGVyJTIwNGt8ZW58MHx8MHx8fDA%3D',
    },
    {
      id: 3,
      title: 'title 3',
      description: 'description 3',
      image: 'https://cdn.pixabay.com/photo/2018/01/14/23/12/nature-3082832_1280.jpg',
    },
    {
      id: 4,
      title: 'title 4',
      description: 'description 4',
      image: 'https://cloud.wallsflow.com/posts/2026-05/f978a2d3f9_neverness-to-everness-dreamscape-live-wallpaper-wallsflow-com.webp',
    },
    {
      id: 5,
      title: 'title 5',
      description: 'description 5',
      image: 'https://img.freepik.com/free-vector/night-landscape-with-lake-mountains-trees-coast-vector-cartoon-illustration-nature-scene-with-coniferous-forest-river-shore-rocks-moon-stars-dark-sky_107791-8253.jpg?semt=ais_hybrid&w=740&q=80',
    },
  ];

  return (
    <div>
      <Header />

      <section className="names-section">
        <h2>User Names</h2>

        {userNames.map((name, index) => (
          <p key={index}>{name}</p>
        ))}
      </section>

      <section className="cards-container">
        {cards.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.image}
          />
        ))}
      </section>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <ul className="nav-list">
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>
    </header>
  );
}

function Card({ title, description, image }) {
  return (
    <div className="card">
      <img src={image} alt={title} />

      <h3>{title}</h3>

      <p>{description}</p>
    </div>
  );
}

export default App;




// 1)
// React-ის უპირატესობები:
// სწრაფია
// კოდი reusable არის
// კომპონენტებად იყოფა
// მარტივი maintenance
// დიდი community და ecosystem
// კარგია SPA და რთული UI-ებისთვის
// მუშაობს web და mobile-ზე