export function createPoll(title: string, options: string[]) {
    if (!title || options.length < 2) {
      throw new Error('Invalid poll');
    }
    return {
      title,
      options,
      votes: new Array(options.length).fill(0),
    };
  }
  
export default { createPoll };
  