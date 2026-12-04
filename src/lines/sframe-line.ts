import { Line } from './line';

/**
 * Models an sframe attribute, which signals that the media of an m-section is encrypted with
 * SFrame, as defined by https://datatracker.ietf.org/doc/draft-ietf-avtcore-rtp-sframe/.
 *
 * @example
 * a=sframe
 */
export class SFrameLine extends Line {
  private static regex = /^sframe$/;

  /**
   * Create an SFrameLine from the given string.
   *
   * @param line - The line to parse.
   * @returns An SFrameLine instance or undefined if parsing failed.
   */
  static fromSdpLine(line: string): SFrameLine | undefined {
    if (!SFrameLine.regex.test(line)) {
      return undefined;
    }
    return new SFrameLine();
  }

  /**
   * @inheritdoc
   */
  // eslint-disable-next-line class-methods-use-this
  toSdpLine(): string {
    return `a=sframe`;
  }
}
