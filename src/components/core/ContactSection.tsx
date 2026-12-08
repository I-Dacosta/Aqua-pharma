"use client";

import { ActionLabel } from "@/components/core/ActionLabels";
import { AnimatedArrowButton } from "../ui/AnimatedArrowCta";
import { SectionDivider } from "../ui/SectionDivider";
import { useSiteLocale } from "@/components/core/SiteLocaleProvider";

export function ContactSection({ title, description, showEmptyDescription = false }: { title?: string; description?: string; showEmptyDescription?: boolean } = {}) {
    const { content } = useSiteLocale();
    const heading = title || content.contact.title;
    const intro = description ?? content.contact.description;

    return (
        <section id="contact" className="flex min-h-[66vh] items-center border-t border-(--brand-blue)/10 bg-(--brand-paper) px-6 py-16 text-(--brand-dark) md:px-12 md:py-24 lg:px-20">
            <div className="mx-auto grid w-full max-w-[100rem] grid-cols-1 gap-12 md:gap-16 lg:grid-cols-2 lg:gap-24">
                <div className="space-y-10 flex flex-col justify-center">
                    <h2 className="font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.1] text-(--brand-blue)">
                        {heading}
                    </h2>
                    <SectionDivider className="max-w-24 bg-(--brand-blue)/20" />
                    {intro || showEmptyDescription ? (
                        <p className="type-body max-w-md font-light text-(--brand-dark)/80">
                            {intro}
                        </p>
                    ) : null}

                    <div className="pt-8 space-y-3">
                        <a href="mailto:contact@aqua-pharma.com" className="block text-[1.2rem] font-medium tracking-wide text-(--brand-blue) transition-colors hover:text-(--brand-glaucous)">
                            contact@aqua-pharma.com
                        </a>
                        <p className="text-[1.1rem] font-light text-(--brand-dark)/70">
                            +47 61 24 70 10
                        </p>
                    </div>

                    <div className="pt-12">
                        <h3 className="mb-4 text-[0.875rem] font-medium uppercase text-(--brand-blue)/80">{content.contact.headquartersLabel}</h3>
                        <p className="mb-6 text-[1.05rem] font-light leading-[1.8] text-(--brand-dark)/70">
                            Belgium
                        </p>
                    </div>
                </div>

                <div className="rounded-[8px] border-[1px] border-(--brand-blue)/10 bg-transparent backdrop-blur-sm p-8 md:p-14">
                    <form className="space-y-8" onSubmit={(event) => { event.preventDefault(); const form = event.currentTarget; const get = (id: string) => (form.querySelector(`#${id}`) as HTMLInputElement | HTMLTextAreaElement).value; const subject = encodeURIComponent(get("contact-subject")); const message = encodeURIComponent(`${get("contact-first-name")} ${get("contact-last-name")}\n${get("contact-email")}\n\n${get("contact-message")}`); window.location.href = `mailto:contact@aqua-pharma.com?subject=${subject}&body=${message}`; }}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label htmlFor="contact-first-name" className="eyebrow text-(--brand-blue)/80">{content.contact.form.firstName}</label>
                                <input id="contact-first-name" name="given-name" autoComplete="given-name" type="text" className="w-full border-b border-(--brand-blue)/55 bg-transparent px-0 py-3 text-[1.1rem] font-light text-(--brand-dark) transition-colors focus:border-(--brand-blue) focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-blue) placeholder-transparent" />
                            </div>
                            <div className="space-y-3">
                                <label htmlFor="contact-last-name" className="eyebrow text-(--brand-blue)/80">{content.contact.form.lastName}</label>
                                <input id="contact-last-name" name="family-name" autoComplete="family-name" type="text" className="w-full border-b border-(--brand-blue)/55 bg-transparent px-0 py-3 text-[1.1rem] font-light text-(--brand-dark) transition-colors focus:border-(--brand-blue) focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-blue) placeholder-transparent" />
                            </div>
                        </div>
                        <div className="space-y-3">
                            <label htmlFor="contact-email" className="eyebrow text-(--brand-blue)/80">{content.contact.form.email}</label>
                            <input id="contact-email" name="email" autoComplete="email" required spellCheck={false} type="email" className="w-full border-b border-(--brand-blue)/55 bg-transparent px-0 py-3 text-[1.1rem] font-light text-(--brand-dark) transition-colors focus:border-(--brand-blue) focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-blue) placeholder-transparent" />
                        </div>
                        <div className="space-y-3">
                            <label htmlFor="contact-subject" className="eyebrow text-(--brand-blue)/80">{content.contact.form.subject}</label>
                            <input id="contact-subject" name="subject" type="text" className="w-full border-b border-(--brand-blue)/55 bg-transparent px-0 py-3 text-[1.1rem] font-light text-(--brand-dark) transition-colors focus:border-(--brand-blue) focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-blue) placeholder-transparent" />
                        </div>
                        <div className="space-y-3">
                            <label htmlFor="contact-message" className="eyebrow text-(--brand-blue)/80">{content.contact.form.message}</label>
                            <textarea id="contact-message" name="message" required rows={4} className="w-full resize-none border-b border-(--brand-blue)/55 bg-transparent px-0 py-3 text-[1.1rem] font-light text-(--brand-dark) transition-colors focus:border-(--brand-blue) focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--brand-blue)"></textarea>
                        </div>

                        <div className="flex items-start gap-4 mt-10">
                            <input type="checkbox" id="terms" required className="mt-1 h-4 w-4 shrink-0 rounded-none border-(--brand-blue)/55 text-(--brand-blue) focus:ring-(--brand-blue)" />
                            <label htmlFor="terms" className="cursor-pointer text-[0.95rem] font-light leading-relaxed text-(--brand-dark)/75">
                                {content.contact.form.consent}
                            </label>
                        </div>

                        <AnimatedArrowButton
                            type="submit"
                            className="brand-button mt-12 w-full"
                            motionClassName="!translate-x-0"
                        >
                            <ActionLabel name="submit">{content.contact.form.submit}</ActionLabel>
                        </AnimatedArrowButton>
                    </form>
                </div>
            </div>
        </section>
    );
}
