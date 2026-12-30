import _debug from 'debug';
import { DateTime } from 'luxon';

enum LUXON_DATE_FORMAT {
  YYYY_LL_DD = 'yyyy-LL-dd',
  YYYY_LL = 'yyyy-LL',
  YYYY_DOT_LL = 'yyyy. LL',
  YYYY_DOT_LL_DOT_DD = 'yyyy. LL. dd',
  KINDNESS_FULL = 'DDDD',

  DURATION_KINDNESS = 'y년 M개월',
  DURATION_KINDNESS_ONLY_MONTH = 'M개월',
}

function getFormattingDuration(from: DateTime, to: DateTime = DateTime.local()) {
  const log = debug('Util:getFormattingDuration');

  // 햇수 계산을 위해 month 에 1개월 추가
  // 월 단위로 비교해야 월말에 한 달이 더 붙지 않음
  const diff = to.startOf('month').plus({ month: 1 }).diff(from.startOf('month'), 'months');

  log(diff.months);

  // 기간이 1년 미만이면 포맷팅을 변경
  const format =
    diff.months < 12
      ? LUXON_DATE_FORMAT.DURATION_KINDNESS_ONLY_MONTH
      : LUXON_DATE_FORMAT.DURATION_KINDNESS;

  return diff.toFormat(format);
}

function debug(channel: string) {
  return _debug(`eksume:${channel}`);
}

const Util = {
  LUXON_DATE_FORMAT,
  getFormattingDuration,
  debug,
};

export default Util;
