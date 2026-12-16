import { Link } from "react-router-dom";

import { LegalLayout } from "@/components/site/LegalLayout";
import { ANALYTICS_ID } from "@/data/analytics";
import { LEGAL } from "@/data/legal";
import { CAMPUS_RULES, ENROLL_DOCS, ENROLL_STEPS, SITE } from "@/data/site";
import { usePageTitle } from "@/lib/usePageTitle";

export function MentionsLegales() {
  usePageTitle("Mentions légales", "Mentions légales du site de Mwinda Academy : éditeur, hébergeur, propriété intellectuelle.");
  return (
    <LegalLayout
      current="/mentions-legales"
      intro="Qui édite ce site, qui l’héberge et dans quel cadre il est publié."
      sections={[
        {
          title: "Éditeur du site",
          content: (
            <>
              <p>
                Le site <strong>{SITE.website}</strong> est édité par <strong>{LEGAL.company}</strong>, pour son centre de formation{" "}
                <strong>{SITE.name}</strong>.
              </p>
              <ul>
                {LEGAL.legalForm && <li>Forme juridique : {LEGAL.legalForm}</li>}
                {LEGAL.capital && <li>Capital social : {LEGAL.capital}</li>}
                <li>RCCM : {LEGAL.rccm}</li>
                <li>ID.NAT : {LEGAL.idNat}</li>
                <li>NIF : {LEGAL.nif}</li>
                <li>Adresse : {SITE.addressLines.join(", ")}, Lubumbashi, République démocratique du Congo</li>
                <li>Téléphone / WhatsApp : {SITE.phoneDisplay}</li>
                <li>
                  E-mail : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                {LEGAL.publicationDirector && <li>Responsable de la publication : {LEGAL.publicationDirector}</li>}
              </ul>
            </>
          ),
        },
        {
          title: "Hébergement",
          content: (
            <p>
              Le site est hébergé par {LEGAL.hostName} (
              <a href={LEGAL.hostUrl} rel="noopener noreferrer" target="_blank">
                {LEGAL.hostUrl}
              </a>
              ).
            </p>
          ),
        },
        {
          title: "Conception et réalisation",
          content: (
            <p>
              Site conçu et développé par{" "}
              <a href={LEGAL.developerUrl} rel="noopener noreferrer" target="_blank">
                {LEGAL.developerName}
              </a>
              .
            </p>
          ),
        },
        {
          title: "Propriété intellectuelle",
          content: (
            <p>
              Les textes, le logo, les graphismes et l’organisation du site sont la propriété de {LEGAL.company}, sauf mention contraire.
              Toute reproduction, représentation ou adaptation, totale ou partielle, sans autorisation écrite préalable, est interdite.
              Les photographies d’illustration proviennent de banques d’images libres de droits.
            </p>
          ),
        },
        {
          title: "Responsabilité",
          content: (
            <p>
              Nous veillons à l’exactitude des informations publiées (formations, conditions d’inscription, coordonnées), mais elles peuvent
              évoluer. En cas de doute, contactez l’Académie avant de vous inscrire. {SITE.name} ne saurait être tenue responsable du contenu
              des sites externes vers lesquels renvoient certains liens.
            </p>
          ),
        },
        {
          title: "Données personnelles",
          content: (
            <p>
              Le traitement de vos données est décrit dans notre{" "}
              <Link to="/confidentialite">politique de confidentialité</Link>.
            </p>
          ),
        },
        {
          title: "Droit applicable",
          content: <p>Le site et ses mentions sont soumis au droit congolais. Tout litige relève des juridictions compétentes de Lubumbashi.</p>,
        },
      ]}
      title="Mentions légales"
    />
  );
}

