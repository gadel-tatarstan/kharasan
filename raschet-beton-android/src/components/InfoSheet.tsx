import { t } from '../lib/i18n';
import { Rich } from './ui';

const ISSUES_URL = 'https://github.com/gadel-tatarstan/kharasan/issues';
const EMAIL = 'gadel.tatarstan@yandex.ru';

export function InfoSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={t('info.title')}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel">
        <div className="modal__grip" />
        <h2 className="modal__title">{t('info.title')}</h2>
        <div className="modal__body">
          <h3>{t('info.outlineTitle')}</h3>
          <p>{t('info.outline1')}</p>
          <p>
            <Rich text={t('info.outline2')} />
          </p>
          <p>{t('info.outline3')}</p>

          <h3>{t('info.lengthsTitle')}</h3>
          <p>{t('info.lengths1')}</p>
          <p>
            <Rich text={t('info.lengths2')} />
          </p>

          <h3>{t('info.tabsTitle')}</h3>
          <p>{t('info.tabs1')}</p>
          <p>{t('info.tabs2')}</p>

          <h3>{t('info.stripTitle')}</h3>
          <p>{t('info.strip1')}</p>
          <p>
            <Rich text={t('info.strip2')} />
          </p>
          <p>{t('info.strip3')}</p>
          <p>{t('info.strip4')}</p>

          <h3>{t('info.projectsTitle')}</h3>
          <p>
            <Rich text={t('info.projects1')} />
          </p>
          <p>{t('info.projects2')}</p>

          <h3>{t('info.checksTitle')}</h3>
          <ul>
            <li>{t('info.check1')}</li>
            <li>{t('info.check2')}</li>
            <li>{t('info.check3')}</li>
            <li>{t('info.check4')}</li>
            <li>{t('info.check5')}</li>
          </ul>
          <p>{t('info.checkNote')}</p>
          <p>{t('info.checkFail')}</p>

          <h3>{t('info.accuracyTitle')}</h3>
          <p>{t('info.accuracy')}</p>

          <h3>{t('info.feedbackTitle')}</h3>
          <p>
            {t('info.feedbackLead')}{' '}
            <a href={ISSUES_URL} target="_blank" rel="noreferrer">
              github.com/gadel-tatarstan/kharasan/issues
            </a>{' '}
            {t('info.feedbackOr')}{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>
        <button type="button" className="btn btn--primary btn--full modal__done" onClick={onClose}>
          {t('info.ok')}
        </button>
      </div>
    </div>
  );
}
