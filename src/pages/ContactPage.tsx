import { Briefcase, LifeBuoy, Mail } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface ContactChannel {
  title: string;
  description: string;
  email: string | null;
  icon: typeof Mail;
}

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact',
    description:
      'Get in touch with the CreatorLENS team for general, support, or business enquiries.',
    path: '/contact',
  });

  const channels: ContactChannel[] = [
    {
      title: 'General Enquiries',
      description: 'Questions about CreatorLENS, upcoming launch updates, or media kit requests.',
      email: SITE_CONFIG.contact.generalEmail,
      icon: Mail,
    },
    {
      title: 'Support Enquiries',
      description: 'Help with device compatibility, recording workflows, or app feedback.',
      email: SITE_CONFIG.contact.supportEmail,
      icon: LifeBuoy,
    },
    {
      title: 'Business Enquiries',
      description: 'Creator partnerships, press, and collaboration opportunities.',
      email: SITE_CONFIG.contact.businessEmail,
      icon: Briefcase,
    },
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA] uppercase">Contact</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get in touch.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Reach out to the CreatorLENS team through the appropriate channel below.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <Reveal
                key={channel.title}
                className="flex flex-col justify-between rounded-2xl border border-[#27272F] bg-[#111116] p-6"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#27272F] bg-[#17171F] text-[#A78BFA]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-white">{channel.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {channel.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#27272F] pt-4">
                  {channel.email ? (
                    <a
                      href={`mailto:${channel.email}`}
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#A78BFA] transition-colors hover:text-white"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="break-all">{channel.email}</span>
                    </a>
                  ) : (
                    <p className="text-xs leading-relaxed text-[#A1A1AA]">
                      {SITE_CONFIG.contact.unconfiguredNotice}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 rounded-2xl border border-[#27272F] bg-[#111116] p-6 text-sm leading-relaxed text-[#A1A1AA]">
          <strong className="text-white">Pre-Launch Note:</strong> CreatorLENS operates as a
          lightweight static website without a backend form server. Official email addresses will be
          enabled here prior to public launch.
        </Reveal>
      </div>
    </section>
  );
}
