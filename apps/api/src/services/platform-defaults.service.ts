import { prisma } from '../db.js';

const categories = [
  ['barbers', 'Berberë & floktarë', 'Scissors'],
  ['beauty-salons', 'Sallone bukurie & estetikë', 'Sparkles'],
  ['spa-wellness', 'Spa, masazh & wellness', 'HeartPulse'],
  ['health-clinics', 'Klinika & mjekësi', 'Stethoscope'],
  ['dentists', 'Dentistë', 'Smile'],
  ['physiotherapy', 'Fizioterapi & rehabilitim', 'Activity'],
  ['fitness', 'Fitness, sport & trajnim', 'Dumbbell'],
  ['hotels', 'Hotele & akomodim', 'Hotel'],
  ['restaurants', 'Restorante & tavolina', 'Utensils'],
  ['taxi-transport', 'Taksi & transport', 'CarTaxiFront'],
  ['car-service', 'Servis, larje & gomisteri', 'Car'],
  ['photography', 'Fotografi & video', 'Camera'],
  ['events-venues', 'Evente & qira hapësirash', 'PartyPopper'],
  ['education', 'Kurse, mësime & konsultime', 'GraduationCap'],
  ['professional-services', 'Shërbime profesionale', 'BriefcaseBusiness'],
  ['home-services', 'Shërbime për shtëpi', 'House'],
  ['pet-care', 'Kujdes për kafshë', 'PawPrint'],
  ['legal-notary', 'Avokatë & noterë', 'Scale'],
  ['rentals', 'Qira pajisjesh & automjetesh', 'KeyRound'],
  ['tourism-activities', 'Ture & aktivitete', 'Compass'],
  ['coworking', 'Coworking & zyra', 'MonitorCog'],
  ['electronics-repair', 'Servis elektronik', 'Wrench'],
  ['child-care', 'Kujdes & aktivitete për fëmijë', 'Baby'],
  ['other', 'Tjetër', 'MoreHorizontal'],
] as const;

/**
 * Database migrations create tables, while these records are platform
 * configuration required for onboarding. Keep this idempotent so a newly
 * provisioned production database is usable without demo accounts or data.
 */
export async function ensurePlatformDefaults() {
  await Promise.all([
    ...categories.map(([slug, name, icon]) =>
      prisma.serviceCategory.upsert({
        where: { slug },
        update: { name, icon, active: true },
        create: { slug, name, icon },
      }),
    ),
    prisma.subscriptionPlan.upsert({
      where: { code: 'REZERVO_MONTHLY' },
      update: { active: true },
      create: {
        code: 'REZERVO_MONTHLY',
        name: 'Rezervo',
        description: 'Muaji i parë falas. Më pas 30 € në muaj, pa kontratë afatgjatë.',
        monthlyPrice: 30,
        limits: { staff: -1, bookings: -1, businesses: 1 },
        features: [
          'Muaji i parë falas',
          'Rezervime pa kufi',
          'Faqe publike për rezervime',
          'Ekip ose burime pa kufi',
        ],
      },
    }),
  ]);
}
