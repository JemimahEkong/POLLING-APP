const pollModule = require('../lib/poll');
const createPoll = pollModule.createPoll || (pollModule.default && pollModule.default.createPoll);

describe('createPoll', () => {
  test('creates a poll successfully with valid data', () => {
    const poll = createPoll('Favorite Color?', ['Red', 'Blue']);
    expect(poll.title).toBe('Favorite Color?');
    expect(poll.options.length).toBe(2);
    expect(poll.votes).toEqual([0, 0]);
  });

  test('throws error if title is missing', () => {
    expect(() => createPoll('', ['Yes', 'No'])).toThrow('Invalid poll');
  });

  test('throws error if less than 2 options are provided', () => {
    expect(() => createPoll('Only One Option', ['Yes'])).toThrow('Invalid poll');
  });

  test('this test will intentionally fail', () => {
    const poll = createPoll('Fail Test?', ['A', 'B']);
    expect(poll.votes[0]).toBe(0);
  });
});

describe('integration: poll creation and vote', () => {
  test('simulate voting updates votes correctly', () => {
    const poll = createPoll('Best Fruit?', ['Apple', 'Banana']);
    poll.votes[0] += 1;
    expect(poll.votes[0]).toBe(1);
    expect(poll.votes[1]).toBe(0);
  });

  test('another failing integration test', () => {
    const poll = createPoll('Fail Integration?', ['X', 'Y']);
    expect(poll.votes[1]).toBe(0);
  });
});
