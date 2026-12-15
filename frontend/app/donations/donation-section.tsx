"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { homeContent } from "../content";
import { getDictionary } from "../i18n/dictionaries";
import { useLocale } from "../i18n/locale-context";
import { Icon } from "../icons";
import { donationContent as content } from "./content";
import styles from "./donations.module.css";

type Campaign = (typeof content.campaigns)[number];

const formatNumber = new Intl.NumberFormat("en-US");

function Amount({ value, currency }: { value: number; currency: string }) {
  return (
    <strong><bdi dir="ltr">{formatNumber.format(value)}</bdi> {currency}</strong>
  );
}

function PaymentMethods({ paymentLabel, bankTransfer }: { paymentLabel: string; bankTransfer: string }) {
  return (
    <ul className={styles.paymentMethods} aria-label={paymentLabel}>
      <li className={styles.mada} aria-label="mada"><i aria-hidden="true" /><span lang="en">mada</span></li>
      <li className={styles.visa} lang="en">VISA</li>
      <li className={styles.mastercard} aria-label="Mastercard"><i aria-hidden="true" /><i aria-hidden="true" /></li>
      <li className={styles.transfer}><Icon name="landmark" /><span>{bankTransfer}</span></li>
    </ul>
  );
}

function CampaignCard({
  campaign,
  title,
  description,
  goalLabel,
  remainingLabel,
  currency,
  actionLabel,
  onSelect,
}: {
  campaign: Campaign;
  title: string;
  description: string;
  goalLabel: string;
  remainingLabel: string;
  currency: string;
  actionLabel: string;
  onSelect: () => void;
}) {
  const { image, goal, progress } = campaign;

  return (
    <article className={styles.campaign} data-hover-card>
      <div className={styles.photo}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 420px) 92vw, (max-width: 600px) 45vw, 30vw"
          style={{ objectPosition: image.position }}
          unoptimized
        />
      </div>
      <div className={styles.campaignBody}>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.progress}>
          <bdi dir="ltr">{progress}%</bdi>
          <progress value={progress} max={100} aria-label={title} />
        </div>
        <dl className={styles.funding}>
          <div><dt>{goalLabel}</dt><dd><Amount value={goal} currency={currency} /></dd></div>
          <div><dt>{remainingLabel}</dt><dd><Amount value={Math.round(goal * (100 - progress) / 100)} currency={currency} /></dd></div>
        </dl>
        <button className={styles.action} type="button" onClick={onSelect} aria-label={`${actionLabel}, ${title}`}>
          {actionLabel}
        </button>
      </div>
    </article>
  );
}

export function DonationSection() {
  const { locale } = useLocale();
  const dict = getDictionary(locale).donations;
  const [amount, setAmount] = useState<number | null>(null);
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const firstAmount = useRef<HTMLButtonElement>(null);
  const destinationField = useRef<HTMLSelectElement>(null);
  const projectCount = homeContent.statistics.find(({ icon }) => icon === "building")?.value;
  const beneficiaryCount = homeContent.statistics.find(({ icon }) => icon === "people")?.value;

  function chooseCampaign(id: Campaign["id"]) {
    setDestination(id);
    setMessage("");
    (amount === null ? firstAmount.current : destinationField.current)?.focus({ preventScroll: true });
    formRef.current?.scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function submitDonation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(amount === null ? dict.missingAmount : dict.preview);
    if (amount === null) firstAmount.current?.focus();
  }

  return (
    <section className={styles.section} id="donations" aria-labelledby="donations-title">
      <div className={`page-width page-width-aligned ${styles.container}`}>
        <header className={styles.heading} data-motion="reveal" data-motion-from="right">
          <h2 id="donations-title">{dict.title}</h2>
          <p>{dict.description}</p>
        </header>

        <div className={styles.layout}>
          <aside className={styles.sidebar} aria-labelledby="quick-donation-title" data-motion="reveal" data-motion-from="right">
            <form ref={formRef} className={styles.quick} onSubmit={submitDonation} data-hover-card>
              <h3 id="quick-donation-title">{dict.quickTitle}</h3>
              <fieldset className={styles.amounts}>
                <legend>{dict.amountLabel}</legend>
                {content.quick.amounts.map((value, index) => (
                  <button
                    key={value}
                    ref={index === 0 ? firstAmount : undefined}
                    type="button"
                    aria-pressed={amount === value}
                    onClick={() => { setAmount(value); setMessage(""); }}
                  >
                    {value}
                  </button>
                ))}
              </fieldset>

              <label className={styles.destination}>
                {dict.destinationLabel}
                <span>
                  <select ref={destinationField} value={destination} onChange={(event) => { setDestination(event.target.value); setMessage(""); }}>
                    <option value="">{dict.general}</option>
                    {content.campaigns.map((campaign) => (
                      <option key={campaign.id} value={campaign.id}>
                        {dict.campaigns[campaign.id]?.title ?? campaign.title}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevronDown" />
                </span>
              </label>

              <button className={styles.submit} type="submit">{dict.action}</button>
              {message && <p className={styles.status} role="status">{message}</p>}
              <PaymentMethods paymentLabel={dict.paymentLabel} bankTransfer={dict.bankTransfer} />
            </form>

            {beneficiaryCount && projectCount && (
              <div className={styles.impact} aria-label={dict.impactLabel} data-hover-card>
                <h3>{dict.impactLabel}</h3>
                <dl>
                  <div><dt>{dict.beneficiaries}</dt><dd><bdi dir="ltr">{beneficiaryCount}+</bdi></dd></div>
                  <div><dt>{dict.projects}</dt><dd><bdi dir="ltr">{projectCount}+</bdi></dd></div>
                </dl>
              </div>
            )}
          </aside>

          <div className={styles.campaigns} data-motion="grid" data-motion-from="left">
            {content.campaigns.map((campaign) => {
              const t = dict.campaigns[campaign.id];
              return (
                <CampaignCard
                  key={campaign.id}
                  campaign={campaign}
                  title={t?.title ?? campaign.title}
                  description={t?.description ?? campaign.description}
                  goalLabel={dict.goalLabel}
                  remainingLabel={dict.remainingLabel}
                  currency={dict.currency}
                  actionLabel={dict.action}
                  onSelect={() => chooseCampaign(campaign.id)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
