import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { caseStudies, caseStudySlugs } from '../src/data/caseStudies.mjs';
import { workflows, WORKFLOW_STAGE_NAMES } from '../src/data/workflows.mjs';
import { capabilities } from '../src/data/capabilities.mjs';
import { principles } from '../src/data/engineering.mjs';

const dataFiles = [
  '../src/data/caseStudies.mjs',
  '../src/data/workflows.mjs',
  '../src/data/capabilities.mjs',
  '../src/data/engineering.mjs',
];

test('case studies cover the seven projects', () => {
  assert.equal(caseStudySlugs.length, 7);
  assert.deepEqual([...caseStudySlugs].sort(), [
    'agencyops', 'claimops', 'finsight', 'flowbench', 'itsm', 'ledgerops', 'procureai',
  ]);
});

test('every case study has the required sections', () => {
  for (const study of Object.values(caseStudies)) {
    for (const key of ['slug','name','repo','tagline','problem','overview','before','design','execution','failure','human','demonstrates','notProven','tech','decisions','limits']) {
      assert.ok(Array.isArray(study[key]) || typeof study[key] === 'string', `${study.slug}: missing ${key}`);
    }
  }
});

test('workflows have six entries and exactly seven ordered stages', () => {
  assert.equal(workflows.length, 6);
  assert.equal(WORKFLOW_STAGE_NAMES.length, 7);
  for (const wf of workflows) {
    assert.equal(wf.stages.length, 7);
    for (let i = 0; i < 7; i++) {
      assert.equal(wf.stages[i].name, WORKFLOW_STAGE_NAMES[i]);
    }
  }
});

test('capabilities are the five required workflow categories', () => {
  assert.equal(capabilities.length, 5);
  assert.deepEqual(capabilities.map((c) => c.slug).sort(), [
    'agentic-systems', 'business-systems-integration', 'data-extraction-reconciliation', 'document-intelligence', 'operational-workflow-automation',
  ].sort());
});

test('engineering principles are the six required principles', () => {
  assert.equal(principles.length, 6);
  assert.equal(principles[0].title, 'Deterministic controls around probabilistic AI');
});

test('case-study media has alt text, dimensions, and real files', () => {
  const publicDir = new URL('../public/', import.meta.url);
  let count = 0;
  for (const study of Object.values(caseStudies)) {
    for (const item of [...(study.screens ?? []), ...(study.figures ?? [])]) {
      count += 1;
      assert.ok(item.src && item.src.startsWith('/'), `${study.slug}: media src`);
      assert.ok(item.alt && item.alt.length > 10, `${study.slug}: media alt text`);
      assert.ok(item.caption, `${study.slug}: media caption`);
      assert.ok(item.width > 0 && item.height > 0, `${study.slug}: media dimensions`);
      assert.ok(existsSync(new URL(item.src.replace(/^\//, ''), publicDir)), `${study.slug}: missing file ${item.src}`);
    }
  }
  assert.ok(count >= 8, `expected at least 8 media items, found ${count}`);
});

test('no forbidden claims or emails in data modules', () => {
  for (const f of dataFiles) {
    const src = readFileSync(new URL(f, import.meta.url), 'utf8');
    assert.ok(!src.includes('mailto:'), `${f} contains mailto:`);
    assert.ok(!src.includes('console.'), `${f} contains console.`);
  }
});
