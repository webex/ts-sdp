import { SFrameLine } from './sframe-line';

describe('sframeLine', () => {
  it('should parse an sframe attribute', () => {
    expect.hasAssertions();
    expect(SFrameLine.fromSdpLine('sframe')).toBeInstanceOf(SFrameLine);
  });

  it('should not parse other attributes', () => {
    expect.hasAssertions();
    expect(SFrameLine.fromSdpLine('sframe:1')).toBeUndefined();
    expect(SFrameLine.fromSdpLine('sframe-mode')).toBeUndefined();
    expect(SFrameLine.fromSdpLine('rtcp-mux')).toBeUndefined();
  });

  it('should serialize correctly', () => {
    expect.hasAssertions();
    expect(new SFrameLine().toSdpLine()).toBe('a=sframe');
  });
});
