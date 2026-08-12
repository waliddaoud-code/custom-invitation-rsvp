import { useState } from "react";
import { supabase } from "./lib/supabase";

export default function RSVP() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(null);

  const [loading, setLoading] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    setError(null);
    if (!name.trim()) {
      setError("Veuillez entrer votre nom.");
      return;
    }

    if (attending === null) {
      setError("Veuillez indiquer si vous serez présent ou non.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("rsvps").insert({
      name: name.trim(),
      attending,
    });

    setLoading(false);

    if (error) {
      console.error(error);
      setError("Une erreur est survenue. Veuillez réessayer.");
    } else {
      setSubmitted(true);
    }
  }
  if (submitted) {
    return (
      <section className="rsvp">
        <h2>Merci pour votre réponse !</h2>
        <p>Nous avons bien enregistré votre réponse.</p>
      </section>
    );
  }

  return (
    <section className="rsvp">
      <h2>RSVP</h2>
      <p>
        Veuillez confirmer votre présence à notre mariage en remplissant le
        formulaire ci-dessous.
      </p>

      <form onSubmit={handleSubmit}>
        <label>Nom complet :</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Entrez votre nom complet"
          maxLength={100}
          required
        />

        <label>Présence :</label>

        <div className="rsvp-options">
          <button
            type="button"
            className={attending === true ? "selected" : ""}
            onClick={() => setAttending(true)}
          >
            Je serai présent(e)
          </button>

          <button
            type="button"
            className={attending === false ? "selected" : ""}
            onClick={() => setAttending(false)}
          >
            Je ne pourrai pas être présent(e)
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Envoi en cours..." : "Envoyer ma réponse"}
        </button>
      </form>
    </section>
  );
}
