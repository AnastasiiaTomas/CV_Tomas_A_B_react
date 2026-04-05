import { useState, useEffect } from "react";
import "./ContactForm.css"

function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 60000);

        return () => clearTimeout(timer);
    },[]);

    if (!isOpen) return null;

    return(
        <div className="modal-window">
            <button onClick={() => setIsOpen(false)}>
                ✖
            </button>

            <h2>Feedback form</h2>

            <form
            action={"https://formspree.io/f/myknzlkl"}
            method="POST"
            >
                <input 
                type="text"
                name="name"
                placeholder="Name"
                required></input>

                <input
                type="email"
                name="email"
                placeholder="Email"
                required></input>

                <input
                type="tel"
                name="phone"
                placeholder="Number"></input>

                <textarea
                name="message"
                placeholder="Message"
                rows="4"></textarea>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default ContactForm;