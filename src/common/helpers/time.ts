
/**
 * Waits for a specified number of seconds before resolving the promise.
 *
 * @param {number} s - The number of seconds to wait.
 * @returns {Promise<void>} A promise that resolves after the specified number of seconds.
 */
export const wait = (s: number) => new Promise((resolve) => setTimeout(resolve, s*1000))
