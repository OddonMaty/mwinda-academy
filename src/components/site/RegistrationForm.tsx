import { FormEvent, useState } from "react";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { COURSES, whatsappLink } from "@/data/site";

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

  const isInscription = mode === "inscription";

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const lines = [
      isInscription
        ? "Bonjour Mwinda Academy, je souhaite m’inscrire."
        : "Bonjour Mwinda Academy, j’ai une question.",
      `Nom : ${name.trim()}`,
      `Téléphone : ${phone.trim()}`,
      formation ? `Formation : ${formation}` : "",
      message.trim() ? `Message : ${message.trim()}` : "",
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  };

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${mode}-name`}>Nom complet</Label>
          <Input
            autoComplete="name"
            id={`${mode}-name`}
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
          onChange={(e) => setMessage(e.target.value)}
          placeholder={isInscription ? "Une précision sur votre projet ?" : "Comment pouvons-nous vous aider ?"}
          required={!isInscription}
          value={message}
        />
      </div>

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
