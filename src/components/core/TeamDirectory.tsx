import Image from "next/image";
import { ChevronDown } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  phone?: string;
  email?: string;
  image?: string;
}

interface TeamSection {
  title: string;
  members: TeamMember[];
}

function getInitials(name: string) {
  const parts = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase());

  return parts.join("");
}

const teamSections: TeamSection[] = [
  {
    title: "Management",
    members: [
      { name: "Elvin Bugge",    role: "CEO",                   phone: "+47 911 01 112",   email: "elvin.bugge@aqua-pharma.com", image: "/images/wp/team/elvin-bugge.png" },
      { name: "Hanne Mertens",  role: "COO",                   phone: "+32 486 03 9069",  email: "hanne.mertens@aqua-pharma.com", image: "/images/wp/team/hanne-mertens.png" },
      { name: "Synnøve Venås", role: "HR Business Partner",   phone: "+47 950 46 704",   email: "synnove.venas@aquatiq.com", image: "/images/wp/team/synnove-venas.png" },
    ],
  },
  {
    title: "Business Unit — South America",
    members: [
      { name: "Cesar Corona",                   role: "General Manager, South America",             phone: "+56 982 986 118",  email: "cesar.corona@aqua-pharma.com", image: "/images/wp/team/cesar-corona.png" },
      { name: "Luis Robles",                    role: "General Manager, Ecuador",                                              email: "luis.robles@aqua-pharma.com", image: "/images/wp/team/luis-robles.png" },
      { name: "María de los Angeles Brahm",     role: "Manager Técnico Veterinario",                phone: "+56 938 622 802",  email: "angeles.brahm@aqua-pharma.com", image: "/images/wp/team/maria-brahm.png" },
      { name: "Ivan Contreras",                 role: "Treatment Expert",                           phone: "+56 982 792 889",  email: "ivan.contreras@aqua-pharma.com", image: "/images/wp/team/ivan-contreras.png" },
      { name: "Rodrigo Seitz",                  role: "Logistics Manager",                          phone: "+56 934 681 931",  email: "rodrigo.seitz@aqua-pharma.com", image: "/images/wp/team/rodrigo-seitz.png" },
      { name: "Bruno Paredes",                  role: "Service Technician",                         phone: "+56 9 3197 9117",  email: "bruno.paredes@aqua-pharma.com", image: "/images/wp/team/bruno-paredes.png" },
      { name: "Guido Véliz",                   role: "Manager Técnico Veterinario & Project Manager", phone: "+56 9 3243 8371", email: "guido.veliz@aqua-pharma.com" },
      { name: "Juan Carlos Silva Hinojosa -EXT",     role: "Safety Coordination", image: "/images/wp/team/juan-carlos-silva.png" },
    ],
  },
  {
    title: "Business Unit — North Atlantic",
    members: [
      { name: "Hanne Mertens",      role: "COO",                                               phone: "+32 486 03 9069",  email: "hanne.mertens@aqua-pharma.com", image: "/images/wp/team/hanne-mertens.png" },
      { name: "Rachel Brown",       role: "Business Development Manager",                      phone: "+44 7961 030 229", email: "rachel.brown@aqua-pharma.com", image: "/images/wp/team/rachel-brown.png" },
      { name: "Julie Bugge",        role: "Marine Biology Project Manager & Quality Coordinator", phone: "+47 951 62 390", email: "julie.bugge@aqua-pharma.com", image: "/images/wp/team/julie-bugge.png" },
      { name: "Carole Hedges",      role: "Business Coordination, Quality & Logistics Manager", phone: "+44 784 381 7253", email: "carole.hedges@aqua-pharma.com", image: "/images/wp/team/carole-hedges.png" },
      { name: "Álvaro Véjar Zúñiga", role: "Business Coordination, Logistics & Customer Service Manager", phone: "+44 746 857 7063", email: "alvaro.vejar@aquatiq.com", image: "/images/wp/team/alvaro-vejar-zuniga.png" },
      { name: "Peter Coull",        role: "Treatment Supervisor",                               phone: "+44 7286 555447",  email: "peter.coull@aqua-pharma.com" },
    ],
  },
  {
    title: "Business Unit — South-East Asia",
    members: [
      { name: "Markus Wu",             role: "General Manager, South-East Asia",  phone: "+62 817 819 567",      email: "markus.wu@aqua-pharma.com", image: "/images/wp/team/markus-wu.png" },
      { name: "Atletico Nathanael",    role: "Field Support Coordinator & Logistics Coordinator", phone: "+62 8787 6811 555", email: "atletico.nathanael@aqua-pharma.com", image: "/images/wp/team/atletico-nathanael.png" },
      { name: "Margareth Famunghui",   role: "Microbiology Lead Researcher",      phone: "+62 81289260861",      email: "margareth.famunghui@aqua-pharma.com", image: "/images/wp/team/margareth-famunghui.png" },
      { name: "Chesa Febrizky",        role: "Microbiology Tech Farm Support",    phone: "+62 81223789878",      email: "chesa.febrizky@aqua-pharma.com" },
      { name: "Hemi Tri Fani",         role: "Aquaculture Laboratory Analyst",   phone: "+62 85712824024",      email: "hemi.trifani@aqua-pharma.com" },
      { name: "Spiridion Adventino",   role: "Technical Coordinator",             phone: "+62 812 3165 8506",    email: "spiridion.adventino@aqua-pharma.com", image: "/images/wp/team/spiridion-adventino.png" },
    ],
  },
  {
    title: "Technical & HSE",
    members: [
      { name: "Fernando Suardi", role: "Global Technical & HSE Manager", phone: "+55 41 999348329", email: "fernando.suardi@aqua-pharma.com", image: "/images/wp/team/fernando-suardi.png" },
    ],
  },
  {
    title: "Research & Development",
    members: [
      { name: "Roy Strøm",      role: "Concept Expert & Internal Training",  phone: "+47 948 70 381",  email: "roy.strom@aqua-pharma.com", image: "/images/wp/team/roy-strom.png" },
      { name: "Tom Candy",      role: "Product & Regulatory Expert",         phone: "+44 738 424 2850", email: "tom.candy@aqua-pharma.com", image: "/images/wp/team/tom-candy.png" },
      { name: "Mike Friedman",  role: "Principal Data Scientist & Project Coordinator", phone: "+32 472 07 41 73", email: "mike.friedman@aqua-pharma.com" },
    ],
  },
  {
    title: "Business Services",
    members: [
      { name: "Julio Doval Garcia", role: "Controller South America",                    phone: "+47 481 29 777",  email: "julio.doval@aquatiq.com", image: "/images/wp/team/julio-doval-garcia.png" },
      { name: "Audrey Campbell",    role: "Spare Parts and Administrative Coordinator",  phone: "+44 7586 289639", email: "audrey.campbell@aqua-pharma.com", image: "/images/wp/team/audrey-campbell.png" },
    ],
  },
];


