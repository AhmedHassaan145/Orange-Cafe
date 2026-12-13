'use client';

import { useState } from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { branches, type Branch } from '@/lib/data';
import { useLanguage } from '@/components/language-provider';

const branchGroups = Array.from(new Set(branches.map((branch) => branch.city))).map(
  (city) => ({
    city,
    locations: branches.filter((branch) => branch.city === city),
    cityAr: branches.find((branch) => branch.city === city)?.cityAr,
  }),
);

function getDialablePhone(phone: string) {
  return phone
    .replace(/[\u0660-\u0669]/g, (digit) =>
      String(digit.charCodeAt(0) - 0x0660),
    )
    .replace(/[\u06f0-\u06f9]/g, (digit) =>
      String(digit.charCodeAt(0) - 0x06f0),
    )
    .replace(/[^\d+]/g, '');
}

export function Branches() {
  const { language, t } = useLanguage();
  const [activeCityIndex, setActiveCityIndex] = useState(0);
  const [activeLocationId, setActiveLocationId] = useState(
    branchGroups[0].locations[0].id,
  );
  const activeGroup = branchGroups[activeCityIndex];
  const activeLocation =
    activeGroup.locations.find((location) => location.id === activeLocationId) ??
    activeGroup.locations[0];
  const activeBranch = activeLocation;
  const activeCity =
    language === 'ar' ? activeGroup.cityAr ?? activeGroup.city : activeGroup.city;
  const activeLocationName =
    language === 'ar'
      ? activeLocation.nameAr ?? activeLocation.name
      : activeLocation.name;
  const activeAddress =
    language === 'ar'
      ? activeBranch.addressAr ?? activeBranch.address
      : activeBranch.address;
  const activeHours =
    language === 'ar'
      ? activeBranch.hoursAr ?? activeBranch.hours
      : activeBranch.hours;
  const activePhone =
    language === 'ar'
      ? activeBranch.phoneAr ?? activeBranch.phone
      : activeBranch.phone;
  const numberOfBranches =
    language === 'ar'
      ? new Intl.NumberFormat('ar-EG').format(activeGroup.locations.length)
      : activeGroup.locations.length;

  function selectCity(index: number) {
    const group = branchGroups[index];
    setActiveCityIndex(index);
    setActiveLocationId(group.locations[0].id);
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {t('visitUs')}
        </span>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {t('findNearest')}
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          {t('chooseBranch')}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {branchGroups.map((group, index) => (
          <button
            key={group.city}
            type="button"
            onClick={() => selectCity(index)}
            aria-pressed={activeCityIndex === index}
            className={
              'flex min-h-12 items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors sm:min-h-14 sm:px-4 sm:text-sm ' +
              (language === 'ar' ? 'text-right ' : 'text-left ') +
              (activeCityIndex === index
                ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                : 'border-border bg-background text-foreground hover:bg-accent/10')
            }
          >
            <span>
              {language === 'ar' ? group.cityAr ?? group.city : group.city}
            </span>
            <span
              className={
                'shrink-0 rounded-full px-2 py-0.5 text-[10px] sm:text-xs ' +
                (activeCityIndex === index
                  ? 'bg-primary-foreground/15'
                  : 'bg-muted text-muted-foreground')
              }
            >
              {group.locations.length}
            </span>
          </button>
        ))}
      </div>

      <div id="branch-locations" className="mt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t('branchCount')
            .replace('{count}', String(numberOfBranches))
            .replace('{city}', activeCity)}
        </p>
        <div
          className={
            'grid gap-2 sm:grid-cols-3 ' +
            (activeGroup.locations.length === 1 ? 'grid-cols-1' : 'grid-cols-2')
          }
        >
          {activeGroup.locations.map((location, index) => (
            <button
              key={location.id}
              type="button"
              onClick={() => setActiveLocationId(location.id)}
              aria-pressed={activeLocation.id === location.id}
              className={
                'flex min-w-0 items-center gap-2.5 rounded-xl border p-3 transition-colors sm:p-4 ' +
                (language === 'ar' ? 'text-right ' : 'text-left ') +
                (activeLocation.id === location.id
                  ? 'border-primary/50 bg-primary/5 shadow-sm'
                  : 'border-border bg-background hover:border-primary/30')
              }
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary sm:h-9 sm:w-9 sm:text-xs">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">
                  {language === 'ar'
                    ? location.nameAr ?? location.name
                    : location.name}
                </span>
                <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                  {(language === 'ar'
                    ? location.addressAr ?? location.address
                    : location.address) ?? t('addressSoon')}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 min-[375px]:grid-cols-[1.05fr_0.95fr] items-stretch gap-3 sm:gap-5 lg:mt-6">
        <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted sm:aspect-[4/3] lg:aspect-[16/10]">
          {activeBranch.mapEmbedUrl ? (
            <iframe
              title={`${activeCity} ${activeLocationName} ${
                language === 'ar' ? 'الخريطة' : 'map'
              }`}
              src={activeBranch.mapEmbedUrl}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center bg-secondary/50 px-3 text-center sm:px-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-12 sm:w-12">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <p className="mt-2 text-xs font-semibold sm:mt-3 sm:text-base">
                {t('mapPinSoon')}
              </p>
              <p className="mt-1 hidden max-w-xs text-sm text-muted-foreground sm:block">
                {t('addExactAddress')}
              </p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-background p-3 sm:p-5">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-primary sm:text-xs">
            {t('selectedBranch')}
          </p>
          <h3 className="mt-1 break-words font-display text-sm font-semibold leading-tight sm:text-xl">
            {activeLocationName}
            <span className="block text-muted-foreground sm:inline">
              <span className="hidden sm:inline"> · </span>
              {activeCity}
            </span>
          </h3>
          {activeAddress || activeHours || activePhone ? (
            <div className="mt-3 space-y-3 text-[10px] leading-4 sm:mt-4 sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0 sm:text-sm sm:leading-normal">
              {activeAddress && (
                <div className="flex items-start gap-1.5 sm:gap-2.5">
                  <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-primary sm:h-4 sm:w-4" />
                  <span>{activeAddress}</span>
                </div>
              )}
              {activeHours && (
                <div className="flex items-start gap-1.5 sm:gap-2.5">
                  <Clock className="mt-0.5 h-3 w-3 shrink-0 text-primary sm:h-4 sm:w-4" />
                  <span>{activeHours}</span>
                </div>
              )}
              {activePhone && (
                <div className="flex items-start gap-1.5 sm:gap-2.5">
                  <Phone className="mt-0.5 h-3 w-3 shrink-0 text-primary sm:h-4 sm:w-4" />
                  <a
                    href={`tel:${getDialablePhone(activePhone)}`}
                    dir="ltr"
                    className="transition-colors hover:text-primary"
                  >
                    {activePhone}
                  </a>
                </div>
              )}
            </div>
          ) : (
            <p className="mt-2 text-[10px] leading-4 text-muted-foreground sm:text-sm sm:leading-normal">
              {t('addBranchDetails')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
