import { useState } from 'react';

function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [submittedData, setSubmittedData] = useState(null);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim())
            newErrors.name = 'Name required';

        if (!/\S+@\S+\.\S+/.test(formData.email))
            newErrors.email = 'Valid email required';

        if (!formData.message.trim())
            newErrors.message = 'Message required';

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length === 0) {
            setSubmittedData(formData);
            setFormData({ name:'', email:'', message:'' });
            setErrors({});
        } else {
            setErrors(validationErrors);
        }
    };

    return (
        <div>
            <h2>Contact Us</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                />
                {errors.name && <p style={{color:'red'}}>{errors.name}</p>}

                <input
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                />
                {errors.email && <p style={{color:'red'}}>{errors.email}</p>}

                <textarea
                    name="message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                />
                {errors.message && <p style={{color:'red'}}>{errors.message}</p>}

                <button type="submit">Submit</button>
            </form>

            {submittedData && (
                <pre>
          {JSON.stringify(submittedData, null, 2)}
        </pre>
            )}
        </div>
    );
}

export default ContactForm;
