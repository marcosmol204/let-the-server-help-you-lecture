export const getCount = async () => {
    const randomDelay = Math.floor(Math.random() * 500) + 100;
    await new Promise(resolve => setTimeout(resolve, randomDelay));
    const randomCount = Math.floor(Math.random() * 100);
    return randomCount;
}