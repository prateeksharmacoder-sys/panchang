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
      {/* OUTER DOUBLE BORDER FRAME & 4 CORNER MANDALAS */}
      <div className="poster-frame-outer" aria-hidden="true" />
      <div className="poster-frame-inner" aria-hidden="true" />
      <img
        src="/images/ornaments/corner-tl.png"
        alt=""
        className="poster-corner poster-corner--tl"
        aria-hidden="true"
      />
      <img
        src="/images/ornaments/corner-tr.png"
        alt=""
        className="poster-corner poster-corner--tr"
        aria-hidden="true"
      />
      <img
        src="/images/ornaments/corner-bl.png"
        alt=""
        className="poster-corner poster-corner--bl"
        aria-hidden="true"
      />
      <img
        src="/images/ornaments/corner-br.png"
        alt=""
        className="poster-corner poster-corner--br"
        aria-hidden="true"
      />

      {/* TOP VAISHNAVA SYMBOL GROUP + SIDE FLOURISHES */}
      <div className="poster-top-emblems" aria-hidden="true">
        <img
          src="/images/ornaments/side-flourish-l.png"
          alt=""
          className="poster-flourish-img"
        />
        <img
          src="/images/top-emblems.png"
          alt=""
          className="poster-emblems-img"
        />
        <img
          src="/images/ornaments/side-flourish-r.png"
          alt=""
          className="poster-flourish-img"
        />
      </div>

      {/* DIVIDER WITH LOTUS (BELOW SYMBOL) */}
      <div className="poster-divider-lotus" aria-hidden="true">
        <img src="/images/ornaments/divider-lotus.png" alt="" />
      </div>

      {/* SECTION A – RED ROUNDED HEADER */}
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

      {/* LOTUS ICON (SMALL) ABOVE TABLE */}
      <div className="poster-divider-table-top" aria-hidden="true">
        <img src="/images/ornaments/small-lotus.png" alt="" />
      </div>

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

      {/* SECTION E – BOTTOM LEFT DIVIDER + CONTACT */}
      {(servicesText || phoneLine) && (
        <div className="poster-bottom-contact">
          <div className="poster-divider-contact" aria-hidden="true">
            <img src="/images/ornaments/divider-section.png" alt="" />
          </div>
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

      {/* SECTION E – NAME BOX */}
      {panditName ? (
        <div className="poster-banner">
          <p className="poster-banner-name" style={{ fontSize: `${bannerFontSize}px` }}>
            {panditName}
          </p>
        </div>
      ) : null}

      {/* BOTTOM LOTUS ORNAMENT */}
      <div className="poster-bottom-lotus" aria-hidden="true">
        <img src="/images/ornaments/bottom-lotus.png" alt="" />
      </div>
    </div>
  );
};