export function TeamDirectory({ titles }: { titles: Record<string, string> }) {
  return <div className="mx-auto mt-12 max-w-[100rem] divide-y divide-(--brand-blue)/20 border-y border-(--brand-blue)/20">
    {teamSections.map(section => (
      <details key={section.title} name="team-region" className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-xl font-medium text-(--brand-blue) hover:underline md:text-2xl [&::-webkit-details-marker]:hidden">
          {titles[section.title] ?? section.title}
          <ChevronDown aria-hidden="true" className="shrink-0 group-open:rotate-180" />
        </summary>
        <ul className="grid gap-8 pb-10 md:grid-cols-2 xl:grid-cols-3">
          {section.members.map(member => (
            <li key={member.name} className="flex min-w-0 gap-4">
              {member.image ? (
                <Image src={member.image} alt="" width={72} height={72} className="size-16 shrink-0 rounded-full object-cover md:size-[4.5rem]" />
              ) : (
                <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-(--brand-blue-soft) text-xl text-(--brand-blue) md:size-[4.5rem]">{getInitials(member.name)}</span>
              )}
              <div className="min-w-0 [overflow-wrap:anywhere]">
                <h3 className="text-lg font-semibold text-(--brand-blue)">{member.name}</h3>
                <p className="mb-2 text-sm text-(--brand-ink-muted)">{member.role}</p>
                {member.email && <a className="block py-1 text-sm underline underline-offset-4" href={`mailto:${member.email}`}>{member.email}</a>}
                {member.phone && <a className="block py-1 text-sm hover:underline" href={`tel:${member.phone.replaceAll(" ", "")}`}>{member.phone}</a>}
              </div>
            </li>
          ))}
        </ul>
      </details>
    ))}
  </div>;
}
