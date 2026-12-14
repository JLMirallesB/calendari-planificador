import { AUTHOR, IS_ORIGIN, ORIGIN, SOURCE_URL } from '../../config'
import { useI18n } from '../../i18n'

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="site-footer">
      <div className="inner">
        <span>
          {t('footer.designedBy')}{' '}
          <a href={ORIGIN.site} target="_blank" rel="noreferrer">
            {ORIGIN.author} (jlmirall.es)
          </a>{' '}
          {t('footer.withClaude')}
        </span>
        {/* En un fork, quien lo mantiene no es el autor original: se dicen los dos. */}
        {!IS_ORIGIN && (
          <>
            <span className="sep">·</span>
            <span>{t('footer.maintainedBy', { name: AUTHOR.name })}</span>
          </>
        )}
        <span className="sep">·</span>
        <a href={SOURCE_URL} target="_blank" rel="noreferrer">
          {t('footer.repo')}
        </a>
        <span className="sep">·</span>
        <a href={`mailto:${AUTHOR.email}`}>{t('footer.contact')}</a>
        <span className="sep">·</span>
        <a href={ORIGIN.kofi} target="_blank" rel="noreferrer">
          {t('footer.kofi')}
        </a>
        <span className="sep">·</span>
        <a href={ORIGIN.post} target="_blank" rel="noreferrer">
          {t('footer.moreInfo')}
        </a>
      </div>
      <div className="inner licencia">
        <span>
          {t('footer.codeLicense')}{' '}
          <a href="https://www.gnu.org/licenses/agpl-3.0.html" rel="license noreferrer" target="_blank">
            AGPL v3
          </a>{' '}
          · {t('footer.contentLicense')}{' '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license noreferrer" target="_blank">
            CC BY-SA 4.0
          </a>{' '}
          ·{' '}
          <a href={SOURCE_URL} target="_blank" rel="noreferrer">
            {t('footer.source')}
          </a>
        </span>
      </div>
    </footer>
  )
}
