import test from 'node:test';
import assert from 'node:assert/strict';

import { PERSONAL_INFO, applyPortfolioSnapshot } from './portfolioData';

test('applyPortfolioSnapshot updates the exported portfolio data', () => {
  const originalName = PERSONAL_INFO.name;

  applyPortfolioSnapshot({
    personalInfo: {
      ...PERSONAL_INFO,
      name: 'Updated Admin Name',
      role: 'Admin Role',
    },
  } as any);

  assert.equal(PERSONAL_INFO.name, 'Updated Admin Name');
  assert.equal(PERSONAL_INFO.role, 'Admin Role');

  PERSONAL_INFO.name = originalName;
  PERSONAL_INFO.role = '𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲 𝑫𝑬𝑽𝑬𝑳𝑶𝑷𝑬𝑹';
});
