/**
 * INFORMATIONS LÉGALES — alimentent les pages « Mentions légales », « Confidentialité »,
 * « Conditions d'utilisation » et « Règlement ».
 *
 * Les champs laissés vides ("") ne s'affichent pas sur le site. Il suffit de les renseigner
 * quand l'information est disponible.
 *
 * IMPORTANT : les textes des pages légales sont des modèles rédigés de bonne foi à partir
 * des informations connues. Ils doivent être relus et validés par un juriste congolais
 * avant d'être considérés comme définitifs.
 */
import { SITE } from "@/data/site";

export const LEGAL = {
  /** Raison sociale de l'éditeur du site */
  company: SITE.holding,
  /** Forme juridique détaillée, ex. « Société à responsabilité limitée unipersonnelle » */
  legalForm: "",
  /** Capital social, ex. « 10 000 USD » */
  capital: "",
  rccm: "CD/KNG/RCCM/26-B-01888",
  idNat: "01-F4300N00001W",
  nif: "A2623093F",
  /** Nom du responsable de la publication (directeur / gérant) */
  publicationDirector: "",
  /** Courriel pour exercer ses droits sur les données personnelles */
  privacyEmail: SITE.email,
  /** Date de dernière mise à jour des textes légaux */
  updatedAt: "16 décembre 2026",
  hostName: "Hostinger",
  hostUrl: "https://www.hostinger.com",
  developerName: "Sao Tech Agency",
  developerUrl: "https://www.saotechagency.com",
} as const;
