import { FormEvent, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { COURSES, whatsappLink } from "@/data/site";
import { apiInsert } from "@/lib/api";

type Props = {
  mode: "inscription" | "contact";
  defaultFormation?: string;
};

export function RegistrationForm({ mode, defaultFormation = "" }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [formation, setFormation] = useState(defaultFormation);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const openedAt = useRef(Date.now());
  const lastSent = useRef(0);

  const isInscription = mode === "inscription";

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    // anti-spam : champ piège rempli par les robots, envoi trop rapide, ou envois répétés
    if (honeypot) return;
    if (Date.now() - openedAt.current < 3000) {
      setError("Veuillez patienter quelques secondes avant d’envoyer le formulaire.");
      return;
    }
    if (Date.now() - lastSent.current < 30000) {
      setError("Votre message vient d’être préparé. Patientez un instant avant d’en envoyer un autre.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      setError("Vérifiez votre numéro de téléphone (8 à 15 chiffres, avec l’indicatif si possible).");
      return;
    }
    if (name.trim().length < 2) {
      setError("Indiquez votre nom complet.");
      return;
    }
    if (!isInscription && message.trim().length < 3) {
      setError("Écrivez votre message avant de l’envoyer.");
      return;
    }
    if (!consent) {
      setError("Veuillez accepter le traitement de vos informations pour envoyer votre demande.");
      return;
    }
    lastSent.current = Date.now();
    const lines = [
      isInscription
        ? "Bonjour Mwinda Academy, je souhaite m’inscrire."
        : "Bonjour Mwinda Academy, j’ai une question.",
      `Nom : ${name.trim()}`,
      `Téléphone : ${phone.trim()}`,
      formation ? `Formation : ${formation}` : "",
      message.trim() ? `Message : ${message.trim()}` : "",
    ].filter(Boolean);
    // enregistrement dans l'espace admin (silencieux : l'envoi WhatsApp reste la voie principale)
    void apiInsert("registrations", {
      full_name: name.trim().slice(0, 120),
      phone: phone.trim().slice(0, 30),
      course: (formation || (isInscription ? "Non précisée" : "Contact")).slice(0, 120),
      message: ((isInscription ? "" : "[Contact] ") + message.trim()).trim().slice(0, 1000) || null,
    });
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  };

  return (
    <form className="relative grid gap-5" noValidate onSubmit={handleSubmit}>
      {/* champ piège anti-robots : invisible pour les visiteurs */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${mode}-site`}>Ne pas remplir</label>
        <input autoComplete="off" id={`${mode}-site`} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} value={honeypot} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${mode}-name`}>Nom complet</Label>
          <Input
            autoComplete="name"
            id={`${mode}-name`}
            maxLength={80}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom complet"
            required
            value={name}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${mode}-phone`}>Téléphone</Label>
          <Input
            autoComplete="tel"
            id={`${mode}-phone`}
            inputMode="tel"
            maxLength={20}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+243 …"
            required
            type="tel"
            value={phone}
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor={`${mode}-formation`}>Formation {isInscription ? "souhaitée" : "concernée (facultatif)"}</Label>
        <Select onValueChange={setFormation} value={formation}>
          <SelectTrigger id={`${mode}-formation`}>
            <SelectValue placeholder="Choisissez un domaine" />
          </SelectTrigger>
          <SelectContent>
            {COURSES.map((course) => (
              <SelectItem key={course.slug} value={course.title}>
                {course.number}. {course.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor={`${mode}-message`}>Message {isInscription && "(facultatif)"}</Label>
        <Textarea
          id={`${mode}-message`}
          maxLength={800}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={isInscription ? "Une précision sur votre projet ?" : "Comment pouvons-nous vous aider ?"}
          required={!isInscription}
          value={message}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted-foreground" htmlFor={`${mode}-consent`}>
        <input
          checked={consent}
          className="mt-1.5 size-4 shrink-0 accent-[#f7941d]"
          id={`${mode}-consent`}
          onChange={(e) => setConsent(e.target.checked)}
          type="checkbox"
        />
        <span>
          J’accepte que Mwinda Academy utilise ces informations pour répondre à ma demande, comme expliqué dans la{" "}
          <Link className="font-bold text-primary underline" target="_blank" to="/confidentialite">
            politique de confidentialité
          </Link>
          .
        </span>
      </label>

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
          {error}
        </p>
      )}

      <Button size="lg" type="submit" variant="cta">
        <MessageCircle /> {isInscription ? "Envoyer ma demande d’inscription" : "Envoyer mon message"}
      </Button>
      <p className="text-xs leading-5 text-muted-foreground">
        {sent
          ? "WhatsApp s’est ouvert avec votre message : envoyez-le pour nous le transmettre."
          : "Votre message s’ouvre dans WhatsApp, prêt à être envoyé à l’équipe de Mwinda Academy."}
      </p>
    </form>
  );
}
