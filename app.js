const { useState, useEffect } = React;

function Navbar() {
  return <div className="nav"><h2>Child Rescue System</h2></div>;
}

function ChildForm({ addChild }) {
  const [form, setForm] = useState({
    name: "", age: "", location: "", image: ""
  });

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addChild({...form, id: Date.now()});
    setForm({ name: "", age: "", location: "", image: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} required />
      <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
      <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
      <button>Report</button>
    </form>
  );
}

function ChildCard({ child, removeChild }) {
  return (
    <div className="card">
      {child.image && <img src={child.image} />}
      <h3>{child.name}</h3>
      <p>Age: {child.age}</p>
      <p>Location: {child.location}</p>
      <button onClick={() => removeChild(child.id)}>Delete</button>
    </div>
  );
}

function App() {
  const [children, setChildren] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("children"));
    if (data) setChildren(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("children", JSON.stringify(children));
  }, [children]);

  const addChild = (child) => {
    setChildren([...children, child]);
  };

  const removeChild = (id) => {
    setChildren(children.filter(c => c.id !== id));
  };

  const filtered = children.filter(c =>
    c.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <div className="container">
        <ChildForm addChild={addChild} />

        <div className="search">
          <input placeholder="Search by location"
            onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="grid">
          {filtered.map(c => (
            <ChildCard key={c.id} child={c} removeChild={removeChild} />
          ))}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);