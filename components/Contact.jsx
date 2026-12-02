"use client";

import { useState } from "react";

export default function Contact() {
    const [status, setStatus] = useState("idle");
    const [callout, setCallout] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        setStatus("sending");
        setCallout("");

        const form = event.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    message: formData.get("message"),
                    website: formData.get("website"),
                }),
            });

            if (!response.ok) {
                throw new Error("The contact form request failed.");
            }

            form.reset();
            setCallout("Message sent! I’ll get back to you soon.");
            setStatus("success");
        } catch {
            setCallout("Message failed to send. Please try again or email me directly.");
            setStatus("error");
        }
    }

    return (
        <section id="contact" className="section about-section">
            <div className="container">
                <div className="section-top fade show">
                    <h2>Get in Touch</h2>
                </div>

                <div className="about fade show">
                    <p className="about-text">
                        If you want to get in touch, send me a message. I’m always open to connecting and discussing projects or collaborations. Your name, email, and message will be forwarded to Discord, so please don’t include sensitive information.
                    </p>
                </div>

                <form className="contact-form fade show" onSubmit={handleSubmit}>
                    <div className="contact-honeypot" aria-hidden="true">
                        <label htmlFor="contact-website">Leave this field empty</label>
                        <input
                            autoComplete="off"
                            id="contact-website"
                            name="website"
                            tabIndex={-1}
                        />
                    </div>

                    <label className="contact-field">
                        <span>Name</span>
                        <input
                            autoComplete="name"
                            maxLength={100}
                            name="name"
                            placeholder="your name"
                            required
                        />
                    </label>

                    <label className="contact-field">
                        <span>Email</span>
                        <input
                            autoComplete="email"
                            maxLength={254}
                            name="email"
                            placeholder="you@example.com"
                            required
                            type="email"
                        />
                    </label>

                    <label className="contact-field">
                        <span>Message</span>
                        <textarea
                            maxLength={5000}
                            name="message"
                            placeholder="what’s on your mind?"
                            required
                            rows={6}
                        />
                    </label>

                    <button className="btn contact-submit" disabled={status === "sending"} type="submit">
                        {status === "sending" ? "Sending…" : "Send message"}
                    </button>

                    {callout && (
                        <p
                            aria-live="polite"
                            className={`contact-callout contact-callout--${status}`}
                            role={status === "error" ? "alert" : "status"}
                        >
                            {callout}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
