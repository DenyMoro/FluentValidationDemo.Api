import { useState } from 'react';

function App() {
    const [form, setForm] = useState({ name: '', email: '' });
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setMessage('');

        try {
            const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/user`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                const errorData = await res.json();
                setErrors(errorData);
            } else {
                const data = await res.json();
                setMessage(data.message);
                setForm({ name: '', email: '' });
            }
        } catch (err) {
            setMessage('Помилка при відправці запиту');
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: '2rem auto' }}>
            <h2>Створення користувача</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Ім’я:</label><br />
                    <input type="text" name="name" value={form.name} onChange={handleChange} />
                    {errors.Name && <div style={{ color: 'red' }}>{errors.Name.join(', ')}</div>}
                </div>
                <div style={{ marginTop: '1rem' }}>
                    <label>Email:</label><br />
                    <input type="email" name="email" value={form.email} onChange={handleChange} />
                    {errors.Email && <div style={{ color: 'red' }}>{errors.Email.join(', ')}</div>}
                </div>
                <button style={{ marginTop: '1rem' }} type="submit">Надіслати</button>
            </form>
            {message && <p style={{ color: 'green', marginTop: '1rem' }}>{message}</p>}
        </div>
    );
}

export default App;
