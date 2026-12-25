export const simulateLatency = (ms = 450): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
