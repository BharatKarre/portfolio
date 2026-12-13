import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Mail } from "lucide-react";
import type { ContactRequest } from "../models/contact";
import { sendContactMessage } from "../services/contactService";

interface ContactProps {
    email: string;
}

export function Contact({ email }: ContactProps) {
    const [contactForm, setContactForm] = useState<ContactRequest>({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [contactSubmitting, setContactSubmitting] = useState(false);
    const [contactStatus, setContactStatus] = useState("");
    const [contactError, setContactError] = useState("");

    function handleContactChange(
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = event.target;

        setContactForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setContactStatus("");
        setContactError("");

        const request: ContactRequest = {
            name: contactForm.name.trim(),
            email: contactForm.email.trim(),
            subject: contactForm.subject.trim(),
            message: contactForm.message.trim(),
        };

        if (
            !request.name ||
            !request.email ||
            !request.subject ||
            !request.message
        ) {
            setContactError("Please complete all fields.");
            return;
        }

        setContactSubmitting(true);

        try {
            const response = await sendContactMessage(request);

            setContactStatus(
                response.message || "Your message was sent successfully."
            );
            setContactForm({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            const errorMessage =
                error instanceof Error ? error.message : "Something went wrong.";

            if (errorMessage.includes("(429)")) {
                setContactError(
                    "Too many messages have been submitted. Please try again later."
                );
            } else if (errorMessage.includes("(400)")) {
                setContactError(
                    "Please check your details and try submitting again."
                );
            } else {
                setContactError(
                    "Unable to send your message. Please try again later."
                );
            }
        } finally {
            setContactSubmitting(false);
        }
    }

    return (
        <section id="contact" className="section contact-section">
            <p className="eyebrow">05 / GET IN TOUCH</p>
            <h2>Have a project in mind?</h2>
            <h2><span>Let's connect.</span></h2>

            <p>
                Interested in opportunities, collaboration
                or discussing technology? Feel free to reach out.
            </p>

            <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="contact-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={contactForm.name}
                        onChange={handleContactChange}
                        required
                    />
                </div>

                <div className="contact-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={contactForm.email}
                        onChange={handleContactChange}
                        required
                    />
                </div>

                <div className="contact-field contact-field-full">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={contactForm.subject}
                        onChange={handleContactChange}
                        required
                    />
                </div>

                <div className="contact-field contact-field-full">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={contactForm.message}
                        onChange={handleContactChange}
                        required
                    />
                </div>

                {contactStatus && (
                    <p className="contact-feedback contact-success" role="status">
                        {contactStatus}
                    </p>
                )}
                {contactError && (
                    <p className="contact-feedback contact-failure" role="alert">
                        {contactError}
                    </p>
                )}

                <button
                    className="primary-btn contact-submit"
                    type="submit"
                    disabled={contactSubmitting}
                >
                    {contactSubmitting ? "Sending..." : "Send Message"}
                    {!contactSubmitting && <Mail size={18} />}
                </button>
            </form>

            <p className="contact-email">{email}</p>
        </section>
    );
}