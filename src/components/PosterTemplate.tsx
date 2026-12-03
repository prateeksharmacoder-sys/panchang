import React from 'react';
import type { PanchangPosterData } from '../types/panchang';
import {
  buildHeaderLines,
  buildPhoneLine,
  buildPosterRows,
  computeBannerFontSize,
  computeChoghadiyaSizing,
  computeHeaderFontSizes,
  computeValueFontSize,
} from '../../shared/posterHelpers.js';

interface PosterTemplateProps {
  data: PanchangPosterData;
  id?: string;
}

export const PosterTemplate: React.FC<PosterTemplateProps> = ({ data, id }) => {
  const { line1, line2 } = buildHeaderLines(data);
  const { size1, size2 } = computeHeaderFontSizes(line1, line2);
  const rows = buildPosterRows(data);
  const phoneLine = buildPhoneLine(data);
  const servicesText = (data.servicesText || '').trim();
  const panditName = (data.panditName || '').trim();
  const bannerFontSize = computeBannerFontSize(panditName);
  const choghadiyaCount = rows.find((r) => r.key === 'choghadiya')?.lines?.length ?? 0;
  const choghadiyaSizing = computeChoghadiyaSizing(choghadiyaCount);

  return (
    <div id={id} className="panchang-poster" data-poster-root="true">
      {/* SECTION A – TOP RED HEADER */}
      <header className="poster-header">
        <div className="poster-header-line1" style={{ fontSize: `${size1}px` }}>
          {line1}
        </div>
        {line2 ? (
          <div className="poster-header-line2" style={{ fontSize: `${size2}px` }}>
            {line2}
          </div>
        ) : null}
      </header>

      {/* SECTION B – MAIN PANCHANG TABLE */}
      <section className="poster-table" aria-label="पंचांग विवरण">
        {rows.map((row, idx) => {
          const rowClasses = [
            'poster-row',
            idx === 0 ? 'poster-row--first' : '',
            row.variant === 'white' ? 'poster-row--white' : 'poster-row--pink',
            row.rowType === 'choghadiya' ? 'poster-row--choghadiya' : '',
            row.rowType === 'special' ? 'poster-row--special' : '',
          ]
            .filter(Boolean)
            .join(' ');

          const valueClasses = [
            'poster-value',
            row.protectedZone === 'rashi' ? 'poster-value--rashi' : '',
            row.protectedZone === 'choghadiya' ? 'poster-value--choghadiya' : '',
            row.protectedZone === 'special' ? 'poster-value--special' : '',
          ]
            .filter(Boolean)
            .join(' ');

          if (row.rowType === 'choghadiya') {
            return (
              <div key={row.key} className={rowClasses}>
                <div className="poster-label">{row.label}</div>
                <div className={valueClasses}>
                  <div className="poster-choghadiya-list">
                    {(row.lines ?? []).map((entry, entryIdx) => (
                      <div
                        key={entryIdx}
                        className="poster-choghadiya-item"
                        style={{
                          fontSize: `${choghadiyaSizing.fontSize}px`,
                          lineHeight: choghadiyaSizing.lineHeight,
                        }}
                      >
                        {entry}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          const valFontSize = computeValueFontSize(
            row.value ?? '',
            Boolean(row.protectedZone)
          );

          return (
            <div key={row.key} className={rowClasses}>
              <div className="poster-label">{row.label}</div>
              <div className={valueClasses} style={{ fontSize: `${valFontSize}px` }}>
                {row.value || ''}
              </div>
            </div>
          );
        })}
      </section>

      {/* SECTION E – BOTTOM LEFT CONTACT */}
      {(servicesText || phoneLine) && (
        <div className="poster-bottom-contact">
          {servicesText ? <p className="poster-services-line">{servicesText}</p> : null}
          {phoneLine ? <p className="poster-phones-line">{phoneLine}</p> : null}
        </div>
      )}

      {/* SECTION E – BOTTOM RIGHT PORTRAIT */}
      {data.portraitUrl ? (
        <div
          className={
            data.portraitStyle === 'circle'
              ? 'poster-portrait-circle'
              : 'poster-portrait-cutout'
          }
        >
          <img src={data.portraitUrl} alt={panditName || 'पंडित जी'} />
        </div>
      ) : null}

      {/* SECTION E – NAME BANNER */}
      {panditName ? (
        <div className="poster-banner">
          <p className="poster-banner-name" style={{ fontSize: `${bannerFontSize}px` }}>
            {panditName}
          </p>
        </div>
      ) : null}
    </div>
  );
};
