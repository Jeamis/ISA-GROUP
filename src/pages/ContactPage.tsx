import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  CONTACT_PROFILES,
  ContactProfileId,
  resolveContactRecipient,
  SITE_META,
  SUBSIDIARIES,
  SubsidiaryId,
} from '../data/isaData';

interface ContactPageProps {
  initialProfile: ContactProfileId;
  initialSubsidiary: SubsidiaryId;
}

export function ContactPage({
  initialProfile,
  initialSubsidiary,
}: ContactPageProps) {
  const [profile, setProfile] = useState<ContactProfileId>(initialProfile);
  const [subsidiary, setSubsidiary] = useState<SubsidiaryId>(initialSubsidiary);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const recipient = resolveContactRecipient(profile, subsidiary);
  const activeProfileObj =
    CONTACT_PROFILES.find((p) => p.id === profile) ?? CONTACT_PROFILES[0];

  const handleProfileChange = (nextProfile: ContactProfileId) => {
    setProfile(nextProfile);
    setSubmitted(false);
  };

  const handleSubsidiaryChange = (nextSub: SubsidiaryId) => {
    setSubsidiary(nextSub);
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      setErrorMessage('Veuillez renseigner votre nom complet.');
      return;
    }

    const emailTrimmed = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed);
    if (!emailValid) {
      setErrorMessage('Veuillez saisir une adresse email valide.');
      return;
    }

    if (!message.trim() || message.trim().length < 10) {
      setErrorMessage('Veuillez rédiger un message d’au moins 10 caractères.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setErrorMessage(null);
    setSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl border-b border-[#DCE3DF] pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
          Contact et orientation · ISA Group
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl [text-wrap:balance]">
          Échanger avec ISA Holding ou l’une de nos filiales
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5751]">
          Sélectionnez votre profil et l’entité concernée : le formulaire affiche automatiquement l’équipe et l’adresse destinataires de votre demande.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Interactive Routed Form */}
        <div className="lg:col-span-8">
          {submitted ? (
            <div
              role="status"
              className="rounded-xl border border-[#C2DBD0] bg-[#EAF3EF] p-6 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#0F4C3A]">
                    Message prêt pour transmission
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#111815]">
                    Sur le site WordPress final, cette demande est acheminée directement vers :
                  </p>
                  <dl className="mt-4 space-y-2 rounded-lg border border-[#C2DBD0] bg-white p-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-[#4B5751]">Destinataire</dt>
                      <dd className="font-semibold text-[#111815]">
                        {recipient.entityName} — {recipient.deskLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#4B5751]">Adresse de réception</dt>
                      <dd className="text-[#111815]">{recipient.email}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#4B5751]">Expéditeur</dt>
                      <dd className="text-[#111815]">
                        {fullName} ({email}) · Profil : {activeProfileObj.labelFr}
                      </dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#092E23] transition-colors cursor-pointer"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-8 rounded-xl border border-[#DCE3DF] bg-white p-6 sm:p-8"
            >
              {/* 1. Vous êtes... */}
              <fieldset>
                <legend className="font-display text-xl font-semibold text-[#111815]">
                  1. Vous êtes…
                </legend>
                <p className="mt-1 text-sm text-[#4B5751]">
                  Précisez votre profil pour orienter votre message vers le bon interlocuteur.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {CONTACT_PROFILES.map((item) => {
                    const isSelected = profile === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleProfileChange(item.id)}
                        aria-pressed={isSelected}
                        className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#0F4C3A] bg-[#EAF3EF]'
                            : 'border-[#DCE3DF] bg-[#F8F9F7] hover:border-[#0F4C3A]'
                        }`}
                      >
                        <span className="text-sm font-semibold text-[#111815]">
                          {item.labelFr}
                        </span>
                        <span className="mt-1 text-xs leading-relaxed text-[#4B5751]">
                          {item.descriptionFr}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 2. Choix de la filiale */}
              <div>
                <label
                  htmlFor="subsidiary-select"
                  className="block font-display text-xl font-semibold text-[#111815]"
                >
                  2. Filiale ou entité concernée
                </label>
                <p className="mt-1 text-sm text-[#4B5751]">
                  Choisissez l’entité visée ou conservez ISA Holding pour une orientation générale.
                </p>

                <select
                  id="subsidiary-select"
                  value={subsidiary}
                  onChange={(e) => handleSubsidiaryChange(e.target.value as SubsidiaryId)}
                  className="mt-3 block w-full min-h-[46px] rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] px-3.5 py-2.5 text-sm font-medium text-[#111815] focus:border-[#0F4C3A]"
                >
                  {SUBSIDIARIES.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name} — {sub.shortRoleFr}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dynamic Recipient Preview */}
              <div
                aria-live="polite"
                className="rounded-lg border border-[#C2DBD0] bg-[#EAF3EF] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                  À qui votre message sera envoyé
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#111815]">
                  {recipient.entityName} — {recipient.deskLabel}
                </p>
                <p className="mt-1 text-sm text-[#111815]">
                  Adresse destinataire : <span className="font-semibold">{recipient.email}</span>
                </p>
                <p className="mt-1.5 text-xs text-[#4B5751]">{recipient.note}</p>
              </div>

              {/* 3. Message details */}
              <div className="space-y-5 border-t border-[#DCE3DF] pt-6">
                <h2 className="font-display text-xl font-semibold text-[#111815]">
                  3. Vos coordonnées et votre message
                </h2>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-[#E4C2B8] bg-[#FDF3F0] p-3.5 text-sm text-[#8C2D19]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#111815]">
                      Nom et prénom <span className="text-[#D96B27]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex. Rakoto Jean"
                      className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] px-3.5 py-2 text-sm text-[#111815]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-sm font-medium text-[#111815]">
                      Organisation / Coopérative / Structure
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Optionnel"
                      className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] px-3.5 py-2 text-sm text-[#111815]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#111815]">
                      Email <span className="text-[#D96B27]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@exemple.mg"
                      className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] px-3.5 py-2 text-sm text-[#111815]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#111815]">
                      Téléphone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="033 / 034 ..."
                      className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] px-3.5 py-2 text-sm text-[#111815]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-[#111815]">
                    Objet
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={activeProfileObj.defaultSubjectFr}
                    className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] px-3.5 py-2 text-sm text-[#111815]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#111815]">
                    Message <span className="text-[#D96B27]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez votre besoin, zone géographique ou référence de dossier..."
                    className="mt-1.5 block w-full rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111815]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#4B5751]">
                    Démonstration interactive côté navigateur.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0F4C3A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#092E23] transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Envoyer le message</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Right: Official Coordinates */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-xl bg-[#092E23] p-6 text-white">
            <h2 className="font-display text-xl font-semibold text-white">
              Coordonnées officielles
            </h2>
            <p className="mt-1 text-sm text-[#C9DAD3]">
              Siège social & coordination ISA Holding
            </p>

            <ul className="mt-6 space-y-5 text-sm text-[#E2ECE7]">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A261]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#9BB8AC]">Email général</p>
                  <a
                    href={`mailto:${SITE_META.coordinates.email}`}
                    className="font-semibold text-white hover:underline underline-offset-2"
                  >
                    {SITE_META.coordinates.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A261]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#9BB8AC]">Téléphones</p>
                  <p className="font-semibold tabular-nums text-white">
                    {SITE_META.coordinates.phones[0]}
                  </p>
                  <p className="font-semibold tabular-nums text-white">
                    {SITE_META.coordinates.phones[1]}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A261]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#9BB8AC]">Adresse</p>
                  <p className="font-medium leading-relaxed text-white">
                    {SITE_META.coordinates.address}
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-6 border-t border-white/15 pt-5">
              <a
                href={SITE_META.coordinates.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#F4A261] hover:text-white transition-colors"
              >
                <span>Suivre ISA Group sur Facebook</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
