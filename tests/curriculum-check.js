const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

global.window = {};
['curriculum-part1.js', 'curriculum-part2.js', 'osint-part1.js', 'osint-part2.js', 'advanced-days.js'].forEach((file) => {
  require(path.join(__dirname, '..', 'data', file));
});
require(path.join(__dirname, '..', 'js', 'storage.js'));

const state = window.DFIRStorage.createDefaultState();
for (const track of ['dfir', 'osint']) {
  const lessons = window.DFIRStorage.getMergedCurriculum(state, track);
  const labs = window[track === 'dfir' ? 'DFIR_ADVANCED_LABS' : 'OSINT_ADVANCED_LABS'];
  assert.equal(lessons.length, 60, `${track}: expected 60 days`);
  assert.equal(labs.length, 30, `${track}: expected 30 advanced labs`);
  for (let day = 1; day <= 60; day++) {
    const lesson = lessons[day - 1];
    assert.equal(lesson.day, day, `${track}: missing day ${day}`);
    assert.ok(lesson.practice && lesson.practice.steps.length >= 1, `${track} day ${day}: practice`);
    assert.ok(lesson.quiz && lesson.quiz.length === 3, `${track} day ${day}: quiz`);
    lesson.quiz.forEach((question) => {
      assert.ok(question.question && question.options.length >= 2);
      assert.ok(question.options[question.answerIndex]);
    });
    if (day >= 31) {
      const lab = labs[day - 31];
      assert.ok(lab && lab.evidence.length === 3 && lab.actions.length === 3);
      assert.ok(lab.evidence[lab.clue] && lab.actions[lab.next]);
      assert.ok(lesson.practice.steps.length >= 5, `${track} day ${day}: hands-on steps`);
    }
  }
  const keys = window.DFIRStorage.getTrackKeys(track);
  state[keys.customDaysKey] = [{ ...lessons[30], title: 'Catatan pribadi Hari 31' }];
  assert.equal(window.DFIRStorage.getMergedCurriculum(state, track)[30].title, 'Catatan pribadi Hari 31');
  assert.equal(window.DFIRStorage.getMergedCurriculum(state, track).length, 60);
}

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const cache = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
for (const match of html.matchAll(/<script defer src="([^"]+)"/g)) {
  assert.ok(fs.existsSync(path.join(__dirname, '..', match[1])), `Missing script: ${match[1]}`);
  assert.ok(cache.includes("'./" + match[1] + "'"), `Script absent from offline cache: ${match[1]}`);
}
console.log('OK: 60 days per track, 120 quizzes, 60 advanced labs, custom edits, and offline scripts.');
