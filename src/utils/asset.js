// Добавляет префикс репозитория GitHub Pages к путям из папки public
const asset = (path) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
export default asset;
