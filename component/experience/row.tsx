import { DateTime } from 'luxon';
import { PropsWithChildren } from 'react';
import { Badge, Col, Row } from 'reactstrap';
import { Style } from '../common/Style';
import Util from '../common/Util';
import { IExperience } from './IExperience';

export default function ExperienceRow({
  item,
  index,
}: PropsWithChildren<{ item: IExperience.Item; index: number }>) {
  return (
    <div className="resume-item">
      {index > 0 ? <hr /> : ''}
      <Row>
        <Col sm={12} md={3} className="text-md-right">
          {createWorkingPeriod(item.startedAt, item.endedAt)}
        </Col>
        <Col sm={12} md={9}>
          <h4>{item.title}</h4>
          <i style={Style.gray}>{item.position}</i>
          {item.descriptions.map((row, i) => (
            <div className="exp-project" key={i.toString()}>
              {row.projectName ? (
                <div className="exp-head">
                  <h6>{row.projectName}</h6>
                  {row.period ? <span className="exp-period">{row.period}</span> : ''}
                </div>
              ) : (
                ''
              )}
              {row.summary ? <p className="exp-summary">{row.summary}</p> : ''}
              {createDetails(row.projectDetail)}
            </div>
          ))}

          {createSkillKeywords(item.skillKeywords)}
        </Col>
      </Row>
    </div>
  );
}

function createDetails(details: IExperience.Descriptions['projectDetail']) {
  return (
    <ul className="exp-list">
      {details.map((detail, index) =>
        typeof detail === 'string' ? (
          <li dangerouslySetInnerHTML={{ __html: detail }} key={index.toString()} />
        ) : (
          <li className="exp-labeled" key={index.toString()}>
            <span className="exp-label">{detail.label}</span>
            <div>
              {detail.texts.map((text, textIndex) => (
                <div className="exp-text" dangerouslySetInnerHTML={{ __html: text }} key={textIndex.toString()} />
              ))}
            </div>
          </li>
        ),
      )}
    </ul>
  );
}

function createSkillKeywords(skillKeywords?: string[]) {
  if (!skillKeywords) {
    return '';
  }
  return (
    <li>
      <strong>Skill Keywords</strong>
      <div>
        {skillKeywords.map((keyword, index) => (
          <Badge
            style={Style.skillKeywordBadge}
            key={index.toString()}
            color="info"
            className="mr-1"
          >
            {keyword}
          </Badge>
        ))}
      </div>
    </li>
  );
}

function createWorkingPeriod(startedAtString: string, endedAtString?: string) {
  const DATE_FORMAT = Util.LUXON_DATE_FORMAT;
  const startedAt = DateTime.fromFormat(startedAtString, DATE_FORMAT.YYYY_LL);

  const { periodTitle, endedAt, isWorking } = (() => {
    if (!endedAtString) {
      return {
        periodTitle: `${startedAt.toFormat(DATE_FORMAT.YYYY_DOT_LL)} ~ 현재`,
        isWorking: true,
        endedAt: undefined,
      };
    }

    const _endedAt = DateTime.fromFormat(endedAtString, DATE_FORMAT.YYYY_LL);
    return {
      periodTitle: `${startedAt.toFormat(DATE_FORMAT.YYYY_DOT_LL)} ~ ${_endedAt.toFormat(
        DATE_FORMAT.YYYY_DOT_LL,
      )}`,
      endedAt: _endedAt,
      isWorking: false,
    };
  })();

  return (
    <Row>
      <Col md={12} xs={isWorking ? 7 : 9}>
        <h4 className="period" style={Style.gray}>{periodTitle}</h4>
      </Col>
      <Col md={12} xs={isWorking ? 5 : 3} className="text-md-right text-center">
        {isWorking ? (
          <Badge color="primary" className="mr-1">
            재직 중
          </Badge>
        ) : (
          ''
        )}
        <Badge color="info">{Util.getFormattingDuration(startedAt, endedAt)}</Badge>
      </Col>
    </Row>
  );
}
