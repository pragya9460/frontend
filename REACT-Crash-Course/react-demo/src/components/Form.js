import { useState } from 'react'

export const Form = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [description, setDescription] = useState('')
    const [country, setCountry] = useState('usa')
    const handleSubmit = (event) => {
        event.preventDefault();
        alert(`Form data Name: ${name}, Email: ${email}, Description: ${description}, Country: ${country}`);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input type="text" name="name" value={name} onChange={(event) => setName(event.target.value)} />
                </div>
                <div>
                    <label>Email:</label>
                    <input type="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)} />
                </div>
                <div>
                    <label>Description:</label>
                    <textarea name="description" value={description} onChange={(event) => setDescription(event.target.value)}></textarea>
                </div>
                <div>
                    <label>Country:</label>
                    <select name="country" value={country} onChange={(event) => setCountry(event.target.value)}>
                        <option value="usa">USA</option>
                        <option value="canada">Canada</option>
                        <option value="uk">UK</option>
                    </select>
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}