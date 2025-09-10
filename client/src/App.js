import { useEffect, useState } from 'react';
import { getAllUsers, createUser, updateUser, deleteUser } from './services/userService';

function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', age: '' });
  const [editingId, setEditingId] = useState(null);

  // Récupérer tous les utilisateurs
  const fetchUsers = () => {
    getAllUsers()
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Ajouter ou modifier un utilisateur
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateUser(editingId, formData)
        .then(() => {
          setEditingId(null);
          setFormData({ name: '', email: '', age: '' });
          fetchUsers();
        })
        .catch(err => console.error(err));
    } else {
      createUser(formData)
        .then(() => {
          setFormData({ name: '', email: '', age: '' });
          fetchUsers();
        })
        .catch(err => console.error(err));
    }
  };

  // Supprimer un utilisateur
  const handleDelete = (id) => {
    deleteUser(id)
      .then(() => fetchUsers())
      .catch(err => console.error(err));
  };

  // Préparer le formulaire pour modifier
  const handleEdit = (user) => {
    setEditingId(user._id);
    setFormData({ name: user.name, email: user.email, age: user.age });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Gestion des utilisateurs</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nom"
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={formData.age}
          onChange={e => setFormData({ ...formData, age: e.target.value })}
          required
        />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ name:'', email:'', age:'' }); }}>Annuler</button>}
      </form>

      <ul>
        {users.map(u => (
          <li key={u._id}>
            {u.name} ({u.email}) - {u.age} ans
            <button onClick={() => handleEdit(u)}>Modifier</button>
            <button onClick={() => handleDelete(u._id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
