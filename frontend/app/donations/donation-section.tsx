"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { homeContent } from "../content";
import { Icon } from "../icons";
import { donationContent as content } from "./content";
import styles from "./donations.module.css";

type Campaign = (typeof content.campaigns)[number];

const formatNumber = new Intl.NumberFormat("en-US");

function Amount({ value }: { value: number }) {
  return (
    <strong><bdi dir="ltr">{formatNumber.format(value)}</bdi> {content.currency}</strong>
  );
}

function PaymentMethods() {
  return (
    <ul className={styles.paymentMethods} aria-label={content.quick.paymentLabel}>
      <li className={styles.mada} aria-label="مدى"><i aria-hidden="true" /><span lang="en">mada</span></li>
      <li className={styles.visa} lang="en">VISA</li>
      <li className={styles.mastercard} aria-label="Mastercard"><i aria-hidden="true" /><i aria-hidden="true" /></li>
      <li className={styles.transfer}><Icon name="landmark" /><span>{content.quick.bankTransfer}</span></li>
    </ul>
  );
}

function CampaignCard({ campaign, onSelect }: { campaign: Campaign; onSelect: () => void }) {
  const { title, description, image, goal, progress } = campaign;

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
          <div><dt>{content.goalLabel}</dt><dd><Amount value={goal} /></dd></div>
          <div><dt>{content.remainingLabel}</dt><dd><Amount value={Math.round(goal * (100 - progress) / 100)} /></dd></div>
        </dl>
        <button className={styles.action} type="button" onClick={onSelect} aria-label={`${content.action}، ${title}`}>
          {content.action}
        </button>
      </div>
    </article>
  );
}

export function DonationSection() {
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
    setMessage(amount === null ? content.quick.missingAmount : content.quick.preview);
    if (amount === null) firstAmount.current?.focus();
  }

  return (
    <section className={styles.section} id="donations" aria-labelledby="donations-title">
      <div className={`page-width page-width-aligned ${styles.container}`}>
        <header className={styles.heading} data-motion="reveal" data-motion-from="right">
          <h2 id="donations-title">{content.title}</h2>
          <p>{content.description}</p>
        </header>

        <div className={styles.layout}>
          <aside className={styles.sidebar} aria-labelledby="quick-donation-title" data-motion="reveal" data-motion-from="right">
            <form ref={formRef} className={styles.quick} onSubmit={submitDonation} data-hover-card>
              <h3 id="quick-donation-title">{content.quick.title}</h3>
              <fieldset className={styles.amounts}>
                <legend>{content.quick.amountLabel}</legend>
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
                {content.quick.destinationLabel}
                <span>
                  <select ref={destinationField} value={destination} onChange={(event) => { setDestination(event.target.value); setMessage(""); }}>
                    <option value="">{content.quick.general}</option>
                    {content.campaigns.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
                  </select>
                  <Icon name="chevronDown" />
                </span>
              </label>
              <button className={styles.action} type="submit">{content.action}</button>
              <PaymentMethods />
              <p className={styles.message} role="status">{message}</p>
            </form>

            <p className={styles.impact}>
              <strong>{content.impact.label}</strong>
              <span><bdi dir="ltr">{beneficiaryCount}+</bdi> {content.impact.beneficiaries}</span>
              <span><bdi dir="ltr">{projectCount}+</bdi> {content.impact.projects}</span>
            </p>
          </aside>

          <div className={styles.campaigns} data-motion="grid" data-motion-from="bottom">
            {content.campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} onSelect={() => chooseCampaign(campaign.id)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