export function Confidentialite() {
  usePageTitle("Politique de confidentialité", "Comment Mwinda Academy collecte, utilise et protège vos données personnelles.");
  return (
    <LegalLayout
      current="/confidentialite"
      intro="Les informations que nous recueillons, pourquoi, et comment vous gardez la main dessus."
      sections={[
        {
          title: "Qui est responsable de vos données ?",
          content: (
            <p>
              Le responsable du traitement est <strong>{LEGAL.company}</strong> ({SITE.name}), {SITE.addressLines.join(", ")}, Lubumbashi.
              Contact pour toute question sur vos données :{" "}
              <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
            </p>
          ),
        },
        {
          title: "Quelles données collectons-nous ?",
          content: (
            <>
              <p>Uniquement ce que vous saisissez dans nos formulaires (inscription et contact) :</p>
              <ul>
                <li>votre nom complet ;</li>
                <li>votre numéro de téléphone ;</li>
                <li>la formation qui vous intéresse ;</li>
                <li>le message que vous choisissez d’écrire.</li>
              </ul>
              <p>
                Nous ne vous demandons aucune donnée sensible (santé, opinions, etc.) et nous vous invitons à ne pas en écrire dans le message.
              </p>
            </>
          ),
        },
        {
          title: "Comment ces données nous parviennent-elles ?",
          content: (
            <p>
              Le formulaire du site <strong>ne stocke rien sur nos serveurs</strong> : il prépare un message dans WhatsApp, que vous envoyez vous-même
              au numéro officiel de l’Académie ({SITE.phoneDisplay}). Une fois le message envoyé, il est traité par WhatsApp, selon la
              politique de confidentialité de ce service, et reçu par l’équipe de l’Académie.
            </p>
          ),
        },
        {
          title: "Pourquoi utilisons-nous vos données ?",
          content: (
            <ul>
              <li>répondre à votre demande d’information ou de contact ;</li>
              <li>traiter votre demande d’inscription et constituer votre dossier ;</li>
              <li>vous informer de la rentrée et du déroulement de votre formation.</li>
            </ul>
          ),
        },
        {
          title: "Sur quelle base ?",
          content: (
            <p>
              Votre consentement, que vous donnez en cochant la case du formulaire, et la nécessité de traiter votre demande d’inscription.
              Vos données ne sont ni vendues ni cédées à des fins commerciales.
            </p>
          ),
        },
        {
          title: "Combien de temps les conservons-nous ?",
          content: (
            <p>
              Les demandes d’information sont conservées le temps nécessaire à leur traitement. Les données d’un dossier d’inscription sont
              conservées pendant la durée de la formation puis pendant la durée exigée par nos obligations administratives, comptables et de
              délivrance du brevet. Passé ce délai, elles sont supprimées.
            </p>
          ),
        },
        {
          title: "Qui peut y accéder ?",
          content: (
            <p>
              Uniquement les personnes habilitées de l’Académie (secrétariat, direction). Nos prestataires techniques (hébergeur, WhatsApp) peuvent
              traiter des données dans la limite de leur service.
            </p>
          ),
        },
        {
          title: "Vos droits",
          content: (
            <>
              <p>Conformément à la réglementation congolaise sur la protection des données personnelles, vous pouvez à tout moment :</p>
              <ul>
                <li>demander l’accès à vos données et leur rectification ;</li>
                <li>demander leur suppression ;</li>
                <li>vous opposer à leur utilisation ou retirer votre consentement.</li>
              </ul>
              <p>
                Écrivez-nous à <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a> en précisant votre demande ; nous répondons dans
                les meilleurs délais.
              </p>
            </>
          ),
        },
        {
          title: "Cookies et services tiers",
          content: (
            <>
              <p>
                {ANALYTICS_ID
                  ? "Le site utilise des cookies de mesure d’audience uniquement si vous les acceptez dans la bannière affichée à votre première visite. Vous pouvez changer d’avis à tout moment depuis le lien « Gérer les cookies » en bas de page."
                  : "Le site n’utilise aucun cookie publicitaire ni de suivi. Aucune mesure d’audience n’est activée à ce jour."}
              </p>
              <ul>
                <li>La carte de la page Contact est fournie par Google et ne se charge qu’après votre clic sur « Afficher la carte ».</li>
                <li>Les liens WhatsApp, Instagram et X ouvrent des services externes soumis à leurs propres règles.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Mineurs",
          content: (
            <p>
              Si vous avez moins de 18 ans, demandez l’accord de votre parent ou tuteur avant de nous transmettre des informations.
            </p>
          ),
        },
        {
          title: "Modifications",
          content: <p>Cette politique peut évoluer ; la date de dernière mise à jour figure en haut de la page.</p>,
        },
      ]}
      title="Politique de confidentialité"
    />
  );
}

export function Conditions() {
  usePageTitle("Conditions d’utilisation", "Conditions d’utilisation du site de Mwinda Academy.");
  return (
    <LegalLayout
      current="/conditions"
      intro="Les règles simples d’utilisation de ce site."
      sections={[
        {
          title: "Objet",
          content: (
            <p>
              Ce site présente {SITE.name}, ses formations et ses actualités, et permet de nous contacter ou de demander une inscription.
              En l’utilisant, vous acceptez les présentes conditions.
            </p>
          ),
        },
        {
          title: "Informations publiées",
          content: (
            <p>
              Les informations (formations, déroulement, coordonnées) sont données à titre indicatif et peuvent être modifiées. Une demande
              envoyée depuis le site ne vaut pas inscription définitive : l’inscription est confirmée par l’Académie, selon les conditions du{" "}
              <Link to="/reglement">règlement</Link>.
            </p>
          ),
        },
        {
          title: "Utilisation correcte",
          content: (
            <ul>
              <li>fournir des informations exactes dans les formulaires ;</li>
              <li>ne pas utiliser le site pour envoyer des messages abusifs, frauduleux ou des courriers non sollicités ;</li>
              <li>ne pas tenter de perturber, copier massivement ou détourner le site et ses données.</li>
            </ul>
          ),
        },
        {
          title: "Propriété intellectuelle",
          content: <p>Le contenu du site est protégé (voir les <Link to="/mentions-legales">mentions légales</Link>). Toute réutilisation nécessite notre accord écrit.</p>,
        },
        {
          title: "Disponibilité",
          content: <p>Nous faisons au mieux pour garder le site accessible, sans garantie d’une disponibilité continue (maintenance, incident technique).</p>,
        },
        {
          title: "Liens externes",
          content: <p>Le site peut contenir des liens vers des services tiers (WhatsApp, réseaux sociaux, cartes). Nous ne contrôlons pas leur contenu.</p>,
        },
        {
          title: "Droit applicable",
          content: <p>Les présentes conditions sont soumises au droit congolais ; les juridictions de Lubumbashi sont compétentes.</p>,
        },
      ]}
      title="Conditions d’utilisation"
    />
  );
}

export function Reglement() {
  usePageTitle("Règlement et conditions d’inscription", "Conditions d’inscription et règles de vie à Mwinda Academy.");
  return (
    <LegalLayout
      current="/reglement"
      intro="Comment s’inscrire et les règles qui rendent la formation agréable pour tous."
      sections={[
        {
          title: "Étapes d’inscription",
          content: (
            <ol className="list-decimal space-y-2 pl-5">
              {ENROLL_STEPS.map((step) => (
                <li className="!ml-0 !list-decimal" key={step}>
                  {step}
                </li>
              ))}
            </ol>
          ),
        },
        {
          title: "Pièces à fournir",
          content: (
            <ul>
              {ENROLL_DOCS.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          ),
        },
        {
          title: "Vie à l’Académie",
          content: (
            <ul>
              {CAMPUS_RULES.map((rule) => (
                <li key={rule.title}>
                  <strong>{rule.title}.</strong> {rule.text}
                </li>
              ))}
            </ul>
          ),
        },
        {
          title: "Brevet de formation",
          content: <p>Le brevet de formation est remis à l’issue du parcours, selon les conditions d’évaluation et de présence communiquées par l’Académie.</p>,
        },
        {
          title: "Réclamations",
          content: (
            <p>
              Pour toute remarque ou réclamation, contactez le secrétariat au {SITE.phoneDisplay} ou par e-mail à{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          ),
        },
      ]}
      title="Règlement et inscription"
    />
  );
}
